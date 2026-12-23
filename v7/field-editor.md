Title: Editor Field
Description: Rich text from Redactor. Configure the editor in config/editor.php.

---

!!

## Editor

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
