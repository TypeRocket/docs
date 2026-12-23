Title: Builder Field
Description: Let editors assemble page sections from a slide deck of registered components.

---

## Builder

Use Builder when editors need to choose from several component types. Its picker displays the available components as a slide deck. Use the component's `$this->form()` when defining its fields so the component key and any parent group stay in the submitted names.

```php
echo $form->builder('Page Builder');
```

[Register components](/docs/v7/extension-page-builder/#section-components) so they appear in the picker. The [Page Builder guide](/docs/v7/extension-page-builder/) covers component views, thumbnails, and rendering the saved sections. See [Matrix and Builder](/docs/v7/field-matrix/#section-matrix-and-builder) for shared field behavior, and [JavaScript Hooks](/docs/v7/javascript-hooks/#section-repeater-and-matrix) if a custom control needs to initialize when a component is added.
