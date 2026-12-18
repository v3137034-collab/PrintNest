
from django.contrib import admin
from .models import CustomRequest


@admin.register(CustomRequest)
class CustomRequestAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "title",
        "customer",
        "material",
        "quantity",
        "status",
        "created_at",
    )

    list_filter = ("status", "material", "created_at")

    search_fields = (
        "title",
        "customer__username",
        "customer__email",
    )

    readonly_fields = ("created_at", "updated_at")

    list_editable = ("status",)

    ordering = ("-created_at",)
