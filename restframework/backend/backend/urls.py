from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from backend import settings
from festivals.views import FestivalViewSet, DayFestivalViewSet
from django.conf.urls.static import static  

router = DefaultRouter()
router.register(r'festivals', FestivalViewSet) 
router.register(r'days', DayFestivalViewSet) 

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('ckeditor/', include('ckeditor_uploader.urls')),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
if settings.DEBUG:
    urlpatterns+=static(settings.STATIC_URL,document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
