Title: Downloads
Description: Send downloads from a controller.

---

!!

## Getting Started

The `TypeRocketPro\Http\Download` class lets you send a downloadable file as the response to a request.

## Basic Usage

```php
$download = TypeRocket\Pro\Http\Download::new(__DIR__ . '/file.txt');
$download->setName('my-download-file-name.txt');
$download->send();
```

## From Route

Use the `download()` method to send files from a custom route.

```php
tr_route()->get()->on('my-path', function() {
    return \TypeRocket\Pro\Http\Download::new(__DIR__ . '/file.txt');
});
```

## From Storage

Use the `download()` method to send files from [storage](/docs/v7/storage/) through a custom route.

```php
tr_route()->get()->on('my-path', function() {
    return \TypeRocket\Pro\Utility\Storage::download('file.txt');
});
```