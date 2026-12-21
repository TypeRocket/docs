Title: Requests
Description: Requests are objects that represent the HTTP requests.

---

## What Is A Request?

If a WordPress callback only needs one query parameter, reading that value directly can be enough. In a TypeRocket controller, the `Request` object is useful when the same action receives values from an HTML form or a JSON submission. The controller can ask for the same field path in either case.

! **Note**: The Request object removes WordPress-added slashes when reading `$_POST` and `$_GET`. It decodes a JSON body directly.

## Make Request

You can make a `\TypeRocket\Http\Request` object 3 ways:

```php
$request = new \TypeRocket\Http\Request();
$request = tr_request();
$request = \TypeRocket\Http\Request::new();
```

## Get Fields

TypeRocket forms group their inputs under a prefix such as `tr`. Use `getFields()` to read those application fields separately from other submitted values, such as the nonce and method inputs. The grouped Repeater walkthrough shows how an input name becomes a field path on the server. [Grouped Repeater example](/docs/v7/forms/#section-example-save-a-grouped-nested-repeater)

Call `getFields()` without arguments to read all fields under the default `tr` form prefix.

```php
$fields = $request->getFields();
```

Pass a field name to read one value. For grouped fields, use a dot path such as `contact.email`. The second argument supplies a default for a missing field.

```php
$field = $request->getFields('field_name');
```

You can also do the same using the shorthand method:

```php
$fields =  $request->fields();
$field = $request->fields('field_name');
```

## Get Form Prefix

When a TypeRocket form sends its prefix, `getFormPrefix()` reads that value. The default is `tr`. If you configure a custom prefix for a form, pass that prefix as the third argument to `getFields()` when handling its submission.

```php
$prefix = $request->getFormPrefix();
$email = $request->getFields('contact.email', null, 'contact_form');
```

## Get Path

Get the request path.

```php
$path = $request->getPath();
```

Or, exploded path.

```php
$path = $request->getPathExploded();
```

## Get URI

Get the URI.

```php
$uri = $request->getUri();
```

## Get Full URI

```php
$request->getUriFull();
```

### Modified Full URI

Get the URL and modify the request query params.

```php
$request->getModifiedUri(['page' => 1]);
```

## Get Host

Get the Host.

```php
$host = $request->getHost();
```

## Get Protocol

Get the protocol.

```php
$protocol = $request->getProtocol();
```

## Get Form Method

HTML forms submit with `GET` or `POST`. A TypeRocket form can include a hidden `_method` field to submit an update as `PUT` or a delete as `DELETE`. `getFormMethod()` returns that override when present, or the HTTP method received by the server.

```php
$method = $request->getFormMethod();
```

## Get Referer

```php
$request->getReferer();
```

## Get Current User

```php
$request->getCurrentUser();
```

## Is Method

```php
$request->isGet();
$request->isPost();
$request->isPut();
$request->isDelete();
```

## Is AJAX

```php
$request->isAjax();
```

Or, you can see if the request is a TypeRocket AJAX request.

```php
$request->isMarkedAjax();
```

## Get Header

```php
$request->getHeader('ACCEPT');
```

## Get Accepts

```php
$acceptedTypes = $request->getAccepts();
```

## Accept Contains & Wants 

Use `acceptContains()` to check whether the request’s `Accept` header contains a media type. For plain text, pass `text/plain` explicitly.

```php
$request->acceptContains('application/json');
```

Or, you can use the shorthand `wants()`. This method accepts the following options:

- json
- html
- xml
- any
- image

```php
$request->wants('json');
```

## GET & POST Data

```php
$all = $request->getDataPost();
$single = $request->getDataPost('page');

$all = $request->getDataGet();
$single = $request->getDataGet('page');
```

## Get Input

Use `input()` or `getInput()` to read the incoming request body.

```php
// returns an array of decoded JSON
$body = $request->input();
```

If no JSON body is found the `$_POST` data will get returned instead:

```php
// When no JSON is sent then 
// $_POST is retrieved 
$post = $request->input();
```

For a named input, TypeRocket falls back to the matching query parameter when the body lookup returns `null`. A non-null default passed to `input()` is used by the body lookup first. Use `getDataGet()` to read all query parameters.

```php
$page = $request->input('page') ?? 1;
$query = $request->getDataGet() ?? [];
```

## GET JSON

Use `getDataJson()` when an action needs values from the submitted body. It reads decoded JSON or form POST data. For a URL option such as a page number or search term, use `getDataGet()` to read it from the query string.

```php
$body = $request->getDataJson();
```

## Get Files

```php
$request->getDataFiles();
```

## Get Cookies

```php
$all = $request->getDataCookies();
$single = $request->getDataCookies('my_cookie');
```

## Check Nonce

The starter’s `\App\Http\Middleware\VerifyNonce` middleware uses `checkNonce()` for requests that require a TypeRocket nonce. The method returns `1` or `2` for a valid nonce and `false` for a failed check. Test the result as a boolean. See [CSRF](/docs/v7/csrf/) for the default middleware group and [WordPress’s nonce verification reference](https://developer.wordpress.org/apis/security/nonces/#verifying-a-nonce) for the return values.

```php
$request->checkNonce();
```

### Axios

Send the TypeRocket nonce in the header for your TypeRocket request. This example uses Axios to submit to a contact route registered on the same site. See [Axios request configuration](https://axios.rest/pages/advanced/request-config).

```javascript
const { site_uri: siteUrl, nonce } = window.trHelpers;

axios.post(`${siteUrl}/api/contact/`, { tr: { name: 'Alex' } }, {
    headers: { 'X-WP-NONCE': nonce },
});
```

TypeRocket supplies `window.trHelpers.nonce` on its admin screens and on public pages with [front-end mode](/docs/v7/front-end-mode/) enabled.

## Check Honeypot

It returns true if the check passes. The check looks for any fields within the request group `$_REQUEST['__hny']`.

```php
$request->checkHoneypot();
```

This method is used by the `\TypeRocket\Http\Middleware\CheckSpamHoneypot` middleware class. Also, you can add the honeypot fields to any HTML `<form>` by using the static method `\TypeRocket\Elements\BaseForm::honeypotInputs()`.