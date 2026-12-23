Title: Controllers
Description: Controllers define how a resource is created, updated, read, deleted or take any action.

---

## Make Controller

A WordPress action is a good fit for a task that responds to one event, such as clearing a cache after a post is saved. Editing a resource is a larger operation. You may need to read fields, validate them, check access, save them, and send a response. A TypeRocket controller gives that operation a named method and a resource model to work with.

This is useful when you want to keep the WordPress admin screen. TypeRocket can dispatch its form submission from a WordPress save hook to the controller. An application route can also call a controller action for the same resource.

Galaxy accepts five controller directives. You can also use the examples below as templates for a controller you create by hand.

1. `base` - Make a base controller with the methods `index`, `add`, `create`, `edit`, `update`, `show`, `delete`, and `destroy`.
2. `thin` - Make a base controller with no methods.
3. `post` - Make a controller with no methods extending the `WPPostController`.
4. `term` - Make a controller with no methods extending the `WPTermController`.
5. `template` - Make a controller extending Core’s `TypeRocket\Controllers\TemplateController`. See [Route Templates](/docs/v7/route-templates/).

## Base Controller

Take a look at making a `base` controller **with a model**.

```bash
php galaxy make:controller -m base Person
```

The `base` directive generates the methods listed above. The `thin` directive generates an empty controller class. In both examples, `-m` also generates the model.

```bash
php galaxy make:controller -m thin Person
```

Will produce `app/Controllers/PersonController.php`,

```php
<?php
namespace App\Controllers;

use \TypeRocket\Controllers\Controller;

class PersonController extends Controller
{
}
```

*Note: To manually create a controller, you can use the example above as your template example.*

## Post Controller

Use `WPPostController` for a post type whose records already live in WordPress. It supplies `create()`, `update()`, and `destroy()` using the post model’s save flow. Set the model class for your post type and customize the parts your application needs.

### Making

To make a post controller use the Galaxy CLI.

```bash
php galaxy make:controller -m post Person
```

Will produce `app/Controllers/PersonController.php`,

```php
<?php
namespace App\Controllers;

use \App\Models\Person;
use \TypeRocket\Controllers\WPPostController;

class PersonController extends WPPostController
{
    protected $modelClass = Person::class;
}
```

### Hooks

On a post form with the TypeRocket hook nonce, the `save_post` responder verifies the nonce and calls the resource controller’s `update()` method. A TypeRocket REST create request calls `create()`.

## Term Controller

Use `WPTermController` when your resource is a WordPress taxonomy term. It supplies `create()`, `update()`, and `destroy()` for a term model, which is useful when the taxonomy edit screen needs to save application fields alongside the term.

### Making

To make a term controller use the Galaxy CLI.

```bash
php galaxy make:controller -m term Person
```

Will produce `app/Controllers/PersonController.php`,

```php
<?php
namespace App\Controllers;

use \App\Models\Person;
use \TypeRocket\Controllers\WPTermController;

class PersonController extends WPTermController
{
     protected $modelClass = Person::class;
}
```

### Hooks

On a term form with the TypeRocket hook nonce, the `create_term` and `edit_term` responders verify the nonce and call the resource controller’s `update()` method for the saved term.

## Dynamically Set Middleware

Call `addMiddleware()` in the controller constructor to add a [middleware group](/docs/v7/middleware/#section-register-middleware) for selected actions. The kernel still applies its global and resource groups.

This example applies the `not_member` middleware group to two login actions. The group and the `auth_verify()` function come from your application.

```php
<?php
namespace App\Controllers;

use TypeRocket\Controllers\Controller;

class MemberController extends Controller
{    
    public function __construct()
    {
        $this->addMiddleware('not_member', ['only' => ['login', 'login_verify']]);
    }

    /*
     * When this method is called the "not_member"
     * middleware group stack will be called by the 
     * kernel.
     */
    public function login()
    {
        return tr_view('members.login');
    }

    public function login_verify()
    {
        $redirect = tr_redirect();
        
        if( $id = auth_verify() ) {
            $redirect->toUrl( home_url('/members/' . $id ));
        } else {
            $redirect->back();
        }
         
        return $redirect;
    }

    // ...
}
```

In the `Kernel` the middleware might have these settings.

```php
class Kernel extends \TypeRocket\Http\HttpKernel
{
    protected $middleware = [
        'hooks' => [],  
        'http' => [ \App\Http\Middleware\VerifyNonce::class ],
        // ...
        'not_member' => [
            \App\Http\Middleware\Nonmember::class
        ],
    ];
}
```

### Add Middleware

Call `addMiddleware()` from the controller’s `__construct()` method with these two arguments:

1. `$group` - The middleware group to call from the kernel.
2. `$settings` - An array of settings defining the `only` or `except` methods to call in the middleware group.

#### Only

Only call the `not_member` middleware group on the `login` and `login_verify` controller methods.

```php
$this->addMiddleware('not_member', ['only' => ['login', 'login_verify']]);
```

#### Except

Call the `is_member` middleware group on all methods but the `login` and `login_verify` controller methods.

```php
$this->addMiddleware('is_member', ['except' => ['login', 'login_verify']]);
```

## Working with Controllers

A small endpoint can put its work in an anonymous route callback. A controller gives the operation a home as it grows, for example when you add an access check or use injected request data. Both examples below return the same public post list.

### Controller JSON API Example

For this example, we will create an endpoint that lists the latest published posts in WordPress. In the TypeRocket `routes/public.php` file [add a route](https://typerocket.com/docs/v7/routes/#section-route-types) to the URL `/posts/published/latest/` for any GET requests. Then, point that route to a method on the `ApiController`.

```php
tr_route()->get()->match('posts/published/latest')->do('latest@Api');
```

When a user visits the URL `https://example.com/posts/published/latest/` it will call the `latest()` method on the `ApiController` in the `app/Controllers/` folder. Let's create the `ApiController` and implement `latest()` method now.

```bash
php galaxy make:controller -m thin Api
```

In the newly created controller, add the method `latest()`.

```php
<?php
namespace App\Controllers;

use App\Models\Post;
use TypeRocket\Controllers\Controller;

class ApiController extends Controller
{
    public function latest() {
        return (new Post())
            ->published()
            ->where('post_password', '=', '')
            ->select(['ID', 'post_title', 'post_date'])
            ->orderBy('post_date', 'DESC')
            ->take(10)
            ->get() ?: [];
    }
}
```

The route returns JSON containing the selected list fields for published posts without a password. With no matching posts it returns an empty array.

You can also secure the method using model policies accessed by the `can()` method. 

```php
public function latest(\TypeRocket\Models\AuthUser $user) {
	$post = new \App\Models\Post;
	
	// only logged-in users who can create a post
	// can also view the JSON API
	if(!$post->can('create', $user)) {
		tr_abort(401);
	}
	
    return $post->published()
        ->where('post_password', '=', '')
        ->select(['ID', 'post_title', 'post_date'])
        ->orderBy('post_date', 'DESC')
        ->take(10)
        ->get() ?: [];
}
```

*Note: Be sure to take the security of your site into account when making public APIs.*

### Simplest JSON API Example

You can return the same post list from an anonymous route handler. Use this route in place of the `ApiController` route above. The application’s HTTP middleware still runs.

```php
tr_route()->get()->on('posts/published/latest', function () {
    return (new \App\Models\Post())
        ->published()
        ->where('post_password', '=', '')
        ->select(['ID', 'post_title', 'post_date'])
        ->orderBy('post_date', 'DESC')
        ->take(10)
        ->get() ?: [];
});
```