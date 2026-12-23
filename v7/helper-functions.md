Title: Helper Functions
Description: All of the TypeRocket Helper functions

---

## Check Debug

Check if debug mode is enabled.

```php
$bool = tr_debug();
```

## App Classes

```php
echo tr_app_class('Models\\Post');
// Output: App\Models\Post
```

## Media Library focal points

Use the attachment ID to get the image’s coordinates or its CSS position. The default is the center.

```php
$point = tr_focal_point($imageId);          // ['x' => 25, 'y' => 70]
$position = tr_object_position($imageId);   // '25% 70%'
```

See [Media Library Focal Points](/docs/v7/media-library-focal-points/) for the picker, theme examples, storage, and configuration.

## Video player - !!

**Pro only.** `tr_video($value, array $attributes = [])` returns the HTML for one [Video field](/docs/v7/field-types/#section-video). Pass the saved array from a post, a Repeater row, or a Matrix component. Echo the result where you want the player to appear.

```php
echo tr_video(tr_post_field('trailer'), [
    'class' => ['video', 'video-wide'],
    'aria-label' => 'Watch the product tour',
    'preload' => 'metadata',
    'muted' => true,
]);
```

Inspect the rendered player. By default, the `<video>` element includes `controls`, `playsinline`, and `preload="none"`. In the example above, `preload` changes to `metadata` and `muted` appears on the player.

The helper resolves the attachment IDs in `sources` and adds a `poster` attribute for a valid image ID in `poster`. The browser chooses a supported source. If no valid video attachment remains, `tr_video()` returns an empty string.

Supply attributes from your template. A string or list works for `class`. Use `true` for a boolean attribute or `false` or `null` to remove one. Event handler names beginning with `on` are ignored. For the default player in a post template, `echo tr_field(':tr_video:trailer');` is a shortcut.

## Data Grid CSV context

**Core.** Use `tr_data_grid_csv_context($name, $type, $settings)` to connect private CSV grids to a resource. Start with the grid’s full path. For `settings.groups.<key>.prices`, the model owns the top-level key `settings`. Register `settings` on `typerocket_loaded` so the context is available during rendering and saving.

```php
add_action('typerocket_loaded', static function () {
    tr_data_grid_csv_context('catalog_prices', 'post', [
        'post_type' => 'product',
        'fields' => ['settings'],
    ]);
});
```

Use `storeAsCsv()` on the grid in the bound form. A context is unnecessary for importing a CSV into an ordinary database-backed grid. See [private CSV storage](/docs/v7/data-grid/#section-store-a-grid-as-a-private-csv) for a complete save flow, access requirements, and revision settings.

## Site State Changed

Used to facilitate tasks like flushing rewrite rules for the registration
and de-registration of post types and taxonomies.

- `@param string|array $arg` - Single function name or array of function names

```php
$arg = 'flush_rewrite_rules';
tr_update_site_state($arg);
```

## Container

Gets an instance of the class instance from the DI container if there is one.

```php
$config = tr_container('TypeRocket\\Core\\Config');
```

