Title: Button Group Field
Description: One value or a list of values, with optional icons or alignment presets.

---

!!

## Button Group

**Pro only.** Start by deciding how many options an editor can select. For a single choice with a free-text alternative, see [Radio in Core](/docs/v7/field-radio/).

Pass `multiple: false` for one choice or `multiple: true` for independent choices. The first example uses radio buttons. The second uses checkboxes. Each field requires an explicit selection mode.

```php
echo $form->buttonGroup('Size', multiple: false)
    ->setOptions(['Small' => 'sm', 'Large' => 'lg'])
    ->setDefault('sm');

echo $form->buttonGroup('Devices', multiple: true)
    ->setOptions(['Desktop' => 'pc', 'Tablet' => 'tab', 'Phone' => 'phone'])
    ->setIcons(['pc' => 'desktop', 'tab' => 'tablet', 'phone' => 'smartphone'])
    ->showLabels();
```

Choose **Small** for Size, then select **Desktop** and **Phone** for Devices. The form submits `size` as `'sm'` and `devices` as `['pc', 'phone']`. Clearing every device submits an empty string. Check for an array before reading a multiple selection in a template.

```php
$selected = tr_post_field('devices');
$devices = is_array($selected) ? $selected : [];
$showOnPhone = in_array('phone', $devices, true);
```

`setIcons()` maps the **stored value** to a Dashicon name. Each option label supplies the accessible name and hover text. Use `showLabels()` to display the labels alongside the icons.

Button groups use the primary admin color by default. Call `grayscale()` to match the field label color. Unselected buttons have a transparent background. Selected buttons use the label color as the background with white text and icons. Use `grayscale(false)` to restore the primary color.

```php
echo $form->buttonGroup('Alignment', multiple: false)
    ->textAlign()->grayscale();
```

### Alignment presets

Choose a preset to save CSS values directly. Pass a list of values to limit or reorder the buttons. Omit the list to show all choices.

```php
echo $form->buttonGroup('Text Alignment', multiple: false)
    ->textAlign(['left', 'center', 'right']);

echo $form->buttonGroup('Distribution', multiple: false)
    ->justifyContent()->setDefault('space-between');

echo $form->buttonGroup('Vertical Alignment', multiple: false)
    ->alignItems(['flex-start', 'center', 'flex-end']);
```

| Method | Available values |
| --- | --- |
| `textAlign()` | `left`, `center`, `right`, `justify` |
| `justifyContent()` | `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly` |
| `alignItems()` | `flex-start`, `center`, `flex-end`, `stretch`, `baseline` |

TypeRocket Pro bundles [WordPress icons](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-icons/) for text and Flexbox alignment. The `baseline` option uses a TypeRocket icon. You can override individual icons with `setIcons()`.

### Text and selection presets

Each preset accepts a list of values to limit or reorder the choices. Try `devices(['desktop', 'mobile'])` to leave out the tablet option. You can combine any preset with `showLabels()`, `grayscale()`, or custom icons.

The sun and moon use the same Lucide graphics as the Core Image field. The other presets in this section use WordPress SVGs.

```php
echo $form->buttonGroup('Letter case', multiple: false)->textTransform();
echo $form->buttonGroup('Devices', multiple: true)->devices()->showLabels();
echo $form->buttonGroup('Color mode', multiple: false)->colorModes();
echo $form->buttonGroup('Sort direction', multiple: false)->sortDirection();
echo $form->buttonGroup('Extended sort', multiple: false)->sortDirectionWithRandom();
echo $form->buttonGroup('Show caption', multiple: false)->triState()->showLabels()->setDefault('inherit');
```

| Method | Available values |
| --- | --- |
| `textTransform()` | `none`, `uppercase`, `lowercase`, `capitalize` |
| `devices()` | `desktop`, `tablet`, `mobile` |
| `colorModes()` | `light`, `dark` |
| `sortDirection()` | `asc`, `desc` |
| `sortDirectionWithRandom()` | `asc`, `desc`, `rand` |
| `triState()` | `yes`, `no`, `inherit` |

The letter case preset saves a CSS `text-transform` value.

For `WP_Query`, use `asc` or `desc` with `order`. For random sorting, set `orderby` to `rand`. The tri-state preset stores strings. Your application decides which setting to use for `inherit`.

### Horizontal and vertical button groups

Buttons run horizontally by default and wrap when they run out of room. Use `columns(1)` to stack them vertically. With `columns(2)`, four choices form a two-by-two grid. Choices fill each row in the order you specify. The layout works for presets and custom options and has no effect on stored values.

```php
echo $form->buttonGroup('Direction', multiple: false)->sortDirection();
echo $form->buttonGroup('Vertical direction', multiple: false)->sortDirection()->columns(1);
echo $form->buttonGroup('Letter case', multiple: false)->textTransform()->columns(2);
```

### Custom button icons

Use `setIconDirectory()` to supply SVG files for a preset or a custom group. By default each button looks for a filename matching its value. Use `setIcons()` to map individual values to different names. A missing file falls back to the visible label.

Use single-color SVGs with a transparent background. Button groups use the SVG as a mask so the icon matches the button text in both states.

```php
echo $form->buttonGroup('Direction', multiple: false)
    ->setOptions(['Back' => 'back', 'Next' => 'next'])
    ->setIconDirectory(get_theme_file_path('icons'), get_theme_file_uri('icons'))
    ->setIcons(['back' => 'arrow-left', 'next' => 'arrow-right']);
```
