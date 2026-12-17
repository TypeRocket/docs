Title: Vite
Description: Build TypeRocket starter theme assets and retain the existing manifest.

---

## About Vite

The TypeRocket v7 starter uses [Vite](https://vite.dev/) to build the theme and admin assets. The build is configured in `vite.config.mjs` in the root of the project.

### Installing

Install the Composer dependencies first, since the Vite config imports a helper from TypeRocket Core. Vite 8 requires Node.js 20.19 or later on the 20.x line, or Node.js 22.12 or later. From the root of your project, run:

```bash
npm install
```

## Development

To rebuild the assets when you edit a file, run:

```bash
npm run watch
```

Use `npm run dev` for a single development build, or `npm run watch-poll` if your environment does not reliably report file changes.

## Production

Run a production build before deploying the theme assets:

```bash
npm run prod
```

`npm run production` runs the same build.

## Inputs and Outputs

The starter reads these entry points and builds them into `wordpress/assets/templates/`.

- `resources/assets/js/theme.js` builds to `/theme/theme.js`.
- `resources/assets/sass/theme.css` builds to `/theme/theme.css`.
- `resources/assets/js/admin.js` builds to `/admin/admin.js`.
- `resources/assets/sass/admin.css` builds to `/admin/admin.css`.

The starter CSS entries are plain CSS. If an existing project uses Sass or Mix plugins, port that part of the build explicitly or keep its existing pipeline.

## Manifest and Cache Busting

Vite writes the same `wordpress/assets/templates/mix-manifest.json` that the starter theme reads. The manifest uses the output paths listed above as its keys. Production entries append a cache-busting `?id=` query string, and development entries use plain paths. WordPress continues to enqueue these JavaScript files as classic scripts.

The starter theme loads the manifest like this:

```php
$manifest = \TypeRocket\Utility\Manifest::cache(
    \TypeRocket\Utility\Path::assets('/templates/mix-manifest.json'),
    'templates'
);

$themeUri = get_template_directory_uri();

add_action('wp_enqueue_scripts', function () use ($manifest, $themeUri) {
    wp_enqueue_style('main-style', $themeUri . $manifest['/theme/theme.css']);
    wp_enqueue_script('main-script', $themeUri . $manifest['/theme/theme.js'], [], false, true);
});

add_action('admin_enqueue_scripts', function () use ($manifest, $themeUri) {
    wp_enqueue_style('admin-style', $themeUri . $manifest['/admin/admin.css']);
    wp_enqueue_script('admin-script', $themeUri . $manifest['/admin/admin.js'], [], false, true);
});
```

Existing uses of `tr_manifest_cache()` and `tr_manifest()` can keep using the same manifest. If you keep your own build, preserve the output paths, keys, and cache-busting behavior expected by your PHP code.

## Framework Assets

Core and Professional also use Vite when building their own packages. They ship their compiled assets with Composer. In a starter installation, `php galaxy core:update` publishes them into `wordpress/assets/typerocket/` and merges the Core and Pro manifests when Pro is installed. The theme asset build above writes to `wordpress/assets/templates/`.
