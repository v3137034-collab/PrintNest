
from django.contrib import admin
from .models import StoreSetting


@admin.register(StoreSetting)
class StoreSettingAdmin(admin.ModelAdmin):
    list_display = (
        "store_name",
        "email",
        "currency",
        "store_status",
        "updated_at",
    )
