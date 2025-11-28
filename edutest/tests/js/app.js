// Test data with true/false questions
const tests = {
    'html-basics': {
        title: 'HTML Asoslari',
        questions: [
            // True/False questions
            {
                question: 'HTML - bu dasturlash tili hisoblanadi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 1,
                explanation: 'HTML dasturlash tili emas, balki belgilash tili (Markup Language) hisoblanadi.'
            },
            {
                question: 'HTML hujjati <!DOCTYPE html> deklaratsiyasi bilan boshlanishi shart.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, HTML5 da hujjat <!DOCTYPE html> deklaratsiyasi bilan boshlanishi shart.'
            },
            {
                question: 'HTMLda <p> tegi paragraf yaratish uchun ishlatiladi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, <p> tegi paragraf yaratish uchun ishlatiladi.'
            },
            {
                question: 'HTMLda <br> tegi yangi qatorga o\'tish uchun ishlatiladi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, <br> tegi yangi qatorga o\'tish (line break) uchun ishlatiladi.'
            },
            {
                question: 'HTMLda <div> tegi inline element hisoblanadi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 1,
                explanation: 'Noto\'g\'ri, <div> tegi block-level element hisoblanadi.'
            },
            {
                question: 'HTMLda <span> tegi block-level element hisoblanadi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 1,
                explanation: 'Noto\'g\'ri, <span> tegi inline element hisoblanadi.'
            },
            {
                question: 'HTMLda <img> tegi yopilish tegini talab qilmaydi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, <img> tegi self-closing teg hisoblanadi.'
            },
            {
                question: 'HTMLda <a> tegi havola yaratish uchun ishlatiladi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, <a> tegi havola (anchor) yaratish uchun ishlatiladi.'
            },
            {
                question: 'HTMLda <head> tegi asosiy kontentni o\'z ichiga oladi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 1,
                explanation: 'Noto\'g\'ri, <head> tegi metadata va boshqa resurslarni o\'z ichiga oladi, asosiy kontent <body> tegi ichida bo\'ladi.'
            },
            {
                question: 'HTMLda kommentariya yozish uchun <!-- --> teglari ishlatiladi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, HTMLda kommentariyalar <!-- va --> orasiga yoziladi.'
            },
            // Original questions
            {
                question: 'HTML nima?',
                options: [
                    'Hyper Text Markup Language',
                    'High Tech Modern Language',
                    'Hyperlinks and Text Markup Language',
                    'Home Tool Markup Language'
                ],
                correct: 0,
                explanation: 'HTML - Hyper Text Markup Language, bu veb-sahifalarni yaratish uchun ishlatiladigan standart belgilash tili.'
            },
            {
                question: 'HTML elementlari qanday yopiladi?',
                options: [
                    '<element/>',
                    '</element>',
                    '<element>',
                    'Yuqoridagilarning barchasi'
                ],
                correct: 1,
                explanation: 'HTML elementlari ochuvchi tegdan keyin, qo\'shimcha chiziqcha (/) bilan yopiladi. Masalan: <p>Matn</p>'
            },
            {
                question: 'HTML hujjati qaysi teg bilan boshlanadi?',
                options: [
                    '<!DOCTYPE>',
                    '<html>',
                    '<head>',
                    '<!DOCTYPE html>'
                ],
                correct: 3,
                explanation: 'HTML hujjati <!DOCTYPE html> deklaratsiyasi bilan boshlanishi shart.'
            },
            {
                question: 'Quyidagilardan qaysi biri HTML element emas?',
                options: [
                    '<p>',
                    '<div>',
                    '<span>',
                    '<document>'
                ],
                correct: 3,
                explanation: '<document> - bu HTML element emas. HTMLda bunday element mavjud emas.'
            },
            {
                question: 'HTMLda sarlavha teglari nechta?',
                options: [
                    '4 ta',
                    '5 ta',
                    '6 ta',
                    '3 ta'
                ],
                correct: 2,
                explanation: 'HTMLda 6 ta sarlavha teglari mavjud: <h1> dan <h6> gacha.'
            },
            {
                question: 'HTMLda rasm qo\'shish uchun qaysi teg ishlatiladi?',
                options: [
                    '<img>',
                    '<image>',
                    '<picture>',
                    '<src>'
                ],
                correct: 0,
                explanation: 'Rasm qo\'shish uchun <img> tegi ishlatiladi. Masalan: <img src="rasm.jpg" alt="Tavsif">'
            },
            {
                question: 'HTMLda havola yaratish uchun qaysi teg ishlatiladi?',
                options: [
                    '<a>',
                    '<link>',
                    '<href>',
                    '<url>'
                ],
                correct: 0,
                explanation: 'Havola yaratish uchun <a> tegi ishlatiladi. Masalan: <a href="https://example.com">Havola</a>'
            },
            {
                question: 'HTMLda ro\'yxat yaratish uchun qaysi teglar ishlatiladi?',
                options: [
                    '<ul> va <li>',
                    '<ol> va <li>',
                    '<list> va <item>',
                    '1 va 2 javob to\'g\'ri'
                ],
                correct: 3,
                explanation: 'HTMLda tartibli ro\'yxat uchun <ol>, tartibsiz ro\'yxat uchun <ul>, har ikkala holatda ham elementlar <li> teglari orqali belgilanadi.'
            },
            {
                question: 'HTMLda jadval yaratish uchun qaysi teg ishlatiladi?',
                options: [
                    '<table>',
                    '<grid>',
                    '<tab>',
                    '<matrix>'
                ],
                correct: 0,
                explanation: 'Jadval yaratish uchun <table> tegi ishlatiladi. Unda <tr> (qator), <th> (sarlavha katak) va <td> (ma\'lumot katak) teglari mavjud.'
            },
            {
                question: 'HTMLda forma yaratish uchun qaysi teg ishlatiladi?',
                options: [
                    '<form>',
                    '<input>',
                    '<submit>',
                    '1 va 2 javob to\'g\'ri'
                ],
                correct: 3,
                explanation: 'Forma yaratish uchun <form> tegi ishlatiladi, uning ichida esa turli input elementlari (<input>, <select>, <textarea> va h.k.) joylashadi.'
            }
        ]
    },
    'html-editors': {
        title: 'HTML Tahrirlovchilar',
        questions: [
            // True/False questions
            {
                question: 'Visual Studio Code - bu Microsoft tomonidan ishlab chiqilgan bepul matn muharriri.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, VS Code Microsoft tomonidan ishlab chiqilgan bepul va keng qo\'llaniladigan matn muharriridir.'
            },
            {
                question: 'Sublime Text - bu pullik dasturiy ta\'minot hisoblanadi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, Sublime Text pullik dasturiy ta\'minot bo\'lib, bepul sinov muddati mavjud.'
            },
            {
                question: 'Atom tahrirlovchisi GitHub tomonidan ishlab chiqilgan.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, Atom GitHub tomonidan ishlab chiqilgan va hozirda Microsoft tomonidan qo\'llab-quvvatlanadi.'
            },
            {
                question: 'Notepad++ faqat Windows operatsion tizimida ishlaydi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, Notepad++ faqat Windows uchun mo\'ljallangan.'
            },
            {
                question: 'Brackets tahrirlovchisi Adobe tomonidan ishlab chiqilgan.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, Brackets Adobe tomonidan ishlab chiqilgan veb-ilovalar yaratishga mo\'ljallangan tahrirlovchidir.'
            },
            {
                question: 'WebStorm - bu bepul ochiq manbali tahrirlovchi hisoblanadi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 1,
                explanation: 'Noto\'g\'ri, WebStorm pullik dasturiy ta\'minot hisoblanadi, lekin sinov muddati mavjud.'
            },
            {
                question: 'Vim tahrirlovchisi faqat terminal orqali ishlaydi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 1,
                explanation: 'Noto\'g\'ri, Vim terminalda ishlaydi, lekin uning grafik interfeysi (gVim) ham mavjud.'
            },
            {
                question: 'Visual Studio Code kengaytiriladigan tahrirlovchi hisoblanadi.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, VS Code kengaytirmalar orqali funksionalligini oshirish mumkin bo\'lgan tahrirlovchidir.'
            },
            {
                question: 'Sublime Text tez ishlaydigan va kam resurs talab qiladigan tahrirlovchidir.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 0,
                explanation: 'To\'g\'ri, Sublime Text tez ishlashi va kam resurs talab qilishi bilan mashhur.'
            },
            {
                question: 'Barcha zamonaviy tahrirlovchilar kodni avtomatik to\'ldirish (autocomplete) xususiyatiga ega.',
                options: ['To\'g\'ri', 'Noto\'g\'ri'],
                correct: 1,
                explanation: 'Noto\'g\'ri, ba\'zi oddiy tahrirlovchilarda bu xususiyat bo\'lmasligi mumkin.'
            },
            // Original questions
            {
                question: 'Qaysi dastur HTML tahrirlash uchun mo\'ljallangan emas?',
                options: [
                    'Visual Studio Code',
                    'Microsoft Word',
                    'Sublime Text',
                    'Atom'
                ],
                correct: 1,
                explanation: 'Microsoft Word - bu matn muharriri, HTML tahrirlash uchun maxsus dastur emas.'
            },
            {
                question: 'Qaysi tahrirlovchi eng ko\'p ishlatiladigan bepul HTML tahrirlovchilaridan biri hisoblanadi?',
                options: [
                    'Visual Studio Code',
                    'Adobe Dreamweaver',
                    'WebStorm',
                    'Barcha to\'g\'ri'
                ],
                correct: 0,
                explanation: 'Visual Studio Code - bu Microsoft tomonidan ishlab chiqilgan bepul va keng qo\'llaniladigan kod tahrirlovchisi.'
            },
            {
                question: 'Quyidagilardan qaysi biri kod tahrirlovchisining afzalliklaridan emas?',
                options: [
                    'Kodni ranglashi',
                    'Kodni avtomatik to\'ldirishi',
                    'Xatoliklarni topish',
                    'Internetga ulanishi shart emas'
                ],
                correct: 3,
                explanation: 'Internetga ulanish kod tahrirlovchisining asosiy afzalliklaridan emas, aksincha ko\'p tahrirlovchilar oflayn ham ishlaydi.'
            },
            {
                question: 'Live Server kengaytmasi nima uchun ishlatiladi?',
                options: [
                    'Kodni tezroq yozish uchun',
                    'Veb-sahifani brauzerda jonli ko\'rish uchun',
                    'Kodni tekshirish uchun',
                    'Rasmlarni qisqartirish uchun'
                ],
                correct: 1,
                explanation: 'Live Server - bu o\'zgarishlarni avtomatik yangilab turadigan mahalliy server yuritish uchun kengaytma.'
            },
            {
                question: 'Quyidagilardan qaysi biri kengaytma (extension) emas?',
                options: [
                    'Prettier',
                    'Live Server',
                    'Visual Studio Code',
                    'ESLint'
                ],
                correct: 2,
                explanation: 'Visual Studio Code - bu tahrirlovchi dastur, kengaytma emas.'
            },
            {
                question: 'Emmet qanday vazifani bajaradi?',
                options: [
                    'Kodni tez yozishga yordam beradi',
                    'Kodni tekshiradi',
                    'Rasmlarni siqadi',
                    'Kodni formatlaydi'
                ],
                correct: 0,
                explanation: 'Emmet - bu HTML va CSS kodlarini tez yozishga yordam beradigan kengaytma.'
            },
            {
                question: 'Quyidagi tahrirlovchilardan qaysi biri to\'liq pullik emas?',
                options: [
                    'Sublime Text',
                    'WebStorm',
                    'Visual Studio Code',
                    'Adobe Dreamweaver'
                ],
                correct: 2,
                explanation: 'Visual Studio Code - bu bepul va ochiq manbali kod tahrirlovchisi.'
            },
            {
                question: 'Kodni saqlash uchun qaysi tugma kombinatsiyasidan foydalaniladi?',
                options: [
                    'Ctrl + S',
                    'Ctrl + C',
                    'Ctrl + V',
                    'Ctrl + Z'
                ],
                correct: 0,
                explanation: 'Kodni saqlash uchun odatda Ctrl + S tugmalari bosiladi.'
            },
            {
                question: 'Quyidagilardan qaysi biri tahrirlovchining asosiy vazifasiga kiradi?',
                options: [
                    'Kod yozish',
                    'Kodni saqlash',
                    'Kodni formatlash',
                    'Hammasi to\'g\'ri'
                ],
                correct: 3,
                explanation: 'Barcha berilgan variantlar tahrirlovchining asosiy vazifalariga kiradi.'
            },
            {
                question: 'Qaysi tahrirlovchi Windows, macOS va Linux operatsion tizimlarida ishlaydi?',
                options: [
                    'Visual Studio Code',
                    'Notepad++',
                    'Sublime Text',
                    'Hammasi'
                ],
                correct: 3,
                explanation: 'Barcha sanab o\'tilgan tahrirlovchilar ko\'p platformali va asosiy operatsion tizimlarda ishlaydi.'
            }
        ]
    }
};

// DOM Elements
const testContainer = document.querySelector('.test-container');
const questionElement = document.getElementById('question');
const optionsList = document.getElementById('options');
const progressBar = document.getElementById('progress-bar');
const nextButton = document.getElementById('next-btn');
const prevButton = document.getElementById('prev-btn');
const questionNumber = document.getElementById('question-number');
const testTitle = document.getElementById('test-title');

// Test state
let currentTest = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let isTestActive = false;

// Initialize the test
function initTest() {
    // Prevent multiple initializations
    if (isTestActive) return;
    
    try {
        // Get test ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        let testId = urlParams.get('test');
        
        // If no test ID in URL, try to get it from the hash
        if (!testId) {
            const hash = window.location.hash.substring(1);
            if (hash && tests[hash]) {
                testId = hash;
                // Update URL without page reload
                const newUrl = `${window.location.pathname}?test=${testId}`;
                window.history.pushState({}, '', newUrl);
            }
        }
        
        if (!testId || !tests[testId]) {
            throw new Error('Test topilmadi. Iltimos, bosh sahifadan testni qayta tanlang.');
        }
        
        currentTest = tests[testId];
        testTitle.textContent = currentTest.title;
        userAnswers = new Array(currentTest.questions.length).fill(undefined);
        isTestActive = true;
        
        // Initialize UI
        updateProgress();
        
        // Set up event listeners
        setupEventListeners();
        
        // Show first question
        showQuestion();
        
        console.log('Test initialized:', testId);
    } catch (error) {
        console.error('Test initialization error:', error);
        testContainer.innerHTML = `
            <div class="text-center p-6 bg-gray-800 rounded-lg border border-red-700 max-w-md mx-auto mt-10">
                <div class="text-red-500 text-5xl mb-4">
                    <i class="fas fa-exclamation-circle"></i>
                </div>
                <h3 class="text-xl font-bold text-red-400 mb-2">Xatolik yuz berdi</h3>
                <p class="text-gray-300 mb-6">${error.message || 'Test yuklanmadi. Iltimos, qaytadan urinib ko\'ring.'}</p>
                <div class="flex flex-col space-y-3">
                    <a href="../index.html" class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                        <i class="fas fa-home mr-2"></i> Bosh sahifaga qaytish
                    </a>
                    <button onclick="location.reload()" class="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors">
                        <i class="fas fa-sync-alt mr-2"></i> Qayta yuklash
                    </button>
                </div>
            </div>
        `;
    }
}

// Set up event listeners
function setupEventListeners() {
    try {
        // Remove any existing listeners to prevent duplicates
        const newNextButton = nextButton.cloneNode(true);
        const newPrevButton = prevButton.cloneNode(true);
        
        nextButton.parentNode.replaceChild(newNextButton, nextButton);
        prevButton.parentNode.replaceChild(newPrevButton, prevButton);
        
        // Update references
        const nextBtn = document.getElementById('next-btn');
        const prevBtn = document.getElementById('prev-btn');
        
        if (!nextBtn || !prevBtn) {
            throw new Error('Navigation buttons not found');
        }
        
        // Add new event listeners with error handling
        nextBtn.addEventListener('click', (e) => {
            try {
                nextQuestion();
            } catch (error) {
                console.error('Error in nextQuestion:', error);
                alert('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
            }
        });
        
        prevBtn.addEventListener('click', (e) => {
            try {
                prevQuestion();
            } catch (error) {
                console.error('Error in prevQuestion:', error);
                alert('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
            }
        });
        
        // Add keyboard navigation
        document.addEventListener('keydown', handleKeyDown);
        
        console.log('Event listeners set up successfully');
    } catch (error) {
        console.error('Error setting up event listeners:', error);
        // Fallback to basic navigation if setup fails
        window.location.href = `../index.html`;
    }
}

// Check if the current question has been answered
function isAnswered(questionIndex) {
    return userAnswers[questionIndex] !== undefined;
}

// Show current question
function showQuestion() {
    if (!currentTest) return;
    
    const question = currentTest.questions[currentQuestionIndex];
    questionElement.textContent = `${currentQuestionIndex + 1}. ${question.question}`;
    
    // Clear previous options and explanation
    optionsList.innerHTML = '';
    const oldExplanation = document.getElementById('explanation');
    if (oldExplanation) oldExplanation.remove();
    
    // Add new options
    question.options.forEach((option, index) => {
        const li = document.createElement('li');
        li.className = 'option-item';
        
        // Check if this option was previously selected
        const isSelected = userAnswers[currentQuestionIndex] === index;
        const isCorrect = index === question.correct;
        
        if (isAnswered(currentQuestionIndex)) {
            if (isSelected) {
                li.classList.add(isCorrect ? 'correct' : 'incorrect');
            } else if (isCorrect) {
                li.classList.add('correct');
            }
            li.style.pointerEvents = 'none'; // Disable further clicks
        } else {
            li.style.cursor = 'pointer';
            li.addEventListener('click', () => selectOption(index));
        }
        
        li.textContent = option;
        optionsList.appendChild(li);
    });
    
    // Show explanation if this question was already answered
    if (isAnswered(currentQuestionIndex) && question.explanation) {
        const explanationDiv = document.createElement('div');
        explanationDiv.id = 'explanation';
        explanationDiv.className = 'explanation mt-4 p-4 bg-gray-800 rounded-lg border-l-4 border-purple-500';
        explanationDiv.innerHTML = `<strong>Izoh:</strong> ${question.explanation}`;
        optionsList.after(explanationDiv);
    }
    
    // Update navigation buttons
    prevButton.disabled = currentQuestionIndex === 0;
    nextButton.textContent = currentQuestionIndex === currentTest.questions.length - 1 ? 'Yakunlash' : 'Keyingisi';
    nextButton.disabled = !isAnswered(currentQuestionIndex);
    
    // Update question number
    questionNumber.textContent = `Savol ${currentQuestionIndex + 1}/${currentTest.questions.length}`;
}

// Handle option selection
function selectOption(optionIndex) {
    if (!currentTest || isAnswered(currentQuestionIndex)) return;
    
    const question = currentTest.questions[currentQuestionIndex];
    const options = optionsList.querySelectorAll('.option-item');
    
    // Remove any existing selection and answer feedback
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Mark the selected option
    const selectedOption = options[optionIndex];
    selectedOption.classList.add('selected');
    
    // Save user's answer
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Check if answer is correct
    const isCorrect = optionIndex === question.correct;
    
    // Show feedback
    if (isCorrect) {
        selectedOption.classList.add('correct');
    } else {
        selectedOption.classList.add('incorrect');
        // Also show the correct answer
        options[question.correct].classList.add('correct');
    }
    
    // Show explanation if available
    if (question.explanation) {
        let explanationDiv = document.getElementById('explanation');
        if (!explanationDiv) {
            explanationDiv = document.createElement('div');
            explanationDiv.id = 'explanation';
            explanationDiv.className = 'explanation mt-4 p-4 bg-gray-800 rounded-lg border-l-4 border-purple-500';
            optionsList.after(explanationDiv);
        }
        explanationDiv.innerHTML = `<strong>Izoh:</strong> ${question.explanation}`;
    }
    
    // Disable further selection for this question
    options.forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Enable next button
    nextButton.disabled = false;
}

// Go to next question
function nextQuestion() {
    if (currentQuestionIndex < currentTest.questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        finishTest();
    }
    updateProgress();
}

// Go to previous question
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
        updateProgress();
    }
}

// Update progress bar
function updateProgress() {
    if (!currentTest) return;
    const progress = ((currentQuestionIndex + 1) / currentTest.questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

// Finish the test and show results
function finishTest() {
    // Calculate score
    score = 0;
    currentTest.questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
    
    // Show results
    const percentage = Math.round((score / currentTest.questions.length) * 100);
    
    testContainer.innerHTML = `
        <div class="results-container">
            <h2 class="text-2xl font-bold mb-4">Test yakunlandi!</h2>
            <div class="score-display">${score}/${currentTest.questions.length} (${percentage}%)</div>
            <p class="result-message">
                ${percentage >= 70 ? 'Ajoyib! Siz yaxshi bilasiz!' : 
                  percentage >= 50 ? 'Yaxshi, lekin yana mashq qilishingiz kerak.' : 
                  'Afsuski, siz testdan o\'tolmadingiz. Qaytadan urinib ko\'ring.'}
            </p>
            <a href="index.html" class="inline-block px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                Bosh sahifaga qaytish
            </a>
        </div>
    `;
}

// Initialize test when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTest);
} else {
    // DOMContentLoaded has already fired
    setTimeout(initTest, 0);
}

// Keyboard navigation
function handleKeyDown(e) {
    if (!isTestActive) return;
    
    // Number keys 1-4 for answer selection
    if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const options = optionsList.querySelectorAll('.option-item');
        if (options[optionIndex] && !isAnswered(currentQuestionIndex)) {
            selectOption(optionIndex);
        }
    }
    // Right arrow or Space for next question
    else if ((e.key === 'ArrowRight' || e.key === ' ') && !nextButton.disabled) {
        e.preventDefault();
        nextQuestion();
    }
    // Left arrow for previous question
    else if (e.key === 'ArrowLeft' && !prevButton.disabled) {
        e.preventDefault();
        prevQuestion();
    }
}
