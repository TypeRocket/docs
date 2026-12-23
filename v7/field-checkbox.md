Title: Checkbox Field
Description: A single on/off value.

---

## Checkbox

For one on/off choice, use `checkbox()`. The field name supplies the label above the control. Use `setText()` for the wording beside the checkbox.

```php
echo $form->checkbox('Notifications')->setText('Send email updates');
```
