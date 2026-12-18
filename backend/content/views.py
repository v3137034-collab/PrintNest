
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAdminUser

from .models import PageContent, FAQ
from .serializers import (
    PageContentSerializer,
    FAQSerializer,
    AdminPageContentSerializer,
    AdminFAQSerializer,
)


# PUBLIC WEBSITE CONTENT

class PageContentListAPIView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = PageContentSerializer

    def get_queryset(self):
        return PageContent.objects.filter(is_published=True)


class PageContentDetailAPIView(generics.RetrieveAPIView):
    permission_classes = [AllowAny]
    serializer_class = PageContentSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return PageContent.objects.filter(is_published=True)


class FAQListAPIView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = FAQSerializer

    def get_queryset(self):
        return FAQ.objects.filter(is_active=True)


# ADMIN PAGE CONTENT MANAGEMENT

class AdminPageContentListCreateAPIView(
    generics.ListCreateAPIView
):
    permission_classes = [IsAdminUser]
    serializer_class = AdminPageContentSerializer

    def get_queryset(self):
        return PageContent.objects.all()


class AdminPageContentDetailAPIView(
    generics.RetrieveUpdateDestroyAPIView
):
    permission_classes = [IsAdminUser]
    serializer_class = AdminPageContentSerializer
    queryset = PageContent.objects.all()


# ADMIN FAQ MANAGEMENT

class AdminFAQListCreateAPIView(generics.ListCreateAPIView):
    permission_classes = [IsAdminUser]
    serializer_class = AdminFAQSerializer

    def get_queryset(self):
        return FAQ.objects.all()


class AdminFAQDetailAPIView(
    generics.RetrieveUpdateDestroyAPIView
):
    permission_classes = [IsAdminUser]
    serializer_class = AdminFAQSerializer
    queryset = FAQ.objects.all()
