Title: Fields
Description: Create a field, follow its name through a form, and read the saved value.

---

## About Fields

Start with one text field. Give the field a name, add a label, and check the key your save handler receives. The same steps apply to [other field types](/docs/v7/field-types/), including images, Repeaters, and Data Grids.

The examples below run inside an existing form or meta box. If you need to create the surrounding form first, see [Forms](/docs/v7/forms/).

## Instancing a Field

Call a field method on the form, configure the returned field object, then use `echo` to display the control.

```php
$form = tr_form();
$field = $form->text('Display Name');
$field->setLabel('Name');
echo $field;
```

Look for **Name** above the text box. Inspect the input in your browser and look for `name="tr[display_name]"`. Changing the label leaves the submitted key `display_name` intact.

The form supplies the model, group, and input prefix when you create the field. Configure the form before creating any fields that depend on those settings.

If you need to construct a field directly, pass the form to the field constructor. The following constructor is equivalent to `$form->text('Display Name')`.

```php
$field = new \TypeRocket\Elements\Fields\Text('Display Name', $form);
```

### Parameters

Most field methods accept four arguments. Start with the name and add the optional arguments as needed.

```php
echo $form->text(
    'Display Name',
    ['maxlength' => 60],
    ['help' => 'Use up to 60 characters.'],
    true
);
```

| Argument | Effect |
| --- | --- |
| Name | `'Display Name'` supplies the initial label and the key `display_name`. |
| Attributes | `maxlength` tells the browser how many characters to accept. |
| Settings | `help` adds instructions below the input. |
| Label visibility | `true` shows the label. Use `false` to hide the label or `setLabel()` to change the wording. |

Two Pro fields take additional arguments after the name. [Button Group](/docs/v7/field-types/#section-button-group) requires a selection mode. [Icon](/docs/v7/field-types/#section-icon) requires a directory and accepts a public URL.

## Field Name

Use `getName()` to check the key TypeRocket derived from the field name. To change the key, call `setName()` before rendering. Set the visible label separately.

```php
$field = $form->text('Display Name');
echo $field->getName(); // display_name

$field->setName('Short Name')->setLabel('Name');
echo $field->getNameAttributeString(); // tr[short_name]
```

When updating an existing form, keep the original key if only the wording needs to change. A renamed field reads from the new key. Existing values stay under the old key until you move the data.

## Groups

Set a group on the form to save related fields under one key. Add a field group when only one field needs another level of nesting.

```php
$form = tr_form()->setGroup('settings');
$title = $form->text('Title');
$image = $form->image('Image')->setGroup('header');

echo $title;
echo $image;
```

Compare the two input names. The form supplies `settings` for both fields. The Image field adds `header` once.

| Field | HTML name | Path after removing the form prefix |
| --- | --- | --- |
| Title | `tr[settings][title]` | `settings.title` |
| Image | `tr[settings][header][image]` | `settings.header.image` |

Use the path relative to the data your validator receives. If the controller already extracted `settings`, the image path starts at `header.image`.

### Getting the group

Inspect the form and field groups separately. Use `getDots()` to see the complete path including the field name.

```php
echo $form->getGroup();  // settings
echo $image->getGroup(); // header
echo $image->getDots();  // settings.header.image
```

### Extending

Use `extend()` to create a grouped copy while keeping the original form available. Create the fields from the copy when several controls share a nested group.

```php
$form = tr_form()->setGroup('settings');
$header = $form->extend('header');

echo $header->text('Title');  // settings.header.title
echo $header->image('Image'); // settings.header.image
echo $form->text('Title');    // settings.title
```

For a single field, `$form->text('header.Title')` or `$form->text('Title')->extend('header')` gives the same path, `settings.header.title`. Keep the return value of `extend()` because the method returns a copy.

## Populate

A field normally reads the current value from the form’s model. Call `setPopulate(false)` to skip the lookup for one field.

```php
$field = tr_form()->text('Display Name')->setPopulate(false);
$populate = $field->getPopulate(); // false
$value = $field->getValue();       // null
```

To skip model values for a whole form, call `$form->setPopulate(false)` before creating the fields. A field can still display a configured default.

## Built-in Fields

Check where the model stores a key before choosing the field name. A built-in key maps to a column on the resource’s main table. WordPress models can also store custom keys as metadata. In debug mode, look for a table icon beside a built-in field’s label.

### Example: Posts builtin fields

For a form bound to a WordPress post, use the column names `post_title` and `post_content` to edit the post title and body. Set shorter labels for the editor.

```php
$form = tr_form();
echo $form->text('post_title')->setLabel('Title');
echo $form->textarea('post_content')->setLabel('Content');
```

Both values belong to the posts table. A separate field named `Subtitle` normally saves as post metadata under `subtitle`. Check the model’s writable fields before adding a control to an existing save flow.

## Attributes

Pass HTML attributes in the second argument to a field method. For a text field, start with a character limit and a CSS class.

```php
$field = tr_form()->text('Title', ['maxlength' => 80, 'class' => 'title']);
```

Field types can render several controls. Check the rendered HTML to see which element receives the attributes.

### Basic attribute methods

Change an attribute with `setAttribute()` and read the result with `getAttribute()`. The shorthand `attr()` accepts a key to read or a key and value to write.

```php
$field->setAttribute('maxlength', 60);
$limit = $field->getAttribute('maxlength'); // 60
$field->attr('placeholder', 'Enter a title');
$hint = $field->attr('placeholder');
$field->removeAttribute('placeholder');
```

Use `getAttributes()` to inspect all attributes. Call `attrExtend()` to merge an array of changes or `attrReset()` to replace the whole array. Let TypeRocket generate input IDs so labels stay connected when rows are duplicated.

### Appending a string to the class attribute

Call `attrClass()` to add a class while preserving existing classes.

```php
$field->attrClass('widefat');
echo $field;
```

Inspect the text input. The class list now includes both `title` and `widefat`.

### Field name attribute

When building a custom field, use `getNameAttributeString()` to generate the HTML name from the form prefix, group, and field name.

```php
$field = tr_form()->setGroup('settings')->text('Title');
echo $field->getNameAttributeString(); // tr[settings][title]
```

## Settings

Settings control how TypeRocket builds a field. For example, `help` adds text below the control. You can supply the setting when you create the field or change the instructions later with `setHelp()`.

```php
$field = tr_form()->text('Title', [], ['help' => 'Use a short title.']);
$field->setHelp('Use up to 60 characters.');
echo $field->getSetting('help'); // Use up to 60 characters.
```

| To change a setting | Method |
| --- | --- |
| Set one key | `setSetting($key, $value)` |
| Supply a fallback for an empty or missing setting | `maybeSetSetting($key, $value)` |
| Remove one key | `removeSetting($key)` |
| Read all settings | `getSettings()` |
| Merge several changes | `settingsExtend($settings)` |
| Replace all settings, including the label | `setSettings($settings)` |

## Help Text

Add `setHelp()` for instructions everyone should see. Use `setTooltip()` for an optional explanation beside the label. Both methods work on the same field.

```php
$form = tr_form();
echo $form->text('Title', ['maxlength' => 60])
    ->setHelp('Use up to 60 characters.')
    ->setTooltip('The title also appears in search results.');
```

The character limit appears below the input. The question mark beside **Title** opens the explanation about search results. Neither message changes the submitted value.

### Label tooltips

Core and Pro fields have no predefined tooltips. To add a tooltip, pass plain text to `setTooltip()`. The optional second argument supplies the button’s accessible name and the hint shown on hover or keyboard focus. By default, the button name starts with “Help for” followed by the field label.

```php
echo $form->search('Destination')
    ->setPostTypeOptions('page')
    ->setTooltip(
        'Search by page title. The link follows future changes to the page URL.',
        'How page links work'
    );
```

On WordPress 7.1 and later, focus the question mark and press Enter or Space. Press Escape to close the explanation. Each Repeater row has a separate button, including new and duplicated rows.

On earlier versions of WordPress or when the field label is hidden, TypeRocket shows the explanation below the field alongside any `setHelp()` text.

### Field border colors

Set both custom properties on the form or a surrounding container to limit color changes to the fields inside. TypeRocket uses `--tr-border-color` (default `#ccd0d4`) for borders and the resting tooltip icon. The `--tr-input-border-color` property (default `#7e8993`) controls borders on input prefixes and suffixes, expanding text fields, and Chosen controls. WordPress supplies the default border on standard inputs.

```css
.product-settings {
    --tr-border-color: #788694;
    --tr-input-border-color: #5b6671;
}
```

## Label

Change the wording above a field with `setLabel()`. The input below still submits under `tr[display_name]`.

```php
$field = tr_form()->text('Display Name')->setLabel('Name');
echo $field;
```

### Get the label

Read the visible wording with `getLabel()`.

```php
echo $field->getLabel(); // Name
```

### Label option

Call `setLabelOption(false)` to hide the visible label. Give the input an accessible name, for example with `aria-label`.

```php
$field = tr_form()->text('Display Name', ['aria-label' => 'Name']);
echo $field->setLabelOption(false);
```

### Get the label option

Use `getLabelOption()` to check whether TypeRocket will render the label.

```php
$showLabel = $field->getLabelOption(); // false
```

## Getting the value

Call `getValue()` on a field connected to a model. For a post with a saved `display_name`, the following example reads the name before rendering the text box.

```php
$field = tr_form()->text('Display Name');
$name = $field->getValue();
echo $field;
```

The browser sends edits when the form is submitted. Read the submitted value in the save handler. To read the saved value later in a post template, use `tr_post_field('display_name')`.

## Required Fields

Start with a [server-side validation rule](/docs/v7/validator/) to require a value on save. Add `markLabelRequired()` to show an asterisk beside the field label. For browser validation as well, add the HTML `required` attribute.

```php
echo tr_form()->text('Display Name')
    ->markLabelRequired()
    ->setAttribute('required', 'required');
```

On text fields, `setRequired()` adds both the asterisk and the HTML attribute. In a long or tabbed form, check whether the browser can focus each required field when the form opens with some controls hidden.

## Set Display Capability

Pass a WordPress capability to `setDisplayCapability()` to control who sees the field.

```php
echo tr_form()->text('Internal Note')->setDisplayCapability('edit_others_posts');
```

Check permissions again in the save handler. When a user cannot edit the field, leave the saved value unchanged.
