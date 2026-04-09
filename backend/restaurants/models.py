from django.db import models

class Restaurant(models.Model):
    name = models.CharField(max_length=100)
    logo = models.ImageField(upload_to='restaurants/logos/')

    def __str__(self):
        return self.name
