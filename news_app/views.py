from django.shortcuts import render,get_object_or_404,redirect
from .forms import RegistrationForm,LoginForm
from django.contrib.auth import login,logout
from django.http import HttpResponse
from django.contrib.auth import authenticate
from django.contrib import messages 
from django.http import JsonResponse
# Create your views here.

from .models import News,Comments

def homepage(request):
    raxim = News.objects.all().order_by('-time')
    postlar = News.objects.all()
    context={
        'raxim':postlar
    }
     
    return render(request,'home.html',context)

def detail(request, id):
    title = get_object_or_404(News, id=id)
    
    # Получаем только комментарии для этой новости
    comments = Comments.objects.filter(news=title).order_by('-comment_time')
    
    # Если форма отправлена
    if request.method == 'POST':
        if request.user.is_authenticated:
            comment_text = request.POST.get('comment', '').strip()
            
            if comment_text:
                # Создаём новый комментарий
                new_comment = Comments.objects.create(
                    comment=comment_text,
                    user=request.user,
                    news=title  # Привязываем к текущей новости
                )
                
                # Если это AJAX-запрос
                if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                    return JsonResponse({
                        'comment': new_comment.comment,
                        'username': new_comment.user.username,
                        'comment_time': new_comment.comment_time.strftime('%d %b %Y, %H:%M')
                    })
                
                # Обычный POST — редирект
                return redirect('detail', id=id)
    
    context = {
        'nurjan': title,
        'comments': comments,
    }
    return render(request, 'detail.html', context)

def regis(request):
    form = RegistrationForm(request.POST or None)

    if request.method == 'POST':
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('homepage')

    return render(request, 'regis.html', {'form': form})




def log_in(request):
    if request.method == 'POST':
        # Получаем данные из формы
        username = request.POST.get('username')
        password = request.POST.get('password')
        
        # Аутентификация пользователя
        user = authenticate(request, username=username, password=password)
        
        if user is not None:
            # Если пользователь найден - входим
            login(request, user)
            messages.success(request, f'Добро пожаловать, {username}!')
            return redirect('homepage')  # или измените на нужную страницу
        else:
            # Если пользователь не найден или пароль неверный
            messages.error(request, 'Неверное имя пользователя или пароль')
    
    return render(request, 'login.html')

def log_out(request):
    logout(request)
    return redirect('homepage')

