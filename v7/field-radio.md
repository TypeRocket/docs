Title: Radio Field
Description: One selected option value.

---

## Radio

Use `radio()` when only one answer can be selected. In `setOptions()`, put the visible label on the left and the submitted value on the right.

```php
$options = ['Small' => 'sm', 'Medium' => 'md', 'Large' => 'lg'];
echo $form->radio('Size')->setOptions($options);
```

Choose **Medium** and save the form. The submitted value for `size` is `'md'`.

### Default Value

To preselect **Medium** for a new record, pass `'md'` to `setDefault()` before rendering the field. A saved selection takes precedence.

```php
echo $form->radio('Size')->setOptions($options)->setDefault('md');
```

### Radio Images

Use `useImages()` to display images as the choices. Supply an image URL in `src` and a submitted value in `value` for each option. The option label supplies the alternative text.

```php
echo $form->radio('Layout')->setOptions([
    'List' => ['src' => get_theme_file_uri('images/list.png'), 'value' => 'list'],
    'Grid' => ['src' => get_theme_file_uri('images/grid.png'), 'value' => 'grid'],
])->useImages()->setDefault('list');
```

### Other option

Add `allowOther()` to a text radio list to let editors enter an answer. Pass a custom label or omit the argument to use **Other**.

```php
echo $form->radio('Size')
    ->setOptions(['Small' => 'sm', 'Medium' => 'md', 'Large' => 'lg'])
    ->allowOther('Custom size');
```

Choose **Custom size**, enter `XL`, and save. The form submits `'XL'` under `size`. Choose **Large** on the next edit and the same key receives `'lg'`. Allow custom text in your validation rule before enabling the extra choice.
