
from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import AdminLoginView
from .views import (
    CustomerRegistrationView,
    CustomerProfileView,
    CustomerLogoutView,
)

urlpatterns = [
    path("register/", CustomerRegistrationView.as_view(), name="customer-register"),
    path("login/", TokenObtainPairView.as_view(), name="customer-login"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("logout/", CustomerLogoutView.as_view(), name="customer-logout"),
    path("profile/", CustomerProfileView.as_view(), name="customer-profile"),
    path("admin-login/",AdminLoginView.as_view(),name="admin-login",),
]
