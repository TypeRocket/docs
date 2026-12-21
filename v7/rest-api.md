Title: REST API
Description: The TypeRocket REST API

---

## TypeRocket REST API

If an integration already uses the WordPress REST API, register the endpoint there so it fits the client’s existing namespace and request conventions. [Adding custom WordPress REST endpoints](https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/)

TypeRocket’s REST API is useful when the browser is working with a resource in your TypeRocket application. For example, a book editor can use its TypeRocket form to submit an update over AJAX. The API dispatches that request to the book controller, where your application can keep its validation and save logic. TypeRocket uses this URL structure:

```
/tr-api/rest/{resource_id}/{item_id}
```

Call `useRest()` when you want a TypeRocket form to submit to that API. The example below points a new book form at the API’s create action.

```php
tr_form('book', 'create')->useRest();
```

These requests go through the same TypeRocket HTTP kernel as your application routes. Use its middleware for checks shared by a group of requests, and apply resource-specific policies in the controller. [TypeRocket REST API middleware](/docs/v7/middleware/#section-typerocket-rest-api-middleware)

The request method selects the controller action:

- GET without an item ID calls `indexRest()`.
- GET with an item ID calls `showRest()`.
- POST calls `create()`.
- PUT calls `update()`.
- DELETE calls `destroy()`.

The controller for the resource supplies the actions you want to expose.

## Register Resources

By default, TypeRocket registers its custom post types and taxonomies and the default `post` and `page` post types to the REST API automatically. However, if you have custom post types or taxonomies registered outside of TypeRocket and you want to use the REST API, you register those resources.

Use `Registry::addPostTypeResource()` for a post type and `Registry::addTaxonomyResource()` for a taxonomy.

### Post Types

To register a post type use the `Registry::addPostTypeResource()` method.

```php
\TypeRocket\Register\Registry::addPostTypeResource('book', [
	'singular' => 'book',
	'plural' => 'books',
	'controller' => '\App\Controllers\BookController',
]);
```

### Taxonomies

To register a taxonomy use the `Registry::addTaxonomyResource()` method.

```php
\TypeRocket\Register\Registry::addTaxonomyResource('publisher', [
	'singular' => 'publisher',
	'plural' => 'publishers',
	'controller' => '\App\Controllers\PublisherController',
]);
```

### Custom Resources

If you want to access your custom resource using the TypeRocket REST API register is using the `Registry::addCustomResource()` method.

```php
\TypeRocket\Register\Registry::addCustomResource('test', [
	'controller' => '\App\Controllers\TestController',
]);
```

## Middleware

The kernel selects a resource-specific middleware group or a fallback based on the resource type. See [TypeRocket REST API Middleware](/docs/v7/middleware/#section-typerocket-rest-api-middleware) for the selection rules.