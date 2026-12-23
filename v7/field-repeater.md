Title: Repeater Field
Description: A collection of repeated groups. Configure the fields in each group.

---

## Repeaters

Use a Repeater when editors need several rows with the same fields. Start by defining one row. The example uses a title and image so you can see how TypeRocket keeps two values together.

```php
$form = tr_form();
$repeater = $form->repeater('Sections')->setFields([
    $form->text('Title'),
    $form->image('Image'),
]);
echo $repeater;
```

Add two rows, enter different titles, and select an image for each row. Move the second row above the first and save. The titles and images should stay paired in the new order.

In a post template, loop over `sections` in saved order. TypeRocket assigns each row a key. The first row can have a key other than `0`, so use `foreach` to read the rows.

```php
$sections = tr_post_field('sections');
foreach (is_array($sections) ? $sections : [] as $key => $row) {
    echo '<h2>' . esc_html($row['title'] ?? '') . '</h2>';
    if (!empty($row['image'])) {
        echo wp_get_attachment_image((int) $row['image'], 'large');
    }
}
```

For more examples, see [grouped Repeaters](/docs/v7/forms/#section-example-save-a-grouped-nested-repeater), [custom table storage](/docs/v7/models/#section-cast-repeater-values-in-custom-tables), and [two calls to action in a component](/docs/v7/extension-page-builder/#section-content-component-example-calls-to-action).

### Fields

Call `setFields()` to define or replace the row’s controls. To add a control without replacing the existing fields, call `field()` before rendering the Repeater. Use `getFields()` to inspect the resulting list.

```php
$repeater->field($form->textarea('Description')->autoSize());
$fields = $repeater->getFields();
```

### Titles

Call `setTitle()` to give every row the same heading in the editor. The heading is separate from the editable Title field.

```php
$repeater->setTitle('Section');
```

### Row numbers

Add `showRowNumbers()` to the PHP field definition to number the headings.

```php
$repeater->setTitle('Section')->showRowNumbers();
```

Move a row and watch the number change. Numbers follow the current order, starting at 1. The saved row keys stay the same. Without a title, numbered rows use “Row” as the heading.

Numbering starts off for each Repeater. Configure nested Repeaters separately. To remove numbering from a configured field, call `showRowNumbers(false)`.

### Nested fields and duplication

Add a second Repeater to the field list for each section. Use the same form at both levels. Inside a Matrix component, start with `$this->form()` so the component’s group is preserved.

```php
$form = tr_form()->group('settings');
$items = $form->repeater('Items')->setTitle('Item')->showRowNumbers()->setFields([
    $form->text('Label'),
    $form->image('Image')->colorModes(),
]);

echo $form->repeater('Sections')->setTitle('Section')->showRowNumbers()->setFields([
    $form->text('Title'),
    $items,
]);
```

Add a section, then add an item inside the section. The two image keys, `image` and `image_dark`, belong to the same item. The full path to the light image is `settings.sections.<section key>.items.<item key>.image`.

**Core** supports adding, inserting, moving, and removing rows. **Pro** adds Duplicate. Duplicate a populated section, change the image in the copy, and save. Reopen both sections to check the original and the copy independently.

Two sections can share the same inner item key. Keep both row keys when validating a nested field. If the last rows are missing after a large submission, compare PHP’s `max_input_vars` with the total number of form inputs.

For an end-to-end save example, see [grouped Repeaters](/docs/v7/forms/#section-example-save-a-grouped-nested-repeater). For custom controls, see the [JavaScript hook](/docs/v7/javascript-hooks/#section-repeater-and-matrix).

### Limit Items

Call `setLimit()` on each Repeater that needs an editor limit. Validate the count on the server if your application requires a maximum.

```php
$repeater->setLimit(10);
```

### Controls

Add two rows, then hover in the gap between the rows or tab to **Insert here**. Click the plus or press Enter or Space. A blank row appears between the two existing rows. The insert control disappears when the Repeater reaches the limit.

Hide individual row controls or controls for the entire list before rendering the field. The clone setting applies when the Pro Duplicate control is available.

```php
// item controls
$repeater->hideClone();
$repeater->hideMove();

// main controls
$repeater->hideFlip();
$repeater->hideClear();
$repeater->hideContract();
```

To restore the controls, use the matching `show` methods.

```php
// item controls
$repeater->showClone();
$repeater->showMove();

// main controls
$repeater->showFlip();
$repeater->showClear();
$repeater->showContract();
```

### Tabs

Group related controls into tabs when a row has several settings. Create the field lists first, add each list to a tab, then pass the tabs to `setFields()`. The Images tab below includes the [Pro Gallery field](/docs/v7/field-gallery/). For a Core-only form, omit the Gallery line.

```php
$form = tr_form();

$content = [
    $form->textarea('Quote', ['maxlength' => 200]),
    $form->row(
        $form->text('First Name'),
        $form->text('Last Name')
    )
];

$image = [
    $form->image('Avatar'),
    $form->gallery('Gallery'),
];

$tabs = tr_tabs();
$tabs->tab('Content', 'pencil', $content);  
$tabs->tab('Images', 'droplet', $image);

echo $form->repeater('Stories')
    ->setFields($tabs)
    ->setTitle('Story');
```
