// Функция для отправки запросов к GREEN-API
async function sendRequest(method, body = null) {
    // Получаем значения полей idInstance и apiTokenInstance строго по твоим ID
    const idInstance = document.getElementById('idInstance').value.trim();
    const apiTokenInstance = document.getElementById('apiTokenInstance').value.trim();
    const outputField = document.getElementById('responseOutput'); // Твой ID для вывода ответа

    // Проверяем, заполнил ли пользователь обязательные ключи
    if (!idInstance || !apiTokenInstance) {
        outputField.textContent = "Ошибка: Заполните поля idInstance и apiTokenInstance вверху страницы!";
        return;
    }

    // Формируем URL по документации GREEN-API
    const url = `https://7107.api.greenapi.com/waInstance${idInstance}/${method}/${apiTokenInstance}`;

    outputField.textContent = "Ожидание ответа от сервера...";

    try {
        const options = {
            method: body ? 'POST' : 'GET',
        };

        if (body) {
            options.headers = {
                'Content-Type': 'application/json'
            };
            options.body = JSON.stringify(body);
        }

        const response = await fetch(url, options);
        const responseText = await response.text(); // Читаем ответ как сырой текст

        // БЕЗОПАСНЫЙ ВЫВОД: Проверяем, JSON это или обычный текст (ошибка от сервера)
        try {
            const json = JSON.parse(responseText);
            // Если это валидный JSON, форматируем его красиво с отступами
            outputField.textContent = JSON.stringify(json, null, 4);
        } catch (e) {
            // Если сервер вернул обычную строку текста (например, ошибку "Instance account is expired")
            outputField.textContent = responseText;
        }

    } catch (error) {
        // На случай сетевых ошибок (например, если нет интернета)
        outputField.textContent = `Сетевая ошибка: ${error.message}`;
    }
}

// НАВЕШИВАНИЕ СОБЫТИЙ НА КНОПКИ (СТРОГО ПО ТВОИМ ID ИЗ HTML)

// 1. Метод getSettings
document.getElementById('btnGetSettings').addEventListener('click', () => {
    sendRequest('getSettings');
});

// 2. Метод getStateInstance
document.getElementById('btnGetStateInstance').addEventListener('click', () => {
    sendRequest('getStateInstance');
});

// 3. Метод sendMessage
document.getElementById('btnSendMessage').addEventListener('click', () => {
    const phoneNumber = document.getElementById('sendChatId').value.trim();
    const messageText = document.getElementById('sendMessageText').value;

    if (!phoneNumber || !messageText) {
        document.getElementById('responseOutput').textContent = "Ошибка: Заполните номер телефона и текст сообщения!";
        return;
    }

    const body = {
        chatId: `${phoneNumber}@c.us`,
        message: messageText
    };

    sendRequest('sendMessage', body);
});

// 4. Метод sendFileByUrl
document.getElementById('btnSendFileByUrl').addEventListener('click', () => {
    const phoneNumber = document.getElementById('sendFileChatId').value.trim();
    const fileUrl = document.getElementById('sendFileUrl').value.trim();
    const fileName = document.getElementById('sendFileName').value.trim();

    if (!phoneNumber || !fileUrl || !fileName) {
        document.getElementById('responseOutput').textContent = "Ошибка: Заполните все поля для отправки файла (Телефон, URL, Имя файла)!";
        return;
    }

    const body = {
        chatId: `${phoneNumber}@c.us`,
        urlFile: fileUrl,
        fileName: fileName
    };

    sendRequest('sendFileByUrl', body);
});