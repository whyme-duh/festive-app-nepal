from django.shortcuts import render
from rest_framework import viewsets
from .models import Festival
from .serializers import FestivalSerializer


class FestivalViewSet(viewsets.ModelViewSet):
    queryset = Festival.objects.all()
    serializer_class = FestivalSerializer