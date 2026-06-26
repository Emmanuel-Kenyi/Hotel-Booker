from django.db import migrations, models


def convert_ssp_to_usd(apps, schema_editor):
    User = apps.get_model("booking", "User")
    Country = apps.get_model("booking", "Country")
    Payment = apps.get_model("booking", "Payment")
    Invoice = apps.get_model("booking", "Invoice")
    Setting = apps.get_model("booking", "Setting")

    User.objects.filter(preferred_currency="SSP").update(preferred_currency="USD")
    Country.objects.filter(currency="SSP").update(currency="USD")
    Payment.objects.filter(currency="SSP").update(currency="USD")
    Invoice.objects.filter(currency="SSP").update(currency="USD")
    Setting.objects.filter(key="currencies").update(value=["USD"])


def convert_usd_to_ssp(apps, schema_editor):
    User = apps.get_model("booking", "User")
    Country = apps.get_model("booking", "Country")
    Payment = apps.get_model("booking", "Payment")
    Invoice = apps.get_model("booking", "Invoice")
    Setting = apps.get_model("booking", "Setting")

    User.objects.filter(preferred_currency="USD").update(preferred_currency="SSP")
    Country.objects.filter(currency="USD").update(currency="SSP")
    Payment.objects.filter(currency="USD").update(currency="SSP")
    Invoice.objects.filter(currency="USD").update(currency="SSP")
    Setting.objects.filter(key="currencies").update(value=["SSP"])


class Migration(migrations.Migration):
    dependencies = [
        ("booking", "0003_south_sudan_currency_defaults"),
    ]

    operations = [
        migrations.AlterField(
            model_name="user",
            name="preferred_currency",
            field=models.CharField(default="USD", max_length=8),
        ),
        migrations.AlterField(
            model_name="country",
            name="currency",
            field=models.CharField(default="USD", max_length=8),
        ),
        migrations.AlterField(
            model_name="payment",
            name="currency",
            field=models.CharField(default="USD", max_length=8),
        ),
        migrations.AlterField(
            model_name="invoice",
            name="currency",
            field=models.CharField(default="USD", max_length=8),
        ),
        migrations.RunPython(convert_ssp_to_usd, convert_usd_to_ssp),
    ]
