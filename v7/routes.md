Title: Routes
Description: Add application routes to WordPress and send requests to TypeRocket controllers.

---

## Getting Started

WordPress rewrite rules are useful when a URL should map to query variables and let WordPress choose a template. An alternate URL for an archive is a good example. [WordPress rewrite rules](https://developer.wordpress.org/reference/functions/add_rewrite_rule/)

An application endpoint often needs to do something else. A sign-in URL may show the form on GET and process it on POST. A TypeRocket route lets you declare the path, HTTP method, and handler together, then pass any captured values to your controller.

When a TypeRocket route matches, TypeRocket adds a rewrite rule ahead of WordPress’s cached rules for that request. WordPress still handles request parsing, and TypeRocket calls your handler through its HTTP kernel. Adding or changing a TypeRocket route takes effect without flushing permalinks.

Use the route’s expected trailing slash in links and AJAX calls. On GET requests, TypeRocket can redirect to the slash style set by WordPress permalinks or by the route.

## Routes File

Put TypeRocket HTTP routes in your application’s `routes/public.php` file. Route paths are relative to the site’s routing root. For screens that should appear in the WordPress admin menu, register an admin page. [Admin Pages](/docs/v7/admin-pages/)

## Quick Start

Let's create a quick route to see things in action. Add the following in your `routes/public.php` file to create a custom route.

```php
tr_route()->get()->on('hi/*', function($arg) {
    // Will return... Hi, {url_segment}
    return 'Hi, ' . esc_html($arg);  
});
```

Then visit the URL `hi/typerocket`. You should see:

```
Hi, typerocket
```

Then visit the URL `hi/kevin`. You should see:

```
Hi, kevin
```

Now, let's get more interesting.

```php
tr_route()->get()->on('hi/*/my/*', function($arg, $arg2) {  
    return 'Hi, ' . esc_html($arg) . ' ' . esc_html($arg2);  
});
```

Then visit the URL `hi/typerocket/my/pro`. You should see:

```
Hi, typerocket pro
```

Well done! You created a custom route without needing any WordPress rewrite rule madness.

Now, let dive deep and get a little more involved by using class-based controllers and powerful RegEx path matched routes.

## Getting Started

To get started, you will need a controller and a model. To create a controller and model, use the TypeRocket Galaxy CLI. The galaxy `make:controller` command helps create controller and model files for you.

To create a blank controller file named `MemberController` and base model file call `Member` in the correct `app` folders run:

```shell
php galaxy make:controller -m thin Member
```

Or, create the files manually in your `app/Controllers` and `app/Models` folders.

- [Controllers](https://typerocket.com/docs/v7/controllers/)
- [Models](https://typerocket.com/docs/v7/models/)

## Registering a Route

Now, in the `routes/public.php` file, add a new GET and POST route for a login page. For example, `https://example.com/login/`. The `match()` method is for the route path, and the `do()` method is for the route handler. 

Note, in this example we are using the TypeRocket shorthand in the `do()` method. Shorthand automatically assigns a controller for us.

```php
tr_route()->get()->match('login')->do('login@Member');
tr_route()->post()->match('login')->do('auth@Member');
```

The `get` route will map to the `MemberController` and call the public `login` method when an HTTP GET request is sent to the `/login/` URL.

The `post` route will map to the `MemberController` and call the public `auth` method when an HTTP POST request is sent to the `/login/` URL.

All that is left is to create the defined methods in the `MemberController` to handle the request.

! **Note**: "Controller" is omitted at the end of the string "Member". You should not append "Controller". TypeRocket handles adding it for you.

## Route Types

Register a route for `get()`, `post()`, `put()`, `delete()`, `patch()`, or `options()`. Use `any()` to register all six methods.

The starter’s `http` middleware group includes [VerifyNonce](/docs/v7/csrf/). For non-GET requests it verifies the TypeRocket nonce and returns HTTP 403 if verification fails. Keep the access checks your route needs alongside nonce verification.

### Get

The `get()` method will register a route for a GET request at a given URL path.

```php
tr_route()->get()->match('my/custom/path')->do('method@Controller');
```

### Post

The `post()` method will register a route for a POST request at a given URL path. Use POST when the controller creates a resource.

```php
tr_route()->post()->match('my/custom/path')->do('method@Controller');
```

### Put

The `put()` method will register a route for a PUT request at a given URL path. Use PUT when the controller updates a resource.

```php
tr_route()->put()->match('my/custom/path')->do('method@Controller');
```

### Delete

The `delete()` method will register a route for a DELETE request at a given URL path. Use DELETE when the controller deletes a resource.

```php
tr_route()->delete()->match('my/custom/path')->do('method@Controller');
```


### Any

The `any()` method registers GET, POST, PUT, DELETE, PATCH, and OPTIONS for the same URL path.

```php
tr_route()->any()->match('my/custom/path')->do('method@Controller');
```

Chain the method calls when you want to accept a specific subset of methods.

```php
tr_route()->post()->get()->put()->delete()->match('my/custom/path')->do('method@Controller');
```

## Route Controllers

You can set the controller of a route using the `do()` method. As notes, before you can use the shorthand for the `do()` method or pass in a callable. 

### Classes

You can also set a class callable as the route handler.

```php
tr_route()->get()->match('profile/1')->do(['\App\Controllers\MemberController', 'show']);
```

### Anonymous Function

You can also set an anonymous function as the route handler.

```php
tr_route()->get()->match('profile/1')->do(function() {
    return 'Hi Member 1!';
});
```

### Shorthand

TypeRocket route shorthand consist of two components: action and controller. Take a look at this example,

```php
tr_route()->get()->match('login')->do('login@Member');
```

The action component, `login`, of this shorthand calls the `login()` method of the controller; and the `Member` string selects `\App\Controllers\MemberController` as the controller.

#### Controller Override

You can override what controller is used by using the full class name of the controller.  

```php
tr_route()->get()->match('login')->do('login@\MyPlugin\Controllers\MemeberController' );
```

## Route Matching

The `match()` method will match a route based on regular expressions. You can use [https://regex101.com/](https://regex101.com/) to help you create a URL route match.

### Variable Paths with RegEx Capture Groups

In some cases, you will want to have variable paths. For example, when you view a member profile, you may have a URL like `https://example.com/profile/1` where `1` is the user's ID. In this case, the user ID needs to a variable.

```php
tr_route()->get()->match('profile/([^\/]+)', ['id'])->do(function($id) {
    return "Hi Member {$id}!";
});
```

Let's examine this example route further.

### Single Variable

To make a variable path, use regular expression capture groups in the `match()` method. RegEx capture groups will become variables and get passed to your controller. 

Capture groups can be named (in this case is named `id`). To name the captured group, pass the second argument of the `match()` method an array with values for each group you are trying to capture. Doing this will use the value of the array as the variable name for the controller. The variable's value will be set the value captured by the RegEx from the URL.

For example, visiting the URL `example.com/profile/1` using the following route will output `Hi Member 1!`.

```php
tr_route()->get()->match('profile/([^\/]+)', ['id'])->do(function($id) {
    return "Hi Member {$id}!";
});
```

If capture groups are not named, then the variable's name will not determine the placement of the value. The order of the arguments will determine the placement of the values.  This means the following is the same as the above.

```php
tr_route()->get()->match('profile/([^\/]+)')->do(function($arg) {
    return "Hi Member {$arg}!";
});
```

### Multiple Variables

You can use as many variables as you like, but they must all have a unique name.

```php
tr_route()
    ->get()
    ->match('profile/([^\/]+)/address/([^\/]+)', ['profile_id', 'address_id'])
    ->do(function($profile_id, $address_id) {
        return "Hi Member {$profile_id} with address {$address_id}!";
    });
```

### Sending Vars to Controllers

Any time a route variable is set, its value can be sent to the controller by setting a controller argument to the same name as the path variable.

For the GET request to `https://example.com/profile/1` you might have the route:

```php
tr_route()->get()->match('profile/([^\/]+)', ['id'])->do('profile@Member');
```

TypeRocket makes mapping the variables easy by injecting them right into the controller when requested. Again, the argument must have the same name as the path variable. 

```php
namespace App\Controllers;

use TypeRocket\Controllers\Controller;

class MemberController extends Controller
{
    public function profile( $id ) {
        return "Hi Member {$id}!";
    }
}
```

## Quick Routes

You can quickly add routes using the `on()` method. This method takes two arguments: match and controller.

- **Match**: A string value but all `*` chars will be replaced with the capture group `([^\/]+)`.
- **Controller**: the same value you would use for the `do()` method.

```php
tr_route()->get()->on('hi/*/my/*', function($arg, $arg2) {  
    return 'Hi, ' . $arg . ' ' . $arg2;  
});
``` 

## Securing Routes

To require the WordPress `read` capability on every TypeRocket HTTP route, add `AuthRead` to the existing `http` group in `app/Http/Kernel.php`. Keep `VerifyNonce` and any other middleware your app already uses in the group.

```php
// ...

class Kernel extends \TypeRocket\Http\HttpKernel
{
    protected $middleware = [
        'hooks' => [],
        'http' =>
            [
                \TypeRocket\Http\Middleware\AuthRead::class,
                \App\Http\Middleware\VerifyNonce::class
            ],
        'post' => [ \TypeRocket\Http\Middleware\CanEditPosts::class ],
        // ...
    ];
}
```

For a single route, attach `\TypeRocket\Http\Middleware\AuthRead::class` with `middleware()` when you register that route. Use a [policy](/docs/v7/policies/) for access checks on a specific record or action.

## Middleware

You can set the middleware for a route using the middleware group name. For example, this a route with the group of `post` will run all the middleware in that group. The `post` group contains `CanEditPosts`.

```php
tr_route()
    ->put()
    ->middleware('post')
    ->match('my-api/post/([0-9]+)', ['id'])
    ->do('update@Post');
```

Pass a group name or a middleware class name. You can also pass an array containing group names and middleware classes. See [Register Middleware](/docs/v7/middleware/#section-register-middleware) to define a group.

## Route File Extension Spoofing

You may want to create a sitemap for your site where the URL path is `/seo/sitemap.xml`. To achieve this, you need to use `noTrailingSlash()` the method o your route definition.

### Sitemap Example

In your `routes/public.php` file:

```php
tr_route()
    ->get()
    ->noTrailingSlash()
    ->match('seo/sitemap.xml')
    ->do('index@Sitemap');
```

This will point all traffic from `/seo/sitemap.xml` to the custom controller `Sitemap`. Here is what the controller might look like:

```php
<?php
namespace App\Controllers;

use TypeRocket\Controllers\Controller;

class SitemapController extends Controller
{
    public function index()
    {
        $pages = (new \WP_Query([
            'post_type' => ['page', 'post'],
            'posts_per_page' => -1,
            'post_status' => 'publish'
        ]))->get_posts();

        tr_response()->send('xml');

        return tr_view('sitemap.index', compact('pages'));
    }
}
```

## Named Routes

At times you will want to access your routes to generate URLs or for other purposes. Naming a route makes it easy to lookup after it has been registered.

To name a route, use the `name()` method.

```php
// Register named route
tr_route()
    ->get()
    ->match('/user/([^\/]+)/job/([^\/]+)', ['user_id', 'job_id'])
    ->name('users.jobs');
```

Once a route is named, you can look it up from the DI Container.

```php
// Lookup route
$route = tr_route_url('users.jobs');
```

Or, you can generate a URL using the `match` keys.

```php
// Generate URL from route
$get_with_site_url = false;

$url = tr_route_url('users.jobs', [
    'user_id' => 1,
    'job_id' => 24
], $get_with_site_url);
```

### Forms

You can also access named routes on a `Form`. A `Form` will use `Model` data to map values into the `<form action="url_here">` element. Or, you can provide your values to override the model's data.

```php
// Using model data
tr_form('\App\Models\UserJob', 1)
    ->useRoute('users.jobs');
```

```php
// Using your own values
$values = [
    'user_id' => 1,
    'job_id' => 24
];

tr_form('\App\Models\UserJob', 1)
    ->useRoute('users.jobs', $values);
```

## Routes For Plugins & Themes

Register a route from a plugin or theme on the [`typerocket_routes` action](/docs/v7/wordpress-hooks/#section-actions-typerocketroutes). For example, a plugin can add a sitemap route.

```php
add_action('typerocket_routes', function() {
    tr_route()
        ->get()
        ->noTrailingSlash()
        ->match('seo/sitemap.xml')
        ->do([\MyPlugin\Controllers\SitemapController::class, 'index']);
});
```

## Route Templates

You can also use routes for your theme templates. This means you will no longer need to make WP templates. You can replace them with MVC completely.

Template routes use a separate registration API. You can read about [route templates here](/docs/v7/route-templates/).