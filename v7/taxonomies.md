Title: Taxonomies
Description: Register taxonomies for post types and add fields to term forms.

---

## About Taxonomies

A taxonomy groups content by shared terms. WordPress tags group posts by topic, and categories can also be nested. If books need to be grouped by publisher, a Publisher taxonomy gives editors a shared set of terms to assign.

## Adding a Taxonomy

WordPress’s `register_taxonomy()` is enough when you need a vocabulary for one or more post types and the standard term editor. [WordPress taxonomy reference](https://developer.wordpress.org/reference/functions/register_taxonomy/)

`tr_taxonomy()` generates labels and handles registration. The returned object lets you attach the taxonomy to a post type with `apply()` or add fields to the WordPress term forms with `setMainForm()`. Here is how to create the Publisher taxonomy.

```php
<?php // functions.php

tr_taxonomy('Publisher');
```

The examples under [Apply: Post Types](#section-apply-post-types) attach Publisher to Book so editors can assign publishers while editing books. To render the public publisher archive through a TypeRocket controller, see [Route a Term Archive](#section-route-a-term-archive).

### Custom plural form

In some cases, you will not want TypeRocket to manage the grammar for the taxonomies plural form.

You can set your own by supplying it as the second argument when creating the taxonomy.

```php
tr_taxonomy('Publisher', 'Publishers');
```

## Modify Existing Taxonomy

To modify an existing built-in taxonomy when using `tr_taxonomy` pass the post type ID/name as the only value.

```php
tr_taxonomy('category')->setMainForm(function() {
   $form = tr_form();
   echo $form->text('Job');
});
```

If editing any other taxonomy, you need to use the `init` action and call the `register()` method. Also, you may need to set the priority of the `init` action to a higher number for overriding to work.

```php
$priority = 11;

add_action('init', function() {
    $product_cat = tr_taxonomy('product_cat');

    $product_cat->setMainForm(function() {
        $form = tr_form();
        echo $form->text('Job');
    });

    $product_cat->register();
}, $priority);
```

! **Note**: When overriding a taxonomy created by a plugin that plugin may have its own code that TypeRocket can not override due to how that plugin works.

## Apply: Post Types

To add a custom taxonomy to a post type you can use the `addPostType()` method or the `apply()` method. 

### Example 1: using addPostType()

```php
<?php // functions.php

$pub = tr_taxonomy('Publisher');
$pub->addPostType('book');
``` 

### Example 2: Using apply()

```php
<?php // functions.php

$pub = tr_taxonomy('Publisher');
$book = tr_post_type('Book');
$pub->apply($book);
```

## Hierarchical

To make a hierarchical taxonomy use the `setHierarchical()` method.

```php
$pub->setHierarchical();
```

## Show Quick Edit

Whether to show the taxonomy in the quick/bulk edit panel.

```php
$pub->showQuickEdit(true);
```

## Show Post Type Admin Column

Whether to allow automatic creation of taxonomy columns on associated post-types table.

```php
$pub->showPostTypeAdminColumn(true);
```

## Set Rest

Add taxonomy to the REST API and set the base path.

```php
$pub->setRest('publishers');
```


## Setting a custom slug

By default, TypeRocket will use the taxonomy ID as the slug for the URL rewrite rules. You can change the slug with the `setSlug()` method. 

```php
$pub->setSlug('publishers');
```

### Slug With Front

Sometimes you will not want your taxonomy slug structure be prepended to the front base. For example, if your main permalink structure is `/blog/%postname%/` then your links will be `/blog/publishers/%postname%/` by default because `with_font` is `true` by default. To make taxonomy slug stop prepending to the front base URL set the `with_front` setting to `false`; the result will be `/publishers/%postname%/` instead of `/blog/publishers/%postname%/`.

```php
$withFront = false;
$pub->setSlug('publishers', $withFront);
```

Or, you can simply disable `with_front`.

```php
$pub->disableSlugWithFront();
```

## Show Or Hide Admin & Frontend

Sometimes you don't want a taxonomy to have an archives page. You can use the `setAdminOnly()` method to keep a taxonomy out of the front-end.

Take a look at making a new post type that is admin only.

```php
$pub->setAdminOnly();
```

Or, inversely you can hide the taxonomy from the admin.

```php
$pub->hideAdmin();
```

To hide the taxonomy from the front-end.

```php
$pub->hideFrontend();
```


## Setting and Getting the ID

The ID is used to specify the name that WordPress associates with your taxonomy. It is also registered under the ID. When you register "Publisher" with TypeRocket, the id is set to "publisher".

You can change the ID using the `setId()` method.

```php
$pub->setId('book_publisher');
```

Get the ID

```php
$pubId = $pub->getId();
```

## Forms and Fields

Use `setMainForm()` to render the same fields inside the existing WordPress add and edit forms. One callback covers both screens, and TypeRocket handles loading and saving values for fields created with `tr_form()`.

### Example 1: Publisher with custom field

This example adds a Company field to the Publisher term form. TypeRocket can save term metadata through its built-in term model and controller. If you need Publisher-specific validation or save behavior, generate a dedicated model and controller with the [Galaxy CLI](/docs/v7/galaxy-cli/).

```shell
php galaxy make:model -c term Publisher
```

Use the same field callback with either setup.

```php
<?php
$pub = tr_taxonomy('Publisher');
$book = tr_post_type('Book')->setIcon('book');
$pub->apply($book);
$pub->setMainForm(function() {
    $form = tr_form();
    echo $form->text('Company');
});
```

![Taxonomy Custom Fields](https://typerocket.com/wp-content/uploads/2016/09/typerocket-taxonomy-fields.png)

### Grouped fields and save order

If a publisher has both a contact name and email, call `setGroup('publisher_contact')` on the form before creating the fields. TypeRocket stores the group under the `publisher_contact` term meta key. For an optional email, use the `?email` rule on `publisher_contact.email` when validating the submitted fields. [Grouped validation](/docs/v7/validator/#section-validate-grouped-fields)

On the built-in WordPress term screens, WordPress writes the term first. TypeRocket receives the term ID through `create_term` or `edit_term` and then saves the custom fields through the term controller. A controller can reject invalid metadata after WordPress has already created the term or changed its name, slug, or description. [Term controllers](/docs/v7/controllers/#section-term-controller) · [WordPress create hook](https://developer.wordpress.org/reference/hooks/create_term/) · [WordPress edit hook](https://developer.wordpress.org/reference/hooks/edit_term/)

If invalid fields should stop the entire save, validate before the WordPress write as well. On add, a scoped `pre_insert_term` filter can return a `WP_Error` to the AJAX form. On edit, check the `editedtag` submission before WordPress calls `wp_update_term()`, for example on `load-edit-tags.php`. Scope both checks to the taxonomy and verify the form nonce and user capability. Test the add and edit forms separately. [WordPress pre-insert filter](https://developer.wordpress.org/reference/hooks/pre_insert_term/)

## Custom Labels

To customize taxonomy labels you can use the shortcut setting `labeled`. This setting makes setting labels for translation easier for plugins to detect and for you to set.

```php
tr_taxonomy('Publisher', 'Publishers', [
    'labeled' => [
        __('Publisher'),
        __('Publishers'),
        false, // Keep capitalization
    ]
]);

tr_taxonomy('CTX', 'CTXs', [
    'labeled' => [
        __('CTX'),
        __('CTXs'),
        true, // Keep capitalization
    ]
]);
```

### Complete Override

You can also completely override the labels using the `setLabels()` method:

```php
$upperPlural = 'Publishers';
$upperSingular = 'Publisher';
$lowerSingular = 'publisher';
$lowerPlural = 'publishers';

tr_post_type('Book', 'Books')->setLabels([
    'add_new_item'               => sprintf( _x( 'Add New %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperSingular),
    'add_or_remove_items'        => sprintf( _x( 'Add or remove %s', 'taxonomy:publisher', 'your-custom-domain' ), $lowerPlural),
    'all_items'                  => sprintf( _x( 'All %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperPlural),
    'back_to_items'              => sprintf( _x( '← Back to %s', 'taxonomy:publisher', 'your-custom-domain' ), $lowerPlural),
    'choose_from_most_used'      => sprintf( _x( 'Choose from the most used %s', 'taxonomy:publisher', 'your-custom-domain' ), $lowerPlural),
    'edit_item'                  => sprintf( _x( 'Edit %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperSingular),
    'name'                       => sprintf( _x( '%s', 'taxonomy:publisher:taxonomy general name', 'your-custom-domain' ), $upperPlural),
    'menu_name'                  => sprintf( _x( '%s', 'taxonomy:publisher:admin menu', 'your-custom-domain' ), $upperPlural),
    'new_item_name'              => sprintf( _x( 'New %s Name', 'taxonomy:publisher', 'your-custom-domain' ), $upperSingular),
    'no_terms'                   => sprintf( _x( 'No %s', 'taxonomy:publisher', 'your-custom-domain' ), $lowerPlural),
    'not_found'                  => sprintf( _x( 'No %s found.', 'taxonomy:publisher', 'your-custom-domain' ), $lowerPlural),
    'parent_item'                => sprintf( _x( 'Parent %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperSingular),
    'parent_item_colon'          => sprintf( _x( 'Parent %s:', 'taxonomy:publisher', 'your-custom-domain' ), $upperSingular),
    'popular_items'              => sprintf( _x( 'Popular %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperPlural),
    'search_items'               => sprintf( _x( 'Search %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperPlural),
    'separate_items_with_commas' => sprintf( _x( 'Separate %s with commas', 'taxonomy:publisher', 'your-custom-domain' ), $lowerPlural),
    'singular_name'              => sprintf( _x( '%s', 'taxonomy:publisher:taxonomy singular name', 'your-custom-domain' ), $upperSingular),
    'update_item'                => sprintf( _x( 'Update %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperSingular),
    'view_item'                  => sprintf( _x( 'View %s', 'taxonomy:publisher', 'your-custom-domain' ), $upperSingular),
], 'Book');
```

## Arguments

There are five methods to set and get arguments. Arguments are used when the taxonomy is being registered. All arguments can be [found in the WordPress codex](https://codex.wordpress.org/Function_Reference/register_taxonomy#Arguments).

These methods are: `getArguments()`, `setArguments()`, `getArgument()`, `setArgument()` and `removeArgument()`.

1. `getArguments()` returns the full array of arguments.
2. `setArguments()` takes an array of arguments.
3. `getArgument()` return an argument by its key.
4. `setArgument()` sets an argument by a key.
5. `removeArgument()` removes an argument by its key.

Take a look at using all the methods without affecting the already set values.

```php
$args = $pub->getArguments();
$args = array_merge( $args, array( 'public' => true ) );
$pub->setArguments( $args );
$public = $pub->getArgument( 'public' );
$pub->removeArgument( 'public' );
$pub->setArgument( 'public', $public );
```

## Custom Capabilities

If you would like to set custom capabilities for a taxonomy, use the `customCapabilities()` method. This method will replace the taxonomy's capability settings with the singular and plural taxonomy name.

```php
$pub = tr_taxonomy('Publisher');
$pub->customCapabilities();

// Capabilities will become:
//
// manage_terms -> manage_publishers
// edit_terms -> edit_publishers
// delete_terms -> delete_publishers
// assign_terms -> assign_publishers
```

Once a taxonomy has custom capabilities, you will need to apply those capabilities to a role. Further, roles should only be updated on plugin or theme (de)activation.

```php
// After theme/plugin (de)activation
$caps = tr_roles()->getTaxonomyCapabilities('publisher', 'publishers');
tr_roles()->updateRolesCapabilities('administrator', $caps);
```

## Set Handler & Controller

By default, the controller for a taxonomy is automatically set to one using its shared name in the `App` namespace. To set a custom controller for a taxonomy use `setHandler()`.

```php
$prodType = tr_taxonomy('Product Type');
$prodType->setHandler(\MyCustomNamspace\Controllers\ProductTypeController::class);
```

## Set Model Class

By default, the model class for a taxonomy is automatically set to one using its shared name in the `App` namespace. To set a custom model class for a taxonomy use `setModelClass()`. When setting the model a `tr_form()` will locate that model for the taxonomies custom fields.

```php
$prodType = tr_taxonomy('Product Type');
$prodType->setModelClass(\MyCustomNamspace\Models\ProductType::class);
```

## Route a Term Archive

When your TypeRocket Core application owns public rendering, enable the template router service and call `enableTemplateBypassRouting()` on the taxonomy.

```php
$publisher = tr_taxonomy('Publisher')->apply($book)->enableTemplateBypassRouting();
```

In the default app namespace, `PublisherTemplateController::archive()` returns the view for the term WordPress resolved. The controller can live in the TypeRocket application, and you can omit `taxonomy-publisher.php` for the matched requests. If the theme or a plugin needs that file, keep it and delegate to the controller. [Route Templates](/docs/v7/route-templates/)
