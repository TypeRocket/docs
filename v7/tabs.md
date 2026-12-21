Title: Tabs
Description: Create tabbed layouts to enhance the design and usability of your forms.

---

## Getting Started
 
If you use the theme options plugin, you will notice that there is a tabbed layout. You can create tabbed layouts with TypeRocket using the `tr_tabs()` function.

```php
$tabs = tr_tabs();
```

Once you have a tabs instance, you can start adding tabs using the `tab()` method. The tab method takes three arguments.

1. Tab Label - The tabs label as a `string`.
2. Icon Name - The name of an icon or `null` for no icon.
3. Content - This can be a `string`, `callback`, `Fieldset`, or an `array` of `Field` objects. 

```php
$tabContentOne = "<p>Main content 1.</p>";
$tabContentTwo = "<p>Main content 2.</p>";

$tabs->tab('Tab 1', 'users', $tabContentOne);
$tabs->tab('Tab 2', 'books', $tabContentTwo);

echo $tabs;
```

## Single Tab

You can work with individual tabs after adding them.

```php
$tabs = tr_tabs();
$tab = $tabs->tab('Books', 'books');
```

Now you can use the `$tab` variable to chain method.

### Set Description

```php
$tabContent = "List of books";
$tab->setDescription($tabContent);
```

### Set Icon

```php
$tab->setIcon('users');
```

### Set Content

```php
$tabContent = "<p>Main content 2.</p>";
$tab->apply($tabContent);
```

### Set Active

```php
$tab->setActive(true);
```

### Set URL

Go to a URL instead of opening the tab on the same page.

```php
$tab->setUrl('https://example.com/wp-admin/my-url');
```

## Tab For Repeaters

Pass the tabs object into the Repeater's `setFields()` call to give each row its own tabs. Build the fields from the same form as the Repeater. TypeRocket binds them to each row when it renders the form.

```php
$form = tr_form();
$tabs = tr_tabs();
$tabs->tab('Date')->setFields($form->date('Date'));
$tabs->tab('Info')->setFields($form->text('Info'));

echo $form->repeater('Example')->setFields($tabs);
```

### Tabbed buttons

Tabs are useful when most edits involve a few fields and the rest are optional. For a call-to-action button, open on **Content** so the editor can enter the label and destination straight away. Put the color, size, and hover effect under **Design**. Keep options such as opening the link in a new tab under **Advanced**.

```php
$form = tr_form();

$buttonTabs = tr_tabs()->layoutTop();

$buttonTabs->tab('Content', 'edit', [
    $form->text('Label'),
    $form->text('URL'),
]);

$buttonTabs->tab('Design', 'art', [
    $form->select('Button Color')->setOptions([
        'Default' => 'default',
        'Accent' => 'accent',
    ])->setDefault('default'),
    $form->select('Button Size')->setOptions([
        'Regular' => 'regular',
        'Large' => 'large',
    ])->setDefault('regular'),
    $form->select('Hover Effect')->setOptions([
        'None' => 'none',
        'Underline' => 'underline',
    ])->setDefault('none'),
]);

$buttonTabs->tab('Advanced', 'admin-generic', [
    $form->toggle('Open in New Tab'),
]);

echo $form->repeater('Buttons')->setTitle('Button')->setFields([$buttonTabs]);
```

`layoutTop()` gives each row a compact horizontal tab strip. A tab changes the editor layout while the label, URL, and other choices remain fields on the same saved row. Use the saved design and link options in your button view. For a [Page Builder component](/docs/v7/extension-page-builder/#section-content-component-example-calls-to-action), use `$this->form()` as the form and place the Buttons Repeater inside the component's Calls to Action tab.

### Put row tabs in a fieldset

Use a [fieldset](/docs/v7/forms/#section-fieldsets) when each row needs a heading and description around the tabs. Define the Repeater as follows using the same `$buttonTabs` object. Its saved field names stay the same.

```php
echo $form->repeater('Buttons')->setTitle('Button')->setFields([
    $form->fieldset('Button settings', 'Set the link, appearance, and behavior.', $buttonTabs),
]);
```

## Layout Options

```php
$tabs->layoutTopEnclosed();
$tabs->layoutLeftEnclosed();
$tabs->layoutTop();
$tabs->layoutLeft();
```

## Sidebar

You can add a sidebar to main content tabs using the `setSidebar()` method.

```php
$sidebar = "<p>Sidebar content.</p>";
$tabs->setSidebar($sidebar);
```

## Footer

You can add a footer to main content tabs using the `setFooter()` method.

```php
$footer = "<p>Footer content.</p>";
$tabs->setFooter($footer);
```

## Title

You can add a title to main content tabs using the `setTitle()` method.

```php
$title = "Title content.";
$tabs->setTitle($title);
```

## Only Icons

Only show the icons of tabs.

```php
$tabs->onlyIcons();
```