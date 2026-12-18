
from decimal import Decimal

from django.contrib.auth.models import User
from rest_framework.views import APIView
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response

from catalog.models import Product
from orders.models import Order
from requests_app.models import CustomRequest


class AdminDashboardStatsAPIView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        paid_orders = Order.objects.filter(
            payment_status="paid"
        ).prefetch_related("items")

        total_revenue = sum(
            (order.total_amount for order in paid_orders),
            Decimal("0.00")
        )

        return Response({
            "total_products": Product.objects.count(),

            "total_customers": User.objects.filter(
                is_staff=False,
                is_superuser=False
            ).count(),

            "total_orders": Order.objects.count(),

            "pending_orders": Order.objects.filter(
                status="pending"
            ).count(),

            "total_custom_requests": CustomRequest.objects.count(),

            "pending_custom_requests": CustomRequest.objects.filter(
                status="pending"
            ).count(),

            "total_revenue": str(total_revenue),
        })
