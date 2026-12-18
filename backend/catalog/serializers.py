
from rest_framework import serializers

from .models import Category, Product, Review


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "description",
            "is_active",
            "created_at",
        ]


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "sku",
            "category",
            "category_name",
            "description",
            "price",
            "stock",
            "image",
            "is_active",
            "created_at",
            "updated_at",
        ]


class ReviewSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(
        source="customer.get_full_name",
        read_only=True
    )

    class Meta:
        model = Review
        fields = [
            "id",
            "product",
            "customer_name",
            "rating",
            "comment",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "customer_name",
            "created_at",
        ]

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be between 1 and 5."
            )
        return value


class AdminReviewSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(
        source="customer.get_full_name",
        read_only=True
    )
    customer_email = serializers.EmailField(
        source="customer.email",
        read_only=True
    )
    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    class Meta:
        model = Review
        fields = [
            "id",
            "product",
            "product_name",
            "customer",
            "customer_name",
            "customer_email",
            "rating",
            "comment",
            "is_approved",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "product",
            "customer",
            "customer_name",
            "customer_email",
            "product_name",
            "rating",
            "comment",
            "created_at",
        ]
