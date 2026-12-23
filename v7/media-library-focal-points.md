Title: Media Library Focal Points
Description: Choose a default focal point for a WordPress image, use it in a theme, and customize the crop for individual Pro Background fields.

---

A portrait might appear in a wide banner and a square card. If the subject’s face sits near the top of the photo, a centered crop can cut it off. With TypeRocket Core, you can mark the face once in the WordPress Media Library and use that point in both layouts.

**Your theme must use the focal point for it to affect the site.** The setting leaves the uploaded file and WordPress thumbnails unchanged.

## Set a focal point

1. Open an image in **Media → Library** or select it in the editor’s media picker. You need permission to edit the image.
2. Choose **Pick Focal Point**. Click or drag on the small image in the top left to mark the part you want to keep in view. The larger preview shows the crop.
3. Drag the right edge to try different widths. Click the pixel readout to restore the full width. With the edge focused, you can also press the arrow keys to resize or **End** to restore it.
4. Choose **Apply** to use the new point or **Cancel** to discard your changes. WordPress saves the point in the media popup. On the full **Edit Media** screen, also click **Update**.

You can enter percentages directly in the X and Y inputs. X runs from left to right and Y runs from top to bottom. Both accept whole numbers from 0 to 100. Set both to 50 to return to center.

The image has one default point for all screen sizes. The preview width is temporary.

## Use the point in your theme

Pass the WordPress attachment ID to `tr_object_position()` to get a CSS position such as `50% 25%`. This example uses the current post’s featured image.

```php
$imageId = get_post_thumbnail_id();

if ($imageId) {
    echo wp_get_attachment_image($imageId, 'full', false, [
        'class' => 'article-cover',
        'style' => 'object-position: ' . tr_object_position($imageId) . ';',
    ]);
}
```

Set the shape of the image in your stylesheet. With `object-fit: cover`, the browser fills the available space and uses the focal point to position the image.

```css
.article-cover {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
}

@media (max-width: 600px) {
    .article-cover {
        aspect-ratio: 1;
    }
}
```

For a CSS background, use the same value for `background-position` with `background-size: cover`. Choose an image size that still contains the subject. CSS cannot restore parts already cropped out of a thumbnail.

To read the coordinates separately, use `tr_focal_point()`.

```php
$point = tr_focal_point($imageId);
// ['x' => 50, 'y' => 25]
```

Both helpers read the attachment’s current point when the template renders. If the image has no saved point, they return the center.

## Override the point in a Pro field

When you click **Use Image** in a [Background field](/docs/v7/field-types/#section-background), TypeRocket Pro copies the image’s current default into that field. With `responsive()`, desktop, tablet, and mobile all start at the same point.

```php
echo $form->background('Hero')->responsive();
```

For example, switch to mobile and move the point to suit a narrow hero. The desktop and tablet points stay where they were. **Sync all** copies the active point to the other devices in this field.

Saving the field leaves the Media Library default alone. Later changes in the library leave your saved field coordinates intact. Selecting the image again with **Use Image** replaces the field’s coordinates with the latest default.

## Storage

Core stores the point in the attachment’s `_tr_focal_point` post meta under the `default` key.

```php
['default' => ['x' => 50, 'y' => 25]]
```

Existing images need no migration. Opening an image creates no metadata. Returning to center removes the `default` group and deletes the meta entry if no other groups remain.

## Disable Media Library focal points

Core enables this feature by default, including on installations without a [configuration file](/docs/v7/configuration/) for media. To disable it, set `focal_point` to `false` in `config/media.php`.

```php
<?php
return [
    'focal_point' => false,
];
```

You can also register this filter before `admin_init`.

```php
add_filter('typerocket_media_focal_point_enabled', '__return_false');
```

Disabling the feature hides the controls in WordPress and stops Pro fields from copying the point on selection. Saved points remain available to the template helpers.
