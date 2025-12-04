from django.contrib import admin

# Register your models here.
from .models import Category,Image,Comments,News


admin.site.register(Category)
admin.site.register(Image)
admin.site.register(Comments)
admin.site.register(News)