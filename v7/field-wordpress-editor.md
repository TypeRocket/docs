Title: WordPress Editor Field
Description: Rich text from the WordPress editor.

---

## WordPress Editor

Use `wpEditor()` for a single WordPress editor on a page. For movable or repeated controls, such as meta boxes, Repeaters, and Matrix components, choose a [Textarea](/docs/v7/field-textarea/) or the [Pro Editor](/docs/v7/field-editor/).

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
