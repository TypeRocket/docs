Title: Image Position Field
Description: One of nine CSS positions, independent of an image.

---

!!

## Image Position

**Pro only.** Use `imagePosition()` to choose one of nine fixed positions. The field starts at `center` unless you supply a different default.

```php
echo $form->imagePosition('Position')->setDefault('top right');
```

Click a square or move the selection with the arrow keys. The selected square grows and takes the admin accent color. Save and read `position` to get one of the following CSS values for `object-position` or `background-position`.

| Left | Center | Right |
| --- | --- | --- |
| `top left` | `top center` | `top right` |
| `center left` | `center` | `center right` |
| `bottom left` | `bottom center` | `bottom right` |

For a precise point on a specific image, use [Background](/docs/v7/field-background/).
