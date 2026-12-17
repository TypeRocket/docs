Title: Updating
Description: Updating TypeRocket.

---

If your site is on v6, follow the [v6 to v7 upgrade guide](/docs/v7/upgrade-guide-v6-to-v7/).

## Updating A Plugin Installation

Use the Plugins page in WordPress to install available updates. See [Plugin Install](/docs/v7/install-via-plugin/) if you are installing a new plugin ZIP manually.

## Updating A Composer Installation

Run the update from the project directory. For Core:

```bash
composer update typerocket/core --with-all-dependencies
```

For an installation with Pro:

```bash
composer update typerocket/core typerocket/professional --with-all-dependencies
```

The starter publishes framework assets after the Composer update. If your project skips scripts, run `php galaxy core:update` manually. Build your own theme assets separately using your [asset build](/docs/v7/vite/).
