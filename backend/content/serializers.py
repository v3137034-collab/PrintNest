
from rest_framework import serializers

from .models import PageContent, FAQ


# PUBLIC SERIALIZERS

class PageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageContent
        fields = [
            "id",
            "title",
            "slug",
            "content",
            "meta_description",
            "updated_at",
        ]


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = [
            "id",
            "question",
            "answer",
            "category",
            "sort_order",
        ]


# ADMIN SERIALIZERS

class AdminPageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageContent
        fields = [
            "id",
            "title",
            "slug",
            "content",
            "meta_description",
            "is_published",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class AdminFAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = [
            "id",
            "question",
            "answer",
            "category",
            "sort_order",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]
