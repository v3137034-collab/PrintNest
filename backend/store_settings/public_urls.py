from django.urls import path
from .views import PublicStoreSettingAPIView

urlpatterns = [
    path(
        "",
        PublicStoreSettingAPIView.as_view(),
        name="public-store-settings",
    ),
]