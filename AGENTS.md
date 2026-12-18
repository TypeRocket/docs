# Working on TypeRocket documentation

Edit the Markdown and `_navigation.md` in the relevant version directory. Preserve older docs and existing heading anchors. Put build code under `tools/`. Version directories use names such as `v7`. Keep build output and dependencies at the repository root so the importer can skip them.

## Build locally

Use Node.js 20 or newer and PHP with the TypeRocket website theme's Composer dependencies installed. Clone the docs beside the website's `wordpress/` or `public/` directory. The build command finds the theme there and calls its PHP Markdown renderer so the generated HTML and the site share heading IDs and Markdown extensions.

From the docs checkout:

```sh
npm ci
npm run build
```

Keep the generated `dist/` out of Git. The fragment filename is the SHA-256 of the trimmed Markdown body. The build removes stale fragments after generating the current set.

## Deploy on Kinsta

Build locally, then create a fresh ZIP from the docs checkout containing the version directories and matching fragments. Exclude the standalone viewer from the production package.

```sh
npm run build &&
zip -r "$HOME/Desktop/typerocket-docs-$(date +%Y%m%d-%H%M%S).zip" v1 v4 v5 v6 v7 dist \
  -x 'dist/preview/*' 'dist/preview/' '*/.DS_Store' '*/._*'
```

Deploy the compatible theme before the first release using this layout. Upload the docs ZIP by SFTP to the Kinsta site directory beside `galaxy`, outside `public/`.

Keep `deploy-typerocket-docs.sh` and `TypeRocket-Kinsta-Deployment.md` beside the Kinsta Galaxy launcher. Run `bash ./deploy-typerocket-docs.sh --check <uploaded-docs.zip>` before deployment, then run it again without `--check` when ready. Galaxy continues to use Pro v5 on Kinsta.

The deployment backs up the previous bundle under `~/docs-backups/`. Use the upload workflow for subsequent releases. Galaxy imports the version directories in PHP. Algolia rebuilds the live index from the imported records, including V7. Both commands run on Kinsta with its configured credentials. The theme reads matching fragments from `~/public/wp-content/typerocket-storage/docs/dist/`. Install and verify the Nginx HTTP access block for `/wp-content/typerocket-storage/` before publishing to that directory.

## Preview the docs as a standalone site

Run `npm run preview` and open `http://127.0.0.1:4173/preview/`. Run `npm run build` first and rebuild after editing Markdown to refresh both the fragments and the preview catalog. Static hosting can serve `dist/` and link to `preview/`.

The standalone viewer lives in `tools/viewer/` and builds into `dist/preview/`. It searches the selected docs version using a generated JavaScript-readable index of titles, headings, and article text. The TypeRocket.com theme uses the hash-named fragments in `dist/` directly.
