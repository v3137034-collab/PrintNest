
from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import StoreSetting
from .serializers import StoreSettingSerializer

from rest_framework.permissions import AllowAny
from rest_framework import generics

from .models import StoreSetting
from .serializers import PublicStoreSettingSerializer


class PublicStoreSettingAPIView(generics.RetrieveAPIView):
    permission_classes = [AllowAny]
    serializer_class = PublicStoreSettingSerializer

    def get_object(self):
        setting, created = StoreSetting.objects.get_or_create(
            pk=1,
            defaults={
                "store_name": "PrintNest",
                "currency": "INR",
            },
        )
        return setting

    
class StoreSettingAPIView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsAdminUser]
    serializer_class = StoreSettingSerializer

    def get_object(self):
        setting, created = StoreSetting.objects.get_or_create(
            pk=1,
            defaults={
                "store_name": "PrintNest",
                "currency": "INR",
            },
        )
        return setting
