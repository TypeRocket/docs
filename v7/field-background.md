Title: Background Field
Description: An attachment ID and focal-point coordinates, optionally per device.

---

!!

## Background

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
