Title: Text Field
Description: Single-line text.

---

## Text

Use `text()` for a single line. Call `setLabel()` to change the wording above the input while keeping the original key. The following field still submits under `short_title`.

```php
echo $form->text('Short Title')->setLabel('Title');
```
