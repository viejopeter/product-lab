from django.urls import path
from .views import ProductListApiView

urlpatterns = [
    path('products/', ProductListApiView.as_view(), name='product-list'),
]
