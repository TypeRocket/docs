Title: Video Field
Description: A list of video attachment IDs and an optional poster ID. Render with tr_video().

---

!!

## Video

**Pro only.** Use one Video field for all versions of the same clip. To present several separate clips, add one field per [Repeater](/docs/v7/field-repeater/) row.

```php
echo $form->video('Trailer');
```

1. Click **Add videos** and select one or more files from the Media Library. TypeRocket detects the formats. You can add another version or remove a file from the list later.
2. Choose **Select poster** to display an image in place of the gray placeholder.
3. Click **Play** to check the clip inline. Play stays disabled until you add a video. The admin preview waits for playback before requesting the video.

Save the form and inspect `trailer`. The `sources` key holds video attachment IDs. The `poster` key holds the optional image ID. TypeRocket orders MP4 (including M4V), WebM, and OGV sources first, followed by other WordPress video types. Playback depends on browser support for the container and codec.

```php
// Example value for Trailer. Each ID refers to a Media Library attachment.
$trailer = ['sources' => ['81', '82'], 'poster' => '83'];
```

Use the [Pro video helper](/docs/v7/helper-functions/#section-video-player) through the field's debug shortcut to output a `<video>` element with controls, the poster and ordered `<source>` elements. With no valid video, the helper returns an empty string.

```php
echo tr_field(':tr_video:trailer');
```

For a list of clips, add one Video field per Repeater row. Pass each saved video directly to the helper in the template.

```php
echo $form->repeater('Clips')->setTitle('Clip')->showRowNumbers()->setFields([
    $form->video('Video'),
]);
```

In your post template, skip rows without a video.

```php
$clips = tr_post_field('clips');
foreach (is_array($clips) ? $clips : [] as $clip) {
    echo tr_video($clip['video'] ?? null);
}
```

The player defaults to `controls`, `playsinline` and `preload="none"`. The helper skips duplicate IDs, missing attachments, and non-video sources. A missing poster leaves the `poster` attribute off the player.

Pass an attribute array as the second argument to `tr_video()`. Use a string or list of class names for `class`. Set a boolean attribute to `true` to include the attribute. Use `false` or `null` to remove an attribute, including a default such as `controls`.

```php
echo tr_video(tr_post_field('trailer'), [
    'class' => ['trailer', 'wide'],
    'aria-label' => 'Film trailer',
    'preload' => 'metadata',
    'muted' => true,
    'data-section' => 'featured',
]);
```
