Title: Location Field
Description: Address fields and coordinates. Configure Google Maps for geocoding.

---

!!

## Location

Use `location()` to collect an address and its coordinates.

```php
echo $form->location('Location');
```

To enable Google Maps, add your API key to `wp-config.php`.

```php
define('TYPEROCKET_GOOGLE_MAPS_API_KEY', 'yourapikeyhere');
```

You can also add your API key in the TypeRocket default theme options or under `config/external.php`.
