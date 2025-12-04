from django.db import models

# Create your models here.
from django.contrib.auth.models import User

# Create your models here.
class Category(models.Model):
    category_name = models.CharField(max_length=150)

    def __str__(self):
        return self.category_name

class Image(models.Model):
    news_image=models.ImageField(upload_to='image/')


class News(models.Model):
    title=models.CharField(max_length=250,verbose_name='Новость:')
    category = models.ForeignKey(Category,on_delete=models.CASCADE)
    desc = models.TextField()
    time = models.DateTimeField(auto_now_add=True)
    photo=models.ManyToManyField(Image)

    def __str__(self):
        return self.title

class Comments(models.Model):
    comment=models.TextField()
    comment_time = models.DateTimeField(auto_now_add=True)
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    news = models.ForeignKey(News,on_delete=models.CASCADE)

    def __str__(self):
        return self.comment