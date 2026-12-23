Title: Field Types
Description: Compare TypeRocket Core and Pro field types, their form methods, and the values they submit.

---

## About Field Types

Start with `tr_form()` inside a form or meta box. Choose a control, configure the field, and use `echo` to display the result. Try a text field with a character limit.

```php
$form = tr_form();
echo $form->text('Short Title', ['maxlength' => 60]);
```

The editor sees **Short Title**. The form submits the text under `short_title`. To follow the key from the browser to your model, see [Field Name](/docs/v7/fields/#section-field-name).

Use the table to compare controls, or jump to the [Core catalog](#section-field-types-core-fields) or [Pro catalog](#section-field-types-pro-fields).

| What an editor needs to do | Core | Pro only |
| --- | --- | --- |
| Manage prices or specifications | [Data Grid](#section-data-grid) for tables, [Repeaters](#section-repeaters) for groups of fields | Duplicate entire Repeater rows and cloneable Matrix components |
| Choose a layout or display setting | [Radio](#section-radio) with an optional custom answer | [Button Group](#section-button-group) with icon presets, [Icon](#section-icon) for a folder of SVGs |
| Control how an image appears | [Image](#section-image-light-and-dark-images) for separate light and dark attachments | [Image Position](#section-image-position) for nine fixed points, [Background](#section-background) for precise responsive crops |
| Pick media | [File](#section-file) or [Image](#section-image) for one attachment | [Gallery](#section-gallery) for ordered photos, [Video](#section-video) for one clip with several sources |
| Link to content | [Search](#section-search-relationship-field) for a record ID or reading list | [URL](#section-url) for a typed or selected URL |
| Guide someone through a long form | [Label tooltips and help text](/docs/v7/fields/#section-help-text), [numbered rows](#section-repeaters-row-numbers) | [Checkboxes](#section-checkboxes) with Select all |

Most methods accept a name, HTML attributes, field settings, and a label visibility flag. See [field parameters](/docs/v7/fields/#section-instancing-a-field-parameters) for a complete example. In Pro, `buttonGroup()` requires a selection mode after the name. `icon()` takes a directory and an optional public URL after the name.

## Field Types

Core fields are available in Open and Pro installs. Pro fields use the `TypeRocket\Pro\Elements\Traits\AdvancedFields` trait, which the Pro plugin includes in its form class. Add the trait to your application’s form class if you install Pro with Composer or supply your own form override. See [Pro Upgrade Overrides](/docs/v7/install-via-plugin/#section-create-override-folders-pro-upgrade-overrides).

The catalog lists the values submitted by each control. The model or save handler decides where to store each value and whether to validate or cast the input before saving.

### Core fields

- [`text()`](#section-text) — Single-line text.
- [`input()`, `number()`, `time()`](#section-input) — An HTML input value. The number and time helpers set the input type.
- [`password()`](#section-password) — Text entered in a masked input.
- [`hidden()`](#section-hidden) — A value included with the form submission without a visible control.
- [`submit()`](#section-submit) — A button that submits the form.
- [`textarea()`](#section-textarea) — Multiline text.
- [`radio()`](#section-radio) — One selected option value.
- [`checkbox()`](#section-checkbox) — A single on/off value.
- [`toggle()`](#section-toggle) — A single on/off value rendered as a switch.
- [`select()`](#section-select) — One option value or a list of values in multiple mode.
- [`wpEditor()`](#section-wordpress-editor) — Rich text from the WordPress editor.
- [`color()`](#section-color) — A color value.
- [`date()`](#section-date) — A date string in the configured format.
- [`image()`](#section-image) — One WordPress image attachment ID. `colorModes()` adds a second ID under a sibling key.
- [`file()`](#section-file) — One WordPress attachment ID.
- [`fileUpload()`](#section-file-upload) — A file upload. Provide a save handler to process the file.
- [`items()`](#section-items) — A list of simple input values.
- [`search()`](#section-search-relationship-field) — A record ID or selection value, or a list in multiple mode. Configure the source to search.
- [`dataGrid()`](#section-data-grid) — A grid array by default. Private CSV storage keeps cells in a file and saves a reference with the record.
- [`repeater()`](#section-repeaters) — A collection of repeated groups. Configure the fields in each group.
- [`matrix()`, `builder()`](#section-matrix-and-builder) — A collection of component data. Register the components the editor can add.

### Pro fields

- [`buttonGroup()`](#section-button-group) — One value or a list of values, with optional icons or alignment presets.
- [`icon()`](#section-icon) — The selected SVG filename without its extension.
- [`textexpand()`](#section-text-expand) — Text in an input that expands to fit its content.
- [`editor()`](#section-editor) — Rich text from Redactor. Configure the editor in `config/editor.php`.
- [`checkboxes()`](#section-checkboxes) — An array of on/off values keyed by option.
- [`swatches()`](#section-swatches) — One swatch key.
- [`range()`](#section-range) — One numeric slider value.
- [`imagePosition()`](#section-image-position) — One of nine CSS positions, independent of an image.
- [`background()`](#section-background) — An attachment ID and focal-point coordinates, optionally per device.
- [`video()`](#section-video) — A list of video attachment IDs and an optional poster ID. Render with `tr_video()`.
- [`gallery()`](#section-gallery) — A list of image attachment IDs.
- [`url()`](#section-url) — A URL string with optional lookup of existing content.
- [`location()`](#section-location) — Address fields and coordinates. Configure Google Maps for geocoding.
- [`wpTimezone()`](#section-wordpress-timezone) — A WordPress timezone value.

## Text

Use `text()` for a single line. Call `setLabel()` to change the wording above the input while keeping the original key. The following field still submits under `short_title`.

```php
echo $form->text('Short Title')->setLabel('Title');
```

## Input

Choose the HTML input type with `setType()`. For numbers and times, TypeRocket also provides `number()` and `time()`.

```php
echo $form->input('Email')->setType('email');
echo $form->number('Width');
echo $form->time('Start Time');
```

To set a minimum and maximum together, use `$form->input('Width')->setTypeNumber(0, 100)`. Pass other [HTML attributes](/docs/v7/fields/#section-attributes) as the second argument to the field method.

### Prefixes and suffixes

Use `setBefore()` and `setAfter()` to display units without saving them with the value. Both methods work with `text()`, `input()`, `number()`, `time()`, `password()`, and Pro's `range()`. Use `setBeforeIcon()` or `setAfterIcon()` for a Dashicon.

```php
echo $form->number('Price')->setBefore('$')->setAfter('USD');
echo $form->number('Width')->setAfter('px');
echo $form->text('Account')->setBeforeIcon('admin-users');
```

Enter `320` in **Width**. The editor shows `px` beside the number, and the form submits `320` under `width`.

## Password

Call `visibilityToggle()` to let someone check a password while typing. Click the eye button once to reveal the characters and again to mask them.

```php
echo $form->password('Password')->visibilityToggle();
```

The password field starts empty by default, even on a form bound to a saved record. Omit `visibilityToggle()` to keep the input masked throughout editing.

## Hidden

Use `hidden()` to submit a value without displaying a control. Place the hidden field before or after the visible controls to keep the layout consistent.

```php
echo $form->hidden('Record ID');
```

## Submit

Place the submit button after the inputs, inside the form.

```php
echo $form->submit('Save');
```

## Textarea

Use `textarea()` for text with line breaks. Add `autoSize()`, then type several lines and delete a few. The textarea grows and shrinks with the content.

```php
echo $form->textarea('Description')->autoSize();
```

Omit `autoSize()` for a standard textarea. Both versions submit a single string under `description`.

## Text Expand - !!

Use `textexpand()` to let a single-line input expand with the text. For multiple lines, use [Textarea](#section-textarea) with `autoSize()` in Core.

```php
echo $form->textexpand('Title');
```

## Editor - !!

The editor field uses Redactor 3.

```php
echo $form->editor('Page Content');
```

### Config & Plugins

You can configure redactor plugins and language under `config/editor.php`.

### Settings

If you need to set up your own settings for the field, use `setEditorSettings()`.

```php
$settings = (object) ['imageResizable' => false];
echo $form->editor('Page Content')->setEditorSettings($settings);
```

## Radio

Use `radio()` when only one answer can be selected. In `setOptions()`, put the visible label on the left and the submitted value on the right.

```php
$options = ['Small' => 'sm', 'Medium' => 'md', 'Large' => 'lg'];
echo $form->radio('Size')->setOptions($options);
```

Choose **Medium** and save the form. The submitted value for `size` is `'md'`.

### Default Value

To preselect **Medium** for a new record, pass `'md'` to `setDefault()` before rendering the field. A saved selection takes precedence.

```php
echo $form->radio('Size')->setOptions($options)->setDefault('md');
```

### Radio Images

Use `useImages()` to display images as the choices. Supply an image URL in `src` and a submitted value in `value` for each option. The option label supplies the alternative text.

```php
echo $form->radio('Layout')->setOptions([
    'List' => ['src' => get_theme_file_uri('images/list.png'), 'value' => 'list'],
    'Grid' => ['src' => get_theme_file_uri('images/grid.png'), 'value' => 'grid'],
])->useImages()->setDefault('list');
```

### Other option

Add `allowOther()` to a text radio list to let editors enter an answer. Pass a custom label or omit the argument to use **Other**.

```php
echo $form->radio('Size')
    ->setOptions(['Small' => 'sm', 'Medium' => 'md', 'Large' => 'lg'])
    ->allowOther('Custom size');
```

Choose **Custom size**, enter `XL`, and save. The form submits `'XL'` under `size`. Choose **Large** on the next edit and the same key receives `'lg'`. Allow custom text in your validation rule before enabling the extra choice.

## Button Group - !!

**Pro only.** Start by deciding how many options an editor can select. For a single choice with a free-text alternative, see [Radio in Core](#section-radio).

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

## Icon - !!

**Pro only.** Start with a trusted folder of SVG files. For the example below, create an `icons` folder in your theme and add `arrow-right.svg`, `star.svg`, and `heart.svg`. If WordPress lacks an icon you need, we recommend [Lucide](https://lucide.dev/icons/).

Use one SVG per file and a lowercase `.svg` extension. Start each filename with a letter or digit. Use only letters, digits, hyphens, and underscores in the name. The picker skips subdirectories and symbolic links.

Pass the folder’s filesystem path as the second argument to `icon()`.

```php
echo $form->icon('Feature Icon', get_theme_file_path('icons'));
```

Select the arrow and save. The field submits `'arrow-right'` under `feature_icon`. The filename also supplies the accessible name. Use the × button to clear the selection.

By default, TypeRocket embeds previews as image data URLs. For a large set or a Repeater, add the folder’s public URL so browsers can cache individual SVGs.

```php
echo $form->icon('Feature Icon', get_theme_file_path('icons'), get_theme_file_uri('icons'));
```

In your template, check the saved name against the available icons before building the URL. The example uses empty alternative text for a decorative image. If the icon conveys information, supply a meaningful description.

```php
$icon = tr_post_field('feature_icon');
if (in_array($icon, ['arrow-right', 'star', 'heart'], true)) {
    echo '<img src="' . esc_url(get_theme_file_uri("icons/{$icon}.svg")) . '" alt="">';
}
```

To reuse the same folder for [custom button icons](#section-button-group-custom-button-icons), pass the folder path and URL to `setIconDirectory()` and use names such as `arrow-right` in `setIcons()`.

## Checkbox

For one on/off choice, use `checkbox()`. The field name supplies the label above the control. Use `setText()` for the wording beside the checkbox.

```php
echo $form->checkbox('Notifications')->setText('Send email updates');
```

## Checkboxes - !!

**Pro only.** Give each checkbox a key and a label, then call `toggleAll()` to add **Select all** above the options.

```php
echo $form->checkboxes('Notifications')->setOptions([
    'email' => 'Email',
    'sms' => 'Text message',
])->toggleAll();
```

Check **Email** and leave **Text message** clear. **Select all** shows a mixed state. The form submits a value for each option under `notifications`.

```php
$notifications = ['email' => '1', 'sms' => '0'];
```

Click **Select all** to check both options. In a Repeater, the change applies only to the current checkbox group. The Select all control has no separate saved key. For a list of selected values, use a [multiple button group](#section-button-group).

To preselect an option for new records, replace the label string with an array containing `text` and `default`.

```php
echo $form->checkboxes('Notifications')->setOptions([
    'email' => ['text' => 'Email', 'default' => true],
    'sms' => 'Text message',
])->toggleAll();
```

## Toggle

Use `toggle()` to present an on/off choice as a switch.

```php
echo $form->toggle('Notifications')->setText('Send email updates');
```

### Default Value

To start the switch in the on position for a new record, set the default before rendering. A saved off value keeps the switch off.

```php
echo $form->toggle('Notifications')->setDefault(true);
```

## Select

For a dropdown, use the same label and value pairs as [Radio](#section-radio). Choose **Medium** to submit `'md'`.

```php
$options = ['Small' => 'sm', 'Medium' => 'md', 'Large' => 'lg'];
echo $form->select('Size')->setOptions($options);
```

### Multiple

Call `multiple()` when the field can hold several values. Selecting **Small** and **Large** submits `['sm', 'lg']`.

```php
echo $form->select('Sizes')->setOptions($options)->multiple();
```

### Searchable

Use `searchable()` to let editors filter the available options by typing. TypeRocket uses Chosen for the searchable dropdown.

```php
echo $form->select('Size')->setOptions($options)->searchable();
```

### Default Value

Pass the stored value to `setDefault()` to preselect **Medium**.

```php
echo $form->select('Size')->setOptions($options)->setDefault('md');
```

### Option Groups

Nest the options under group labels to organize a long list. The form still submits the selected option value.

```php
echo $form->select('Size')->setOptions([
    'Standard' => $options,
    'Extended' => ['Extra small' => 'xs', 'Extra large' => 'xl'],
]);
```

## WordPress Editor

Use `wpEditor()` for a single WordPress editor on a page. For movable or repeated controls, such as meta boxes, Repeaters, and Matrix components, choose a [Textarea](#section-textarea) or the [Pro Editor](#section-editor).

```php
$wpEditor = $form->wpEditor('Page Content');
```

*Note: The `wpEditor()` field does not include support for shortcodes by default nor does TypeRocket include functionality to enable support.*

### Options

Pass [WordPress editor settings](https://codex.wordpress.org/Function_Reference/wp_editor#Arguments) under `options`. For example, set `media_buttons` to `false` to hide the media buttons. Set `teeny` to `false` to use the full toolbar.

```php
echo $wpEditor->setSetting('options', [
    'media_buttons' => false,
    'teeny' => false,
]);
```

## Color

Start with `color()` to let editors choose a color in the WordPress picker. Each example below builds on the same field.

```php
$color = $form->color('Accent');
```

### Palette

Pass an array of hex colors to `setPalette()`. Open the picker to see the swatches alongside the custom color controls.

```php
$color->setPalette(['#3858e9', '#039379', '#7846b2']);
echo $color;
```

### Transparency

To add opacity to the same picker, call `allowAlpha()` before rendering. For a new record, set a starting color with an eight-digit hex value.

```php
echo $form->color('Accent')
    ->setPalette(['#3858e9', '#039379', '#7846b2'])
    ->allowAlpha()
    ->setDefault('#3858e980');
```

Move the opacity slider and watch the checkerboard show through the preview. At 0% the color is fully transparent. At 100% the color is solid. Each Repeater row has a separate opacity setting.

Read `accent` as one CSS color string. Solid colors use `#RRGGBB`. For transparency, the final two digits in `#RRGGBBAA` supply the opacity. For example, `80` in `#3858e980` means roughly 50% opacity. Allow both six and eight hex digits in your validation rule.

## Swatches - !!

Use the Pro `swatches()` field to offer a fixed set of named, two-color palettes. Each option supplies two hex colors, and the form submits the selected option’s key. For example, the label `Forest Trail` produces the key `forest_trail`. Pass that key to `setDefault()` to preselect the option for new records.

```php
echo $form->swatches('Site Palette')->setOptions([
    'Vibrant' => ['#333333', '#0073aa'],
    'Forest Trail' => ['#247864', '#c5e4d6'],
])->setDefault('forest_trail');
```

For a free-form color picker, use the Core [Color field](#section-color).

## Range - !!

```php
echo $form->range('Years')->setMax(100)->setMin(0)->setStep(1);
```

## Date

Start with `date()`, choose a [jQuery date format](https://api.jqueryui.com/datepicker/#utility-formatDate), and add `clearable()` when a date is optional.

```php
echo $form->date('Date')->setFormat('yy-mm-dd')->clearable();
```

Pick a date, then use the clear button to empty the input. If the form allows removing a saved date, make sure the save handler accepts an empty value.

## WordPress Timezone - !!

Use `wpTimezone()` for the timezone choices available in WordPress settings. Call `setTimezoneSiteDefault()` to use the current site’s timezone as the initial value.

```php
echo $form->wpTimezone('Timezone')->setTimezoneSiteDefault();
```

## Image

Use `image()` to save a single WordPress attachment ID. Create the field, adjust any preview settings, and echo the field inside your form.

```php
$image = $form->image('Photo');
echo $image;
```

Select an image and save the post. To display the image in your template, pass the saved ID to `wp_get_attachment_image()`.

```php
$photo = absint(tr_post_field('photo'));
if ($photo) {
    echo wp_get_attachment_image($photo, 'large');
}
```

### Button Text

```php
$image->setSetting('button', 'Insert Image');
```

Small images stay centered at their original size in a 150 × 150 pixel minimum preview. The striped background shows transparency and leaves space for Edit, Replace and Remove. The preview does not change the uploaded file.

### Light and dark images

To offer two versions of an image, add `colorModes()`. The sun and moon buttons switch the preview between light and dark backgrounds.

```php
echo $form->image('Logo')->colorModes();
```

1. Select the first image. Both modes start with the same attachment. A previously saved logo also appears in both modes.
2. Choose the moon, then click **Insert Image** or **Replace image** on the thumbnail. The Media Library confirmation button names the active mode. The replacement changes only the dark image.
3. Switch back to the sun to check the light image. To use the active image for both modes again, click **Sync all**. A brief highlight shows which controls changed. You can still replace either image independently.

Save the post and check both keys. The light attachment ID stays under `logo`. Enabling `colorModes()` adds `logo_dark` beside `logo`. A missing dark key inherits the original in the editor. Clearing the dark image explicitly saves `0`. If the model restricts writable fields, include both keys.

To choose another key for the dark image, pass `darkName`. In the following version, both `logo` and `night_logo` belong to the same group or Repeater row.

```php
echo $form->image('Logo')->colorModes(darkName: 'night_logo');
```

### Render light and dark images

Use `<picture>` to let the browser choose an image. The template below uses the light logo as the fallback when the dark image is missing or cleared. If only a dark logo exists, the template uses the dark logo for both modes.

```php
$light = absint(tr_post_field('logo'));
$dark = absint(tr_post_field('logo_dark'));
$fallback = $light ?: $dark;

if ($fallback) {
    echo '<picture>';
    if ($dark && $dark !== $fallback && ($url = wp_get_attachment_image_url($dark, 'full'))) {
        echo '<source media="(prefers-color-scheme: dark)" srcset="' . esc_url($url) . '">';
    }
    echo wp_get_attachment_image($fallback, 'full');
    echo '</picture>';
}
```

For a repeated logo, read `$row['logo']` and `$row['logo_dark']` from the same row. A custom `darkName` also changes the key your template reads. Use `setBackgroundDark()` alone if the only change you need is a darker editor canvas.

<span id="section-image-image-side-admin"></span>

### Admin image size

Before rendering `$image`, choose the WordPress image size for the admin preview. The Pro Gallery and Background fields also accept `setAdminImageSize()`. Your template can request a different image size.

```php
$image->setAdminImageSize('thumbnail');
```

### Dark Background

Call `setBackgroundDark()` to make a transparent image easier to see in the editor. The darker canvas leaves the attachment ID unchanged. The Pro Gallery field supports the same setting.

```php
$image->setBackgroundDark();
```

## Image Position - !!

**Pro only.** Use `imagePosition()` to choose one of nine fixed positions. The field starts at `center` unless you supply a different default.

```php
echo $form->imagePosition('Position')->setDefault('top right');
```

Click a square or move the selection with the arrow keys. The selected square grows and takes the admin accent color. Save and read `position` to get one of the following CSS values for `object-position` or `background-position`.

| Left | Center | Right |
| --- | --- | --- |
| `top left` | `top center` | `top right` |
| `center left` | `center` | `center right` |
| `bottom left` | `bottom center` | `bottom right` |

For a precise point on a specific image, use [Background](#section-background).

## Background - !!

**Pro only.** Start with `background()` for one image and one focal point. Select an image, then click or drag in the small overlay. You can also type X and Y percentages. X measures from the left edge and Y from the top.

```php
echo $form->background('Hero');
```

With Media Library focal points enabled, clicking **Use Image** copies the selected image’s default to every enabled device. Images without a saved point start at the center. You can adjust the field without changing the Media Library default. Later changes in the library leave saved fields alone until you select the image again.

The field saves the attachment ID under `id` and the two percentages under `x` and `y`. To adjust the crop separately for different screens, add `responsive()` to the same field definition.

```php
echo $form->background('Hero')->responsive();
```

1. Set the desktop point. Switch to tablet or mobile with the device buttons or arrow keys. Each device uses the same image.
2. Drag the right edge of the preview, or focus the edge and press Left or Right. The pixel readout shows the preview width. Click the readout or press End with the edge focused to restore the width.
3. Adjust the point for the active device. To copy the active point to all three devices, click **Sync all**. You can still adjust each point independently.

Switching devices preserves the preview width. Saving the field stores only the image ID and coordinates. Your theme controls the breakpoints.

Desktop keeps the original `x` and `y` keys. When an older record has only one point, tablet and mobile start with the original coordinates. Saving in responsive mode adds `tablet` and `mobile`.

```php
// Example value for a responsive Hero field.
$hero = [
    'id' => '42',
    'x' => '50', 'y' => '35',
    'tablet' => ['x' => '45', 'y' => '35'],
    'mobile' => ['x' => '30', 'y' => '40'],
];
```

Read the desktop coordinates as the fallback when rendering a post saved before responsive mode was enabled. The following example crops one image with `object-fit: cover`. The percentages run from left to right and top to bottom. A value of `0` places the focus at the edge.

```php
$hero = tr_post_field('hero');
if (is_array($hero) && !empty($hero['id'])) {
    $position = static function (array $point): string {
        $x = max(0, min(100, (int) ($point['x'] ?? 50)));
        $y = max(0, min(100, (int) ($point['y'] ?? 50)));
        return "{$x}% {$y}%";
    };
    echo wp_get_attachment_image((int) $hero['id'], 'full', false, [
        'class' => 'hero-image',
        'style' => '--desktop: ' . $position($hero)
            . '; --tablet: ' . $position($hero['tablet'] ?? $hero)
            . '; --mobile: ' . $position($hero['mobile'] ?? $hero),
    ]);
}
```

```css
.hero-image {
    width: 100%;
    aspect-ratio: 16 / 9;
    height: auto;
    object-fit: cover;
    object-position: var(--desktop);
}
@media (max-width: 960px) {
    .hero-image { aspect-ratio: 4 / 3; object-position: var(--tablet); }
}
@media (max-width: 600px) {
    .hero-image { aspect-ratio: 1; object-position: var(--mobile); }
}
```

For a single point shared wherever an attachment appears, see [Media Library focal points in Core](/docs/v7/media-library-focal-points/). A Background field keeps its own coordinates for this use of the image.

## File

**Core.** The File field saves one attachment ID. Its preview uses the filename extension to choose a WordPress icon for PDFs, images, audio, video, archives, spreadsheets, and other recognized types. Unknown extensions get a generic file icon. Changing the icon leaves the saved value alone.

Use [Video](#section-video) in Pro if a single clip needs alternate sources or a poster.

```php
$file = $form->file('PDF');
```

### Restricted Mime Types

Filter the Media Library picker by MIME type with `setMimeType()`. The equivalent setting is `setSetting('type', 'application/pdf')`.

```php
echo $form->file('Brochure')->setMimeType('application/pdf');
```

WordPress still controls which uploads the site allows. If the document must be a PDF, also check the submitted attachment ID and MIME type in your save handler.

### Button Text

```php
$file->setSetting('button', 'Insert File');
```

## Video - !!

**Pro only.** Use one Video field for all versions of the same clip. To present several separate clips, add one field per [Repeater](#section-repeaters) row.

```php
echo $form->video('Trailer');
```

1. Click **Add videos** and select one or more files from the Media Library. TypeRocket detects the formats. You can add another version or remove a file from the list later.
2. Choose **Select poster** to display an image in place of the gray placeholder.
3. Click **Play** to check the clip inline. Play stays disabled until you add a video. The admin preview waits for playback before requesting the video.

Save the form and inspect `trailer`. The `sources` key holds video attachment IDs. The `poster` key holds the optional image ID. TypeRocket orders MP4 (including M4V), WebM, and OGV sources first, followed by other WordPress video types. Playback depends on browser support for the container and codec.

```php
// Example value for Trailer. Each ID refers to a Media Library attachment.
$trailer = ['sources' => ['81', '82'], 'poster' => '83'];
```

Use the [Pro video helper](/docs/v7/helper-functions/#section-video-player) through the field's debug shortcut to output a `<video>` element with controls, the poster and ordered `<source>` elements. With no valid video, the helper returns an empty string.

```php
echo tr_field(':tr_video:trailer');
```

For a list of clips, add one Video field per Repeater row. Pass each saved video directly to the helper in the template.

```php
echo $form->repeater('Clips')->setTitle('Clip')->showRowNumbers()->setFields([
    $form->video('Video'),
]);
```

In your post template, skip rows without a video.

```php
$clips = tr_post_field('clips');
foreach (is_array($clips) ? $clips : [] as $clip) {
    echo tr_video($clip['video'] ?? null);
}
```

The player defaults to `controls`, `playsinline` and `preload="none"`. The helper skips duplicate IDs, missing attachments, and non-video sources. A missing poster leaves the `poster` attribute off the player.

Pass an attribute array as the second argument to `tr_video()`. Use a string or list of class names for `class`. Set a boolean attribute to `true` to include the attribute. Use `false` or `null` to remove an attribute, including a default such as `controls`.

```php
echo tr_video(tr_post_field('trailer'), [
    'class' => ['trailer', 'wide'],
    'aria-label' => 'Film trailer',
    'preload' => 'metadata',
    'muted' => true,
    'data-section' => 'featured',
]);
```

## File Upload

Use `fileUpload()` for a browser file input. Your application handles the upload and saves any resulting value. To let editors select a Media Library attachment, use [File](#section-file).

Create the upload field **before** opening a TypeRocket form. The field enables `multipart/form-data` when `$form->open()` generates the opening tag.

```php
$file = $form->fileUpload('Document')->accepts(['.pdf']);
echo $form->open();
echo $file;
echo $form->close('Upload');
```

If you create the field later, call `$form->allowFileUploads()` before `$form->open()`. For WordPress admin screens where WordPress generates the form tag, use the hook for the screen you are extending. Choose only the relevant registration below. For term forms, set `$taxonomy` to the taxonomy slug.

```php
function add_form_multipart() {
 echo ' enctype="multipart/form-data"';
}

add_action('post_edit_form_tag', 'add_form_multipart');
add_action( "{$taxonomy}_term_edit_form_tag", 'add_form_multipart');
add_action( "{$taxonomy}_term_new_form_tag", 'add_form_multipart');
add_action( "user_edit_form_tag", 'add_form_multipart');
add_action( "user_new_form_tag", 'add_form_multipart');
```

Check the target screen for upload support before adding a file input. Some WordPress forms, including the standard comment form, need additional handling.

### Multiple

Call `multiple()` to let the browser select several files. Configure the upload handler to process each selected file.

```php
echo $form->fileUpload('Image')->multiple();
```

### Accept

Pass the file extensions to `accepts()` to filter the browser’s file picker. Validate the files again in the upload handler.

```php
echo $form->fileUpload('Image')->accepts(['.png','.jpg','.jpeg','.gif']);
```

### Do Before

To display a previously saved value above the input, pass a callback to `doBefore()`. The callback receives the File Upload field and the model value under the same field name. Return the HTML to place before the file input.

```php
echo $form->fileUpload('Document')->doBefore(function ($field, $value) {
    return is_string($value) ? esc_html($value) : '';
});
```

The callback reads a value your application has already saved. Process new files in the upload handler.

## Gallery - !!

**Pro only.** Galleries save an ordered list of image attachment IDs.

```php
$gallery = $form->gallery('Gallery');
```

### Image count and limit

Call `showCount()` for a live count. Use `setLimit(6)` to show both the count and a maximum above the gallery controls.

```php
echo $form->gallery('Photos')->showCount();
echo $form->gallery('Featured Photos')->setLimit(6);
```

Add six images to **Featured Photos**. The insert button reads **Limit Hit** until you remove an image. If a selection exceeds the remaining space, the editor keeps the existing images and asks for a smaller selection.

Lowering the limit leaves existing images intact. Validate the count on the server if the maximum is a save requirement.

### Button Text

```php
$gallery->setSetting('button', 'Insert Images');
```

## Items

Use `items()` for a list of simple values. Add two entries, then change the order. Save the form to keep the values in the new order. When each entry needs several fields, use a [Repeater](#section-repeaters).

```php
echo $form->items('Labels');
```

### Limit Items

Add `setLimit()` to cap the number of entries in the editor. Enter three labels to reach the limit, then remove one to make room for another.

```php
echo $form->items('Labels')->setLimit(3);
```

## Search & Relationship Field

Choose the source with `setPostTypeOptions()`, `setTaxonomyOptions()`, or `setModelOptions()`. Start with a single selection and add `multiple()` for an ordered list. The following examples show how to read one selected ID and how to loop over several IDs.

! The starter protects built-in search endpoints with `AuthAdmin::class` in the `search` middleware group in `app/Http/Kernel.php`. Review which records each role may search before changing access. Results can include unpublished content. Apply your own visibility checks when rendering links.

### Internal links that follow permalink changes

For a link to a WordPress page, use Search to save the page ID. Resolve its permalink when you render the link. A slug change then takes effect wherever the link appears.

```php
echo $form->search('Destination')->setPostTypeOptions('page');
echo $form->text('Link Text');
```

In your post template, skip empty or unpublished destinations. Use the page title if the editor left the link text blank.

```php
$id = absint(tr_post_field('destination'));
if ($id && get_post_status($id) === 'publish' && ($url = get_permalink($id))) {
    $label = tr_post_field('link_text') ?: get_the_title($id);
    echo '<a href="' . esc_url($url) . '">' . esc_html($label) . '</a>';
}
```

For a taxonomy destination, use `setTaxonomyOptions('category')` and resolve the selected ID with `get_term_link()`. Check for a WordPress error before rendering a term URL.

If editors need to paste an external address or enter an anchor, use the [URL field](#section-url) instead.

### Build a reading list

Use `multiple()` to save an ordered list of IDs. By default, picking a result clears the search text. With `keepSearch` enabled, editors can pick several articles matching the same query. Clearing the search text leaves the chosen items in place. Remove an item with its own × button.

```php
echo $form->search('Reading List')
    ->setPostTypeOptions('post')
    ->multiple()
    ->setSearchConfig(['keepSearch' => true])
    ->setTooltip('Select articles in the order you want readers to see them.');
```

After removing the last selection, the Reading List control submits `'0'`. Check for a list before iterating, skip unpublished articles, and resolve each link when the page loads.

```php
$articles = tr_post_field('reading_list');
$links = [];
foreach (is_array($articles) ? $articles : [] as $article) {
    $id = absint($article);
    if (!$id || get_post_type($id) !== 'post' || get_post_status($id) !== 'publish') {
        continue;
    }
    if ($url = get_permalink($id)) {
        $links[] = '<li><a href="' . esc_url($url) . '">' . esc_html(get_the_title($id)) . '</a></li>';
    }
}
if ($links) {
    echo '<ol>' . implode('', $links) . '</ol>';
}
```

### Search Post Types

You can search all post types - drafts will be included.

```php
echo $form->search('Search')->setPostTypeOptions('any');
```

Also, you can search for a specific post type.

```php
echo $form->search('Search')->setPostTypeOptions('post');
```

### Search Taxonomies

You can search a taxonomy's terms.

```php
echo $form->search('Search')->setTaxonomyOptions('post_tag');
```

Note, post types and taxonomies can not be searched together. However, you can [create a custom search endpoint](/docs/v7/field-types/#section-search-relationship-field-search-url-endpoint) if you have advanced requirements.

### Search Model

You can search by Model class.

```php
$model_class = '\TypeRocket\Models\WPPost';
echo $form->search('Search')->setModelOptions($model_class);
```

TypeRocket models include the `TypeRocket\Models\Traits\Searchable` trait by default.

### Search URL Endpoint

You can set a custom URL endpoint for your search too.

```php
$example_url = site_url('my-api/fonts');
echo $form->search('Font')->setUrlOptions( $example_url );
```

Return a JSON response in this format.

```json
{  
    "search_type":"post_type",  
    "items": [ { "title":"<b>Hello world!</b> (post)", "id":1, "url": null } ],
    "count": "1 in limit of 10"  
}
```

## URL - !!

Use `url()` to save a URL string. Choose a source for the lookup or type an external address, a relative path, or an anchor. A saved URL stays the same when a post slug changes. For links that follow slug changes, save a record ID with [Search](#section-search-relationship-field).

```php
echo $form->url('Button URL')->setPostTypeOptions('page');
echo $form->url('Topic URL')->setTaxonomyOptions('category');
echo $form->url('Product URL')->setModelOptions(\App\Models\Product::class);
```

A custom model must supply a URL through `getSearchUrl()`. The field skips lookups for values starting with `/` or `#`. Escape the saved URL with `esc_url()` before rendering the link.

### Search URL Filter

You can filter how the URL is returned by the field search. For example, you can make URLs return a relative path.

```php
add_filter('typerocket_search_field_result_url', static function ($url): ?string {
    if (!is_string($url) || $url === '') {
        return null;
    }

    $base = rtrim(home_url(), '/');

    return str_starts_with($url, $base . '/') ? substr($url, strlen($base)) : $url;
});
```

## Location - !!

Use `location()` to collect an address and its coordinates.

```php
echo $form->location('Location');
```

To enable Google Maps, add your API key to `wp-config.php`.

```php
define('TYPEROCKET_GOOGLE_MAPS_API_KEY', 'yourapikeyhere');
```

You can also add your API key in the TypeRocket default theme options or under `config/external.php`.

## Data Grid

**Included in Core.** Give editors a data table they can paste into from a spreadsheet. Each column accepts text, numbers, or money in a chosen currency. Editors can insert, duplicate, move, and remove rows or columns, then undo layout changes within the open grid.

```php
echo $form->dataGrid('Inventory')->setColumns([
    'Item',
    ['title' => 'Quantity', 'type' => 'number'],
    ['title' => 'Unit Price', 'type' => 'money', 'currency' => 'USD'],
])->setHeaderRowReadOnly()->setCsvImportEnabled();
```

The default value is an array of `columns` and `rows` with optional `column_types`. CSV import fills the editor. Save the form to persist the array. For private CSV files and revision history, use `storeAsCsv()` with a registered context. See [Data Grid](/docs/v7/data-grid/) for storage, template output, and server validation.

You can put more than one grid in a row or section. See [nested Repeaters](/docs/v7/data-grid/#section-validate-on-save-save-an-optional-grid-in-nested-repeaters) and [Matrix components](/docs/v7/data-grid/#section-data-grids-in-matrix).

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

Group related controls into tabs when a row has several settings. Create the field lists first, add each list to a tab, then pass the tabs to `setFields()`. The Images tab below includes the [Pro Gallery field](#section-gallery). For a Core-only form, omit the Gallery line.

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

## Matrix and Builder

Use Matrix or Builder when editors can mix several types of sections. Both are in Core. Matrix offers a dropdown of components and Builder presents a slide deck. Define the fields in each component with `$this->form()` to keep the component key and any parent group in the submitted names.

[Build a Matrix with Data Grids](/docs/v7/data-grid/#section-data-grids-in-matrix) walks through registration, nested rows, saved values, and validator paths. Pro adds duplication for components that support cloning.

```php
echo $form->matrix('Matrix List');
echo $form->builder('Page Builder');
```

See [Registering components](/docs/v7/extension-page-builder/#section-components) to populate the Matrix dropdown or Builder deck.

For large Matrix or Builder forms, check PHP’s `max_input_vars` against the total number of inputs.

## Repeater, Builder, Matrix JavaScript Hook

Built-in fields handle their own setup. For custom controls, register one [`TypeRocket.repeaterCallbacks` initializer](/docs/v7/javascript-hooks/#section-repeater-and-matrix) and skip hidden row templates.
