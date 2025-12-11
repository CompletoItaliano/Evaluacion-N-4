from django.urls import path
from . import views

urlpatterns = [
    path('api/mesas/', views.mesa_list, name='mesa-list'),
    path('api/mesas/<int:pk>/', views.mesa_detail, name='mesa-detail'),

    path('api/reservas/', views.reserva_list, name='reserva-list'),
    path('api/reservas/<int:pk>/', views.reserva_detail, name='reserva-detail'),
]