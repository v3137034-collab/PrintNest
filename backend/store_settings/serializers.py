
from rest_framework import serializers
from .models import StoreSetting


class StoreSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = StoreSetting
        fields = [
            "id",
            "store_name",
            "email",
            "phone",
            "address",
            "currency",
            "tax_rate",
            "shipping_charge",
            "store_status",
            "updated_at",
        ]
        read_only_fields = ["id", "updated_at"]
        
class PublicStoreSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = StoreSetting
        fields = [
            "store_name",
            "currency",
            "tax_rate",
            "shipping_charge",
            "store_status",
        ]