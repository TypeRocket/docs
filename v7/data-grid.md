Title: Data Grid
Description: Editable grids, Repeater forms, and private CSV storage.

---

## About Data Grid

The Data Grid field adds an editable spreadsheet-style table to a TypeRocket form. Use it for data such as inventory, price lists, or scorecards. The field is available in Core and works inside a Repeater.

## Create a Data Grid

For example, say you have an `inventory_item` post type and want editors to manage its stock in a meta box. Set up the meta box and use `tr_form()` to bind the grid to the post.

```php
$box = tr_meta_box('Inventory');
$box->addScreen('inventory_item');
$box->setCallback(function () {
    $form = tr_form();

    echo $form->dataGrid('Stock')->setColumns([
        'Item',
        ['title' => 'Quantity', 'type' => 'number'],
        ['title' => 'Unit Price', 'type' => 'money', 'currency' => 'USD'],
    ])->setHelp('Enter the quantity and unit price for each item.');
});
```

Open an inventory item in the WordPress admin, fill in a row, and save the post. The values are saved in the `stock` post meta key. See [Meta Box Registration](/docs/v7/meta-boxes/) to set up the box.

Use a string to start a text column or an array with `title`, `type`, and optional `currency`. An omitted type defaults to text. An omitted money currency defaults to USD. Without column definitions, a new grid starts with two blank columns and one blank body row. `setColumns()` supplies starting values for the first row of a new grid. Existing grids keep their saved headings and types. Seed body rows through the form's bound model.

Like other fields, `dataGrid($name, $attributes, $settings, $label)` accepts HTML attributes, field settings, and a label visibility flag. The name `Stock` produces the key `stock`. [Common field methods and groups](/docs/v7/fields/)

## Headers and controls

By default the first row shows column headers and the first column is an ordinary column. Use `setHeaderColumn()` to show row headers as well, or `setHeaderRow(false)` to use the first row for data. The A, B, C column coordinates and 1, 2, 3 row coordinates have separate visibility settings.

Pass these settings in the third argument to `dataGrid()` or use their corresponding methods. Each Boolean method takes an optional value that defaults to `true`.

- `setColumns($columns)` sets `columns`. Sets the initial first-row titles and column types. The default is two blank columns.
- `setHeaderRow()` sets `header_row`. Treats the first row as column headers. The default is `true`.
- `setHeaderColumn()` sets `header_column`. Treats the first column as row headers. The default is `false`.
- `setHeaderRowLocked()` sets `header_row_locked`. Pins the configured header row and makes its cells read-only. The default is `false`.
- `setHeaderRowReadOnly()` sets `header_row_read_only`. Makes the configured header row read-only and keeps it first. The default is `false`.
- `setHeaderColumnReadOnly()` sets `header_column_read_only`. Makes the configured header column read-only and keeps it first. The default is `false`.
- `setStructureLocked()` sets `structure_locked`. Fixes the grid's dimensions and order. Editable cells remain editable. The default is `false`.
- `setAllowAddRows()` sets `allow_add_rows`. Allows rows to be added. The default is `true`.
- `setAllowAddColumns()` sets `allow_add_columns`. Allows columns to be added. The default is `true`.
- `setAllowRemoveRows()` sets `allow_remove_rows`. Allows rows to be removed. The default is `true`.
- `setAllowRemoveColumns()` sets `allow_remove_columns`. Allows columns to be removed. The default is `true`.
- `setShowRowIndex()` sets `show_row_index`. Shows row numbers and their controls. The default is `true`.
- `setShowColumnIndex()` sets `show_column_index`. Shows column letters and their controls. The default is `true`.
- `setWrapTextEnabled()` sets `wrap_text_enabled`. Offers the **Wrap text** toggle. The grid starts unwrapped. The default is `true`.

Read-only headers render as static text and stay in the submitted grid value. Hiding an index also hides its drag handles, action menus, and insertion controls. The buttons below the grid can still add rows or columns you allow. To lock an entire field, pass `['readonly' => true]` as the attributes argument and keep its values in the submission. Pass `['disabled' => true]` to omit the field from submission.

### Fixed golf scorecard

Write the starting table to the bound post when your application initializes the scorecard. Passing `true` as the last argument to `add_post_meta()` leaves an existing scorecard in place.

```php
add_post_meta($postId, 'scorecard', [
    'columns' => ['Tee', '1', '2', '3'],
    'rows' => [
        ['Blue', '405', '392', '182'],
        ['White', '380', '367', '164'],
        ['Red', '345', '334', '145'],
    ],
    'column_types' => ['text', 'number', 'number', 'number'],
], true);
```

Render the field from that post in your meta box. The hole numbers and tee names stay fixed, and editors can still enter yardage.

```php
$form = tr_form();

echo $form->dataGrid('Scorecard')
    ->setHeaderColumn()
    ->setHeaderRowReadOnly()
    ->setHeaderColumnReadOnly()
    ->setStructureLocked()
    ->setShowRowIndex(false)
    ->setShowColumnIndex(false)
    ->setWrapTextEnabled(false)
    ->setAttribute('style', '--tr-data-grid-column-min-width: 3.5rem;')
    ->setHelp('Enter each hole’s distance in yards.');
```

## Edit a grid

- Use **Add row** or **Add column** below the table to append items. Use the plus button at an index divider to insert between items.
- Drag a row number or column letter to move it. Open the arrow menu beside the coordinate for move, insert, duplicate, or remove actions. With its button focused, press Enter, Space, or Down Arrow to open it. Use Tab to reach the controls, the arrow keys to move between action buttons, and Escape to close the menu.
- Choose **Duplicate** from a row or column menu to insert a copy immediately after the source in grid order. The copy includes editable cell values and, for a column, its type. In left-to-right layouts, the copy goes below a row or to the right of a column. The action is available where additions are allowed and the source is editable. If the copy crosses a read-only header, its new header cell starts blank.
- Change a column's type in its menu. Blank insertions start as Text. Choose Number or a currency under Money when the column needs typed values.
- Paste a range from a spreadsheet into an editable cell. The range starts at that cell. The grid expands where addition is allowed and skips read-only cells and values outside a fixed grid.
- Choose **Wrap text** to read longer values in place. Wrapping changes how that grid displays its single-line values and resets when the editor is reloaded.
- When a row or column is added, moved, or duplicated, the grid highlights its destination and announces the result. The error count below the add buttons includes invalid cells outside the visible area.

### Undo, redo, and history

The undo and redo buttons apply to changes in the row and column layout. Open **History** next to them to see a timeline of the grid's structure. Each entry is timestamped. Select **Restore point** beside an entry and confirm to return to the layout at that point.

Existing cells keep their current values. Restoring a removed row or column brings back the values it held when it was removed. Undoing a duplicate takes the copy out of the grid, and redoing or restoring it brings back the copy with any edits you made to it. If an undo or restore would discard edits, the grid keeps the current layout. Use your browser's typing undo for changes within a cell. Grid history is local to the open editor and starts fresh after reloading.

## Saved values

By default, a Data Grid saves as one field value. For a post-bound standalone field in the default storage mode, use its field key to read the array.

```php
$inventory = get_post_meta($postId, 'inventory', true);

// Example value:
// [
//     'columns' => ['Item', 'Quantity', 'Unit Price'],
//     'rows' => [['Pencils', '12', '2.50']],
//     'column_types' => ['text', 'number', 'money:USD'],
// ]
```

`columns` contains the first displayed row, including when `setHeaderRow(false)` displays that row as data. `rows` contains the following rows. Grids with only untyped text can omit `column_types`. Header settings come from the PHP field configuration. Groups and Repeaters nest this same value under their own keys.

### Number and money columns

Enter Number and Money values as plain decimals, such as `12`, `12.5`, or `-12.5`. Use a decimal point and leave out grouping separators and currency symbols. Empty typed cells are valid. Column headers can still contain text. Money shows a formatted currency amount in the editor and works with decimal strings so the exact amount can be saved. Server normalization pads to the currency's decimal precision and rejects extra decimal places. For example, USD `2.5` normalizes to `'2.50'`, and JPY accepts whole amounts.

The built-in currencies are USD, EUR, GBP, CAD, AUD, CHF, and JPY. To add another currency, use `typerocket_money_currencies` and specify the currency's decimal places.

```php
add_filter('typerocket_money_currencies', static function (array $currencies): array {
    $currencies['KWD'] = 3;

    return $currencies;
});
```

Use `typerocket_money_class` to return the class name of your own `TypeRocket\Utility\Money` subclass for PHP normalization and formatting. The editor formats currency with the browser's locale-aware formatter. For other fields, TypeRocket's validator includes `money` (USD) and `money:EUR` (explicit currency).

## Validate on save

The grid provides browser validation by default. Use the `data_grid` rule in your model or controller to validate a submitted grid on the server. Use `?data_grid` for a grid that may be omitted. An optional grid that is present as an array must still have a valid shape. Use `data_grid:data` or `?data_grid:data` when the first row is data.

The starter project's `config/fields.php` can opt in to validation and normalization of marked Data Grid submissions on TypeRocket model saves. This applies to marked TypeRocket form submissions, including typed grids and grids with heading or dimension restrictions. The setting defaults to `false`, including when the config file is absent. Save handlers that write directly to post meta can call the validator and normalizer explicitly.

```php
<?php

return [
    'data_grid' => [
        'validate_on_save' => true,
    ],
];
```

Use an explicit rule when your save handler must require a grid or apply trusted constraints of its own. The rule checks validity. `DataGridValues::normalize()` returns the array to save. Pass the same first-row mode and trusted constraints to normalization as you use for validation. For example, pair `data_grid:data` with `DataGridValues::normalize($value, false)`.

To supply trusted constraints independently of the form, use a `TypeRocket\Utility\Validators\DataGridValidator` with a constraints array. The array accepts `headings` and `rowHeadings` for protected labels, `rowLimit` and `columnLimit` for maximum sizes, `rowMinimum` and `columnMinimum` for minimum sizes, and `headerRow` and `structureLocked` for the layout mode. Row counts in these constraints refer to `rows`, the rows after the first displayed row. Validate `column_types` against your own rules if the application requires particular types.

### Save an optional grid in nested Repeaters

In a meta box for a `service_quote` post type, group the form under `settings`. Each group can have several entries, and each entry can have its own grid.

```php
$form = tr_form()->setGroup('settings');

$entries = $form->repeater('Entries')->setFields([
    $form->text('Label'),
    $form->dataGrid('Prices')->setColumns([
        'Service',
        ['title' => 'Amount', 'type' => 'money', 'currency' => 'USD'],
    ]),
]);

echo $form->repeater('Groups')->setFields([$entries]);
```

Register this filter in your application to validate and normalize those grids before the post model saves. The model in this example receives the full grouped fields array.

```php
use TypeRocket\Exceptions\ModelException;
use TypeRocket\Models\WPPost;
use TypeRocket\Utility\Arr;
use TypeRocket\Utility\DataGridValues;
use TypeRocket\Utility\Validator;

add_filter('typerocket_model_provision_fields', static function (array $fields, $model): array {
    if (!$model instanceof WPPost || $model->getPostType() !== 'service_quote') {
        return $fields;
    }

    $validator = Validator::new([
        'settings.groups.?.entries.?.prices' => '?data_grid',
    ], $fields)->validate(true);

    if ($validator->failed()) {
        throw new ModelException(implode(' ', $validator->getErrorFields()));
    }

    foreach ($validator->getPasses() as $key => $value) {
        [$path, $rule] = array_pad(explode(':', $key, 2), 2, null);

        if ($rule === 'data_grid' && is_array($value)) {
            $fields = Arr::set($path, $fields, DataGridValues::normalize($value));
        }
    }

    return $fields;
}, 10, 2);
```

Each `?` in the path walks the available Repeater row keys and allows an empty branch. The `?` in `?data_grid` allows a missing grid in an existing entry. Use paths relative to the actual model fields. If your model already receives just `settings`, start the rule path at `groups`. [TypeRocket Validator](/docs/v7/validator/)

Array-backed grids and nested Repeaters submit individual inputs. If a form's posted data is truncated, check PHP's `max_input_vars` against the total number of inputs on the form. [TypeRocket Field Types](/docs/v7/field-types/)

For the same form and model save flow with ordinary fields, see [Save a grouped, nested Repeater](/docs/v7/forms/#section-example-save-a-grouped-nested-repeater).

## Import CSV into a database-backed grid

Enable **Import CSV** on an ordinary Data Grid to fill its cells from a UTF-8 CSV or TSV file. Select the file, check the preview, and choose **Replace grid**. Saving the form sends the populated cells through the usual TypeRocket model save.

```php
echo $form->dataGrid('Inventory')
    ->setColumns(['Item', ['title' => 'Quantity', 'type' => 'number']])
    ->setCsvImportEnabled();
```

The import uses the site CSV size settings. Use `setCsvLimits()` to override the import's row and column limits. The usual `data_grid` validation rule applies to the submitted matrix when the application enables it. For larger imports, account for `max_input_vars` across the whole form because database-backed grids submit one input per cell.

## Store a grid as a private CSV

Use `storeAsCsv()` to keep a grid's cell values in a private, comma-delimited file. The field's saved value holds a file reference. A registered context connects the grid to the normal TypeRocket save flow for a WordPress resource or a custom table.

### Register a CSV context

Call `tr_data_grid_csv_context()` on `typerocket_loaded` in your plugin or theme. Its name identifies the context, and `fields` lists the top-level metadata keys, option names, or table columns it owns. A key can contain several grids in nested Repeaters. The helper enables the normal model save integration and authenticated downloads and revision previews.

- `post`. Use `post_type` to limit the context to a post type such as `inventory_item`. Omit it to allow any post type.
- `user`. Declare the user metadata keys in `fields`.
- `term`. Use `taxonomy` to limit the context to a taxonomy such as `category` or a custom taxonomy. Omit it to allow any taxonomy.
- `comment`. Declare the comment metadata keys in `fields`.
- `option`. Declare the option names in `fields`. The context name identifies the shared record for the current site. The default capability is `manage_options`.
- `model`. Pass the exact TypeRocket model class as `model`. List the table's text-backed columns in `fields`.

For posts, users, terms, and comments, TypeRocket checks the current user's WordPress permission to edit the bound record. An options context can declare a different `capability` for that option. Use distinct top-level field keys when two contexts can match the same record. On an options screen, `tr_form(\TypeRocket\Models\WPOption::class, 'update')` binds the form explicitly to the options model.

```php
add_action('typerocket_loaded', static function (): void {
    tr_data_grid_csv_context('profile_history', 'user', ['fields' => ['profile_history']]);
    tr_data_grid_csv_context('category_prices', 'term', [
        'taxonomy' => 'category',
        'fields' => ['price_settings'],
    ]);
    tr_data_grid_csv_context('site_prices', 'option', ['fields' => ['site_price_settings']]);
});
```

### Render the CSV grid inside nested Repeaters

Register the context and meta box on `typerocket_loaded` in the plugin that owns the post type. The field uses the post bound by `tr_form()` and the declared metadata key to find its context.

```php
add_action('typerocket_loaded', static function (): void {
    tr_data_grid_csv_context('inventory_post', 'post', [
        'post_type' => 'inventory_item',
        'fields' => ['inventory_settings'],
    ]);

    tr_meta_box('Inventory', 'inventory_item')->setCallback(static function (): void {
        $form = tr_form()->group('inventory_settings');
        $entries = $form->repeater('Entries')->setFields([
            $form->dataGrid('Stock')
                ->setColumns(['Item', ['title' => 'Quantity', 'type' => 'number']])
                ->storeAsCsv(),
        ]);

        echo $form->repeater('Groups')->setFields([$entries]);
    });
});
```

The grid lives at `inventory_settings.groups.<row>.entries.<row>.stock`. During the normal TypeRocket post save, the context verifies the grid's signed claim, publishes the CSV, and passes the locator to the model in the same field position. Model field guards still apply. If a grid is omitted from a surviving Repeater row, its file reference stays with that row.

A post grid needs a record ID. The WordPress Add New editor supplies one through its draft. In a custom create flow, assign the record an ID before rendering the CSV-backed edit form. `getValue()` on a bound CSV grid reads the parsed matrix. Post metadata holds the locator after the first CSV save.

`storeAsCsv('price-list.csv', 5)` sets the readable filename label and retains five previous versions. Both arguments are optional. Use `0` to disable saved revisions. Each CSV has a UUID in its filename that stays the same through edits and revisions. Add `->setCsvLimits(100, 30)` to override the site's import and storage dimensions for a field. Pass `null` on either axis to use the site default for that axis.

### Store a CSV on an options page

Use an options context for a site-wide grid. This example adds a **Site Prices** admin page and uses TypeRocket’s options REST controller to save the grid. The page and context both use the `manage_options` capability.

```php
add_action('typerocket_loaded', static function (): void {
    tr_data_grid_csv_context('site_prices', 'option', [
        'fields' => ['site_price_settings'],
    ]);

    tr_page('Site Prices', 'view', 'Site Prices', ['capability' => 'manage_options'])
        ->setView(static function (): void {
            $form = tr_form(\TypeRocket\Models\WPOption::class, 'update')
                ->setMethod('PUT')
                ->useRest();

            echo $form->open();
            echo $form->dataGrid('Site Price Settings')
                ->setColumns(['Item', ['title' => 'Price', 'type' => 'money', 'currency' => 'USD']])
                ->storeAsCsv();
            echo $form->close('Save Prices');
        });
});
```

The field name becomes `site_price_settings`. The option with that name holds the file reference, and `site_prices` identifies the shared CSV record for the current WordPress site. The same form loads the saved cells when you reopen the page.

### Store a CSV on a taxonomy term

Use a term context for a separate CSV per term. This example adds a price grid to the native **Edit Category** form. WordPress supplies the saved category, and the TypeRocket nonce lets its normal term save handler process the submission. See the [WordPress term edit hook](https://developer.wordpress.org/reference/hooks/taxonomy_edit_form_fields/).

```php
add_action('typerocket_loaded', static function (): void {
    tr_data_grid_csv_context('category_prices', 'term', [
        'taxonomy' => 'category',
        'fields' => ['price_settings'],
    ]);
});

add_action('category_edit_form_fields', static function (\WP_Term $term): void {
    $model = (new \TypeRocket\Models\WPTerm('category'))->wpTerm($term, true);
    $form = tr_form($model, 'update');

    echo '<tr class="form-field"><th scope="row">Category Prices</th><td>';
    echo \TypeRocket\Elements\BaseForm::nonceInput('hook');
    echo $form->dataGrid('Price Settings')
        ->setColumns(['Item', ['title' => 'Price', 'type' => 'money', 'currency' => 'USD']])
        ->storeAsCsv();
    echo '</td></tr>';
});
```

Create the category first, then open its edit screen and save with **Update**. The term’s `price_settings` metadata holds the CSV reference. For another taxonomy, use its slug in the context and editor hook, and bind the form to that term’s model.

### Store a CSV for a custom table

Register the model context alongside your custom resource in your plugin or theme. In the controller's edit action, bind the loaded row with `tr_form($record)`. In the update action, pass the usual validated fields, including the declared grid column, to `save()` or `update()`. The CSV context runs when TypeRocket provisions those fields. [Custom Resources](/docs/v7/custom-resources/#section-edit)

```php
add_action('typerocket_loaded', static function (): void {
    tr_data_grid_csv_context('warehouse_stock', 'model', [
        'model' => \App\Models\Warehouse::class,
        'fields' => ['stock'],
    ]);
});
```

In the edit view, use the form bound to the warehouse row.

```php
echo $form->dataGrid('Stock')->storeAsCsv();
```

The row needs a primary key before the grid renders. For auto-increment resources, create the row and show the grid on its edit screen. Use a `TEXT` or `LONGTEXT` column for TypeRocket's normal array serialization. A native SQL JSON column can use the explicit save flow below with the app's JSON formatter. The model's registered update policy authorizes the persisted row when editing, saving, or downloading. [TypeRocket Policies](/docs/v7/policies/)

If the controller checks the write result, use `update($fields)` and treat `false` as the database failure. A CSV-only edit can return `0` because the database already holds the same file locator.

When a post controller saves fields to a related custom table, bind the grid to the model that owns its locator. Preserve a controller-defined group mapping in the explicit save flow if it changes the posted path before saving the related row. [Saving Post Type Fields To A Custom Database Table](https://typerocket.com/saving-post-type-fields-to-a-custom-database-table/)

### Wire an explicit save flow

Register your resolver with `DataGridCsv::registerContext()` during app bootstrap. The resolver receives the stable record key and the `read` or `write` operation. Return `null` to deny access, or return a filename `label` and a `read` callback that retrieves the full persisted value for a top-level field key.

On the field, call `storeAsCsv()->setCsvContext($context, $record)`. In the application's save flow, get the CSV portion with `tr_request()->getDataJson(DataGridCsv::PREFIX, [])`, validate and scope it to the fields you own, then pass it alongside the ordinary fields to `DataGridCsv::save($fields, $csv, $context, $record)`. Persist the returned fields through your model. Manual integrations can enable the download and revision endpoint with `DataGridCsvService`. When migrating to the helper, remove the manual resolver and save filter for the registered keys.

Moving a Repeater row keeps its UUID and saved history. With the Pro Repeater clone control, cloning a row copies the displayed cells into a new grid instance with its own UUID on save. This also applies inside nested Repeaters. If you rename a field or its group in PHP, move its stored reference with the rest of that field's saved data. Removing a Repeater row removes its saved reference. Its CSV and revisions stay in private storage.

An existing array-backed grid can move into CSV storage on its first CSV save. Update any app validation that expects the previous array payload. The CSV utility validates the submitted grid while saving it.

### Configure storage and revisions

Applications can set site-wide defaults under `data_grid.csv` in `config/fields.php`.

```php
<?php

return [
    'data_grid' => [
        'csv' => [
            'path' => null,
            'revisions' => 10,
            'max_bytes' => 2 * 1024 * 1024,
            'max_rows' => 50,
            'max_columns' => 20,
        ],
    ],
];
```

A null path uses the configured `paths.storage` directory with a `data-grids/` subdirectory. The saved grid and its previous versions live under a folder for the current WordPress site. Revision filenames include a UTC timestamp and a unique suffix. Core checks that the path is separate from the known public roots.

A plugin or theme can supply a private directory with this filter. Substitute an absolute path for your site that PHP can write to.

```php
add_filter('typerocket_data_grid_csv_path', static fn (): string => '/srv/private/data-grids');
```

The counts next to **Add row** and **Add column** show the current usage and the effective limits. The row count includes the first displayed row. If a saved file exceeds a newly lowered limit, download it from the editor or set a field override large enough to open it.

- **Composer root or TypeRocket starter with `wordpress/` as the public document root**. Use the default `storage/data-grids/` directory beside `wordpress/`.
- **Regular WordPress plugin, MU plugin, or an app with overrides in an active theme**. Set a writable absolute path outside the web server's public document roots with `typerocket_data_grid_csv_path` or `csv.path`. Treat WordPress, plugin, upload, and theme directories as public locations.
- **A custom Composer installation**. Confirm which directories the web server exposes, then choose the matching private layout above.

The directory must be writable by PHP and absent from the server's public roots and aliases. Keep this runtime directory out of source control. The download endpoint checks the registered context's permissions before streaming the raw file. Administrators with filesystem access can edit the private CSV directly. [TypeRocket Plugin Install](/docs/v7/install-via-plugin/) · [TypeRocket Composer Install](/docs/v7/install-via-composer/)

### Request size

`max_bytes` limits the file and the decoded JSON grid payload. The HTTP request also includes the encoded grid payload, its signed claim, and the rest of the form. Check `ini_get('post_max_size')` in the PHP environment that serves the form. Leave room for every field and the form encoding overhead. If Nginx handles the request, check its `client_max_body_size` as well. [PHP post_max_size](https://www.php.net/manual/en/ini.core.php#ini.post-max-size) · [Nginx client_max_body_size](https://nginx.org/en/docs/http/ngx_http_core_module.html#client_max_body_size)

The browser reads the selected file locally and submits its parsed values when you save. PHP's `upload_max_filesize` applies to uploaded files. The Data Grid uses compact form values and the request body limits above. [PHP upload_max_filesize](https://www.php.net/manual/en/ini.core.php#ini.upload-max-filesize)

### Import, save, and restore

1. Choose **Import CSV**, select a UTF-8 comma- or tab-delimited file, and confirm the delimiter in the preview. The preview keeps text such as `00123` intact. Cells must fit the grid's configured limits and contain single-line values.
2. Choose **Replace grid**. Review the result and save the form through your application's save action to publish it as comma-delimited CSV. **Download CSV** downloads the current saved file. A TypeRocket Ajax form refreshes after a successful save so the next edit uses the new file version.
3. Open **Saved revisions**, choose a timestamp, and apply the preview to the grid. Review it and save the form to make it current. The normal layout **History** button is separate.
4. If someone edits the file on the server, reopen the editor to load the current contents. If the contents changed while your older form was open, reload before saving. A change must be published by TypeRocket to create a new saved revision automatically.

CSV does not carry column types. When a grid uses typed columns, TypeRocket keeps the types in a private companion file and pairs them with the saved revisions. If an external edit changes the column layout, review the column types before your next save.
