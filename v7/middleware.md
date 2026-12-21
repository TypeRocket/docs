Title: Middleware
Description: Create middleware and apply it to TypeRocket requests.

---

## Http Middleware

A WordPress REST endpoint can check access in its permissions callback. That works well when the rule belongs to that endpoint. In a TypeRocket application, several routes may need the same check. Put it in a middleware group and attach that group to the routes or controller actions that need it. [WordPress REST permissions callbacks](https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/#permissions-callback)

Middleware wraps the controller in a TypeRocket request. It can inspect the request before the controller runs and adjust the response afterward, while TypeRocket is still preparing the output.

## Locating middleware

In the starter project, place middleware classes in `app/Http/Middleware/` under the `App\Http\Middleware` namespace.

## Creating Middleware

Code before `$this->next->handle()` runs before the rest of the stack. Code after it runs when the downstream middleware and controller return. Call `$this->next->handle()` to continue processing the request.

Run the galaxy command `make:middleware` to create your first one.

```shell
php galaxy make:middleware Example
```

This creates `app/Http/Middleware/Example.php`.

```php
<?php
namespace App\Http\Middleware;

use \TypeRocket\Http\Middleware\Middleware;

class Example extends Middleware
{

    public function handle()
    {
        $request = $this->request;
        $response = $this->response;

        // Do stuff before the controller is called

        $this->next->handle();

        // Do stuff after the controller is called
    }
}
```

Once you have created your middleware class, you must register it to use it.

## Register Middleware

The starter’s `app/Http/Kernel.php` extends `TypeRocket\Http\HttpKernel`. Add your middleware to an existing group in its `$middleware` array or define a new group. Add the `my_group` entry below to your kernel and keep the other groups already in the file.

```php
namespace App\Http;

use App\Http\Middleware\Example;
use App\Http\Middleware\VerifyNonce;
use TypeRocket\Http\HttpKernel;

class Kernel extends HttpKernel
{
    protected $middleware = [
        'hooks' => [],
        'http' => [VerifyNonce::class],
        'my_group' => [Example::class],
        // Keep your other groups here.
    ];
}
```

Apply a group to a route when the rule belongs to that URL. Here, the group runs `Example` for the `hello` route. A rule that applies to all TypeRocket HTTP routes can instead live in the kernel’s `http` group.

```php
tr_route()->get()
    ->match('hello')
    ->middleware('my_group')
    ->do(static function () {
        return 'Hello from TypeRocket.';
    });
```

The kernel also applies its global group. It uses `http` for TypeRocket HTTP routes and `hooks` when a TypeRocket handler runs from a WordPress hook. You can also [attach a group to selected controller methods](/docs/v7/controllers/#section-dynamically-set-middleware).

## TypeRocket REST API Middleware

The TypeRocket REST API first looks for a non-empty middleware group named after the resource ID in the URL. If it cannot find one, it uses the resource’s fallback group:

- `post` for a registered post type.
- `term` for a registered taxonomy.
- `rest` for a custom resource.

The selected resource group runs alongside the global `http` group. For example, a non-empty `book` group takes the place of the `post` fallback for the `book` resource. Include the access checks that resource needs when defining its group. See [REST API](/docs/v7/rest-api/) for resource registration.