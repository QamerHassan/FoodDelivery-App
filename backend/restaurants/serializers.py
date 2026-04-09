from rest_framework import serializers
from .models import Restaurant

class RestaurantSerializer(serializers.ModelSerializer):
    logo = serializers.ImageField()

    class Meta:
        model = Restaurant
        fields = ['id', 'name', 'logo']
