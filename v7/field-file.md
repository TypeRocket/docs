Title: File Field
Description: One WordPress attachment ID.

---

## File

**Core.** The File field saves one attachment ID. Its preview uses the filename extension to choose a WordPress icon for PDFs, images, audio, video, archives, spreadsheets, and other recognized types. Unknown extensions get a generic file icon. Changing the icon leaves the saved value alone.

Use [Video](/docs/v7/field-video/) in Pro if a single clip needs alternate sources or a poster.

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
