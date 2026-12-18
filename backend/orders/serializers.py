
from decimal import Decimal, ROUND_HALF_UP

from django.db import transaction
from rest_framework import serializers

from catalog.models import Product
from store_settings.models import StoreSetting

from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product",
            "product_name",
            "quantity",
            "unit_price",
            "subtotal",
        ]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    subtotal = serializers.ReadOnlyField()
    total_amount = serializers.ReadOnlyField()

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "status",
            "payment_status",
            "shipping_address",
            "items",
            "currency",
            "subtotal",
            "tax_rate",
            "tax_amount",
            "shipping_charge",
            "total_amount",
            "created_at",
            "updated_at",
        ]


class OrderItemInputSerializer(serializers.Serializer):
    product = serializers.IntegerField(min_value=1)
    quantity = serializers.IntegerField(min_value=1)


class OrderCreateSerializer(serializers.Serializer):
    shipping_address = serializers.CharField()
    items = OrderItemInputSerializer(many=True)

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError(
                "Your cart must contain at least one product."
            )

        product_ids = [item["product"] for item in items]

        if len(product_ids) != len(set(product_ids)):
            raise serializers.ValidationError(
                "Duplicate products are not allowed. Update the quantity instead."
            )

        return items

    @transaction.atomic
    def create(self, validated_data):
        customer = self.context["request"].user
        items_data = validated_data["items"]

        # Retrieve the current store settings.
        setting, created = StoreSetting.objects.get_or_create(
            pk=1,
            defaults={
                "store_name": "PrintNest",
                "currency": "INR",
            },
        )

        # Prevent new orders while the store is under maintenance.
        if setting.store_status != "open":
            raise serializers.ValidationError(
                "The store is currently under maintenance. Please try again later."
            )

        product_ids = [item["product"] for item in items_data]

        products = Product.objects.select_for_update().filter(
            id__in=product_ids
        ).order_by("id")

        product_map = {
            product.id: product for product in products
        }

        if len(product_map) != len(product_ids):
            raise serializers.ValidationError(
                "One or more selected products do not exist."
            )

        # Validate product availability and stock.
        for item in items_data:
            product = product_map[item["product"]]
            quantity = item["quantity"]

            if not product.is_active:
                raise serializers.ValidationError(
                    f"{product.name} is currently unavailable."
                )

            if product.stock < quantity:
                raise serializers.ValidationError(
                    f"Insufficient stock for {product.name}. Available: {product.stock}."
                )

        # Calculate the subtotal using database product prices.
        subtotal = sum(
            (
                product_map[item["product"]].price * item["quantity"]
                for item in items_data
            ),
            Decimal("0.00"),
        )

        # Calculate tax and shipping using saved store settings.
        tax_rate = setting.tax_rate

        tax_amount = (
            subtotal * tax_rate / Decimal("100")
        ).quantize(
            Decimal("0.01"),
            rounding=ROUND_HALF_UP,
        )

        shipping_charge = setting.shipping_charge

        # Create the order with a snapshot of checkout settings.
        order = Order.objects.create(
            customer=customer,
            shipping_address=validated_data["shipping_address"],
            currency=setting.currency,
            tax_rate=tax_rate,
            tax_amount=tax_amount,
            shipping_charge=shipping_charge,
        )

        # Save order items and reduce stock.
        for item in items_data:
            product = product_map[item["product"]]
            quantity = item["quantity"]

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                quantity=quantity,
                unit_price=product.price,
            )

            product.stock -= quantity
            product.save(update_fields=["stock"])

        return order

    def to_representation(self, instance):
        return OrderSerializer(
            instance,
            context=self.context,
        ).data


class AdminOrderUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ["status", "payment_status"]


class AdminOrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    subtotal = serializers.ReadOnlyField()
    total_amount = serializers.ReadOnlyField()
    customer_name = serializers.SerializerMethodField()

    customer_email = serializers.EmailField(
        source="customer.email",
        read_only=True,
    )

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "customer_name",
            "customer_email",
            "status",
            "payment_status",
            "shipping_address",
            "items",
            "currency",
            "subtotal",
            "tax_rate",
            "tax_amount",
            "shipping_charge",
            "total_amount",
            "created_at",
            "updated_at",
        ]

    def get_customer_name(self, obj):
        return (
            obj.customer.get_full_name()
            or obj.customer.username
        )
