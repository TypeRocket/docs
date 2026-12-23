Title: Input Field
Description: An HTML input value. The number and time helpers set the input type.

---

## Input

Choose the HTML input type with `setType()`. For numbers and times, TypeRocket also provides `number()` and `time()`.

```php
echo $form->input('Email')->setType('email');
echo $form->number('Width');
echo $form->time('Start Time');
```

To set a minimum and maximum together, use `$form->input('Width')->setTypeNumber(0, 100)`. Pass other [HTML attributes](/docs/v7/fields/#section-attributes) as the second argument to the field method.

### Prefixes and suffixes

Use `setBefore()` and `setAfter()` to display units without saving them with the value. Both methods work with `text()`, `input()`, `number()`, `time()`, `password()`, and Pro's `range()`. Use `setBeforeIcon()` or `setAfterIcon()` for a Dashicon.

```php
echo $form->number('Price')->setBefore('$')->setAfter('USD');
echo $form->number('Width')->setAfter('px');
echo $form->text('Account')->setBeforeIcon('admin-users');
```

Enter `320` in **Width**. The editor shows `px` beside the number, and the form submits `320` under `width`.

Use the [Number](/docs/v7/field-number/) and [Time](/docs/v7/field-time/) field pages for the corresponding input helpers.
