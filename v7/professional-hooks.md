Title: Pro Hooks
Description: WordPress actions and filters provided by TypeRocket Pro, with callback arguments, timing, and return values.

---

!!

## About Pro Hooks

Use these hooks from a plugin or theme on a site running TypeRocket Pro. Hooks for an extension run when that extension is enabled and reaches the operation described below. Register callbacks from your plugin or theme before TypeRocket loads its extensions. Some filters run as an extension is constructed, before `typerocket_loaded` fires.

Arguments are listed in callback order. Set the fourth argument to `add_action()` or `add_filter()` when your callback needs more than the first argument. A filter should return the original value when its change applies to a different page, table, or resource. See [WordPress Hooks](/docs/v7/wordpress-hooks/) for the Core reference.

## Theme Options

These hooks run in the [Theme Options extension](/docs/v7/extension-theme-options/).

### typerocket_theme_options_name

Changes the option key that holds the Theme Options form group. It runs during Theme Options setup on `typerocket_loaded`, before the extension registers its admin page. If you change the key on an existing site, move the saved options to that key as well.

**Arguments** `$name`, the option key. The default is `tr_theme_options`.

**Return** The option key as a string.

### typerocket_theme_options_controller

Selects the callback for the Theme Options page. It runs when the admin page is displayed, before the extension calls its controller.

**Arguments** `$controller`, the current callable. It defaults to the extension’s `controller()` method.

**Return** A callable that accepts the `TypeRocket\Pro\Extensions\ThemeOptions` instance and returns a `TypeRocket\Template\View` or a template file path.

### typerocket_theme_options_view

Changes the view built by the default Theme Options controller. It runs after that controller has created the view and passed it the options form.

**Arguments** `$view`, the `TypeRocket\Template\View` for the page.

**Return** The view to render or the path of a readable template file.

## SEO

These hooks run in the [SEO extension](/docs/v7/extension-seo/). The extension sets up its meta box and front-end output when neither `WPSEO_VERSION` nor `AIOSEOP_VERSION` is defined.

### typerocket_ext_seo_post_types

Sets the initial post type selection as the SEO extension is constructed, before `typerocket_loaded`.

**Arguments** `$postTypes`, the configured array of post type slugs or `null`.

**Return** An array of post type slugs or `null` to keep the public-post-type default in the next stage.

### typerocket_seo_post_types

Adjusts the selection during SEO meta box setup. It runs after `typerocket_ext_seo_post_types` and before the extension adds the box to WordPress’s editor.

**Arguments** `$postTypes`, the list passed into the meta box setup or `null`.

**Return** An array of post type slugs. Use `[]` to select no post types, or `null` to let the extension select public post types.

### typerocket_seo_fields

Adds fields to the General tab of the SEO meta box. It runs after the page title and description fields are rendered.

**Arguments** `$form`, the TypeRocket form grouped under `seo.meta`. Echo your fields using this form.

### typerocket_seo_meta

Adjusts the SEO data used by the front-end metadata renderer. It runs when WordPress builds the document title, after the extension reads the current post’s `seo.meta` value.

**Arguments** `$meta`, the saved metadata. It may be empty when the post has no SEO settings.

**Return** The metadata array, preserving keys such as `basic`, `og`, `tw`, `robots`, and `advanced` that your page uses. Pass through the original empty value when leaving the SEO output alone.

### typerocket_seo_url

Changes the URL used for the Open Graph `og:url` tag. It runs after `typerocket_seo_meta` in the same document title callback. The canonical tag is configured separately through the `advanced.canonical` SEO field.

**Arguments** `$url`, the current permalink or `false` if WordPress could not resolve it.

**Return** A URL string, or pass through the original value when leaving it unchanged.

### typerocket_seo_head

Outputs extra metadata in `wp_head`. It runs before the extension prints its own meta tags on a request with populated `basic` SEO data.

**Arguments** `$seo`, the `TypeRocket\Pro\Extensions\Seo\MetaData` instance. Its public properties include `$seo->meta`, `$seo->url`, and `$seo->itemId`.

## Admin Tables

These hooks run in [TypeRocket tables](/docs/v7/tables/). They can fire for multiple tables on the same request. Scope callbacks to the table or model you own.

### typerocket_table_init

Configures a table during construction. It runs after the table has resolved its model or entered data-only mode and applied its row limit.

**Arguments** `$table`, the `TypeRocket\Pro\Elements\Table` instance.

### typerocket_table_model

Adds query conditions to a model-backed table. It runs during rendering, after the table applies its search and ordering and before it fetches paginated results.

**Arguments** `$model`, the TypeRocket model used for the query, and `$table`, the table being rendered.

### typerocket_table_search

Adds controls to a table’s search form. It runs while rendering the form, after any table-specific search form callback and before the built-in search inputs.

**Arguments** `$table`, the table being rendered, and `$searchColumns`, the search columns keyed by column name.

### typerocket_table_row_actions

Changes the action links displayed in a table cell. For a model-backed row, it runs after the configured column actions have been built. A data-only row starts with an empty list of links.

**Arguments** `($links, $record, $table, $column, $routeArgs)`. `$links` is the array of link markup. `$record` is the row’s model, or a `TypeRocket\Pro\Elements\TableRow` for data-only rows. `$table` is the table. `$column` is the column configuration, and `$routeArgs` contains the URL arguments supplied by the table, if any.

**Return** An array of rendered action links. The table joins them with separators.

## Page Builder Plus

These hooks belong to the [Page Builder Plus extension](/docs/v7/extension-page-builder-plus/).

### typerocket_page_builder_plus_capability

Sets the capability used when the extension registers the Blocks and Builder Revisions admin pages. It runs during extension construction, before `typerocket_loaded`.

**Arguments** `$capability`, which starts as `null`.

**Return** A WordPress capability name as a string, or `null` to use the pages’ default capability.

### typerocket_ext_page_builder_plus_blocks_table

Configures the Blocks admin table. It runs after the extension creates the table and sets its columns, immediately before the table renders.

**Arguments** `$table`, the Pro `Table` instance, and `$blockModel`, the `TypeRocket\Pro\Extensions\PageBuilderPlus\Models\Block` model used by the table.

### typerocket_page_builder_plus_block_component_content

Changes the fields in the reusable Block component’s Content tab. It runs after the component builds its default fields and before it adds the Content tab.

**Arguments** `($content, $form, $tabs, $component)`. `$content` contains the fields. `$form` is the component’s TypeRocket form. `$tabs` is the `TypeRocket\Elements\Tabs` instance. `$component` is the reusable Block component.

**Return** An array of fields or other items to render in the Content tab.

### typerocket_page_builder_plus_block_component_tabs

Adds tabs to the reusable Block component. It runs after the Content tab is registered and before TypeRocket renders the tabs.

**Arguments** `($tabs, $form, $component)`, the tabs, component form, and reusable Block component.

### typerocket_page_builder_plus_block_component_render_data

Changes the variables passed to the reusable Block component’s front-end view. It runs after the component combines its field data and rendering context and before it renders `builder.block`.

**Arguments** `$viewData`, the full view data array. Its `data` key contains the component fields and the Block model used to load the selected block.

**Return** The view data array, with the keys that the view uses.

### typerocket_page_builder_plus_block_visual_info

Adds rendering information to the components inside a reusable Block. It runs after the selected block is loaded and immediately before its components are rendered.

**Arguments** `$info`, the additional rendering information, which starts as an empty array, and `$context`, an array with `first_item`, `item_id`, `model`, `nested`, and `data`.

**Return** The additional information array to pass to the nested components.

### typerocket_page_builder_plus_revision_restore

Reports the outcome of a revision restore or handles a custom restore target. It runs after TypeRocket saves a revision of the current contents and attempts the built-in restore for supported post or block models. The result controls the success or failure message that follows.

**Arguments** `($restored, $revision, $newRevisionResult)`. `$restored` is the write result so far, which can be a boolean or a post meta ID. `$revision` is the selected `BuilderRevision` model. `$newRevisionResult` is the successful save result returned by `BuilderRevision::newRevision()`.

**Return** A boolean. Return `true` when the restore has succeeded. The controller checks for boolean `true`, so a newly inserted meta ID needs to be treated explicitly if your callback handles that case.

The restore also uses the shared `typerocket_ext_builder_post_types` filter. The [Core Page Builder](/docs/v7/extension-page-builder/#section-post-types) calls it during setup with post type slugs such as `page`. Page Builder Plus calls it during restore with model class names such as `App\Models\Page`. Keep the return array in the shape received for that call.

## Rapid Pages

These hooks run in the [Rapid Pages extension](/docs/v7/extension-rapid-pages/).

### typerocket_ext_rapid_pages_ignore

Changes the exclusions checked before Rapid Pages decides whether to cache an HTTP 200 page. It runs in the page’s shutdown callback, before the path, template, and post ID are checked.

**Arguments** `$ignore`, the exclusions array from `rapid.ignore`. It can contain `paths`, `templates`, and `post_ids`.

**Return** The exclusions array. Use template basenames, post IDs, and regular expression patterns for the request path. Path patterns are matched against the path with leading and trailing slashes trimmed. Supply the pattern without delimiters.

```php
add_filter('typerocket_ext_rapid_pages_ignore', static function (array $ignore): array {
    $ignore['paths'][] = 'events/preview(?:/.*)?';

    return $ignore;
});
```

### typerocket_ext_rapid_pages_can_cache

Changes the final cache decision. It runs after Rapid Pages checks `WP_CACHE` and the exclusion lists. A false decision sends the URL through the cache removal path.

**Arguments** `$canCache`, the current cache decision.

**Return** A boolean. Return `false` to prevent caching for the current request or return the existing decision to preserve the configured rules.

### typerocket_ext_rapid_pages_content

Changes the HTML fetched for a new cache file. It runs after Rapid Pages fetches the page and before it attempts to write the file. An HTTP 200 response with a non-empty body is still required, and Rapid Pages honors the response’s cache opt-out.

**Arguments** `$content`, the fetched HTML or `null`, and `$response`, the `TypeRocket\Pro\Utility\CurlResponse` for that fetch.

**Return** The HTML string to cache, or `null` to skip writing the file.

### Rapid Pages cache actions

- `typerocket_ext_rapid_pages_after_create` runs after a create attempt. It receives `($created, $response)`, a boolean write result and the `CurlResponse` or `null`. If a file already exists, the action can receive `false` and `null` without a new fetch.
- `typerocket_ext_rapid_pages_after_remove` runs after Rapid Pages asks the drive to delete a single cache file. It receives `($deleted, $url)`, the drive’s boolean result and the page URL.
- `typerocket_ext_rapid_pages_after_flush` runs after Rapid Pages attempts to remove the whole cache directory. It receives `($deleted, $path)`, the removal result when available and the full directory path. Check for `true` before taking an action that depends on a successful flush.

## Mailgun

These filters run when the [Pro Mailgun driver](/docs/v7/mail-mailgun/) is selected for a send.

### typerocket_mail_driver_mailgun_options

Adjusts the Mailgun configuration before the driver uses it. It runs when the driver first loads options from `mail.drivers.mailgun`. The driver reuses a non-empty result on subsequent sends.

**Arguments** `$options`, the Mailgun settings array.

**Return** The Mailgun settings array, keeping the configured domain, API key, and other options the driver needs.

### typerocket_mail_driver_mailgun_message_body

Changes the Mailgun API fields for a message after the driver assembles the message and headers, before it encodes them as multipart form data.

**Arguments** `$body`, the Mailgun API field map. This includes fields such as `subject`, `html` or `text`, and headers prefixed with `h:` when present.

**Return** The body array with scalar values or lists of values for repeated API fields.

### typerocket_mail_driver_mailgun_attachments

Changes which attachments the driver includes. It runs just before the driver reads the files and builds the attachment parts.

**Arguments** `$attachments`, the array of attachment paths.

**Return** An array of readable local file paths, or an empty array to send without attachments.

## Logging

These filters apply when the corresponding [Pro log driver](/docs/v7/log/) is in use.

### typerocket_log_file

Changes the destination of an individual log write. It runs after the file logger computes the filename and formats the message, just before it appends the line.

**Arguments** `($file, $folder, $message, $options)`. `$file` is the computed file path, `$folder` is the configured directory, `$message` is the formatted line, and `$options` contains the filename settings such as `daily` and `joined`.

**Return** The file path the logger should append to.

### typerocket_log_cli

Changes the formatted message before the CLI logger decides whether to print it and applies terminal colors.

**Arguments** `$message`, the formatted line, and `$type`, the log level such as `warning`.

**Return** The message string, or an empty string to suppress the line.

## Editor and Dev Tools

### typerocket_ext_gutenberg_post_types

Sets the editor preference as the Pro Gutenberg Remover extension is constructed, before `typerocket_loaded`.

**Arguments** `$postTypes`, which starts as `true`.

**Return** `true` to leave WordPress’s editor selection alone, `false` to disable the block editor for all post types, or an array of post type slugs that may keep the block editor when WordPress has enabled it.

### typerocket_dev_migration_folders

Changes which migration folders appear in the [Dev Tools](/docs/v7/extension-dev-tools/) Migrations tab. It runs as the tab renders, before Dev Tools lists migration files and reads their run dates.

**Arguments** `$folders`, an array keyed by the WordPress option name that stores each set’s migration history. Each value is a migration directory path.

**Return** The option-name-to-directory map to display.

### Dev Tools toolbar actions

- `typerocket_dev_tools_nav_bar` runs inside the Dev Tools toolbar’s navigation row after its built-in controls. Echo extra toolbar markup here.
- `typerocket_dev_tools_nav_bar_details` runs just after the navigation row. Echo supplemental panel markup here.

Neither action receives arguments. Both run only on requests where Dev Tools renders its debug toolbar.
