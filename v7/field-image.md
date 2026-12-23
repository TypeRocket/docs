Title: Image Field
Description: One WordPress image attachment ID. colorModes() adds a second ID under a sibling key.

---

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
