// Массив фактов с ответами и объяснениями (текст очищен для чистоты кода)
const facts = [
    {
        text: "Пластиковые бутылки можно перерабатывать бесконечное количество раз.",
        isTrue: false,
        explanation: "Большинство пластиков при переработке теряют свои качества. Этот процесс называется даунсайклинг."
    },
    {
        text: "Грязная картонная коробка из-под пиццы не подлежит переработке.",
        isTrue: true,
        explanation: "Жир и остатки пищи сильно загрязняют бумажное волокно. Её нужно выбрасывать в общий мусор."
    },
    {
        text: "Все виды пластика с маркировкой в виде треугольника (♻) подлежат переработке.",
        isTrue: false,
        explanation: "Этот символ означает тип пластика, а не то, что его везде примут. Например, пластик №3 (PVC) и №6 (PS) перерабатываются редко."
    },
    {
        text: "Переработанный алюминий требует для производства на 95% меньше энергии, чем новый.",
        isTrue: true,
        explanation: "Это один из самых эффективных процессов переработки. Всегда сдавайте алюминиевые банки!"
    },
    {
        text: "Одноразовые бумажные стаканчики для кофе можно сдать в макулатуру.",
        isTrue: false,
        explanation: "Изнутри они покрыты тонким слоем пластика, что делает их непригодными для стандартной переработки бумаги."
    },
    {
        text: "Из переработанных пластиковых бутылок можно сделать новую одежду.",
        isTrue: true,
        explanation: "Измельченный пластик (ПЭТ) превращается в полиэстеровое волокно для флисовых кофт, курток и ковров."
    },
    {
        text: "Стеклянные бутылки, разбитые вдребезги, нельзя переработать.",
        isTrue: false,
        explanation: "Стекло можно перерабатывать бесконечно. Даже битое стекло подлежит переработке, если его примут в вашем пункте."
    },
    {
        text: "Чеки из магазинов нужно сдавать в макулатуру.",
        isTrue: false,
        explanation: "Большинство чеков напечатаны на термобумаге с вредным веществом BPA. Их нельзя перерабатывать с бумагой."
    },
    {
        text: "Батарейки можно выбрасывать в общий мусор, если они уже не работают.",
        isTrue: false,
        explanation: "Они содержат тяжелые металлы и опасные вещества, которые отравляют почву и воду. Сдавайте их в специальные пункты приёма!"
    },
    {
        text: "«Биоразлагаемый» пластик на свалке разлагается так же быстро, как листок дерева.",
        isTrue: false,
        explanation: "Для его разложения нужны особые условия промышленного компостирования. На свалке он может лежать десятилетиями."
    }
];

// Переменные игры
let currentQuestionIndex = 0;
let score = 0;

// Находим элементы на странице
const factTextEl = document.getElementById('fact-text');
const explanationEl = document.getElementById('explanation');
const btnTrue = document.getElementById('btn-true');
const btnFalse = document.getElementById('btn-false');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const progressFillEl = document.getElementById('progress-fill');
const containerEl = document.querySelector('.container');
const controlsEl = document.getElementById('controls');

// Функция показа вопроса
function showQuestion() {
    const currentFact = facts[currentQuestionIndex];

    // Скрываем старый контент для плавной анимации
    factTextEl.classList.remove('show');
    explanationEl.classList.remove('show');

    setTimeout(() => {
        factTextEl.textContent = currentFact.text;
        explanationEl.textContent = ''; // Очищаем объяснение

        currentEl.textContent = currentQuestionIndex + 1;

        // Включаем кнопки для ответа
        btnTrue.disabled = false;
        btnFalse.disabled = false;

        // Показываем новый вопрос
        setTimeout(() => {
            factTextEl.classList.add('show');
        }, 50);
    }, 400); // Задержка, чтобы старый текст успел исчезнуть
}

// Функция проверки ответа
function checkAnswer(userAnswer) {
    const currentFact = facts[currentQuestionIndex];

    // Отключаем кнопки, чтобы избежать повторных нажатий
    btnTrue.disabled = true;
    btnFalse.disabled = true;

    // Проверяем ответ и показываем результат
    if (userAnswer === currentFact.isTrue) {
        score++;
        explanationEl.textContent = "✅ Верно! " + currentFact.explanation;
        explanationEl.style.color = '#3e721d'; // Мягкий зеленый цвет
    } else {
        explanationEl.textContent = "❌ Неверно. " + currentFact.explanation;
        explanationEl.style.color = '#d9534f'; // Мягкий красный цвет
    }

    // Показываем объяснение с анимацией
    explanationEl.classList.add('show');

    // Обновляем прогресс-бар после ответа
    const progressPercentage = ((currentQuestionIndex + 1) / facts.length) * 100;
    progressFillEl.style.width = progressPercentage + '%';

    // Автоматический переход к следующему вопросу через 3 секунды
    setTimeout(nextQuestion, 3000);
}

// Функция перехода к следующему вопросу
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < facts.length) {
        showQuestion();
    } else {
        showFinalResults();
    }
}

// Функция показа финальных результатов
function showFinalResults() {
    // Показываем финальный текст
    factTextEl.textContent = `🎉 Игра завершена!`;
    explanationEl.textContent = `Вы ответили правильно на ${score} из ${facts.length} вопросов.`;
    explanationEl.style.color = '#333'; // Финальный результат темным цветом
    explanationEl.style.fontSize = '20px';
    explanationEl.classList.add('show');
    
    // Очищаем старые кнопки "Верю/Не верю"
    controlsEl.innerHTML = '';
    
    // Создаем кнопку "Играть снова"
    const restartBtn = document.createElement('button');
    restartBtn.textContent = '🔄 Играть снова';
    restartBtn.className = 'btn';
    restartBtn.style.backgroundColor = '#f7d02c'; // Желтый цвет как в дизайне
    restartBtn.style.color = '#333';
    restartBtn.onclick = () => location.reload(); // Перезагрузка страницы для новой игры
    
    // Добавляем новую кнопку на место старых
    controlsEl.appendChild(restartBtn);
    
    // Скрываем текст "Вопрос X из Y"
    document.getElementById('progress').style.display = 'none';
}

// Инициализация игры
totalEl.textContent = facts.length;
showQuestion(); // Начинаем игру с первого вопроса

// Добавляем обработчики событий на кнопки
btnTrue.addEventListener('click', () => checkAnswer(true));
btnFalse.addEventListener('click', () => checkAnswer(false));