Title: SEO Extension
Description: Add SEO to your post types or custom resources.

---

!!

## SEO Extension

To begin, be sure your theme has title tag support enabled.

```php
add_theme_support( 'title-tag' );
```

If you want to disabled the SEO extension, you can remove it from the extensions list or add the following to your `wp-config.php`.

```php
define('TYPEROCKET_SEO', false);
```

If Yoast SEO or All in One SEO Pack are installed the TypeRocket's SEO extension will get disabled automatically.

## SEO Meta Box

The `Seo` extension adds SEO meta boxes to all public post types by default. The meta box can be used to add:

1. Basic metadata.
2. Twitter cards.
3. Open graph tags for Facebook or Pinterest.
4. Robot meta and redirects.

The meta box also provides buttons for quickly analyzing your posts [Schema data](https://search.google.com/structured-data/testing-tool/u/0/) and [Google Page Speed](https://developers.google.com/speed/pagespeed/insights/). 


## SEO Fields For Custom Resource

You can also add the SEO field to any custom resource you like using the `tr_seo_meta_fields()` function.  For the model used, you must save the SEO fields in a column named `seo` in the database.

For example, your controller and views:

```php
// ...
use \App\Models\Node;

class NodeController extends Controller  
{
    public function add() {
        $form = tr_form(Node::class);
        return tr_view('nodes.add', compact('form'));
    }

    public function create() {
        // Do some node creation
    }

    public function show($id) {
        $node = (new Node)->find($id);
        $url = site_url('/nodes/' . $id);
        return tr_view('nodes.show', compact('node'))->setSeoMeta($node->seo, $url);
    }
}
```

```php
<!-- View file: nodes.add -->
<?php echo tr_seo_meta_fields($form); ?>
```

```php
<!-- View file: nodes.show -->
<?php var_dump($node); ?>
```

## SEO Hooks

See [Pro SEO hooks](/docs/v7/professional-hooks/#section-seo) for their timing, arguments, and filter return values.

1. Action - `typerocket_seo_head` - Used to output custom HTML meta tags.
2. Filter - `typerocket_seo_meta` - Used to filter the meta data used for meta tags.
3. Action - `typerocket_seo_fields` - Used to add custom fields to the general tab of the SEO meta box.
4. Filter - `typerocket_seo_post_types` - Used to control which post types have the SEO meta box.
6. Filter - `typerocket_seo_url` - Used to control the URL used for OG.
7. Filter - `typerocket_view_document_title` - Used to control the document title text.
 
### typerocket_seo_post_types

If you want to control what post types the meta box is added too, you can use the `typerocket_seo_post_types` filter hook. Only post types added will have the meta box added.

```php
add_filter('typerocket_seo_post_types', function($types) {
    return ['page', 'post'];
});
```

### typerocket_seo_fields

If you want to add fields to the SEO metabox, use the `typerocket_seo_fields` action hook.

```php
add_action('typerocket_seo_fields', function($form) {
    echo $form->text('basic.Keywords');
});
```

### typerocket_seo_head

If you want to add fields to the SEO metabox, you will also want to display them on each page. You can use the `typerocket_seo_head` action hook to output new meta.

```php
add_action('typerocket_seo_head', function($seo) {
    $keywords = esc_attr($seo->meta['basic']['keywords'] ?? '');
    echo "<meta name=\"keywords\" content=\"{$keywords}\">";
});
```

### typerocket_view_document_title

You can use the `typerocket_view_document_title` to set a view's document title text. This can be helpful when an SEO plugin overrides the document title text, and you want to set the view's title.

```php
add_filter('typerocket_view_document_title', function($title, $view) {
    return $title;
}, 10, 2);
```