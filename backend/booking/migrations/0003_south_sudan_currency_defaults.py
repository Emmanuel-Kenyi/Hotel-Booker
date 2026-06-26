from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("booking", "0002_sudan_currency_defaults"),
    ]

    operations = [
        migrations.AlterField(
            model_name="user",
            name="preferred_currency",
            field=models.CharField(default="SSP", max_length=8),
        ),
        migrations.AlterField(
            model_name="country",
            name="currency",
            field=models.CharField(default="SSP", max_length=8),
        ),
        migrations.AlterField(
            model_name="payment",
            name="currency",
            field=models.CharField(default="SSP", max_length=8),
        ),
        migrations.AlterField(
            model_name="invoice",
            name="currency",
            field=models.CharField(default="SSP", max_length=8),
        ),
    ]
