Title: File Upload Field
Description: A file upload. Provide a save handler to process the file.

---

## File Upload

Use `fileUpload()` for a browser file input. Your application handles the upload and saves any resulting value. To let editors select a Media Library attachment, use [File](/docs/v7/field-file/).

Create the upload field **before** opening a TypeRocket form. The field enables `multipart/form-data` when `$form->open()` generates the opening tag.

```php
$file = $form->fileUpload('Document')->accepts(['.pdf']);
echo $form->open();
echo $file;
echo $form->close('Upload');
```

If you create the field later, call `$form->allowFileUploads()` before `$form->open()`. For WordPress admin screens where WordPress generates the form tag, use the hook for the screen you are extending. Choose only the relevant registration below. For term forms, set `$taxonomy` to the taxonomy slug.

```php
function add_form_multipart() {
 echo ' enctype="multipart/form-data"';
}

add_action('post_edit_form_tag', 'add_form_multipart');
add_action( "{$taxonomy}_term_edit_form_tag", 'add_form_multipart');
add_action( "{$taxonomy}_term_new_form_tag", 'add_form_multipart');
add_action( "user_edit_form_tag", 'add_form_multipart');
add_action( "user_new_form_tag", 'add_form_multipart');
```

Check the target screen for upload support before adding a file input. Some WordPress forms, including the standard comment form, need additional handling.

### Multiple

Call `multiple()` to let the browser select several files. Configure the upload handler to process each selected file.

```php
echo $form->fileUpload('Image')->multiple();
```

### Accept

Pass the file extensions to `accepts()` to filter the browser’s file picker. Validate the files again in the upload handler.

```php
echo $form->fileUpload('Image')->accepts(['.png','.jpg','.jpeg','.gif']);
```

### Do Before

To display a previously saved value above the input, pass a callback to `doBefore()`. The callback receives the File Upload field and the model value under the same field name. Return the HTML to place before the file input.

```php
echo $form->fileUpload('Document')->doBefore(function ($field, $value) {
    return is_string($value) ? esc_html($value) : '';
});
```

The callback reads a value your application has already saved. Process new files in the upload handler.
