Title: WordPress Timezone Field
Description: A WordPress timezone value.

---

!!

## WordPress Timezone

Use `wpTimezone()` for the timezone choices available in WordPress settings. Call `setTimezoneSiteDefault()` to use the current site’s timezone as the initial value.

```php
echo $form->wpTimezone('Timezone')->setTimezoneSiteDefault();
```
