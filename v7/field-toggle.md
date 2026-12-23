Title: Toggle Field
Description: A single on/off value rendered as a switch.

---

## Toggle

Use `toggle()` to present an on/off choice as a switch.

```php
echo $form->toggle('Notifications')->setText('Send email updates');
```

### Default Value

To start the switch in the on position for a new record, set the default before rendering. A saved off value keeps the switch off.

```php
echo $form->toggle('Notifications')->setDefault(true);
```
