Title: Select Field
Description: One option value or a list of values in multiple mode.

---

## Select

For a dropdown, use the same label and value pairs as [Radio](/docs/v7/field-radio/). Choose **Medium** to submit `'md'`.

```php
$options = ['Small' => 'sm', 'Medium' => 'md', 'Large' => 'lg'];
echo $form->select('Size')->setOptions($options);
```

### Multiple

Call `multiple()` when the field can hold several values. Selecting **Small** and **Large** submits `['sm', 'lg']`.

```php
echo $form->select('Sizes')->setOptions($options)->multiple();
```

### Searchable

Use `searchable()` to let editors filter the available options by typing. TypeRocket uses Chosen for the searchable dropdown.

```php
echo $form->select('Size')->setOptions($options)->searchable();
```

### Default Value

Pass the stored value to `setDefault()` to preselect **Medium**.

```php
echo $form->select('Size')->setOptions($options)->setDefault('md');
```

### Option Groups

Nest the options under group labels to organize a long list. The form still submits the selected option value.

```php
echo $form->select('Size')->setOptions([
    'Standard' => $options,
    'Extended' => ['Extra small' => 'xs', 'Extra large' => 'xl'],
]);
```
