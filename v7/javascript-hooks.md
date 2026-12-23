Title: JavaScript Hooks
Description: Initialize custom controls in Repeaters and Matrix components and handle REST responses.

---

## Getting Started

Choose `TypeRocket.repeaterCallbacks` to initialize fields in new groups. Choose `TypeRocket.httpCallbacks` to handle responses after a REST request.

## HTTP

The HTTP callback lets you modify and respond to the [REST API's](https://typerocket.com/docs/v7/rest-api/) JSON response.

```javascript
TypeRocket.httpCallbacks.push(function(response) {
   // do something
});
```

### Example: Replacing flash with Sweet Alert

To display the response with [Sweet Alert](https://sweetalert.js.org/), load Sweet Alert first. In the callback, turn off the built-in flash message and pass the response text to `swal()`.

```javascript
TypeRocket.httpCallbacks.push(function(response) {
    response.flash = false;

    const type = response.valid ? 'success' : 'error';
    const title = response.valid ? 'Success!' : 'Error!';
    swal(title, response.message, type);
});
```

Save a form to test the callback. A successful save should display **Success!** with the response message.

## Repeater and Matrix

Core runs `TypeRocket.repeaterCallbacks` when adding a Repeater row or an Ajax-loaded Matrix component. The same hook handles Builder groups and Pro duplicates. Each callback receives a jQuery object scoped to the new group. Built-in fields such as [Data Grid](/docs/v7/data-grid/) already use this hook.

For a custom field, use one function to initialize existing controls and newly added groups. Start with a textarea and an output element in the same wrapper.

```html
<div class="counted-field">
    <label>Description <textarea class="js-counted"></textarea></label>
    <output></output>
</div>
```

Load the following script after TypeRocket’s scripts. Call `initialize()` once on document ready and register the same function for future groups.

```javascript
jQuery(function ($) {
    const initialized = new WeakSet();

    function initialize($group) {
        $group.find('textarea.js-counted').addBack('textarea.js-counted').each(function () {
            if (this.closest('.tr-repeater-group-template') || initialized.has(this)) {
                return;
            }
            const output = this.closest('.counted-field')?.querySelector('output');
            if (!output) return;

            initialized.add(this);
            const update = () => { output.textContent = String(this.value.length); };
            this.addEventListener('input', update);
            update();
        });
    }

    TypeRocket.repeaterCallbacks.push(initialize);
    initialize($(document));
});
```

- Hidden Repeater templates hold input names in `data-tr-name`. Leave those templates untouched, even inside an active parent row. TypeRocket assigns names when it creates a live row.
- Repeater callbacks can run before insertion. Search inside the supplied group. If you need layout measurements, wait for the next animation frame and check `element.isConnected`. Matrix inserts its Ajax response before running the callbacks.
- The `WeakSet` tracks the actual node. A second pass skips the same control, while a clone gets its own listener. A copied `data-initialized` attribute could cause a clone to skip setup.
To check the result, type in an existing row and watch the character count change. Add a row, then duplicate a parent containing a nested row. Type different text in the original and the copy. Each counter should follow only the adjacent textarea.

### Repeater, Builder, Matrix JavaScript Hook

Built-in fields handle their own setup. For custom controls, register one [`TypeRocket.repeaterCallbacks` initializer](#section-repeater-and-matrix) and skip hidden row templates.

## JavaScript Helpers

TypeRocket provides a helper object located at `window.trHelpers`. If you need to access these helpers from the front-end be sure you [have front-end mode enabled](/docs/v7/front-end-mode/).

### Site URL

```js
let site_url = window.trHelpers.site_uri;
```

### Nonce

```js
let tr_nonce = window.trHelpers.nonce;
```