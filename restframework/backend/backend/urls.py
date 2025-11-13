from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from festivals.views import FestivalViewSet  

router = DefaultRouter()
router.register(r'festivals', FestivalViewSet) 

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
