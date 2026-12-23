Title: Search & Relationship Field
Description: A record ID or selection value, or a list in multiple mode. Configure the source to search.

---

## Search & Relationship Field

Choose the source with `setPostTypeOptions()`, `setTaxonomyOptions()`, or `setModelOptions()`. Start with a single selection and add `multiple()` for an ordered list. The following examples show how to read one selected ID and how to loop over several IDs.

! The starter protects built-in search endpoints with `AuthAdmin::class` in the `search` middleware group in `app/Http/Kernel.php`. Review which records each role may search before changing access. Results can include unpublished content. Apply your own visibility checks when rendering links.

### Internal links that follow permalink changes

For a link to a WordPress page, use Search to save the page ID. Resolve its permalink when you render the link. A slug change then takes effect wherever the link appears.

```php
echo $form->search('Destination')->setPostTypeOptions('page');
echo $form->text('Link Text');
```

In your post template, skip empty or unpublished destinations. Use the page title if the editor left the link text blank.

```php
$id = absint(tr_post_field('destination'));
if ($id && get_post_status($id) === 'publish' && ($url = get_permalink($id))) {
    $label = tr_post_field('link_text') ?: get_the_title($id);
    echo '<a href="' . esc_url($url) . '">' . esc_html($label) . '</a>';
}
```

For a taxonomy destination, use `setTaxonomyOptions('category')` and resolve the selected ID with `get_term_link()`. Check for a WordPress error before rendering a term URL.

If editors need to paste an external address or enter an anchor, use the [URL field](/docs/v7/field-url/) instead.

### Build a reading list

Use `multiple()` to save an ordered list of IDs. By default, picking a result clears the search text. With `keepSearch` enabled, editors can pick several articles matching the same query. Clearing the search text leaves the chosen items in place. Remove an item with its own × button.

```php
echo $form->search('Reading List')
    ->setPostTypeOptions('post')
    ->multiple()
    ->setSearchConfig(['keepSearch' => true])
    ->setTooltip('Select articles in the order you want readers to see them.');
```

After removing the last selection, the Reading List control submits `'0'`. Check for a list before iterating, skip unpublished articles, and resolve each link when the page loads.

```php
$articles = tr_post_field('reading_list');
$links = [];
foreach (is_array($articles) ? $articles : [] as $article) {
    $id = absint($article);
    if (!$id || get_post_type($id) !== 'post' || get_post_status($id) !== 'publish') {
        continue;
    }
    if ($url = get_permalink($id)) {
        $links[] = '<li><a href="' . esc_url($url) . '">' . esc_html(get_the_title($id)) . '</a></li>';
    }
}
if ($links) {
    echo '<ol>' . implode('', $links) . '</ol>';
}
```

### Search Post Types

You can search all post types - drafts will be included.

```php
echo $form->search('Search')->setPostTypeOptions('any');
```

Also, you can search for a specific post type.

```php
echo $form->search('Search')->setPostTypeOptions('post');
```

### Search Taxonomies

You can search a taxonomy's terms.

```php
echo $form->search('Search')->setTaxonomyOptions('post_tag');
```

Note, post types and taxonomies can not be searched together. However, you can [create a custom search endpoint](#section-search-relationship-field-search-url-endpoint) if you have advanced requirements.

### Search Model

You can search by Model class.

```php
$model_class = '\TypeRocket\Models\WPPost';
echo $form->search('Search')->setModelOptions($model_class);
```

TypeRocket models include the `TypeRocket\Models\Traits\Searchable` trait by default.

### Search URL Endpoint

You can set a custom URL endpoint for your search too.

```php
$example_url = site_url('my-api/fonts');
echo $form->search('Font')->setUrlOptions( $example_url );
```

Return a JSON response in this format.

```json
{  
    "search_type":"post_type",  
    "items": [ { "title":"<b>Hello world!</b> (post)", "id":1, "url": null } ],
    "count": "1 in limit of 10"  
}
```
