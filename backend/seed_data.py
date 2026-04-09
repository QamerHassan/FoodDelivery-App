import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()

from foods.models import Food
from restaurants.models import Restaurant

# Clear old data
Food.objects.all().delete()
Restaurant.objects.all().delete()

# Seed Restaurants
restaurants = [
    {
        "name": "Pizza Palace",
        "address": "123 Main St",
        "image": "/media/restaurants/pizza_palace.jpg",
    },
    {
        "name": "Burger House",
        "address": "456 Burger Ave",
        "image": "/media/restaurants/burger_house.jpg",
    },
    {
        "name": "Healthy Bites",
        "address": "789 Green Rd",
        "image": "/media/restaurants/healthy_bites.jpg",
    },
]

restaurant_objs = []
for data in restaurants:
    r = Restaurant.objects.create(**data)
    restaurant_objs.append(r)
print("✅ Restaurants seeded")

# Seed Foods
foods = [
    {
        "name": "Pepperoni Pizza",
        "description": "Delicious pepperoni pizza with cheese.",
        "price": 12.99,
        "image": "/media/foods/pepperoni_pizza.jpg",
        "restaurant": restaurant_objs[0],
    },
    {
        "name": "Cheeseburger",
        "description": "Juicy cheeseburger with fries.",
        "price": 9.99,
        "image": "/media/foods/cheeseburger.jpg",
        "restaurant": restaurant_objs[1],
    },
    {
        "name": "Grilled Chicken Salad",
        "description": "Fresh salad with grilled chicken.",
        "price": 8.50,
        "image": "/media/foods/chicken_salad.jpg",
        "restaurant": restaurant_objs[2],
    },
]

for data in foods:
    Food.objects.create(**data)
print("✅ Foods seeded")
