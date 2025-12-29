from django.urls import path
from .views import IngestionView

urlpatterns = [
    path('upload/', IngestionView.as_view(), name='ingest-csv'),
]
