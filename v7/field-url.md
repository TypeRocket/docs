Title: URL Field
Description: A URL string with optional lookup of existing content.

---

!!

## URL

Use `url()` to save a URL string. Choose a source for the lookup or type an external address, a relative path, or an anchor. A saved URL stays the same when a post slug changes. For links that follow slug changes, save a record ID with [Search](/docs/v7/field-search/).

```php
echo $form->url('Button URL')->setPostTypeOptions('page');
echo $form->url('Topic URL')->setTaxonomyOptions('category');
echo $form->url('Product URL')->setModelOptions(\App\Models\Product::class);
```

A custom model must supply a URL through `getSearchUrl()`. The field skips lookups for values starting with `/` or `#`. Escape the saved URL with `esc_url()` before rendering the link.

### Search URL Filter

You can filter how the URL is returned by the field search. For example, you can make URLs return a relative path.

```php
add_filter('typerocket_search_field_result_url', static function ($url): ?string {
    if (!is_string($url) || $url === '') {
        return null;
    }

    $base = rtrim(home_url(), '/');

    return str_starts_with($url, $base . '/') ? substr($url, strlen($base)) : $url;
});
```
