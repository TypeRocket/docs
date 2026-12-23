Title: Route Templates
Description: Send WordPress template requests to TypeRocket controllers and keep application code outside the active theme.

---

## Getting Started

Use template routing to move the logic for a public page into a TypeRocket controller. The controller prepares the data and returns a view owned by your application. WordPress still resolves the URL, builds its main query, and determines the template hierarchy for the request.

Choose the entry point that fits your installation.

- **A Composer Core application.** Enable template bypass routing when the application owns the public response. A controller and view can replace individual theme entry files such as `single-person.php`, `archive-person.php`, and `taxonomy-department.php`. You can keep controllers, routes, and views in the TypeRocket project even when the active theme changes.
- **A theme installation or a site using the TypeRocket plugin ZIP.** If the theme or another plugin already owns the page template, keep the existing file and call the TypeRocket controller from inside it. This is also useful when a tool expects to find a physical template file. See [Keep a Theme Template](#section-keep-a-theme-template).

## About Route Templates

When WordPress resolves a request, it looks for candidates such as `single-person-morgan.php`, `single-person.php`, and `single.php`. A template route matches one of those names without the `.php` extension. For a custom post type or taxonomy, use its registered ID even when the public rewrite slug differs. A template route does not create a URL or enable a post type archive. [WordPress template hierarchy](https://developer.wordpress.org/themes/templates/template-hierarchy/)

TypeRocket supplies an internal template for the first registered route in that candidate list. The controller runs if WordPress includes that template. A plugin can still select a different final template, and an unmatched request uses the normal WordPress fallback. Within a hierarchy, a matching route can take precedence over an existing theme file, including a more specific file. [WordPress template inclusion filter](https://developer.wordpress.org/reference/hooks/template_include/)

Keep a valid active theme. A standalone classic theme still needs its base `index.php`, and a block theme still needs its required templates. You can omit the specific entry files handled by your routes. Keep any header, footer, or other template parts that your views still call. [WordPress theme structure](https://developer.wordpress.org/themes/core-concepts/theme-structure/)

## Enabling

Template bypass routing is available in Core 7.0.3 and later. Add `TypeRocket\Services\TemplateRouter` to the existing `services` array in your application's `config/app.php`.

```php
'services' => [
    // Keep your existing service entries.
    \TypeRocket\Services\TemplateRouter::class,
],
```

TypeRocket routing must remain enabled. It is enabled by default. Check `TYPEROCKET_ROUTES` if your application disables routes in its bootstrap. Pro applications can continue to use the old `TypeRocket\Pro\Services\TemplateRouter` class name as an alias while Pro is installed. Use the Core name for a Core-only application.

## Basic Example

Use `routes/public.php` when you want to register a specific template route yourself. This example handles the existing archive for the post type with ID `person`. WordPress needs `has_archive` enabled for the archive to exist.

```php
<?php

use App\Controllers\PersonTemplateController;

tr_route_template()->on('archive-person', [PersonTemplateController::class, 'archive']);
```

`tr_route_template()->on()` accepts the hierarchy name and the handler. The handler can be a controller action or a callback that returns a response. For an ordinary WordPress page with the slug `team`, use `page-team`. Use `front-page` when WordPress selects its separate front-page hierarchy.

### Variations

You can register a route for a specific record or term. For example, `single-person-morgan` matches the Person post with the slug `morgan`. The same convention applies to `taxonomy-department-design` for the Design term. When you want a controller for all public single posts and archives for a resource, use the registration method below instead of listing the hierarchy names.

## Register Routes with a Post Type or Taxonomy

Call `enableTemplateBypassRouting()` where you register the resource. The service must be enabled. TypeRocket derives the template names from the final WordPress resource IDs and uses the resource's singular name to find its controller.

```php
<?php
// wordpress/wp-content/mu-plugins/team-content.php in a root install

add_action('typerocket_loaded', static function () {
    $team = tr_post_type('Person', 'Team', [
        'has_archive' => 'team',
        'rewrite' => ['slug' => 'team', 'with_front' => false],
    ], 'person')->enableTemplateBypassRouting();

    tr_taxonomy('Department', 'Departments', [
        'rewrite' => ['slug' => 'departments', 'with_front' => false],
    ], 'department')->apply($team)->enableTemplateBypassRouting();
});
```

In a [Composer root or MU install](/docs/v7/install-via-composer/), place this callback in your application's WordPress bootstrap or a project-owned must-use plugin loaded before `typerocket_loaded`. The file above only registers the content. Place the controllers in the configured TypeRocket `app/Controllers` and views in `resources/views`. Keep any manually registered template routes in `routes/public.php` or register them on `typerocket_routes`. These places belong to your application and stay available when you switch themes. [TypeRocket startup hooks](/docs/v7/wordpress-hooks/#section-actions-typerocketloaded) · [WordPress must-use plugins](https://developer.wordpress.org/advanced-administration/plugins/mu-plugins/)

### Create the Template Controllers and Views

With the default `App` namespace, the example looks first for `PersonTemplateController` and `DepartmentTemplateController` in `app/Controllers`. The dedicated classes keep public rendering separate from the resource controllers that handle saves. When no dedicated class exists, TypeRocket looks at the configured resource controller or its usual name, such as `PersonController`.

For post types, `single()` serves individual posts and `archive()` serves an enabled archive. For a taxonomy, `archive()` serves each public term. Only public methods that exist are used. When a controller or action is absent, WordPress renders that request normally.

The controller below wraps the posts from WordPress's main query with `buildPosts()` and returns a TypeRocket view.

```php
<?php
// app/Controllers/PersonTemplateController.php

namespace App\Controllers;

use TypeRocket\Controllers\TemplateController;

class PersonTemplateController extends TemplateController
{
    public function single()
    {
        $member = $this->buildPosts()?->first();

        if (!$member) {
            tr_response()->abort(404);
        }

        return tr_view('team.single', ['member' => $member]);
    }

    public function archive()
    {
        return tr_view('team.index', [
            'heading' => 'Team',
            'members' => $this->buildPosts() ?? [],
        ]);
    }
}
```

The taxonomy controller can return the same list view. WordPress has already limited the main query to the term being viewed.

```php
<?php
// app/Controllers/DepartmentTemplateController.php

namespace App\Controllers;

use TypeRocket\Controllers\TemplateController;

class DepartmentTemplateController extends TemplateController
{
    public function archive()
    {
        return tr_view('team.index', [
            'heading' => single_term_title('', false),
            'members' => $this->buildPosts() ?? [],
        ]);
    }
}
```

These two views live in your TypeRocket application. This example uses a classic theme's header and footer. Your application can also supply its own page layout. [TypeRocket Views](/docs/v7/views/)

```php
<?php
// resources/views/team/index.php

get_header();
?>
<main>
    <h1><?php echo esc_html($heading); ?></h1>
    <ul>
        <?php foreach ($members as $member) : ?>
            <?php $post = $member->wpPost(); ?>
            <li>
                <a href="<?php echo esc_url(get_permalink($post)); ?>">
                    <?php echo esc_html(get_the_title($post)); ?>
                </a>
            </li>
        <?php endforeach; ?>
    </ul>
</main>
<?php get_footer(); ?>
```

```php
<?php
// resources/views/team/single.php

get_header();
?>
<main>
    <h1><?php echo esc_html(get_the_title($member->wpPost())); ?></h1>
</main>
<?php get_footer(); ?>
```

After adding the resources or changing rewrite settings, save WordPress permalinks once. Publish a Person, assign a Department, and visit the person permalink, the Team archive, and the Department term link.

### Override a Handler

Pass an optional map to `enableTemplateBypassRouting()` to override one action while keeping the convention for the others.

```php
$team->enableTemplateBypassRouting([
    'archive' => [\App\Controllers\TeamController::class, 'index'],
]);
```

Use `single` and `archive` for post types, and `archive` for taxonomies. Set an override to `null` to leave that request to WordPress. Use `setTemplateRoutes($single, $archive)` or `setTemplateRoute($handler)` when you want to provide every handler explicitly. You can configure the routes before or after WordPress registers the resource. With the router service disabled, the resource still registers with WordPress.

## Keep a Theme Template

Keep your physical PHP template when your theme, plugin, or workflow depends on it. Call `tr_template_router()` from the file WordPress selects and let the controller render its view. This path works with the `TemplateRouter` service disabled.

```php
<?php
// single-person.php in the active theme

tr_template_router([\App\Controllers\PersonTemplateController::class, 'single']);
```

Place the call before the file outputs markup. The view can load the theme's header and footer or use its own layout. Use one entry point per request. If a bypass route handles that request, WordPress may never include your physical template. The existing `setTemplates()` methods still accept physical paths. See [Theme Templating](/docs/v7/theme-templating/) and [Plugin Install](/docs/v7/install-via-plugin/) for the theme and plugin layouts.

## Request Methods

`on()` sets the default handler for a manually registered route. Use `get()`, `post()`, `put()`, `patch()`, `delete()`, or `options()` to specify a different handler for a particular HTTP method. For example, give a form submission its own `post()` action while `on()` handles viewing the page.

## Middleware

The TypeRocket HTTP middleware stack still applies. Add `middleware()` to a manual template route when it needs route-specific middleware. This example requires a signed-in user with the WordPress `read` capability.

```php
<?php

use App\Controllers\PersonTemplateController;
use TypeRocket\Http\Middleware\AuthRead;

tr_route_template()
    ->on('single-person', [PersonTemplateController::class, 'single'])
    ->middleware([AuthRead::class]);
```

The post type and taxonomy registration methods set the default handler. Use `routes/public.php` when you need method overrides or middleware on a specific route.

## Compatibility and Troubleshooting

- **WordPress returns a 404.** Confirm the post or term is public, the post type archive is enabled, and WordPress has current rewrite rules. A template route handles rendering after WordPress resolves the request.
- **WordPress uses the theme template.** Confirm the service is enabled, the template name uses the resource ID, and the controller implements the public action. Check whether another plugin selects the final path. Leave `forceRouteTemplates()` off when you rely on ordinary theme fallback. That advanced setting suppresses native template candidates for hierarchy types with registered routes.
- **A plugin expects a physical template.** Plugins that detect registered resources still see their WordPress registrations. If a plugin scans the theme directory or needs a selectable template or Site Editor template, use the physical entry point when applicable.
- **You are upgrading from Pro.** Current Pro releases using the aliases require Core 7.0.3 or later. Both `tr_route_template()` and `tr_template_router()` are defined by Core, and the old Pro class names remain available with Pro installed.
