Title: Color Field
Description: A color value.

---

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
