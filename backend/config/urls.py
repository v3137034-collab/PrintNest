
from django.contrib import admin
from django.urls import path, include
from .views import health_check
from django.conf import settings
from django.conf.urls.static import static
from .admin_views import AdminDashboardStatsAPIView




urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health', health_check, name='health'),

    path('api/', include('catalog.urls')),
    path('api/orders/', include('orders.urls')),
    path('api/accounts/', include('accounts.urls')),
    path('api/requests/', include('requests_app.urls')),
    path("api/content/", include("content.urls")),
    path("api/admin/dashboard-stats/",AdminDashboardStatsAPIView.as_view(),name="admin-dashboard-stats",),
    path("api/admin/settings/", include("store_settings.urls")),
    path("api/store/settings/",include("store_settings.public_urls"),),

]
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT,
    )