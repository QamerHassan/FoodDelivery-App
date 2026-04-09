from django.db import models
from restaurants.models import Restaurant

class Food(models.Model):
    name = models.CharField(max_length=100)
    price = models.FloatField()
    description = models.TextField()
    image = models.ImageField(upload_to='foods/images/')
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE, related_name='foods')

    def __str__(self):
        return f"{self.name} ({self.restaurant.name})"
