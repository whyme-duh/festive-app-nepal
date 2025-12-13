from rest_framework import serializers
from .models import Festival, Day

class DayFestivalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Day
        fields = "__all__"

class FestivalSerializer(serializers.ModelSerializer):

    days = DayFestivalSerializer(many= True, read_only = True)
    
    class Meta:
        model = Festival
        fields = ['id', 'name', 'description', 'thumbail', 'sub_header', 'month_of_festival', 'days']



