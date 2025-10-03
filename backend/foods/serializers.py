from rest_framework import serializers
from .models import Food

class FoodSerializer(serializers.ModelSerializer):
    image = serializers.ImageField()

    class Meta:
        model = Food
        fields = ['id', 'name', 'description', 'price', 'image', 'restaurant']
