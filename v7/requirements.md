Title: Requirements 
Description: Requirements to install TypeRocket Pro

---

## TypeRocket Requirements

TypeRocket has a few requirements.

### System

- PHP 8.4 or later. Core is tested on PHP 8.4 and 8.5.
- The packaged TypeRocket Pro v7 plugin requires WordPress 7.2 or later.

#### Other Requirements

- PDO PHP Extension
- Mbstring PHP Extension
- Fileinfo PHP Extension
- JSON PHP Extension
- Friendly URLs

### Browsers

TypeRocket makes use of [CSS variables](https://caniuse.com/#feat=css-variables) and modern browser API. Because of this, TypeRocket does not fully support legacy browsers like Internet Explorer.

Fully supported browsers include:

- Microsoft Edge
- Firefox
- Chrome
- Safari

### Composer

If you are using composer:

- Composer `2.4+` is required

### Asset builds

[Building the starter theme assets with Vite](/docs/v7/vite/) requires Node.js 20.19 or later on the 20.x line, or Node.js 22.12 or later. Packaged plugin installs ship with compiled assets.
