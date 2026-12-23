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
| Manage prices or specifications | [Data Grid](/docs/v7/data-grid/) for tables, [Repeaters](/docs/v7/field-repeater/) for groups of fields | Duplicate entire Repeater rows and cloneable Matrix components |
| Choose a layout or display setting | [Radio](/docs/v7/field-radio/) with an optional custom answer | [Button Group](/docs/v7/field-button-group/) with icon presets, [Icon](/docs/v7/field-icon/) for a folder of SVGs |
| Control how an image appears | [Image](/docs/v7/field-image/#section-image-light-and-dark-images) for separate light and dark attachments | [Image Position](/docs/v7/field-image-position/) for nine fixed points, [Background](/docs/v7/field-background/) for precise responsive crops |
| Pick media | [File](/docs/v7/field-file/) or [Image](/docs/v7/field-image/) for one attachment | [Gallery](/docs/v7/field-gallery/) for ordered photos, [Video](/docs/v7/field-video/) for one clip with several sources |
| Link to content | [Search](/docs/v7/field-search/) for a record ID or reading list | [URL](/docs/v7/field-url/) for a typed or selected URL |
| Guide someone through a long form | [Label tooltips and help text](/docs/v7/fields/#section-help-text), [numbered rows](/docs/v7/field-repeater/#section-repeaters-row-numbers) | [Checkboxes](/docs/v7/field-checkboxes/) with Select all |

Most methods accept a name, HTML attributes, field settings, and a label visibility flag. See [field parameters](/docs/v7/fields/#section-instancing-a-field-parameters) for a complete example. In Pro, `buttonGroup()` requires a selection mode after the name. `icon()` takes a directory and an optional public URL after the name.

## Field Types

Core fields are available in Open and Pro installs. Pro fields use the `TypeRocket\Pro\Elements\Traits\AdvancedFields` trait, which the Pro plugin includes in its form class. Add the trait to your application’s form class if you install Pro with Composer or supply your own form override. See [Pro Upgrade Overrides](/docs/v7/install-via-plugin/#section-create-override-folders-pro-upgrade-overrides).

The catalog lists the values submitted by each control. The model or save handler decides where to store each value and whether to validate or cast the input before saving.

### Core fields

- <span id="section-text"></span>[`text()`](/docs/v7/field-text/) — Single-line text.
- <span id="section-input"></span><span id="section-input-prefixes-and-suffixes"></span>[`input()`](/docs/v7/field-input/) — An HTML input value. The number and time helpers set the input type.
- [`number()`](/docs/v7/field-number/) — An input with the HTML number type.
- [`time()`](/docs/v7/field-time/) — An input with the HTML time type.
- <span id="section-password"></span>[`password()`](/docs/v7/field-password/) — Text entered in a masked input.
- <span id="section-hidden"></span>[`hidden()`](/docs/v7/field-hidden/) — A value included with the form submission without a visible control.
- <span id="section-submit"></span>[`submit()`](/docs/v7/field-submit/) — A button that submits the form.
- <span id="section-textarea"></span>[`textarea()`](/docs/v7/field-textarea/) — Multiline text.
- <span id="section-radio"></span><span id="section-radio-default-value"></span><span id="section-radio-radio-images"></span><span id="section-radio-other-option"></span>[`radio()`](/docs/v7/field-radio/) — One selected option value.
- <span id="section-checkbox"></span>[`checkbox()`](/docs/v7/field-checkbox/) — A single on/off value.
- <span id="section-toggle"></span><span id="section-toggle-default-value-1"></span>[`toggle()`](/docs/v7/field-toggle/) — A single on/off value rendered as a switch.
- <span id="section-select"></span><span id="section-select-multiple"></span><span id="section-select-searchable"></span><span id="section-select-default-value-2"></span><span id="section-select-option-groups"></span>[`select()`](/docs/v7/field-select/) — One option value or a list of values in multiple mode.
- <span id="section-wordpress-editor"></span><span id="section-wordpress-editor-options"></span>[`wpEditor()`](/docs/v7/field-wordpress-editor/) — Rich text from the WordPress editor.
- <span id="section-color"></span><span id="section-color-palette"></span><span id="section-color-transparency"></span>[`color()`](/docs/v7/field-color/) — A color value.
- <span id="section-date"></span>[`date()`](/docs/v7/field-date/) — A date string in the configured format.
- <span id="section-image"></span><span id="section-image-button-text"></span><span id="section-image-light-and-dark-images"></span><span id="section-image-render-light-and-dark-images"></span><span id="section-image-admin-image-size"></span><span id="section-image-dark-background"></span>[`image()`](/docs/v7/field-image/) — One WordPress image attachment ID. `colorModes()` adds a second ID under a sibling key.
- <span id="section-file"></span><span id="section-file-restricted-mime-types"></span><span id="section-file-button-text-1"></span>[`file()`](/docs/v7/field-file/) — One WordPress attachment ID.
- <span id="section-file-upload"></span><span id="section-file-upload-multiple-1"></span><span id="section-file-upload-accept"></span><span id="section-file-upload-do-before"></span>[`fileUpload()`](/docs/v7/field-file-upload/) — A file upload. Provide a save handler to process the file.
- <span id="section-items"></span><span id="section-items-limit-items"></span>[`items()`](/docs/v7/field-items/) — A list of simple input values.
- <span id="section-search-relationship-field"></span><span id="section-search-relationship-field-internal-links-that-follow-permalink-changes"></span><span id="section-search-relationship-field-build-a-reading-list"></span><span id="section-search-relationship-field-search-post-types"></span><span id="section-search-relationship-field-search-taxonomies"></span><span id="section-search-relationship-field-search-model"></span><span id="section-search-relationship-field-search-url-endpoint"></span>[`search()`](/docs/v7/field-search/) — A record ID or selection value, or a list in multiple mode. Configure the source to search.
- <span id="section-data-grid"></span>[`dataGrid()`](/docs/v7/data-grid/) — A grid array by default. Private CSV storage keeps cells in a file and saves a reference with the record.
- <span id="section-repeaters"></span><span id="section-repeaters-fields"></span><span id="section-repeaters-titles"></span><span id="section-repeaters-row-numbers"></span><span id="section-repeaters-nested-fields-and-duplication"></span><span id="section-repeaters-limit-items-1"></span><span id="section-repeaters-controls"></span><span id="section-repeaters-tabs"></span>[`repeater()`](/docs/v7/field-repeater/) — A collection of repeated groups. Configure the fields in each group.
- <span id="section-matrix-and-builder"></span>[`matrix()`](/docs/v7/field-matrix/) — A collection of component data. Register the components the editor can add.
- [`builder()`](/docs/v7/field-builder/) — A collection of component data selected from a slide deck.

### Pro fields

- <span id="section-button-group"></span><span id="section-button-group-alignment-presets"></span><span id="section-button-group-text-and-selection-presets"></span><span id="section-button-group-horizontal-and-vertical-button-groups"></span><span id="section-button-group-custom-button-icons"></span>[`buttonGroup()`](/docs/v7/field-button-group/) — One value or a list of values, with optional icons or alignment presets.
- <span id="section-icon"></span>[`icon()`](/docs/v7/field-icon/) — The selected SVG filename without its extension.
- <span id="section-text-expand"></span>[`textexpand()`](/docs/v7/field-text-expand/) — Text in an input that expands to fit its content.
- <span id="section-editor"></span><span id="section-editor-config-plugins"></span><span id="section-editor-settings"></span>[`editor()`](/docs/v7/field-editor/) — Rich text from Redactor. Configure the editor in `config/editor.php`.
- <span id="section-checkboxes"></span>[`checkboxes()`](/docs/v7/field-checkboxes/) — An array of on/off values keyed by option.
- <span id="section-swatches"></span>[`swatches()`](/docs/v7/field-swatches/) — One swatch key.
- <span id="section-range"></span>[`range()`](/docs/v7/field-range/) — One numeric slider value.
- <span id="section-image-position"></span>[`imagePosition()`](/docs/v7/field-image-position/) — One of nine CSS positions, independent of an image.
- <span id="section-background"></span>[`background()`](/docs/v7/field-background/) — An attachment ID and focal-point coordinates, optionally per device.
- <span id="section-video"></span>[`video()`](/docs/v7/field-video/) — A list of video attachment IDs and an optional poster ID. Render with `tr_video()`.
- <span id="section-gallery"></span><span id="section-gallery-image-count-and-limit"></span><span id="section-gallery-button-text-2"></span>[`gallery()`](/docs/v7/field-gallery/) — A list of image attachment IDs.
- <span id="section-url"></span><span id="section-url-search-url-filter"></span>[`url()`](/docs/v7/field-url/) — A URL string with optional lookup of existing content.
- <span id="section-location"></span>[`location()`](/docs/v7/field-location/) — Address fields and coordinates. Configure Google Maps for geocoding.
- <span id="section-wordpress-timezone"></span>[`wpTimezone()`](/docs/v7/field-wordpress-timezone/) — A WordPress timezone value.

<span id="section-repeater-builder-matrix-javascript-hook"></span>For custom controls in repeated groups, see [Repeater, Builder, Matrix JavaScript Hook](/docs/v7/javascript-hooks/#section-repeater-and-matrix-repeater-builder-matrix-javascript-hook).
