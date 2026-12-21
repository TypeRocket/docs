Title: Install With Composer
Description: Installing TypeRocket with Composer.

---

## Requirements

Before getting started, be sure your setup supports [the TypeRocket system and browser requirements](/docs/v7/requirements).

The Composer starter includes Core. Pro users with a Plus or Max license can add the Professional package from the private package repository. If your Pro license is for one site, use the [Pro plugin ZIP](/docs/v7/install-via-plugin/#section-pro-plugin-installation).

## Licensing & Use

Before installing TypeRocket using composer, [be aware of the licensing restrictions and our advice on how TypeRocket should be used](https://typerocket.com/how-to-use-and-install-typerocket/).

## Install TypeRocket with Composer

The examples select the v7 starter. During a release candidate, use the explicit package constraints in the [upgrade guide](/docs/v7/upgrade-guide-v6-to-v7/#section-release-candidates).

**Important**: Composer `2.4+` is required.

To install TypeRocket using composer, first [download composer](https://getcomposer.org/download/) and install it globally. You can [read the full instructions on the composer.org website](https://getcomposer.org/doc/00-intro.md).

### 2. Installation Types

Choose a **WordPress MU plugin install** to add a Composer-managed TypeRocket application to an existing WordPress site.

Choose a **root install** for a new project. The starter sets up WordPress in its own directory and provides the application and theme files.

! **Note**: Only one installation type is required for TypeRocket to work. Either the MU plugin install or the root install. Also, you should not install TypeRocket into an existing plugin or theme.

### 2.1 MU Install

From the command line, go to your `wordpress/wp-content/mu-plugins` folder.

```
composer create-project --prefer-dist typerocket/typerocket typerocket '^7.0'
```

Finally, in the root of your [WordPress MU plugins folder](https://wordpress.org/support/article/must-use-plugins/) create a PHP file named `typerocket.php` and add the following.

```php
<?php
/*
Plugin Name: TypeRocket MU  
Description: MU plugin installation.  
Author: TypeRocket  
Version: 7  
Author URI: http://typerocket.com  
*/
define('TYPEROCKET_MU_INSTALL', '/typerocket/wordpress/');  
require ('typerocket/init.php');
```

### 2.2 Root Install

! **Note**: You do not need to install WordPress before doing a root install.

To install TypeRocket as your root application, create the TypeRocket starter project in a new location run from the command line.

```
composer create-project --prefer-dist typerocket/typerocket typerocket '^7.0'
cd typerocket
```

Next, use the TypeRocket Galaxy CLI `root:install` command to install WordPress and start your project:

```bash
php galaxy root:install {database} {db_username} {db_password}
```

TypeRocket root install is now complete. You can access the WordPress files from the `typerocket/wordpress` folder. Finally, Complete the WordPress installation by pointing your servers root web folder to the `typerocket/wordpress` and then visit your site's web address.

#### Root Child Themes

A root install's `templates` theme can not have child themes; this is a limitation of WordPress, and TypeRocket does not yet provide a solution. However, themes and child themes within the standard WordPress themes setup will work.

#### PHP Server

Optionally, if you do not have a web server configured, you can use the built-in TypeRocket PHP server on your local machine to view your WordPress site.

```
php -S localhost:8888 -t wordpress server.php
```

In your browser, visit `localhost:8888` to view the WordPress install page.

#### What Root Install Does

Running `root:install` will:

- Download WordPress in the `wordpress` folder where the assets are located.
- Create the `wp-config.php` file in the main TypeRocket folder.
- Enable TypeRocket's root theme as the default.
- Add `require __DIR__ . '/init.php';` to your `wp-config.php`.

#### Deploying A Root Install

When pushing your code to a production server, ensure that you have the correct `wp-config.php` settings. Note, when rooting TypeRocket `wp-config.php` is modified and `init.php` is required after the `ABSPATH` is defined. This is important to note because you need to require the `init.php` in `wp-config.php` for production and not just development.

```php
/** Absolute path to the WordPress directory. */
if ( !defined('ABSPATH') )
    define('ABSPATH', dirname(__FILE__) . '/');

require __DIR__ . '/init.php'; // Include TypeRocket

/** Sets up WordPress vars and included files. */
require_once(ABSPATH . 'wp-settings.php');
```

## Updating

See [Updating](/docs/v7/updating/) for package and framework asset updates. For a project on v6, follow the [v6 to v7 upgrade guide](/docs/v7/upgrade-guide-v6-to-v7/).

## Pro Repository - !!

If you are using TypeRocket Pro and have composer access with your license you can follow these instructions to get `typerocket/professional` installed.

### 1. Install

Once you have a [TypeRocket Pro account](https://typerocket.com/account/) run these commands to enable TypeRocket Pro from composer:

```
composer create-project --prefer-dist typerocket/typerocket typerocket '^7.0'
cd typerocket
composer config repositories.professional '{"type": "composer","url": "https://satis.typerocket.com","only": ["typerocket/professional"]}'
composer require 'typerocket/professional:^7.0'
php galaxy extension:publish typerocket/professional
```

### 1.1 Authorize

When asked for your `Username` and `Password` during the composer install process provide the following:

- **Username**: Your website host name. Examples: `www.example.com`, `example.local`
- **Password**: Your TypeRocket Pro license key.

If your authentication is not working:

1. You may need to log in to your account and free a site from licenses under "Account > View Licenses > Manage Sites".
2. Your license might be expired.
3. You may need to log in to your account and free a site from licenses.

#### Authenticate on a deployment server

Set up credentials on the machine that runs Composer. If your CI job installs dependencies and deploys the finished `vendor/` directory, configure the credentials in that job.

On a server where the deployment user installs dependencies, SSH in as that user and open Composer’s global authentication file:

```sh
EDITOR=nano composer config --global --editor --auth
```

Add this entry to the existing `http-basic` object, keeping any other entries in the file. Use your licensed site’s hostname as the username and your TypeRocket Pro license key as the password.

```json
{
    "http-basic": {
        "satis.typerocket.com": {
            "username": "www.example.com",
            "password": "YOUR_TYPEROCKET_PRO_LICENSE_KEY"
        }
    }
}
```

Use `composer config --global home` to see the directory Composer uses for that user’s `auth.json`. Keep credentials in private deployment configuration outside the public web directory and out of version control.

For a project-specific setup, place an ignored `auth.json` beside `composer.json` when the project directory is outside the web root. With release directories, make that file available to each release before Composer runs. In CI, store the same JSON in your secrets manager and pass it to the install step as the `COMPOSER_AUTH` environment variable. A value in the website’s `.env` file reaches Composer only if your deployment process exports it to the Composer command. See [Composer’s authentication guide](https://getcomposer.org/doc/articles/authentication-for-private-packages.md).

To verify the credentials, run the following from a fresh release directory with the project’s `composer.lock`, as the same user or job that runs deployments. Check that Composer downloads `typerocket/professional` successfully.

```sh
composer --no-cache install --prefer-dist --no-interaction
```

If the archive download returns `401`, check the credentials in the deployment environment, the site hostname, and the license’s activation status in your [TypeRocket account](https://typerocket.com/account/).