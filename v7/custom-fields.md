Title: Custom Fields
Description: You can create your own custom fields.

---

## Make a Custom Field

Create `app/Fields/Age.php` in your application and define the field in its `App\Fields` namespace.

```php
<?php
namespace App\Fields;

use TypeRocket\Elements\Fields\Field;
use TypeRocket\Html\Html;

class Age extends Field
{
    protected function init()
    {
        $this->setType('number');
    }

    public function getString()
    {
        $name = $this->getNameAttributeString();
        $value = (int) $this->getValue();
        $attr = $this->getAttributes();

        return (string) Html::input('number', $name, $value, $attr);
    }
}
```

## Applying Custom Fields to Forms

Pass an instance of your field to `$form->custom()`. The form binds the field to its current resource and group.

```php
$form = tr_form();
echo $form->custom(new \App\Fields\Age('Age'));
```

