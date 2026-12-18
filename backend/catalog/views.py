
from rest_framework import generics
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated,
    IsAdminUser,
)
from rest_framework.exceptions import ValidationError

from .models import Category, Product, Review
from .serializers import (
    CategorySerializer,
    ProductSerializer,
    ReviewSerializer,
    AdminReviewSerializer,
)


# PUBLIC CATEGORY API

class CategoryListAPIView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = CategorySerializer

    def get_queryset(self):
        return Category.objects.filter(is_active=True)


# PUBLIC PRODUCT API

class ProductListAPIView(generics.ListAPIView):
    permission_classes = [AllowAny]
    serializer_class = ProductSerializer

    def get_queryset(self):
        queryset = Product.objects.filter(
            is_active=True,
            category__is_active=True
        )

        search = self.request.query_params.get("search")

        if search:
            queryset = queryset.filter(name__icontains=search)

        category_id = self.request.query_params.get("category")

        if category_id:
            queryset = queryset.filter(category_id=category_id)

        return queryset


class ProductDetailAPIView(generics.RetrieveAPIView):
    permission_classes = [AllowAny]
    serializer_class = ProductSerializer

    def get_queryset(self):
        return Product.objects.filter(
            is_active=True,
            category__is_active=True
        )


# ADMIN PRODUCT MANAGEMENT API

class AdminProductListCreateAPIView(generics.ListCreateAPIView):
    permission_classes = [IsAdminUser]
    serializer_class = ProductSerializer

    def get_queryset(self):
        return Product.objects.select_related("category").all()


class AdminProductDetailAPIView(
    generics.RetrieveUpdateDestroyAPIView
):
    permission_classes = [IsAdminUser]
    serializer_class = ProductSerializer
    queryset = Product.objects.select_related("category").all()


# ADMIN CATEGORY MANAGEMENT API

class AdminCategoryListCreateAPIView(generics.ListCreateAPIView):
    permission_classes = [IsAdminUser]
    serializer_class = CategorySerializer

    def get_queryset(self):
        return Category.objects.all()


class AdminCategoryDetailAPIView(
    generics.RetrieveUpdateDestroyAPIView
):
    permission_classes = [IsAdminUser]
    serializer_class = CategorySerializer
    queryset = Category.objects.all()


# CUSTOMER PRODUCT REVIEWS

class ProductReviewListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated()]
        return [AllowAny()]

    def get_queryset(self):
        return Review.objects.filter(
            product_id=self.kwargs["product_id"],
            is_approved=True
        ).select_related("customer", "product")

    def perform_create(self, serializer):
        product_id = self.kwargs["product_id"]

        if not Product.objects.filter(
            id=product_id,
            is_active=True
        ).exists():
            raise ValidationError("Product not found.")

        if Review.objects.filter(
            product_id=product_id,
            customer=self.request.user
        ).exists():
            raise ValidationError(
                "You have already reviewed this product."
            )

        serializer.save(
            product_id=product_id,
            customer=self.request.user
        )


class CustomerReviewListAPIView(generics.ListAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Review.objects.filter(
            customer=self.request.user
        ).select_related("product", "customer")


# ADMIN REVIEW MANAGEMENT API

class AdminReviewListAPIView(generics.ListAPIView):
    permission_classes = [IsAdminUser]
    serializer_class = AdminReviewSerializer

    def get_queryset(self):
        return Review.objects.select_related(
            "customer",
            "product"
        ).order_by("-created_at")


class AdminReviewDetailAPIView(
    generics.RetrieveUpdateDestroyAPIView
):
    permission_classes = [IsAdminUser]
    serializer_class = AdminReviewSerializer

    def get_queryset(self):
        return Review.objects.select_related(
            "customer",
            "product"
        )
