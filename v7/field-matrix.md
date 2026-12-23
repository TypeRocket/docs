Title: Matrix Field
Description: A collection of component data. Register the components the editor can add.

---

## Matrix and Builder

Use Matrix or Builder when editors can mix several types of sections. Both are in Core. Matrix offers a dropdown of components and Builder presents a slide deck. Define the fields in each component with `$this->form()` to keep the component key and any parent group in the submitted names.

[Build a Matrix with Data Grids](/docs/v7/data-grid/#section-data-grids-in-matrix) walks through registration, nested rows, saved values, and validator paths. Pro adds duplication for components that support cloning.

```php
echo $form->matrix('Matrix List');
echo $form->builder('Page Builder');
```

See [Registering components](/docs/v7/extension-page-builder/#section-components) to populate the Matrix dropdown or Builder deck.

For large Matrix or Builder forms, check PHP’s `max_input_vars` against the total number of inputs.

See the [Builder field](/docs/v7/field-builder/) for the slide deck and links to the component and rendering guides.
