
from rest_framework import serializers
from .models import CustomRequest


class CustomRequestSerializer(serializers.ModelSerializer):
    customer_email = serializers.EmailField(
        source="customer.email",
        read_only=True,
    )

    class Meta:
        model = CustomRequest
        fields = [
            "id",
            "customer_email",
            "title",
            "description",
            "material",
            "color",
            "quantity",
            "design_file",
            "status",
            "admin_notes",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "customer_email",
            "status",
            "admin_notes",
            "created_at",
            "updated_at",
        ]

    def validate_design_file(self, value):
        if value:
            allowed_extensions = (".stl", ".obj", ".3mf", ".step", ".stp")

            if not value.name.lower().endswith(allowed_extensions):
                raise serializers.ValidationError(
                    "Upload an STL, OBJ, 3MF, STEP or STP design file."
                )

            if value.size > 20 * 1024 * 1024:
                raise serializers.ValidationError(
                    "File size must not exceed 20 MB."
                )

        return value


class AdminCustomRequestSerializer(serializers.ModelSerializer):
    customer_name = serializers.SerializerMethodField()
    customer_email = serializers.EmailField(
        source="customer.email",
        read_only=True,
    )

    class Meta:
        model = CustomRequest
        fields = [
            "id",
            "customer_name",
            "customer_email",
            "title",
            "description",
            "material",
            "color",
            "quantity",
            "design_file",
            "status",
            "admin_notes",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "customer_name",
            "customer_email",
            "title",
            "description",
            "material",
            "color",
            "quantity",
            "design_file",
            "created_at",
            "updated_at",
        ]

    def get_customer_name(self, obj):
        return obj.customer.get_full_name() or obj.customer.username


class AdminCustomRequestUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomRequest
        fields = ["status", "admin_notes"]
