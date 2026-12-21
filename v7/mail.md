Title: Mail
Description: Configure WordPress mail and use the TypeRocket Pro mail API.

---

## Getting Started

WordPress sends email through `wp_mail()`. To use TypeRocket's mail service, include `\TypeRocket\Services\MailerService` in the `services` list in `config/app.php` and configure a default driver in `config/mail.php`.

## Configuration

Use `mail.default` to select a driver for TypeRocket mail. The starter uses `wp`.

- `wp` uses the Core `\TypeRocket\Services\WordPressMailDriver`.
- `mailgun` requires Pro and sends through Mailgun. See the [Mailgun setup guide](/docs/v7/mail-mailgun/).
- `log` requires Pro and writes messages to the [TypeRocket logs](/docs/v7/log/).

The starter sets `mail.override_wp_mail` to `false`. Ordinary WordPress mail continues through WordPress and its mail plugins. Set it to `true` to route those calls through the configured TypeRocket driver. Existing configurations with a default driver and no override setting keep their previous behavior. See [New and Updated Config Files](/docs/v7/upgrade-guide-v6-to-v7/#section-new-and-updated-config-files) when merging the starter's mail configuration into an existing project.

## Mail Class - !!

The fluent TypeRocket Mail class enables you to send mail in a more intuitive way. To start working with the `\TypeRocket\Pro\Utility\Mail` class create an instance of it.

```php
$mail = \TypeRocket\Pro\Utility\Mail::new();
```

## To

```php
$mail->to('hello@example.com');

echo $mail->to();
// Outputs: hello@example.com

$mail->to(['hello@example.com', 'world@example.com']);

echo $mail->to();
// Outputs: hello@example.com, world@example.com
```

## From

```php
$mail->from('hello@example.com');

echo $mail->from();
// Outputs: hello@example.com

$mail->from(['hello@example.com', 'world@example.com']);

echo $mail->from();
// Outputs: hello@example.com, world@example.com
```

## Reply To

```php
$mail->replyTo('hello@example.com');

echo $mail->replyTo();
// Outputs: hello@example.com
```

## Subject

```php
$mail->subject('Open this email');

echo $mail->subject();
// Outputs: Open this email
```

## Message

By default, the mail is sent as HTML.

```php
$mail->message('<p>Your message!<p>');

echo $mail->message();
// Outputs: <p>Your message!<p>
```

To send a message as plain text:

```php
$mail->asText();
// or,
$mail->header('Content-Type', 'text/plain; charset=UTF-8');
```

You can also send [views](/docs/v7/views/) as your email message.

```php
<?php // resources/views/mail/simple.php ?>
<p>Your view message!<p>
```

```php
// You will need a view
$mail->view('mail.simple');

echo $mail->message();
// Outputs: <p>Your view message!<p>
```

## Headers

```php
$mail->header('From', 'hello@example.com');
$mail->headers([
    'From' => 'hello@example.com',
    'Reply-To' => 'world@example.com',
]);
```

## Attachments

```php
$attachments = [
    WP_CONTENT_DIR . '/uploads/2020/11/image.png',
    WP_CONTENT_DIR . '/uploads/2020/11/image2.png',
];

$mail->attachments($attachments);
```

## Driver

If you do not want to use the default mail driver, you can specify a different one.

```php
$mail->driver(new TypeRocket\Pro\Utility\Mailers\MailgunMailDriver);
```

For Mailgun credentials, sending domains, and sender settings, follow the [Mailgun setup guide](/docs/v7/mail-mailgun/).

## Send

Once you are ready to send use the `send()` method.

```php
$mail->send();
```