
from django.urls import path

from .views import (
    CategoryListAPIView,
    ProductListAPIView,
    ProductDetailAPIView,
    AdminProductListCreateAPIView,
    AdminProductDetailAPIView,
    ProductReviewListCreateAPIView,
    CustomerReviewListAPIView,
    AdminCategoryListCreateAPIView,
    AdminCategoryDetailAPIView,
    AdminReviewListAPIView,
    AdminReviewDetailAPIView,
)


urlpatterns = [
    # Public catalogue
    path(
        "categories/",
        CategoryListAPIView.as_view(),
        name="category-list"
    ),
    path(
        "products/",
        ProductListAPIView.as_view(),
        name="product-list"
    ),
    path(
        "products/<int:pk>/",
        ProductDetailAPIView.as_view(),
        name="product-detail"
    ),

    # Admin product management
    path(
        "admin/products/",
        AdminProductListCreateAPIView.as_view(),
        name="admin-product-list"
    ),
    path(
        "admin/products/<int:pk>/",
        AdminProductDetailAPIView.as_view(),
        name="admin-product-detail"
    ),

    # Customer reviews
    path(
        "products/<int:product_id>/reviews/",
        ProductReviewListCreateAPIView.as_view(),
        name="product-reviews"
    ),
    path(
        "my-reviews/",
        CustomerReviewListAPIView.as_view(),
        name="my-reviews"
    ),

    # Admin category management
    path(
        "admin/categories/",
        AdminCategoryListCreateAPIView.as_view(),
        name="admin-category-list"
    ),
    path(
        "admin/categories/<int:pk>/",
        AdminCategoryDetailAPIView.as_view(),
        name="admin-category-detail"
    ),

    # Admin review management
    path(
        "admin/reviews/",
        AdminReviewListAPIView.as_view(),
        name="admin-review-list"
    ),
    path(
        "admin/reviews/<int:pk>/",
        AdminReviewDetailAPIView.as_view(),
        name="admin-review-detail"
    ),
]
