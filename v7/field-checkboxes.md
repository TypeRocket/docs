Title: Checkboxes Field
Description: An array of on/off values keyed by option.

---

!!

## Checkboxes

**Pro only.** Give each checkbox a key and a label, then call `toggleAll()` to add **Select all** above the options.

```php
echo $form->checkboxes('Notifications')->setOptions([
    'email' => 'Email',
    'sms' => 'Text message',
])->toggleAll();
```

Check **Email** and leave **Text message** clear. **Select all** shows a mixed state. The form submits a value for each option under `notifications`.

```php
$notifications = ['email' => '1', 'sms' => '0'];
```

Click **Select all** to check both options. In a Repeater, the change applies only to the current checkbox group. The Select all control has no separate saved key. For a list of selected values, use a [multiple button group](/docs/v7/field-button-group/).

To preselect an option for new records, replace the label string with an array containing `text` and `default`.

```php
echo $form->checkboxes('Notifications')->setOptions([
    'email' => ['text' => 'Email', 'default' => true],
    'sms' => 'Text message',
])->toggleAll();
```
