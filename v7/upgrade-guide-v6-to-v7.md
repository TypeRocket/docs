Title: Upgrade Guide v6 to v7
Description: Upgrade an existing TypeRocket plugin or Composer installation to v7.

---

## Before You Upgrade

TypeRocket v7 builds on v6. Keep your application code, custom fields, database, and override folders in place. Test the upgrade against a copy of your site and back up your database and files before you upgrade production.

- Move both your web server and command-line PHP to **PHP 8.4 or later**. Core’s test matrix includes PHP 8.4, 8.5, and 8.6.
- If you use an **Open or Pro plugin ZIP**, update to **WordPress 7.2 or later** before activating v7.
- Check your other Composer dependencies and any application subclasses listed under [Compatibility Changes](#section-compatibility-changes).
- If your Pro license is for a release older than 6.1, check whether your account requires [intermediate license upgrades](/docs/v7/upgrade-pro-license-v6-to-v7/) before moving to Sculptor.

## Upgrade a Plugin Installation

Download the v7 ZIP for your edition and install it in the WordPress admin. Get a Pro ZIP from your [TypeRocket account](/account/). On a compatible site, you can activate Sculptor while TypeRocket Pro v6 is still active. On the next request, v7 takes over and v6 shows as **Inactive Install**.

Keep the files you own in your theme or WordPress root. If you copied the Galaxy launcher and your `galaxy-config.php` names a versioned plugin directory, point it to the new plugin's `typerocket` folder. If you are coming from Pro v6, [upgrade your license in your TypeRocket account](/docs/v7/upgrade-pro-license-v6-to-v7/) before activating the license in WordPress. See [Plugin Install](/docs/v7/install-via-plugin/) for installation and activation details.

## Upgrade a Composer Installation

Run these commands from the directory that contains your existing application's `composer.json`. This applies to both the Composer root and MU plugin installs.

1. Set your application's PHP requirement to `^8.4` and change its `typerocket/core` requirement to `^7.0`.
2. If you already use Pro, change `typerocket/professional` to `^7.0` as well and keep your private package repository credentials.
3. Update the installed TypeRocket packages and their dependencies.

For Core:

```bash
composer update typerocket/core --with-all-dependencies
```

For an installation with Pro:

```bash
composer update typerocket/core typerocket/professional --with-all-dependencies
```

The starter runs `php galaxy core:update` after `composer update` to publish the compiled framework assets. Run it manually if your project skips Composer scripts or uses its own update script. Merge any starter config changes into the files you already own. Use the existing application rather than running `root:install` or `create-project` over it.

## Release Candidates

If you are testing v7 before a stable package is available, opt in for each TypeRocket package you use with a constraint such as `^7.0@RC`. Leave your project's global `minimum-stability` at its current setting. Core, Pro, and the starter have separate release tags. Use the release published for each package. Once you move to stable v7, use `^7.0` again.

## Compatibility Changes

- **PHP and WordPress**. PHP 8.4 is the new minimum. Both plugin ZIPs require WordPress 7.2 or later. Core now depends on Symfony Console 8.
- **Custom Galaxy commands**. If your subclass overrides `TypeRocket\Console\Command::configure()`, declare `protected function configure(): void`. The usual TypeRocket `config()` hook still works.
- **Custom middleware stacks**. Overrides of `TypeRocket\Http\Stack::setMiddleware()` need to accept `?array`. The base class treats `null` as an empty stack.
- **Custom queue classes**. Overrides of `Queue::removeJobsByStatus()` and the `removeJobs*()` helpers need to accept the optional `bool $typeRocketOnly = false` argument. Calling the methods without the new argument keeps the existing scope.
- **User meta**. TypeRocket model saves now guard WordPress capability, user-level, and session metadata. Use WordPress role and session APIs for those operations.
- **Starter asset build**. The supplied `webpack.mix.js` build is replaced by Vite. You can keep a custom build that emits the same asset paths and manifest. If you adopt the new starter build, see [Vite](/docs/v7/vite/) for the Node requirement and output paths.
- **Mailgun tracking**. Pro now honors the strings `'yes'` and `'no'` for click and open tracking. Set `'yes'` explicitly if you want tracking enabled. An earlier `pre_wp_mail` result now takes precedence over TypeRocket when it has already handled the message.
- **Admin styling**. Core fields, the Pro editor, and Dev Tools use the active WordPress admin accent color. Review custom admin CSS that relied on the previous colors or control markup.

The old Pro `MailDriver` and `WordPressMailDriver` names are aliases to their Core counterparts. Existing configurations using those names can continue to use them with Pro installed. Use `TypeRocket\Services\MailDriver` and `TypeRocket\Services\WordPressMailDriver` when writing a Core-only integration.

Core now provides the template router and controller. The service remains opt-in. Existing Pro class names continue to work with Pro installed. To switch an existing application to Core-only routing, update the service in `config/app.php` to `TypeRocket\Services\TemplateRouter` and use `TypeRocket\Controllers\TemplateController` for template controllers. The helper names stay the same. See [Route Templates](/docs/v7/route-templates/).

## New and Updated Config Files

- `config/fields.php`. Optional for existing sites. It adds Data Grid defaults for validation and CSV storage. Automatic Data Grid validation on model saves defaults to `false`, including when the file is absent. See [Data Grid](/docs/v7/data-grid/).
- `config/mail.php`. Now shipped with the starter. Merge the file if you use TypeRocket's mail service and your application lacks a mail config. Keep existing driver settings and credentials. The WordPress driver is available in Core. Mailgun and log require Pro. See [Mail](/docs/v7/mail/).
- `config/queue.php`. Adds `action_scheduler.failed_retention_period`. With Action Scheduler 4 or later, set a number of seconds to opt in to cleanup of failed actions. The default `null` keeps failed actions, including when the setting is absent.

The new starter sets `mail.override_wp_mail` to `false`, so WordPress and your existing mail plugins continue to handle ordinary `wp_mail()` calls. An existing config with `mail.default` and no override setting retains its prior TypeRocket interception. When merging the new file, set `override_wp_mail` explicitly if you want to preserve an existing Mailgun or custom TypeRocket driver for WordPress mail.

## Adopting the v7 fields

Enable new options one field at a time. Check the saved keys in an existing post and in a newly added row before rolling the change out across a site.

| Field | What to check when enabling the option |
| --- | --- |
| [Image](/docs/v7/field-types/#section-image-light-and-dark-images) · Core | `colorModes()` keeps `logo` as the light attachment ID and adds `logo_dark`. Check for a name collision and include both keys in model write rules. A missing dark value inherits the original in the editor. An explicit `0` means cleared. |
| [Background](/docs/v7/field-types/#section-background) · Pro | `responsive()` keeps `id`, `x`, and `y`. Read `tablet` and `mobile` when present and fall back to the original point for older content. |
| [Color](/docs/v7/field-types/#section-color-transparency) · Core | With `allowAlpha()` your validator and storage must accept both six and eight hex digits after `#`. |
| [Radio](/docs/v7/field-types/#section-radio-other-option) · Core | `allowOther()` can submit custom text under the same name. Update strict option lists before accepting free text. |
| [Button Group](/docs/v7/field-types/#section-button-group) · Pro | Keep the stored option values when replacing a Radio with a single-choice group. Multiple selection submits a list or an empty string. |
| [Repeaters](/docs/v7/field-types/#section-repeaters-row-numbers) · Core | `showRowNumbers()` changes the display only. Preserve saved row keys when modifying a nested field. |
| [Data Grid](/docs/v7/data-grid/) · Core | Start with the array format. `setCsvImportEnabled()` fills the grid from a file and keeps the saved array format. `storeAsCsv()` requires a private storage path and context. Plan how to move existing data before switching storage. |

For the complete list, see [Core and Pro field types](/docs/v7/field-types/). New controls such as [label tooltips](/docs/v7/fields/#section-help-text-label-tooltips) are opt-in.

## Verify the Upgrade

- Open the WordPress admin and save an existing form. Include a nested Repeater or a custom resource if your application uses one.
- Check that the theme and framework assets load. If you build the theme locally or in CI, run its production build.
- Send a test email and verify delivery through the provider you expect. Run a queued job if your application uses the queue.

If you added a [Data Grid](/docs/v7/data-grid/), edit a cell and reopen the saved record. For a database-backed grid, inspect the `columns` and `rows` arrays. For private CSV storage, confirm the model saved a file reference and the editor loads the latest cells.
