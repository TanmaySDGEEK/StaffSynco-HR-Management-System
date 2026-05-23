from django.urls import path
from .views import PredictEfficiency

urlpatterns = [
    path('predict/', PredictEfficiency.as_view()),
]