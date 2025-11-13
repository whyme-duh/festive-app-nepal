from django.db import models

# Create your models here.

class Festival(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    image = models.ImageField(upload_to='festival_images', blank = True, null = True)
    

    def __str__(self):
        return self.name
    

