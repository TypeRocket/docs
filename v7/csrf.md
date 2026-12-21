Title: CSRF
Description: CSRF protection.

---

## Getting Started

When a signed-in user saves a form, the application needs to distinguish a submission from your site from one forged elsewhere. WordPress provides the nonce functions for doing that. If you build the form and its handler yourself, your code needs to include the nonce and verify it before applying the update. [WordPress nonces](https://developer.wordpress.org/apis/security/nonces/)

TypeRocket connects those two steps for its forms and handlers. The starter registers `\App\Http\Middleware\VerifyNonce` in the kernel’s `http` group, where it checks the TypeRocket nonce on non-GET requests. When you add TypeRocket fields to a WordPress editor, the built-in WordPress hook responder verifies the TypeRocket form nonce before dispatching to the controller.

Verify the user’s capabilities or model policy as well as the nonce. See [WordPress nonce security](https://developer.wordpress.org/apis/security/nonces/#nonce-security).

```php
class Kernel extends \TypeRocket\Http\HttpKernel
{
    protected $middleware = [
        'hooks' =>
            [],
        'http' =>
            [ \App\Http\Middleware\VerifyNonce::class ],
        // Other middleware.
    ];
}
```

When TypeRocket builds the form, `open()` includes the nonce field the middleware expects. This keeps the markup and verification in sync.

```php
$form = tr_form([]);
echo $form->open();
echo $form->text('Name');
echo $form->close('Save');
```

If you already have your own HTML form and submit it to a TypeRocket route, keep that markup and add the nonce field with `tr_field_nonce()`.

```html
<form method="post">
<?php echo tr_field_nonce(); ?>
</form>
```

## axios

Pass the TypeRocket nonce in the header for the request to your TypeRocket route. In a PHP template, generate it with `tr_nonce()`. This example assumes you have registered `/api/contact/` on your site. See [Axios request configuration](https://axios.rest/pages/advanced/request-config).

```html
<script>
const endpoint = <?php echo wp_json_encode(get_site_url(null, '/api/contact/')); ?>;
const nonce = <?php echo wp_json_encode(tr_nonce()); ?>;

axios.post(endpoint, { tr: { name: 'Alex' } }, {
    headers: { 'X-WP-NONCE': nonce },
});
</script>
```

## Excluding Routes

You can exclude specific routes from the CSRF check if you like by adding those routes to your `\App\Http\Middleware\VerifyNonce` middleware `$except` property. You can also use the wildcard `*` to match any value for a specific path part. 

```php
class VerifyNonce extends BaseVerify  {

    public $except = [
        'api/my-path',
        'api/public/*'
    ];

}
```
