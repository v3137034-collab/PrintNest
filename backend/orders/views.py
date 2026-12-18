from rest_framework import generics, permissions

from .models import Order
from .serializers import (
    OrderSerializer,
    OrderCreateSerializer,
    AdminOrderSerializer,
    AdminOrderUpdateSerializer,
)


class CustomerOrderListView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return (
            Order.objects
            .filter(customer=self.request.user)
            .prefetch_related("items")
        )

    def get_serializer_class(self):
        if self.request.method == "POST":
            return OrderCreateSerializer
        return OrderSerializer


class CustomerOrderDetailView(generics.RetrieveAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return (
            Order.objects
            .filter(customer=self.request.user)
            .prefetch_related("items")
        )


class AdminOrderListView(generics.ListAPIView):
    serializer_class = AdminOrderSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        return (
            Order.objects
            .select_related("customer")
            .prefetch_related("items")
        )


class AdminOrderDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        return (
            Order.objects
            .select_related("customer")
            .prefetch_related("items")
        )

    def get_serializer_class(self):
        if self.request.method in ["PUT", "PATCH"]:
            return AdminOrderUpdateSerializer
        return AdminOrderSerializer