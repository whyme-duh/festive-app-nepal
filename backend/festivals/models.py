from django.db import models
from ckeditor_uploader.fields import RichTextUploadingField

# Create your models here.

class Festival(models.Model):
    name = models.CharField(max_length=100)
    sub_header = models.TextField(blank = True, null = True)
    description =  RichTextUploadingField()
    thumbail = models.ImageField(upload_to='festival_images', blank = True, null = True)
    month_of_festival = models.CharField(max_length = 100, blank = True, null = True)
    

    def __str__(self):
        return self.name
    

class Day(models.Model):
    day_number = models.CharField(max_length=100, null = True, blank = True)
    description = RichTextUploadingField()
    festival = models.ForeignKey(Festival, on_delete= models.CASCADE, related_name='days')

    def __str__(self):
        return f'{self.day_number} of {self.festival}.' 

    

