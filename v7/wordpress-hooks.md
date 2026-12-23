Title: WordPress Hooks
Description: Reference for common TypeRocket Core actions and filters, including when they run and what callbacks receive.

---

## About Hooks

Register TypeRocket hooks with WordPress’s `add_action()` or `add_filter()` from your plugin or theme before the hook runs. Actions let you respond to an event. WordPress ignores the return value of an action callback. Filters pass a value through callbacks, so return the new value or pass the original through when your callback has nothing to change.

The arguments below are listed in the order WordPress passes them. The fourth argument to `add_action()` and `add_filter()` is the number your callback accepts. Use it when your callback needs more than the first argument.

For app setup, start with [`typerocket_loaded`](#section-actions-typerocketloaded). For changes to values before a model write, use [`typerocket_model_provision_fields`](#section-filters-typerocketmodelprovisionfields). See [Pro Hooks](/docs/v7/professional-hooks/) for Professional extensions and [JavaScript Hooks](/docs/v7/javascript-hooks/) for browser callbacks.

To derive a post title, content, menu order, or excerpt after WordPress saves a post, use the [post type save callbacks](/docs/v7/post-types/#section-post-type-save-callbacks). These callbacks are configured on the TypeRocket post type and run on WordPress’s `save_post` action.

## Actions

### typerocket_before_load

Use this to prepare configuration or attach a filter that needs to run during startup. TypeRocket fires it during its priority-20 `after_setup_theme` callback, before it loads the runtime cache, services, extensions, and responders.

**Arguments** `$system`, the `TypeRocket\Core\System` instance.

### typerocket_loaded

Register post types, taxonomies, meta boxes, or other TypeRocket integrations here. It fires after the services, extensions, and responders are set up and before TypeRocket attaches its registry hooks. TypeRocket loads routes on this action at priority `11` when routing is enabled. The default priority `10` runs before that route setup.

**Arguments** `$system`, the `TypeRocket\Core\System` instance.

```php
add_action('typerocket_loaded', static function () {
    tr_post_type('Book', 'Books');
});
```

Register [`typerocket_services`](#section-filters-typerocketservices) and [`typerocket_extensions`](#section-filters-typerocketextensions) from your plugin or theme bootstrap, or on `typerocket_before_load`, so they are in place before the loaders run.

### typerocket_routes

Add routes from a plugin or theme. It fires once TypeRocket has registered its route collection and before it loads the application’s `routes/public.php`. It runs when TypeRocket routing is enabled.

**Arguments** None.

See [Routes for Plugins & Themes](/docs/v7/routes/#section-routes-for-plugins-themes) for a route example.

### typerocket_after_routes

Work with the route collection after the application’s `routes/public.php` has been loaded, if present, and before TypeRocket detects the current route. It runs when TypeRocket routing is enabled.

**Arguments** None.

### typerocket_post_type_register_{id} and typerocket_register_taxonomy_{id}

Change a specific TypeRocket registration just before TypeRocket calls WordPress’s `register_post_type()` or `register_taxonomy()`. Replace `{id}` with the actual post type or taxonomy ID. For example, use `typerocket_post_type_register_book` for a post type with the ID `book`.

**Arguments** The `TypeRocket\Register\PostType` or `TypeRocket\Register\Taxonomy` instance for that registration.

### typerocket_from

Add macros or configure a form after it has resolved its resource and model. It fires during construction of a [TypeRocket form](/docs/v7/forms/#section-macros). The hook name is spelled `typerocket_from`.

**Arguments** `$form`, the `TypeRocket\Elements\BaseForm` instance or an application subclass.

### typerocket_field

Set defaults for a field or inspect its configuration. It fires at the end of the field constructor, after the field’s settings have been applied and any scripts it needs have been enqueued.

**Arguments** `$field`, the `TypeRocket\Elements\Fields\Field` instance.

### typerocket_user_fields

Render extra fields in the WordPress user profile editor. It fires for your own profile and when you edit another user’s profile. Use the supplied form to render the fields.

**Arguments** `$form`, the TypeRocket form, then `$user`, the `WP_User` being edited.

```php
add_action('typerocket_user_fields', static function ($form) {
    echo $form->text('Job Title');
});
```

See [User Profile Fields](/docs/v7/user-profiles-with-custom-fields/) for reading these values in a template.

### typerocket_menu_fields

Render extra fields for a menu item in the WordPress menu editor. TypeRocket creates the form and binds it to the item before this action.

**Arguments** `$form`, the TypeRocket form, `$itemId`, the menu item ID, `$item`, the WordPress menu item, `$depth`, the item’s nesting depth, `$args`, the menu editor arguments, and `$containerId`, the generated ID of the field wrapper.

See [Menu Fields](/docs/v7/menu-fields/) for an example.

### typerocket_model

Configure a model as it is constructed. It fires after TypeRocket sets up the model’s database connection, query, table, and ID column, and before the model’s `init()` runs. Use an update or read hook when your callback needs a particular record.

**Arguments** `$model`, the `TypeRocket\Models\Model` instance.

### typerocket_controller_update

Observe an update in the built-in post, term, user, comment, or options controller. It fires after controller validation passes and before the controller checks the model’s update policy. For side effects that require an authorized update, use `typerocket_controller_after_update`.

**Arguments** `$controller`, the built-in controller instance, `$model`, the resource model, and `$user`, the `TypeRocket\Models\AuthUser` for the request.

### typerocket_controller_after_update

Respond after one of those built-in controllers checks the update policy, calls the model’s `update()`, and runs its save action. It fires before the controller sets its success message. A custom controller can choose when to dispatch its own actions.

**Arguments** `$controller`, the built-in controller instance, `$model`, the resource model, and `$user`, the `TypeRocket\Models\AuthUser` for the request.

### Model create, update, and delete actions

These run in the base model and the built-in post, term, user, and comment models. Use them for calls through those TypeRocket models. For writes that go directly through WordPress, use the corresponding WordPress hooks.

- `typerocket_model_create` receives `($model, $fields)` after the model provisions the fields and before the insert.
- `typerocket_model_after_create` receives `($model, $fields, $result)` after the create operation.
- `typerocket_model_update` receives `($model, $fields)` after the model provisions the fields and before the update.
- `typerocket_model_after_update` receives `($model, $fields, $result)` after the update. A post update that only writes metadata can pass `null` as the result.
- `typerocket_model_delete` receives `($model, $ids)` immediately before deletion.
- `typerocket_model_after_delete` receives `($model, $ids, $result)` after deletion. `WPUser::deleteAndReassign()` passes the reassignment target as its second argument to this action.

`$model` is the TypeRocket model, `$fields` is the fields array at that point in the operation, and `$ids` is the ID or collection of IDs involved in deletion, subject to the model’s API. Interpret `$result` according to the model and operation. For per-option writes, see the metadata and option hooks below.

### Metadata and option save actions

These fire once per changed key after a TypeRocket model calls the corresponding WordPress update function. For example, `typerocket_after_save_meta_post` fires after `update_post_meta()`. Use these to respond to a specific key. For deletion or confirmation of a successful write, use the corresponding WordPress metadata or option action.

- `typerocket_after_save_meta_post`
- `typerocket_after_save_meta_term`
- `typerocket_after_save_meta_user`
- `typerocket_after_save_meta_comment`
- `typerocket_after_save_meta_option`

**Arguments** `($id, $key, $value, $previousValue, $model)`. The option hook passes `null` for `$id`. `$value` is the value passed to WordPress, including WordPress slashing for metadata updates. `$previousValue` is the value TypeRocket read before updating the key. `$model` is the model writing it.

### typerocket_kernel

Configure the HTTP kernel before it runs the middleware. It fires from the `HttpKernel` constructor once the request, response, and handler are assigned. Use the kernel’s `middleware()` method to adjust a named group.

**Arguments** `$kernel`, the `TypeRocket\Http\HttpKernel` instance or its application subclass.

### typerocket_response_finish

Inspect or adjust the TypeRocket response at the start of `Response::finish()`, before it checks cancellation, sets the HTTP status, or sends the output.

**Arguments** `$response`, the active `TypeRocket\Http\Response` instance, and `$forceResponseArray`, the boolean flag requesting the TypeRocket response format.

## Filters

### typerocket_services

Add or remove service registrations from `config/app.php`. It runs during boot before TypeRocket resolves and registers the service classes.

**Arguments** `$services`, the configured list of service class names.

**Return** The list of service class names TypeRocket should register.

### typerocket_extensions

Add or remove extensions from `config/app.php`. It runs during boot after service registration and before TypeRocket resolves the extensions.

**Arguments** `$extensions`, the configured list of extension class names.

**Return** The list of extension class names TypeRocket should load.

### typerocket_middleware

Adjust the final compiled middleware stack for a TypeRocket request. It runs after the kernel combines the applicable route, handler, controller, and global groups and before the stack is constructed.

**Arguments** `$middleware`, the compiled array of middleware class names, and `$globalGroup`, `'hooks'` for a WordPress-hook request or `'http'` for a TypeRocket HTTP request.

**Return** An array of middleware class names. Preserve the order of existing entries when modifying the stack. The last class in the array wraps the earlier ones and runs first. Use [`typerocket_kernel`](#section-actions-typerocketkernel) to configure a named group before compilation. See [Middleware](/docs/v7/middleware/) for group setup.

### typerocket_controller_fields

Adjust the value returned by `Controller::getFields()` after it reads the TypeRocket request data. This can run for the whole submission or for a single requested field or group.

**Arguments** `$fields`, the result of the request data lookup, and `$controller`, the controller instance.

**Return** The adjusted value in the same shape expected by the caller. A callback written to change a fields array should pass other values through.

### typerocket_controller_on_validate_{type}

Add checks to a controller’s validation step. TypeRocket runs the filter before calling the controller’s matching validation method. The built-in WordPress controllers use `typerocket_controller_on_validate_save` for create and update requests.

**Arguments** `($valid, $controller, $args)`. `$valid` starts as `true`. `$args` is a single array of extra arguments passed to `onValidate()`. In the built-in save flow, that array contains the operation (`'create'` or `'update'`) and the resource model.

**Return** A boolean. `false` stops this validation step and skips the matching controller method. `true` lets the controller continue with its own validation.

### typerocket_model_provision_fields

Transform or validate the field values that will be written by a TypeRocket model. It runs at the end of `Model::provisionFields()`, after the model applies fillable fields, guards, static values, and formatters, and before the model’s write logic. Scope your callback to the models and fields you own, and preserve the model’s field restrictions when returning values.

**Arguments** `$fields`, the provisioned fields array, and `$model`, the TypeRocket model preparing the write.

**Return** The fields array to pass to the model’s write logic.

```php
add_filter('typerocket_model_provision_fields', static function (array $fields, $model): array {
    if ($model instanceof \TypeRocket\Models\WPPost && $model->getPostType() === 'book') {
        if (is_string($fields['isbn'] ?? null)) {
            $fields['isbn'] = trim($fields['isbn']);
        }
    }

    return $fields;
}, 10, 2);
```

For a scoped validation example that handles grouped and nested fields, see [Data Grid validation on save](/docs/v7/data-grid/#section-validate-on-save).

### typerocket_model_cast_fields

Adjust the values the model exposes after casting its properties. It runs in `Model::castProperties()` after the model casts each property and before its `afterCastProperties()` method. Use the provision filter for changes to the submitted values before a write.

**Arguments** `$properties`, the cast properties array, and `$model`, the TypeRocket model.

**Return** The properties array to assign to the model.

### typerocket_validator_map

Register a rule name or replace an existing rule by name. It runs when a TypeRocket Validator is constructed, before its rules are evaluated.

**Arguments** `$map`, the array of rule names mapped to validator class names.

**Return** The rule map. Map each rule name to a class that extends `TypeRocket\Utility\Validators\ValidatorRule`. Keep the existing entries you want available.

See [Custom Validation Rules](/docs/v7/validator/#section-custom-validation-rules) for a complete example.

### typerocket_field_html and typerocket_field_html_raw

Change the HTML produced by a TypeRocket field. `typerocket_field_html_raw` runs only when the field is rendered without the wrapper, before the final `typerocket_field_html` filter. `typerocket_field_html` receives the final markup for either rendering mode.

**Arguments** The final filter receives `($html, $field)`. The raw filter receives `($html, $field, $contextId)`. `$field` is the field instance and `$contextId` is its identifier for this form context.

**Return** An HTML string to render. Preserve the input’s name and field markup when adding surrounding content so the submitted form retains its field values.

### typerocket_repeater_item_controls

Adjust the controls on a Repeater item before TypeRocket applies the field’s visibility settings and builds the buttons.

**Arguments** `$controls`, the array keyed by control name, and `$repeater`, the `TypeRocket\Elements\Fields\Repeater` instance.

**Return** The controls array. For an existing control, keep its CSS classes and accessibility attributes when changing its options. Use the [Repeater field’s control methods](/docs/v7/field-repeater/#section-repeaters-controls) to control visibility for one field.

### typerocket_job_postpone_delay

Set how long an overlap replacement waits before it becomes eligible to run. The filter fires when a scheduled job implements `WithoutOverlapping`, another action of the same job class is running, and `willPostpone()` returns `true`.

**Arguments** `$delay`, the initial delay of `0` seconds, `$job`, the job instance, and `$actionId`, the current action ID.

**Return** A positive number of seconds for the replacement to wait, or `0` to use the existing schedule. [Postpone overlapping actions](/docs/v7/queues/#section-duplicate-jobs-and-overlapping-jobs-postpone-overlapping-actions)

### typerocket_search_field_result and typerocket_search_field_result_url

Change the display title or URL for a Search field result after TypeRocket resolves it. The title filter also applies when TypeRocket renders a previously selected item.

**Arguments** The title filter receives `($title, $value, $options, $error)`. The URL filter receives `($url, $value, $options, $error)`. `$value` depends on the lookup and may be a record object, a result array, or an ID. `$options` identifies the search source. `$error` is `true` if the lookup threw an exception. When a URL is unavailable, the URL argument can be empty or a WordPress error object.

**Return** For the title filter, the display string, which may include markup. For the URL filter, a URL string or `null` when there is no URL. See [Search URL Filter](/docs/v7/field-url/#section-url-search-url-filter) for an example.
