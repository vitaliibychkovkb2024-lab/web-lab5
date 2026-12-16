// 1. Зберігання інформації про систему у localStorage
const osData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookieEnabled: navigator.cookieEnabled,
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    timestamp: new Date().toLocaleString()
};

localStorage.setItem('userSystemInfo', JSON.stringify(osData));

// Відображення всієї інформації з localStorage у футері
const storageDisplay = document.getElementById('storage-info');
const savedData = JSON.parse(localStorage.getItem('userSystemInfo'));

if (savedData) {
    storageDisplay.innerHTML = `
        <p><strong>Браузер (User Agent):</strong> ${savedData.userAgent}</p>
        <p><strong>Платформа (ОС):</strong> ${savedData.platform}</p>
        <p><strong>Мова:</strong> ${savedData.language}</p>
        <p><strong>Cookies увімкнено:</strong> ${savedData.cookieEnabled}</p>
        <p><strong>Роздільна здатність екрана:</strong> ${savedData.screenResolution}</p>
        <p><strong>Час запису:</strong> ${savedData.timestamp}</p>
    `;
}

// 2. Отримання коментарів із сервера (JSONPlaceholder)
// ЗАМІНИ '1' НА СВІЙ НОМЕР ВАРІАНТА ЗА ЖУРНАЛОМ ГРУПИ
const variantNumber = 1;
const commentsContainer = document.getElementById('comments-container');

async function fetchComments() {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`);
        if (!response.ok) {
            throw new Error(`HTTP помилка: ${response.status}`);
        }
        const comments = await response.json();
        commentsContainer.innerHTML = ''; // Очистка тексту завантаження

        comments.forEach(comment => {
            const card = document.createElement('div');
            card.className = 'comment-card';
            card.innerHTML = `
                <h4>${comment.name}</h4>
                <p><em>Email: ${comment.email}</em></p>
                <p>${comment.body}</p>
            `;
            commentsContainer.appendChild(card);
        });
    } catch (error) {
        commentsContainer.innerText = 'Помилка при завантаженні коментарів.';
        console.error(error);
    }
}

fetchComments();

// 3. Модальне вікно зворотного зв'язку (через 1 хвилину = 60000 мс)
const modal = document.getElementById('modal-overlay');
const closeBtn = document.getElementById('close-modal');

setTimeout(() => {
    modal.classList.remove('hidden');
}, 60000); // Для швидкого тесту скріншотів можна тимчасово поставити 3000

closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// 4. Перемикач денного/нічного режиму
const themeToggle = document.getElementById('theme-toggle');

function checkAutoTheme() {
    const hour = new Date().getHours();
    // Денна тема від 07:00 до 21:00
    if (hour >= 7 && hour < 21) {
        document.body.className = 'light-theme';
    } else {
        document.body.className = 'dark-theme';
    }
}

themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('light-theme')) {
        document.body.className = 'dark-theme';
    } else {
        document.body.className = 'light-theme';
    }
});

// Автоматичне визначення теми при завантаженні сторінки
checkAutoTheme();