
from django.conf import settings
from django.db import models
from django.core.validators import MinValueValidator


class CustomRequest(models.Model):

    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        REVIEWING = "reviewing", "Reviewing"
        QUOTED = "quoted", "Quoted"
        APPROVED = "approved", "Approved"
        IN_PRODUCTION = "in_production", "In Production"
        COMPLETED = "completed", "Completed"
        REJECTED = "rejected", "Rejected"
        CANCELLED = "cancelled", "Cancelled"

    class Material(models.TextChoices):
        PLA = "PLA", "PLA"
        ABS = "ABS", "ABS"
        PETG = "PETG", "PETG"
        RESIN = "Resin", "Resin"
        OTHER = "Other", "Other"

    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="custom_requests",
    )

    title = models.CharField(max_length=200)

    description = models.TextField()

    material = models.CharField(
        max_length=20,
        choices=Material.choices,
        default=Material.PLA,
    )

    color = models.CharField(max_length=50, blank=True)

    quantity = models.PositiveIntegerField(
        default=1,
        validators=[MinValueValidator(1)],
    )

    design_file = models.FileField(
        upload_to="custom_requests/",
        blank=True,
        null=True,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )

    admin_notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.title} - {self.customer.username}"
