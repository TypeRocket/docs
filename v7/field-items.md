Title: Items Field
Description: A list of simple input values.

---

## Items

Use `items()` for a list of simple values. Add two entries, then change the order. Save the form to keep the values in the new order. When each entry needs several fields, use a [Repeater](/docs/v7/field-repeater/).

```php
echo $form->items('Labels');
```

### Limit Items

Add `setLimit()` to cap the number of entries in the editor. Enter three labels to reach the limit, then remove one to make room for another.

```php
echo $form->items('Labels')->setLimit(3);
```
