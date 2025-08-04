// Инициализация Telegram Web App
let tg = window.Telegram.WebApp;

// Включаем приложение
tg.ready();

// Устанавливаем основной цвет темы
tg.MainButton.setText("Главная кнопка");
tg.MainButton.show();

// Получаем элементы DOM
const helloButton = document.getElementById('helloButton');
const output = document.getElementById('output');

// Обработчик клика по кнопке
helloButton.addEventListener('click', function() {
    // Показываем "Hello World"
    output.textContent = "Hello World";
    output.classList.add('show');
    
    // Отправляем данные в Telegram (опционально)
    tg.sendData("Hello World from Mini App!");
    
    // Показываем уведомление пользователю
    tg.showAlert("Текст 'Hello World' выведен!");
    
    // Небольшая задержка для анимации
    setTimeout(() => {
        output.classList.remove('show');
    }, 3000);
});

// Обработчик нажатия на главную кнопку Telegram
tg.MainButton.onClick(function() {
    output.textContent = "Нажата главная кнопка!";
    output.classList.add('show');
    tg.showAlert("Главная кнопка нажата!");
});

// Обработчик нажатия кнопки "Назад"
tg.BackButton.onClick(function() {
    tg.close();
});

// Показываем кнопку "Назад" (опционально)
// tg.BackButton.show();

// Логируем информацию о пользователе (если доступна)
if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
    console.log("Пользователь:", tg.initDataUnsafe.user);
}

// Обработчик изменения темы
tg.onEvent('themeChanged', function() {
    console.log("Тема изменена:", tg.colorScheme);
});

// Обработчик изменения размера окна
tg.onEvent('viewportChanged', function() {
    console.log("Размер окна изменен");
});

console.log("Telegram Mini App загружено!"); 