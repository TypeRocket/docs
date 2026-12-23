Title: Swatches Field
Description: One swatch key.

---

!!

## Swatches

Use the Pro `swatches()` field to offer a fixed set of named, two-color palettes. Each option supplies two hex colors, and the form submits the selected option’s key. For example, the label `Forest Trail` produces the key `forest_trail`. Pass that key to `setDefault()` to preselect the option for new records.

```php
echo $form->swatches('Site Palette')->setOptions([
    'Vibrant' => ['#333333', '#0073aa'],
    'Forest Trail' => ['#247864', '#c5e4d6'],
])->setDefault('forest_trail');
```

For a free-form color picker, use the Core [Color field](/docs/v7/field-color/).
