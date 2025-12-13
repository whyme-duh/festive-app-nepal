from django.shortcuts import render
from rest_framework import viewsets
from .models import Festival, Day
from .serializers import FestivalSerializer, DayFestivalSerializer


class FestivalViewSet(viewsets.ModelViewSet):
    queryset = Festival.objects.all()
    serializer_class = FestivalSerializer

class DayFestivalViewSet(viewsets.ModelViewSet):
    queryset = Day.objects.all()
    serializer_class = DayFestivalSerializer


