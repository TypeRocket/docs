Title: Extension: Dev Tools
Description: Access powerful dev tools for WordPress.

---

!!

## Getting Started

The `TypeRocket\Pro\Extensions\DevTools` extension adds an admin page to WordPress named "Dev". From the "Dev" page you can:

1. Browse Dashicons and, on WordPress 7.2 or later, the registered SVG icon collections available to the site.
2. See all the registered image sizes added by WordPress through [add_image_size()](https://developer.wordpress.org/reference/functions/add_image_size/).
3. View all TypeRocket routes and registered WordPress rewrite rules.
4. View the status of all TypeRocket migrations.
5. List of roles registered to WordPress.
6. Capabilities applied to WordPress roles.

See [Dev Tools hooks](/docs/v7/professional-hooks/#section-editor-and-dev-tools) to add migration directories or toolbar markup.

## Toolbar

The `DevTools` extension also adds a toolbar to the bottom of every page if `WP_DEBUG` is set to `true`.

From the toolbar, you can view all of your database queries if you have `define('SAVEQUERIES', true);` in your `wp-config.php`.

Also, you can quickly flush the WordPress rewrite rules from the toolbar by clicking the "Flush Rules" tab.

You can disable the toolbar by adding `define('TYPEROCKET_DEV_TOOLBAR', false);` to your `wp-config.php`.