
from django.contrib import admin
from .models import Category, Product
from .models import Review

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "is_active", "created_at")
    list_filter = ("is_active",)
    search_fields = ("name",)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "sku",
        "category",
        "price",
        "stock",
        "is_active",
    )
    list_filter = ("category", "is_active")
    search_fields = ("name", "sku")
    list_editable = ("price", "stock", "is_active")
    
@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = (
        "product",
        "customer",
        "rating",
        "is_approved",
        "created_at",
    )
    list_filter = ("rating", "is_approved")
    search_fields = (
        "product__name",
        "customer__username",
        "comment",
    )
    list_editable = ("is_approved",)