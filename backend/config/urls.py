from django.contrib import admin
from django.urls import path, include
from django.views.generic import RedirectView
from core.views import api_root

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', api_root),
    path('', RedirectView.as_view(url='/api/', permanent=False)),
    path('api/ingestion/', include('ingestion.urls')),
    path('api/tickets/', include('tickets.urls')),
]
