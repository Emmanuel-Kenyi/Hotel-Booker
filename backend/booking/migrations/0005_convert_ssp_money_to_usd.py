from decimal import Decimal, ROUND_HALF_UP

from django.db import migrations


SSP_PER_USD = Decimal("2290.94")
MIN_SSP_SIZED_AMOUNT = Decimal("1000")


def to_usd(value):
    if value is None:
        return value
    amount = Decimal(value)
    if amount < MIN_SSP_SIZED_AMOUNT:
        return amount
    return (amount / SSP_PER_USD).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def to_ssp(value):
    if value is None:
        return value
    amount = Decimal(value)
    if amount >= MIN_SSP_SIZED_AMOUNT:
        return amount
    return (amount * SSP_PER_USD).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def update_fields(model, fields, converter):
    for row in model.objects.all().iterator():
        changed = []
        for field in fields:
            old_value = getattr(row, field)
            new_value = converter(old_value)
            if new_value != old_value:
                setattr(row, field, new_value)
                changed.append(field)
        if changed:
            row.save(update_fields=changed)


def convert_money_to_usd(apps, schema_editor):
    Hotel = apps.get_model("booking", "Hotel")
    Room = apps.get_model("booking", "Room")
    Coupon = apps.get_model("booking", "Coupon")
    Booking = apps.get_model("booking", "Booking")
    Payment = apps.get_model("booking", "Payment")
    Invoice = apps.get_model("booking", "Invoice")

    update_fields(Hotel, ["base_price"], to_usd)
    update_fields(Room, ["price_per_night"], to_usd)
    update_fields(Coupon, ["discount_value"], to_usd)
    update_fields(Booking, ["subtotal", "taxes", "service_fee", "discount", "total"], to_usd)
    update_fields(Payment, ["amount"], to_usd)
    update_fields(Invoice, ["total"], to_usd)


def convert_money_to_ssp(apps, schema_editor):
    Hotel = apps.get_model("booking", "Hotel")
    Room = apps.get_model("booking", "Room")
    Coupon = apps.get_model("booking", "Coupon")
    Booking = apps.get_model("booking", "Booking")
    Payment = apps.get_model("booking", "Payment")
    Invoice = apps.get_model("booking", "Invoice")

    update_fields(Hotel, ["base_price"], to_ssp)
    update_fields(Room, ["price_per_night"], to_ssp)
    update_fields(Coupon, ["discount_value"], to_ssp)
    update_fields(Booking, ["subtotal", "taxes", "service_fee", "discount", "total"], to_ssp)
    update_fields(Payment, ["amount"], to_ssp)
    update_fields(Invoice, ["total"], to_ssp)


class Migration(migrations.Migration):
    dependencies = [
        ("booking", "0004_usd_currency_defaults"),
    ]

    operations = [
        migrations.RunPython(convert_money_to_usd, convert_money_to_ssp),
    ]
