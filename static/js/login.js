// Получение элементов
const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const rememberMe = document.getElementById('remember');

// Переключение видимости пароля
togglePassword.addEventListener('click', function() {
    const type = password.type === 'password' ? 'text' : 'password';
    password.type = type;
    this.textContent = type === 'password' ? '👁️' : '🙈';
});

// Функция показа ошибки
function showError(input, errorId, message) {
    input.classList.add('error');
    const errorElement = document.getElementById(errorId);
    if (message) {
        errorElement.textContent = message;
    }
    errorElement.style.display = 'block';
}

// Функция скрытия ошибки
function hideError(input, errorId) {
    input.classList.remove('error');
    document.getElementById(errorId).style.display = 'none';
}

// Убираем ошибку при вводе
username.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        hideError(this, 'usernameError');
    }
});

password.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        hideError(this, 'passwordError');
    }
});

// Загрузка сохраненного имени пользователя
window.addEventListener('load', function() {
    const savedUsername = localStorage.getItem('savedUsername');
    if (savedUsername) {
        username.value = savedUsername;
        rememberMe.checked = true;
    }
});

// Обработка отправки формы (только клиентская валидация)
form.addEventListener('submit', function(e) {
    let isValid = true;

    // Проверка имени пользователя
    if (username.value.trim().length < 3) {
        showError(username, 'usernameError', 'Имя пользователя должно содержать минимум 3 символа');
        isValid = false;
        e.preventDefault();
    } else {
        hideError(username, 'usernameError');
    }

    // Проверка пароля
    if (password.value.length < 4) {
        showError(password, 'passwordError', 'Пароль должен содержать минимум 4 символа');
        isValid = false;
        e.preventDefault();
    } else {
        hideError(password, 'passwordError');
    }

    // Если валидация пройдена, сохраняем имя пользователя
    if (isValid && rememberMe.checked) {
        localStorage.setItem('savedUsername', username.value);
    } else if (isValid) {
        localStorage.removeItem('savedUsername');
    }
    
    // Форма отправится на сервер автоматически, если isValid = true
});

// Обработка ссылки "Забыли пароль?"
const forgotLink = document.querySelector('.forgot-link');
if (forgotLink) {
    forgotLink.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Функция восстановления пароля будет доступна позже');
    });
}