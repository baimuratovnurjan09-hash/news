from django.urls import path
from .views import regis,log_in,log_out
from . import views
urlpatterns = [
    path('regis/',regis,name='regis'),
    path('logout/',log_out,name='logout'),
    path('login/', views.log_in, name='log_in'),
]