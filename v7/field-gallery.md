Title: Gallery Field
Description: A list of image attachment IDs.

---

!!

## Gallery

**Pro only.** Galleries save an ordered list of image attachment IDs.

```php
$gallery = $form->gallery('Gallery');
```

### Image count and limit

Call `showCount()` for a live count. Use `setLimit(6)` to show both the count and a maximum above the gallery controls.

```php
echo $form->gallery('Photos')->showCount();
echo $form->gallery('Featured Photos')->setLimit(6);
```

Add six images to **Featured Photos**. The insert button reads **Limit Hit** until you remove an image. If a selection exceeds the remaining space, the editor keeps the existing images and asks for a smaller selection.

Lowering the limit leaves existing images intact. Validate the count on the server if the maximum is a save requirement.

### Button Text

```php
$gallery->setSetting('button', 'Insert Images');
```
