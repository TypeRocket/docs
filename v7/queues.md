Title: Queues & Jobs
Description: Dispatch TypeRocket jobs, configure retries and overlap, and run and monitor the queue.

---

## About Queues

Use a queue for work that can finish after the request, such as processing an import or sending a follow-up email. Keep validation and the writes the user depends on in the request. A simple periodic WordPress callback can use WP-Cron directly. TypeRocket jobs fit work you want to package as a class with a stored payload, a schedule, and an action log. [WordPress Cron](https://developer.wordpress.org/plugins/cron/)

The queue is part of TypeRocket Core and uses the Action Scheduler package included in Core's Composer dependencies. [Action Scheduler](https://actionscheduler.org/)

## Getting Started

Check that `TypeRocket\Services\JobQueueRunner` is listed in `app.services` in `config/app.php`. Keep your existing services. The runner loads Action Scheduler and registers the classes in `config/queue.php`.

```php
'services' => [
    /*
     * TypeRocket Service Providers...
     */
    '\TypeRocket\Services\ErrorService',
    '\TypeRocket\Services\MailerService',
    
    /*
     * Application Service Providers...
     */
    '\App\Services\AuthService',
    '\TypeRocket\Services\JobQueueRunner', // <- Added here
],
```

## Jobs

A job is a PHP class whose `handle()` method performs the work. Generate a job class with Galaxy.

```bash
php galaxy make:job MyFirstJob
```

Galaxy creates `App\Jobs\MyFirstJob` in the configured `app/Jobs` directory and adds it to `queue.jobs` when the config file is present and can be updated. If you create a class by hand, add it to the registry so the request and the worker both know about it.

```php
<?php
namespace App\Jobs;

use TypeRocket\Utility\Jobs\Interfaces\AllowOneInSchedule;
use TypeRocket\Utility\Jobs\Interfaces\WithoutOverlapping;
use TypeRocket\Utility\Jobs\Job;

class MyFirstJob extends Job
{
    public function handle()
    {
        // Do stuff when job is called
        $payload = $this->payload;
    }
}
```

And, added to the `queue.jobs` config registry.

```php
'jobs' => [
    \App\Jobs\MyFirstJob::class,
]
```


If a plugin manages its own classes, it can call `Queue::registerJob(MyFirstJob::class)` from its `typerocket_loaded` callback. Register on every boot, including CLI and cron, and keep the queue runner service enabled on the site.

### Queue A Job

Dispatch from your application, plugin, or theme after the job class is registered and Action Scheduler is ready.

```php
App\Jobs\MyFirstJob::dispatch();
```

### Payloads

Pass a JSON-compatible array to `dispatch()`. The job reads the array through `$this->payload`. Action Scheduler stores the arguments with the action.

```php
App\Jobs\MyFirstJob::dispatch([
    'email' => 'kevin@example.com',
    'name' => 'Kevin'
]);
```

### Delays and dispatch results

Set the job's `DELAY` constant for its default wait in seconds. The default is `0`. Pass a Unix timestamp as the second argument to `dispatch()` to override the delay for one action. This is when the job becomes eligible. The next runner and the backlog determine when it starts. [Action Scheduler scheduling](https://actionscheduler.org/api/#when-actions-run)

```php
$actionId = \App\Jobs\MyFirstJob::dispatch(['record_id' => 42], time() + 300);
```

In queued mode, a positive return value is the Action Scheduler action ID. A return value of `0` means scheduling failed. An unregistered job or a duplicate rejected by `AllowOneInSchedule` throws an `Error`. Record the action ID alongside the resource if staff need to trace the run. [Action Scheduler API](https://actionscheduler.org/api/#as_schedule_single_action)

Dispatch after Action Scheduler initializes. A controller or post-save callback normally runs late enough. If you dispatch during startup, use `action_scheduler_init` or a callback that runs after it. Use `typerocket_loaded` to attach application hooks. It can run before the scheduler is ready. [Action Scheduler initialization](https://actionscheduler.org/api/#api-function-availability) · [TypeRocket startup hook](/docs/v7/wordpress-hooks/#section-actions-typerocketloaded)

### Run inline for local development

Set `'mode' => 'sync'` at the top level of `config/queue.php` to run `handle()` in the calling request. In this mode, `dispatch()` runs immediately regardless of the delay and returns `-1` on success. An exception goes back to the caller. Scheduling, overlap checks, scheduler logs, and the scheduler's `failed()` callback apply to queued execution. Test queued mode as well to verify timing, argument persistence, and failure behavior.

## Work with saved records

A queued job can run in a separate request or CLI process. Pass a stable record ID and small JSON-compatible options, then load the current record in `handle()`. Action Scheduler stores job arguments in the database and shows them in the admin. Keep credentials in application configuration.

Dispatch after authorization and validation succeed and the record is saved. If the application uses a transaction, dispatch after it commits so the worker can see the record. Decide what to do when a record changes or is deleted while the job waits. Make the operation safe to repeat. For an external side effect such as sending email or calling a remote API, use a stable application operation key and the provider's idempotency support when available.

For example, a catalog rebuild can queue one job for each Book. This job recomputes the search title from the current post. Running it again for an unchanged book produces the same value. Register the class in `queue.jobs`.

```php
<?php
namespace App\Jobs;

use TypeRocket\Utility\Jobs\Job;

class RefreshBookIndex extends Job
{
    public function handle()
    {
        $bookId = (int) ($this->payload['book_id'] ?? 0);
        if ($bookId <= 0) {
            return;
        }

        $book = get_post($bookId);
        if (!$book || $book->post_type !== 'book' || $book->post_status !== 'publish') {
            return;
        }

        update_post_meta($bookId, '_catalog_search_title', trim(wp_strip_all_tags($book->post_title)));
    }
}
```

Call `RefreshBookIndex::dispatch(['book_id' => $bookId])` after saving the book. Break a large import or rebuild into short batches and persist a cursor if it needs to resume. If one stage depends on another, schedule the next stage after the first succeeds. Use a periodic WordPress or Action Scheduler trigger for recurring work. Each TypeRocket `dispatch()` schedules a single action. [Action Scheduler timing](https://actionscheduler.org/api/#when-actions-run)

Keep the base job constructor when possible. `dispatch()` constructs the job with the payload array. The worker reconstructs the job and calls `handle()` with no arguments. Resolve application services inside `handle()` using the project's existing service access.

## Duplicate jobs and overlapping jobs

By default, the same job can be queued several times, even with identical payloads. Choose a control based on whether each dispatch represents distinct work. Import the interface from `TypeRocket\Utility\Jobs\Interfaces` and add it to the class declaration, for example `class RefreshBookIndex extends Job implements WithoutOverlapping`. Both controls apply to the whole job class, across all payloads.

### Allow one pending or running action

Implement `AllowOneInSchedule` when one outstanding action is enough. For example, if several admin requests can ask for a full catalog rebuild, define one job that rebuilds it from current data. In this example, `BookCatalog` is your application's catalog service.

```php
<?php
namespace App\Jobs;

use App\Services\BookCatalog;
use TypeRocket\Utility\Jobs\Interfaces\AllowOneInSchedule;
use TypeRocket\Utility\Jobs\Job;

class RebuildBookCatalog extends Job implements AllowOneInSchedule
{
    public function handle()
    {
        BookCatalog::rebuild();
    }
}
```

Add `RebuildBookCatalog::class` to `queue.jobs`, then call `RebuildBookCatalog::dispatch()` when a rebuild is needed.

A second dispatch is rejected while an action for that class is pending, even if it is scheduled for the future, or while it is running. TypeRocket calls `alreadyScheduled($firstFoundActionId)`, records a message in the existing action's log, and throws an `Error`. The first action retains its original payload. The base `Job` supplies an empty `alreadyScheduled()` implementation. Once the existing action reaches a finished status, another dispatch can schedule a new one.

After scheduler initialization, use `Queue::findScheduledJob(Queue::HOOK_PREFIX . SomeJob::class)` to look up a pending or running action ID for a status display. The lookup is a snapshot. When simultaneous requests must reserve an operation exactly once, enforce that requirement in the application database.

### Postpone overlapping actions

Implement `WithoutOverlapping` when each action carries work you need to keep. When TypeRocket sees another running action of the same class, it skips `handle()` for this attempt and schedules a replacement with the same payload. The original action is marked complete, and `postponed($newActionId)` and the log give you the replacement action ID. Override `willPostpone(): bool` to return `false` when the action should run even with another action in progress.

A replacement is normally eligible immediately, so a worker may postpone it repeatedly in the same run. The `typerocket_job_postpone_delay` filter sets a minimum wait for the replacement. For example, if the catalog job implements `WithoutOverlapping`, this gives the other action at least one minute to finish.

```php
use App\Jobs\RefreshBookIndex;
use TypeRocket\Utility\Jobs\Interfaces\JobCanQueue;

add_filter('typerocket_job_postpone_delay', static function ($delay, JobCanQueue $job, $actionId) {
    return $job instanceof RefreshBookIndex ? 60 : $delay;
}, 10, 3);
```

Use a per-record lock or atomic update if the same record must be protected across job classes. Choose one interface for each intended workflow. When both are used, the duplicate check can reject the replacement that postponement tries to schedule. [Job postponement filter](/docs/v7/wordpress-hooks/#section-filters-typerocketjobpostponedelay)

## Failed Actions

TypeRocket supports Action Scheduler 3.9 and 4.x. With Action Scheduler 4 or later, TypeRocket keeps failed actions by default. Set `action_scheduler.failed_retention_period` in `config/queue.php` to the number of seconds to keep them before cleanup. Leave it as `null` to retain failed actions.

To scope manual queue cleanup to TypeRocket jobs, pass `true` to helpers such as `Queue::removeJobsFailed(true)`. Existing calls without this argument keep their previous scope.

### Handle exceptions and retry a temporary failure

When a queued job throws, TypeRocket logs the error, calls `failed(array $data)` if it constructed the job successfully, and rethrows so Action Scheduler records the action as failed. A handler that returns normally counts as complete. A worker that dies can be marked failed later by scheduler cleanup, outside this exception path.

The `failed()` array contains `message`, `thrown` (the exception), `file`, `payload`, `jobClass`, `action`, `actionId`, `context`, and `job`. TypeRocket leaves retry policy to the application.

The following example uses an application service `BookCatalog` and an application exception `CatalogTemporarilyUnavailable`. Register `SyncBookCatalog` and first dispatch it with `book_id` in the payload. The example retries only that temporary exception, up to three times with delays of 60, 120, and 240 seconds. Each attempt receives its own action ID and log.

```php
<?php
namespace App\Jobs;

use App\Exceptions\CatalogTemporarilyUnavailable;
use App\Services\BookCatalog;
use TypeRocket\Utility\Jobs\Job;

class SyncBookCatalog extends Job
{
    public function handle()
    {
        BookCatalog::syncBook((int) $this->payload['book_id']);
    }

    public function failed(array $data)
    {
        $payload = $data['payload'];
        $attempt = (int) ($payload['attempt'] ?? 0);

        if (!($data['thrown'] instanceof CatalogTemporarilyUnavailable) || $attempt >= 3) {
            return;
        }

        $payload['attempt'] = $attempt + 1;
        $retryAt = time() + 60 * (2 ** $attempt);

        try {
            $retryId = static::dispatch($payload, $retryAt);
        } catch (\Throwable) {
            $retryId = 0;
        }

        $this->logToAction($retryId > 0
            ? "Scheduled catalog retry as action #{$retryId}."
            : 'Could not schedule catalog retry.');
    }
}
```

Keep permanent failures available for review. If the job implements `AllowOneInSchedule`, dispatch a retry from a separate recovery process after the original action is marked failed. During `failed()`, the original action can still count as running and block a second dispatch.

### Retention and cleanup

The `action_scheduler` settings in `config/queue.php` apply to the site's shared Action Scheduler. `retention_period` governs old completed and canceled actions. `timeout_period` governs when cleanup releases stale claims on pending actions. `failure_period` governs when cleanup marks stale running actions failed. Settings use seconds. Set network and application timeouts in the handler itself. [Action Scheduler hooks](https://actionscheduler.org/hooks/)

Use `Queue::cancelJobs(SomeJob::class)` to cancel pending actions for one job class. Work already running may finish. The `removeJobs*` helpers delete matching actions and their history. Keep the `true` argument from the example above to scope manual cleanup to TypeRocket jobs. Action Scheduler is shared across the site.

## Run and inspect the queue

Open **Tools → Scheduled Actions** to see an action's due date, status, arguments, and log. WooCommerce also exposes the screen under **WooCommerce → Status → Scheduled Actions**. Find TypeRocket actions by a hook name such as `typerocket_job.App\Jobs\RefreshBookIndex`. In a queued handler, use `$this->id` for the action ID, `$this->action` for the stored action, `$this->context` for the runner context, and `$this->logToAction('…')` for a message. Keep sensitive values out of action logs. [Action Scheduler admin screen](https://actionscheduler.org/admin/)

Action Scheduler normally uses WP-Cron and can start runs from the WordPress admin. On a low-traffic site or a site with a steady backlog, use a host-scheduled WP-CLI command to process due actions independently of visits. Run WP-CLI against the intended WordPress installation with the application loaded. This example processes one batch of up to 25 due actions for the sample job.

```bash
wp action-scheduler run --hooks='typerocket_job.App\Jobs\RefreshBookIndex' --batch-size=25 --batches=1
```

Choose a frequency and batch size based on job duration and the age of the oldest pending action. A runner restricted to one hook leaves other actions to their existing runner. If you replace the default runner, verify all remaining hooks are still processed. Use `wp action-scheduler run --help` for options in your installed version. [Action Scheduler WP-CLI guide](https://actionscheduler.org/wp-cli/)

From PHP, `Queue::run()` uses the shared runner and returns the number of actions it processed, including other plugins' work. Use a disposable site when testing it directly.

### Check a deployment

- Dispatch a test job and look up the returned action ID. Check the status, arguments, and scheduled time.
- Run the worker and verify the result as well as the action status. For overlap, follow the log to the replacement action.
- Test a duplicate dispatch, a temporary failure, and a permanent failure. Verify that repeating a job preserves the expected result.
- If a job stays pending past its due time, check that WP-Cron or the host runner is processing actions and that the class is registered in that environment. Keep an old job class available until its pending actions are processed or canceled when you rename it.
