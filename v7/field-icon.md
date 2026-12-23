Title: Icon Field
Description: The selected SVG filename without its extension.

---

!!

## Icon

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

To reuse the same folder for [custom button icons](/docs/v7/field-button-group/#section-button-group-custom-button-icons), pass the folder path and URL to `setIconDirectory()` and use names such as `arrow-right` in `setIcons()`.
