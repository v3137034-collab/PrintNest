
from django.db import models


class StoreSetting(models.Model):
    CURRENCY_CHOICES = [
        ("INR", "Indian Rupee"),
        ("USD", "US Dollar"),
        ("EUR", "Euro"),
    ]

    STATUS_CHOICES = [
        ("open", "Open"),
        ("maintenance", "Maintenance"),
    ]

    store_name = models.CharField(max_length=200, default="PrintNest")
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)

    currency = models.CharField(
        max_length=3,
        choices=CURRENCY_CHOICES,
        default="INR",
    )

    tax_rate = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0,
    )

    shipping_charge = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
    )

    store_status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="open",
    )

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Store Setting"
        verbose_name_plural = "Store Settings"

    def __str__(self):
        return self.store_name
