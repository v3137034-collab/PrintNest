
from django.urls import path
from .views import StoreSettingAPIView

urlpatterns = [
    path("", StoreSettingAPIView.as_view(), name="store-settings"),
]
