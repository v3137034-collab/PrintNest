
from django.urls import path

from .views import (
    CustomerRequestListCreateView,
    CustomerRequestDetailView,
    AdminCustomRequestListView,
    AdminCustomRequestDetailView,
)

urlpatterns = [
    # Customer APIs
    path("", CustomerRequestListCreateView.as_view(), name="customer-requests"),
    path("<int:pk>/",CustomerRequestDetailView.as_view(),name="customer-request-detail",),

    # Admin APIs
    path("admin/",AdminCustomRequestListView.as_view(), name="admin-custom-request-list",),
    path("admin/<int:pk>/",AdminCustomRequestDetailView.as_view(),name="admin-custom-request-detail",),

]
