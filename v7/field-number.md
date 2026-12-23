Title: Number Field
Description: Add a numeric HTML input to a TypeRocket form.

---

## Number

Use the number helper to render an HTML number input.

```php
echo $form->number('Width');
```

Pass `min`, `max`, or `step` as HTML attributes when the control needs bounds or increments. Validate numeric values in your save handler. See [Input](/docs/v7/field-input/) for `setTypeNumber()` and [Prefixes and suffixes](/docs/v7/field-input/#section-input-prefixes-and-suffixes) for displaying units.
