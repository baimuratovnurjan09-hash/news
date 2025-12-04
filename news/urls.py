
from django.contrib import admin
from django.urls import path,include
from news_app.views import homepage,detail

from django.conf.urls.static import static
from django.conf import settings

urlpatterns = [
    path('admin/', admin.site.urls),
    path('',homepage,name='homepage'),
    path('detail/<int:id>/',detail,name='detail'),
    path('', include('news_app.urls'))

]
urlpatterns += static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)
urlpatterns += static(settings.STATIC_URL,document_root=settings.STATICFILES_DIRS)
