from rest_framework import serializers
from .models import Festival, Day


class FestivalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Festival
        fields = "__all__"


class DayFestivalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Day
        fields = "__all__"
