Title: User Profiles with Custom Fields
Description: Add fields to WordPress user profiles with the typerocket_user_fields action.

---

## Getting Started

Add fields to a WordPress user profile with the `typerocket_user_fields` action. The Job Title field is available in Core. This example also uses the Pro Gallery field for profile photos.

![Custom User Profile Fields](https://typerocket.com/wp-content/uploads/2014/06/Screen-Shot-2014-06-21-at-4.39.15-PM.png)

Take a look at the code.

```php
add_action('typerocket_user_fields', function($form) {
    echo $form->text('Job Title');
    echo $form->gallery('Photo Gallery');
});
```

## How it works

TypeRocket fires `typerocket_user_fields` on your own profile and when you edit another user’s profile. The action passes the bound form and the `WP_User` being edited. Use `10, 2` as the last two arguments to `add_action()` if your callback needs the user.

## Debug mode hints

Turn on debug mode, and then you can copy the code hints found next to the fields you just added. This will help out when you are adding the custom fields to your theme templates.

## Templating

There are three ways to access user data from these new fields.

1. By the current user.
2. Inside "The Loop".
3. By user ID.

Here you have some example code you might write inside a template file:

```php 
<p><?php echo tr_user_field("job_title"); ?></p>

<?php
$gallery = tr_user_field("photo_gallery");

foreach($gallery as $image) {
    echo wp_get_attachment_image($image);
}
?>
```

For the "Job Title" you can simply echo the string that is returned. For image and gallery fields, you can't simply echo the string.

To get the images from the gallery, you need to loop through the image attachment ID's that are returned, use `wp_get_attachment_image()` and echo them one at a time.

### Current user

Since this code is not inside "The Loop", or on the user profile page, TypeRocket will get the current user's information. This is TypeRocket's default setting.


## The Loop Author

If you call this code from within "The Loop" it will get the author's information.

```php
<?php while(have_posts()) : the_post(); ?>
    <h1><?php the_title(); ?></h1>
    <section>
        <?php the_content(); ?>

        <p>Job Title <?php echo tr_user_field("job_title"); ?></p>

        <p>
            <?php
            $gallery = tr_user_field("photo_gallery");

            foreach($gallery as $image) {
                echo wp_get_attachment_image($image);
            }
            ?>
        </p>

    </section>
<?php endwhile; ?>
```

## Specifying a user

What if you need that data for a different user? Just set the user's ID as the second argument of `tr_user_field()`.

```php
<p>Job Title <?php echo tr_user_field("job_title", 1); ?></p>

<p>
    <?php
    $gallery = tr_user_field("photo_gallery", 1);

    foreach($gallery as $image) {
        echo wp_get_attachment_image($image);
    }
    ?>
</p>
```

By adding the ID, you override the automated ID detection, and you get the user data you want. This works even if you call it in "The Loop" or any other context.

! **Note**: TypeRocket has three automations for user fields. First, it looks for the global $user_id. If that is not present, it looks for the post authors ID. If that is not present it looks for the currently logged-in users ID.