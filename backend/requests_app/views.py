
from rest_framework import generics, permissions
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

from .models import CustomRequest
from .serializers import (
    CustomRequestSerializer,
    AdminCustomRequestSerializer,
    AdminCustomRequestUpdateSerializer,
)


class CustomerRequestListCreateView(generics.ListCreateAPIView):
    serializer_class = CustomRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        return CustomRequest.objects.filter(
            customer=self.request.user
        ).select_related("customer")

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class CustomerRequestDetailView(generics.RetrieveAPIView):
    serializer_class = CustomRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CustomRequest.objects.filter(
            customer=self.request.user
        ).select_related("customer")


class AdminCustomRequestListView(generics.ListAPIView):
    serializer_class = AdminCustomRequestSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        return CustomRequest.objects.select_related("customer").all()


class AdminCustomRequestDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        return CustomRequest.objects.select_related("customer").all()

    def get_serializer_class(self):
        if self.request.method in ["PUT", "PATCH"]:
            return AdminCustomRequestUpdateSerializer

        return AdminCustomRequestSerializer
