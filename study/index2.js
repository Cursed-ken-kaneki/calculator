const spinner = document.getElementById('spinner');
const usersContainer = document.getElementById('users');
const searchInput = document.getElementById('search');
const cityFilter = document.getElementById('cityFilter');
const activeOnly = document.getElementById('activeOnly');

let allUsers = []; // оригинальные данные

// Загружаем пользователей
function loadUsers() {
    spinner.style.display = 'inline-block';
    usersContainer.innerHTML = '';

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) throw new Error('Ошибка загрузки');
            return response.json();
        })
        .then(data => {
            // Добавим случайный статус активности
            allUsers = data.map(u => ({
                ...u,
                active: Math.random() > 0.5
            }));

            fillCityDropdown(allUsers);
            renderUsers(allUsers);
        })
        .catch(err => {
            usersContainer.textContent = 'Ошибка: ' + err.message;
        })
        .finally(() => {
            spinner.style.display = 'none';
        });
}

// Заполняем dropdown городов
function fillCityDropdown(users) {
    const cities = [...new Set(users.map(u => u.address.city))];
    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        cityFilter.appendChild(option);
    });
}

// Рендерим пользователей с учётом фильтров
function renderUsers(users) {
    usersContainer.innerHTML = '';

    // применяем фильтры
    const searchText = searchInput.value.toLowerCase();
    const city = cityFilter.value;
    const onlyActive = activeOnly.checked;

    const filtered = users.filter(u => {
        const matchName = u.name.toLowerCase().includes(searchText);
        const matchCity = city === '' || u.address.city === city;
        const matchActive = !onlyActive || u.active;
        return matchName && matchCity && matchActive;
    });

    if (filtered.length === 0) {
        usersContainer.textContent = 'Пользователи не найдены';
        return;
    }

    filtered.forEach(u => {
        const div = document.createElement('div');
        div.className = 'user';
        if (!u.active) div.classList.add('inactive');
        div.textContent = `${u.name}, ${u.email}, ${u.address.city} (${u.active ? 'активен' : 'неактивен'})`;
        usersContainer.appendChild(div);
    });
}

// Вешаем обработчики
searchInput.addEventListener('input', () => renderUsers(allUsers));
cityFilter.addEventListener('change', () => renderUsers(allUsers));
activeOnly.addEventListener('change', () => renderUsers(allUsers));

// Загружаем при старте
loadUsers();


const startBtn = document.getElementById('start-btn');
const catchBtn = document.getElementById('catch-btn');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const gameArea = document.getElementById('game-area');

let score = 0;
let timeLeft = 20;
let timerInterval;

async function getRandomUserName() {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await res.json();
        const randomUser = users[Math.floor(Math.random() * users.length)];
        return randomUser.name;
    } catch (err) {
        return "Ошибка API";
    }
}

function moveButton() {
    const maxX = gameArea.clientWidth - catchBtn.offsetWidth;
    const maxY = gameArea.clientHeight - catchBtn.offsetHeight;
    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);
    catchBtn.style.left = `${x}px`;
    catchBtn.style.top = `${y}px`;
}

startBtn.addEventListener('click', () => {
    score = 0;
    timeLeft = 20;
    scoreEl.textContent = score;
    timerEl.textContent = timeLeft;
    catchBtn.style.display = 'block';
    moveButton();

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            catchBtn.style.display = 'none';
            alert(`Время вышло! Ваш счёт: ${score}`);
        }
    }, 1000);
});

catchBtn.addEventListener('click', async () => {
    score++;
    scoreEl.textContent = score;
    moveButton();
    const name = await getRandomUserName();
    catchBtn.textContent = name;
});
