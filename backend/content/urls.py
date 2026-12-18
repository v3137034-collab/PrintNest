
from django.urls import path

from .views import (
    PageContentListAPIView,
    PageContentDetailAPIView,
    FAQListAPIView,
    AdminPageContentListCreateAPIView,
    AdminPageContentDetailAPIView,
    AdminFAQListCreateAPIView,
    AdminFAQDetailAPIView,
)


urlpatterns = [
    # Public website APIs
    path(
        "pages/",
        PageContentListAPIView.as_view(),
        name="page-list"
    ),
    path(
        "pages/<slug:slug>/",
        PageContentDetailAPIView.as_view(),
        name="page-detail"
    ),
    path(
        "faqs/",
        FAQListAPIView.as_view(),
        name="faq-list"
    ),

    # Admin page management
    path(
        "admin/pages/",
        AdminPageContentListCreateAPIView.as_view(),
        name="admin-page-list"
    ),
    path(
        "admin/pages/<int:pk>/",
        AdminPageContentDetailAPIView.as_view(),
        name="admin-page-detail"
    ),

    # Admin FAQ management
    path(
        "admin/faqs/",
        AdminFAQListCreateAPIView.as_view(),
        name="admin-faq-list"
    ),
    path(
        "admin/faqs/<int:pk>/",
        AdminFAQDetailAPIView.as_view(),
        name="admin-faq-detail"
    ),
]
