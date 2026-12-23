Title: Data Grid
Description: Build editable data tables in Core, validate nested Repeater and Matrix grids, and choose database or private CSV storage.

---

## About Data Grid

**Included in Core.** Use `dataGrid()` to edit a table in a TypeRocket form. Start with a single grid, save a row, and inspect the array. Once you know the shape of the saved value, you can place the same grid inside a Repeater or Matrix component.

| What you need | Start with |
| --- | --- |
| A price table you can render in a template | `dataGrid('Prices')->setColumns()` and the [saved array](#section-saved-values) |
| A starting spreadsheet that editors can replace | [CSV or TSV import](#section-import-csv-into-a-database-backed-grid) with `setCsvImportEnabled()` |
| A private file with downloadable revisions | [CSV storage](#section-store-a-grid-as-a-private-csv) with `storeAsCsv()` and a registered context |
| A table for each section of a page | [Matrix components](#section-data-grids-in-matrix) with their own forms |

Choose a [Repeater](/docs/v7/field-repeater/) when each row needs different controls such as an image, a date, and a link. Choose a grid when the cells contain text, numbers, or money. You can combine them, for example by giving each product variant its own price table.

## Create a Data Grid

In an existing form, pass a name to `dataGrid()` and a list of headings to `setColumns()`. A string creates a text column.

```php
echo $form->dataGrid('Stock')->setColumns(['Item', 'Quantity', 'Unit Price']);
```

To check numbers and prices as you type, replace the last two strings with column definitions. The following version shows the complete field inside a [post meta box](/docs/v7/meta-boxes/). Replace `inventory_item` with your post type slug.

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

Open a new post of your chosen type. Enter `Pencils`, `12`, and `2.50` in the first row, then save and reopen the post. Look for the same values under the three headings. The [saved values example](#section-saved-values) shows the array under the `stock` post meta key.

Use `title` for the heading and `type` for the values the column accepts. The default type is `text`. A `money` column uses USD unless you supply another `currency`.

Try changing a heading in PHP after saving. The existing grid keeps its saved headings and types because `setColumns()` supplies starting values for new grids. Without column definitions, a new grid starts with two blank columns and one blank body row. To start with populated rows, supply the grid array through the bound model.

Like other fields, `dataGrid($name, $attributes, $settings, $label)` accepts HTML attributes, field settings, and a label visibility flag. The name `Stock` produces the key `stock`. [Common field methods and groups](/docs/v7/fields/)

### Inventory example

**Included in Core.** Give editors a data table they can paste into from a spreadsheet. Each column accepts text, numbers, or money in a chosen currency. Editors can insert, duplicate, move, and remove rows or columns, then undo layout changes within the open grid.

```php
echo $form->dataGrid('Inventory')->setColumns([
    'Item',
    ['title' => 'Quantity', 'type' => 'number'],
    ['title' => 'Unit Price', 'type' => 'money', 'currency' => 'USD'],
])->setHeaderRowReadOnly()->setCsvImportEnabled();
```

The default value is an array of `columns` and `rows` with optional `column_types`. CSV import fills the editor. Save the form to persist the array. For private CSV files and revision history, use `storeAsCsv()` with a registered context. See [Data Grid](#section-saved-values) for storage, template output, and server validation.

You can put more than one grid in a row or section. See [nested Repeaters](/docs/v7/data-grid/#section-validate-on-save-save-an-optional-grid-in-nested-repeaters) and [Matrix components](/docs/v7/data-grid/#section-data-grids-in-matrix).

## Headers and controls

Decide which cells editors can change. By default, the first row contains headings and the first column contains ordinary cells. To protect the headings while keeping the rows editable, add `setHeaderRowReadOnly()`.

```php
echo $form->dataGrid('Stock')
    ->setColumns(['Item', 'Quantity'])
    ->setHeaderRowReadOnly();
```

Try editing a heading and then a body cell. The heading appears as static text and stays in the submitted grid. The body cell still accepts edits. To keep the dimensions and order fixed as well, add `setStructureLocked()`.

Use the methods below or pass the corresponding setting keys in the third argument to `dataGrid()`. Calling a Boolean method with no argument enables the setting. Pass `false` to disable the setting. The Default column shows the behavior before you call the method.

| Method | Setting key | Default | Effect |
| --- | --- | --- | --- |
| `setColumns($columns)` | `columns` | Two blank columns | Sets the initial first-row titles and column types. |
| `setHeaderRow()` | `header_row` | `true` | Treats the first row as column headers. |
| `setHeaderColumn()` | `header_column` | `false` | Treats the first column as row headers. |
| `setHeaderRowLocked()` | `header_row_locked` | `false` | Pins the configured header row and makes its cells read-only. |
| `setHeaderRowReadOnly()` | `header_row_read_only` | `false` | Makes the configured header row read-only and keeps the row first. |
| `setHeaderColumnReadOnly()` | `header_column_read_only` | `false` | Makes the configured header column read-only and keeps the column first. |
| `setStructureLocked()` | `structure_locked` | `false` | Fixes the grid's dimensions and order. Editable cells remain editable. |
| `setAllowAddRows()` | `allow_add_rows` | `true` | Allows rows to be added. |
| `setAllowAddColumns()` | `allow_add_columns` | `true` | Allows columns to be added. |
| `setAllowRemoveRows()` | `allow_remove_rows` | `true` | Allows rows to be removed. |
| `setAllowRemoveColumns()` | `allow_remove_columns` | `true` | Allows columns to be removed. |
| `setShowRowIndex()` | `show_row_index` | `true` | Shows row numbers and their controls. |
| `setShowColumnIndex()` | `show_column_index` | `true` | Shows column letters and their controls. |
| `setWrapTextEnabled()` | `wrap_text_enabled` | `true` | Offers the **Wrap text** toggle. The grid starts unwrapped. |

Hiding the row numbers or column letters also hides the matching drag handles, menus, and insertion controls. The buttons below the grid can still add rows or columns where allowed.

To display a whole grid without allowing edits, pass `['readonly' => true]` as the second argument to `dataGrid()`. Read-only values remain in the submission. Pass `['disabled' => true]` to omit the grid from the submission.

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

Next, render `scorecard` in a meta box bound to the same post. Check the first row and column. The hole numbers and tee names stay fixed while the remaining cells accept yardage.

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
- Drag a row number or column letter to move the corresponding row or column. For keyboard access, tab to the arrow beside the index and press Enter, Space, or Down Arrow. Inside the menu, use the arrow keys to move between actions and Escape to close the menu.
- Choose **Duplicate** from a row or column menu to insert a copy immediately after the source in grid order. The copy includes editable cell values and, for a column, its type. In left-to-right layouts, the copy goes below a row or to the right of a column. The action is available where additions are allowed and the source is editable. If the copy crosses a read-only header, its new header cell starts blank.
- Change a column's type in its menu. Blank insertions start as Text. Choose Number or a currency under Money when the column needs typed values.
- Paste a range from a spreadsheet into an editable cell. The range starts at that cell. The grid expands where addition is allowed and skips read-only cells and values outside a fixed grid.
- Choose **Wrap text** to read longer values in place. Wrapping changes how that grid displays its single-line values and resets when the editor is reloaded.
- When a row or column is added, moved, or duplicated, the grid highlights its destination and announces the result. The error count below the add buttons includes invalid cells outside the visible area.

### Undo, redo, and history

Add a column and click **Undo**. The new column disappears. Click **Redo** to bring the column back. To return to an earlier layout, open **History**, find the timestamped change, choose **Restore point**, and confirm.

Grid history tracks row and column changes. For text edits within a cell, use the browser’s typing undo.

- Cells shared by both layouts keep their current values.
- Restoring a removed row or column brings back the values present at removal.
- Undoing a duplication removes the copy. Redoing the duplication restores the copy, including edits made to the copied cells.
- If a layout change would discard edits, the grid keeps the current layout.

Each grid has a separate history. Reloading the editor clears layout history. For earlier saved versions of a private CSV, use [Saved revisions](#section-store-a-grid-as-a-private-csv-import-save-and-restore).

## Saved values

Read the `stock` field from the post you saved earlier. In the default storage mode, one post meta key holds the entire grid. Replace `$postId` with the ID of the saved post.

```php
$stock = get_post_meta($postId, 'stock', true);

// Example value:
// [
//     'columns' => ['Item', 'Quantity', 'Unit Price'],
//     'rows' => [['Pencils', '12', '2.50']],
//     'column_types' => ['text', 'number', 'money:USD'],
// ]
```

Read `columns` for the first displayed row and `rows` for the remaining rows. The first quantity in the example is `$stock['rows'][0][1]`. The matching type is `$stock['column_types'][1]`.

A grid with only untyped text can omit `column_types`. Calling `setHeaderRow(false)` changes how the editor displays the first row, but the first row still lives in `columns`. Groups and Repeaters place the whole grid array under the corresponding field key.

### Render a table in a template

In a post template, read the first row as headings and loop over the body rows. Escape each cell for HTML. Compare each value with the empty string so a quantity of `0` stays visible even when every other cell in the row is blank.

```php
$stock = get_post_meta(get_the_ID(), 'stock', true);
if (!empty($stock['columns']) && !empty($stock['rows'])) {
    echo '<table><caption>Current stock</caption><thead><tr>';
    foreach ($stock['columns'] as $heading) {
        echo '<th scope="col">' . esc_html((string) $heading) . '</th>';
    }
    echo '</tr></thead><tbody>';
    foreach ($stock['rows'] as $row) {
        if (!array_filter($row, static fn($cell) => (string) $cell !== '')) {
            continue;
        }
        echo '<tr>';
        foreach (array_keys($stock['columns']) as $index) {
            echo '<td>' . esc_html((string) ($row[$index] ?? '')) . '</td>';
        }
        echo '</tr>';
    }
    echo '</tbody></table>';
}
```

With `setHeaderRow(false)`, prepend `$stock['columns']` to the body rows and supply your own headings. For file storage, first resolve the [CSV reference](#section-store-a-grid-as-a-private-csv) to get the grid array.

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

The grid checks cells in the browser while an editor types. To check the submitted values on the server, choose the rule for your model or controller.

| First displayed row | Required grid | Optional grid |
| --- | --- | --- |
| Headings | `data_grid` | `?data_grid` |
| Data | `data_grid:data` | `?data_grid:data` |

An optional grid may be omitted. If the form submits an array, the array must still have a valid grid structure.

To validate and normalize marked grid submissions automatically during TypeRocket model saves, enable `data_grid.validate_on_save` in `config/fields.php`. The setting covers marked fields such as typed grids and grids with heading or dimension restrictions. The default is `false`, including on sites without the config file.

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

Next, register a `typerocket_model_provision_fields` filter. The filter receives the full form array, checks each matching grid, then writes the normalized values back to the same paths before the post model saves.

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

To trace a validation error, start at `settings.groups`. The first `?` matches a group key. The next `?` matches an entry key inside the group. Either collection can be empty. The leading `?` in `?data_grid` allows an entry without a grid.

If your controller passes only `settings` to the [validator](/docs/v7/validator/), start the path at `groups`. Use the actual row keys in error messages and updates.

Array-backed grids and nested Repeaters submit individual inputs. If a form's posted data is truncated, check PHP's `max_input_vars` against the total number of inputs on the form. [TypeRocket Field Types](/docs/v7/field-types/)

For the same form and model save flow with ordinary fields, see [Save a grouped, nested Repeater](/docs/v7/forms/#section-example-save-a-grouped-nested-repeater).

## Data Grids in Matrix

**Included in Core.** Build a Matrix component with one grid directly in the panel and a second grid inside a Repeater. Use `$this->form()` for both grids. The component form supplies the parent group, panel key, and registered component name.

Create `app/Components/StockPanel.php` with the following component.

```php
<?php
namespace App\Components;

use TypeRocket\Template\Component;

class StockPanel extends Component
{
    protected $title = 'Warehouse';

    public function fields()
    {
        $form = $this->form();
        echo $form->dataGrid('Stock')->setColumns(['SKU', 'Count']);
        echo $form->repeater('Batches')->setTitle('Batch')->showRowNumbers()->setFields([
            $form->dataGrid('Batch')->setColumns(['Lot', 'Units']),
        ]);
    }
}
```

Add `'warehouse' => \App\Components\StockPanel::class` to the existing `registry` array in `config/components.php`. In a post meta box, pass the registered key to `setOptions()` to add the component to the Matrix dropdown.

```php
$form = tr_form()->group('stock_settings');
echo $form->matrix('Panels')->setOptions(['warehouse']);
```

Add two warehouse panels. Give each panel a different stock row, add a batch, then move the second panel above the first and save. In a post template, walk the panels in saved order.

The panel key identifies one instance and stays with the panel after a move. The next key, `warehouse`, identifies the component type. Skip other component types before reading the stock and batch grids.

```php
$settings = get_post_meta(get_the_ID(), 'stock_settings', true);
$panels = $settings['panels'] ?? [];
foreach (is_array($panels) ? $panels : [] as $panelKey => $panel) {
    if (!isset($panel['warehouse'])) {
        continue;
    }
    $warehouse = $panel['warehouse'];
    $stock = $warehouse['stock'] ?? [];
    $batches = $warehouse['batches'] ?? [];
    foreach (is_array($batches) ? $batches : [] as $batchKey => $batch) {
        $lots = $batch['batch']['rows'] ?? [];
        // Render the lots for this batch here.
    }
}
```

To validate both grids with the [save filter above](#section-validate-on-save-save-an-optional-grid-in-nested-repeaters), update the post type check and use these rules for the full form payload.

```php
$rules = [
    'stock_settings.panels.?.warehouse.stock' => '?data_grid',
    'stock_settings.panels.?.warehouse.batches.?.batch' => '?data_grid',
];
```

Moving a panel keeps its tables together. **Pro** adds a Duplicate control for cloneable components and Repeater rows. A copied grid starts with the displayed cells and a fresh undo history. Duplicating a row or column *within* a grid is included in Core.

The Matrix editor loads new panels through Ajax. Built-in grids initialize automatically. For custom JavaScript, see [Repeater and Matrix callbacks](/docs/v7/javascript-hooks/#section-repeater-and-matrix).

## Import CSV into a database-backed grid

Enable **Import CSV** on an ordinary Data Grid to fill its cells from a UTF-8 CSV or TSV file. Select the file, check the preview, and choose **Replace grid**. Saving the form sends the populated cells through the usual TypeRocket model save.

```php
echo $form->dataGrid('Inventory')
    ->setColumns(['Item', ['title' => 'Quantity', 'type' => 'number']])
    ->setCsvImportEnabled();
```

After saving, read the grid using the same field key as before. Importing fills the array-backed grid and leaves the storage mode unchanged.

Use `setCsvLimits()` to override the site’s row and column limits for imports. Apply the usual `data_grid` rule during server validation. For larger imports, check `max_input_vars` across the whole form because database-backed grids submit one input per cell.

## Store a grid as a private CSV

Use `storeAsCsv()` to keep a grid's cell values in a private, comma-delimited file. The field's saved value holds a file reference. A registered context connects the grid to the normal TypeRocket save flow for a WordPress resource or a custom table.

### Register a CSV context

Register a context on `typerocket_loaded` in your plugin or theme. Pass a unique name, the resource type, and an array of settings to `tr_data_grid_csv_context()`. The context connects the field to the model save and enables authenticated downloads and revision previews.

Choose the resource type below. In `fields`, list the top-level keys where the model saves the data. Several nested grids can share a single top-level key.

- `post`. Use `post_type` to limit the context to a post type such as `inventory_item`. Omit `post_type` to allow any post type.
- `user`. Declare the user metadata keys in `fields`.
- `term`. Use `taxonomy` to limit the context to a taxonomy such as `category` or a custom taxonomy. Omit `taxonomy` to allow any taxonomy.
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

The grid lives at `inventory_settings.groups.<row>.entries.<row>.stock`. During the normal TypeRocket post save, the context verifies the grid's signed claim, publishes the CSV, and passes the locator to the model in the same field position. Model field guards still apply. If the form omits the grid but keeps the Repeater row, the row retains the saved file reference.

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

Save the form and reopen **Site Prices**. The grid displays the saved cells. The WordPress option `site_price_settings` stores the file reference. The context name `site_prices` identifies the shared CSV record for the current site.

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

Create a category, then open the category’s edit screen and click **Update**. Check the term’s `price_settings` metadata for the CSV reference. For another taxonomy, use the taxonomy slug in the context and editor hook, then bind the form to the corresponding term model.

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

If a post controller saves a CSV reference to a related table, bind the grid to the model for the related row. When the controller remaps a submitted group before saving, apply the same mapping in the explicit CSV save flow. See [Saving Post Type Fields To A Custom Database Table](https://typerocket.com/saving-post-type-fields-to-a-custom-database-table/).

### Wire an explicit save flow

Register your resolver with `DataGridCsv::registerContext()` during app bootstrap. The resolver receives the stable record key and the `read` or `write` operation. Return `null` to deny access, or return a filename `label` and a `read` callback that retrieves the full persisted value for a top-level field key.

1. Configure the field with `storeAsCsv()->setCsvContext($context, $record)`.
2. Read the CSV portion of the request with `$csv = tr_request()->getDataJson(DataGridCsv::PREFIX, [])`. Validate the submitted keys and keep only the fields your application owns.
3. Pass the ordinary fields and CSV values to `DataGridCsv::save($fields, $csv, $context, $record)`. Save the returned fields through your model.

Manual integrations can enable the download and revision endpoint with `DataGridCsvService`. When switching to `tr_data_grid_csv_context()`, remove the manual resolver and save filter for the registered keys.

### Move or copy a file-backed grid

Move a Repeater row and save. The grid keeps the same file identifier (UUID) and revision history. With **Pro**, duplicate the row, edit a cell in the copy, and save again. The copy gets a separate file and UUID. The same behavior applies to nested rows and copied Matrix panels.

A Matrix panel loaded through Ajax starts without a bound post model. Use an array-backed grid for the [Matrix example](#section-data-grids-in-matrix). For private CSV storage, supply the authorized context and record with `setCsvContext()` or render the CSV field after reopening the saved panel on a bound form. The signed field path includes the registered component key.

If you rename a field or group in PHP, move the saved file reference along with the other field data. Removing a row removes the reference from the model. The CSV file and revisions remain in private storage.

To move an existing grid from array storage to private CSV storage, update any validation rules expecting the original array. On the first CSV save, the CSV utility validates the submitted cells and the model stores a file reference.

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

Leave `path` set to `null` to store grids under `data-grids/` in the configured `paths.storage` directory. Each WordPress site has a separate folder for current files and previous versions. Revision filenames include a UTC timestamp and a unique suffix. Core checks the storage path against known public roots.

To choose a different directory in a plugin or theme, use the `typerocket_data_grid_csv_path` filter. Replace the sample path with a private, writable directory on your server.

```php
add_filter('typerocket_data_grid_csv_path', static fn (): string => '/srv/private/data-grids');
```

Check the counts beside **Add row** and **Add column** to see how much space remains. The CSV row limit includes the first displayed row. If you lower a limit below the size of a saved file, download the CSV from the editor or raise the limit for the affected field before reopening the grid.

- **Composer root or TypeRocket starter with `wordpress/` as the public document root**. Use the default `storage/data-grids/` directory beside `wordpress/`.
- **Regular WordPress plugin, MU plugin, or an app with overrides in an active theme**. Set a writable absolute path outside the web server's public document roots with `typerocket_data_grid_csv_path` or `csv.path`. Treat WordPress, plugin, upload, and theme directories as public locations.
- **A custom Composer installation**. Confirm which directories the web server exposes, then choose the matching private layout above.

The directory must be writable by PHP and absent from the server's public roots and aliases. Keep this runtime directory out of source control. The download endpoint checks the registered context's permissions before streaming the raw file. Administrators with filesystem access can edit the private CSV directly. [TypeRocket Plugin Install](/docs/v7/install-via-plugin/) · [TypeRocket Composer Install](/docs/v7/install-via-composer/)

### Request size

`max_bytes` limits the file and the decoded JSON grid payload. The HTTP request also includes the encoded grid payload, its signed claim, and the rest of the form. Check `ini_get('post_max_size')` in the PHP environment that serves the form. Leave room for every field and the form encoding overhead. If Nginx handles the request, check its `client_max_body_size` as well. [PHP post_max_size](https://www.php.net/manual/en/ini.core.php#ini.post-max-size) · [Nginx client_max_body_size](https://nginx.org/en/docs/http/ngx_http_core_module.html#client_max_body_size)

The browser reads the selected file locally and submits its parsed values when you save. PHP's `upload_max_filesize` applies to uploaded files. The Data Grid uses compact form values and the request body limits above. [PHP upload_max_filesize](https://www.php.net/manual/en/ini.core.php#ini.upload-max-filesize)

### Import, save, and restore

1. Choose **Import CSV**, select a UTF-8 comma- or tab-delimited file, and confirm the delimiter in the preview. The preview keeps text such as `00123` intact. Cells must fit the grid's configured limits and contain single-line values.
2. Choose **Replace grid**. Review the cells and save the form to write the comma-delimited CSV. **Download CSV** retrieves the current saved file. After a successful Ajax save, TypeRocket refreshes the form with the new file version.
3. Open **Saved revisions**, choose a timestamp, and apply the preview to the grid. Review the restored cells, then save the form to make the selected revision current. For unsaved layout changes, use **History**.
4. If someone edits the file on the server, reopen the editor to load the current contents. If the contents changed while your older form was open, reload before saving. A change must be published by TypeRocket to create a new saved revision automatically.

CSV does not carry column types. When a grid uses typed columns, TypeRocket keeps the types in a private companion file and pairs them with the saved revisions. If an external edit changes the column layout, review the column types before your next save.
