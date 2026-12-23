Title: Password Field
Description: Text entered in a masked input.

---

## Password

Call `visibilityToggle()` to let someone check a password while typing. Click the eye button once to reveal the characters and again to mask them.

```php
echo $form->password('Password')->visibilityToggle();
```

The password field starts empty by default, even on a form bound to a saved record. Omit `visibilityToggle()` to keep the input masked throughout editing.
