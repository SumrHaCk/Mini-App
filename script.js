const tg = window.Telegram.WebApp;
tg.expand(); // Разворачиваем мини-приложение на весь экран

document.getElementById("sendBtn").addEventListener("click", () => {
    const text = document.getElementById("userInput").value || "Пустое сообщение";
    
    // Отправляем данные боту
    tg.sendData(JSON.stringify({
        action: "user_input",
        message: text
    }));

    // Показываем уведомление пользователю
    tg.showAlert("Сообщение отправлено боту!");
});
