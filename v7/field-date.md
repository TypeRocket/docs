Title: Date Field
Description: A date string in the configured format.

---

## Date

Start with `date()`, choose a [jQuery date format](https://api.jqueryui.com/datepicker/#utility-formatDate), and add `clearable()` when a date is optional.

```php
echo $form->date('Date')->setFormat('yy-mm-dd')->clearable();
```

Pick a date, then use the clear button to empty the input. If the form allows removing a saved date, make sure the save handler accepts an empty value.
