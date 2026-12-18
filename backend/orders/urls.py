from django.urls import path

from .views import (
    CustomerOrderListView,
    CustomerOrderDetailView,
    AdminOrderListView,
    AdminOrderDetailView,
)

urlpatterns = [
    # Customer APIs
    path("", CustomerOrderListView.as_view(), name="customer-orders"),
    path(
        "<int:pk>/",
        CustomerOrderDetailView.as_view(),
        name="customer-order-detail",
    ),

    # Admin APIs
    path(
        "admin/orders/",
        AdminOrderListView.as_view(),
        name="admin-order-list",
    ),
    path(
        "admin/orders/<int:pk>/",
        AdminOrderDetailView.as_view(),
        name="admin-order-detail",
    ),
]