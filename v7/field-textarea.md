Title: Textarea Field
Description: Multiline text.

---

## Textarea

Use `textarea()` for text with line breaks. Add `autoSize()`, then type several lines and delete a few. The textarea grows and shrinks with the content.

```php
echo $form->textarea('Description')->autoSize();
```

Omit `autoSize()` for a standard textarea. Both versions submit a single string under `description`.
