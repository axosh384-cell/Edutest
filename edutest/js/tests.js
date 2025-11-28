// Test questions for each lesson
const tests = {
    // Test 1: HTML Kirish
    'kirish': [
        {
            question: 'HTML nima?',
            options: [
                'Gipermatnli belgilash tili',
                'Dasturlash tili',
                'Dizayn dasturi',
                'Ma\'lumotlar bazasi'
            ],
            answer: 0,
            explanation: 'HTML - HyperText Markup Language (Gipermatnli belgilash tili) veb sahifalar yaratish uchun ishlatiladi.'
        },
        {
            question: 'HTML hujjatining asosiy elementi qaysi?',
            options: [
                '<!DOCTYPE>',
                '<html>',
                '<head>',
                '<body>'
            ],
            answer: 1,
            explanation: 'HTML hujjatining asosiy (root) elementi <html> hisoblanadi.'
        },
        {
            question: 'Qaysi element veb-sahifa sarlavhasini belgilaydi?',
            options: [
                '<head>',
                '<title>',
                '<header>',
                '<h1>'
            ],
            answer: 1,
            explanation: '<title> elementi veb-sahifa sarlavhasini belgilaydi va brauzer yorlig\'ida ko\'rsatiladi.'
        },
        {
            question: 'HTML da komment qanday yoziladi?',
            options: [
                '// Bu komment',
                '<!-- Bu komment -->',
                '/* Bu komment */',
                '# Bu komment'
            ],
            answer: 1,
            explanation: 'HTML da kommentlar <!-- va --> orqali yoziladi.'
        },
        {
            question: 'Qaysi teg orqali rasm qo\'shiladi?',
            options: [
                '<img>',
                '<image>',
                '<picture>',
                '<src>'
            ],
            answer: 0,
            explanation: 'Rasm qo\'shish uchun <img> tegidan foydalaniladi.'
        },
        {
            question: 'HTML da paragraf qaysi teg orqali yoziladi?',
            options: [
                '<para>',
                '<p>',
                '<paragraph>',
                '<text>'
            ],
            answer: 1,
            explanation: 'Paragraf <p> tegi orqali yoziladi.'
        },
        {
            question: 'HTML da sarlavhalar qanday yoziladi?',
            options: [
                '<h> va </h>',
                '<head> va </head>',
                '<h1> dan <h6> gacha',
                '<header> va </header>'
            ],
            answer: 2,
            explanation: 'HTML da sarlavhalar <h1> dan <h6> gacha bo\'lgan teglar orqali yoziladi.'
        },
        {
            question: 'Qaysi teg orqali havola qo\'shiladi?',
            options: [
                '<link>',
                '<a>',
                '<href>',
                '<url>'
            ],
            answer: 1,
            explanation: 'Havolalar <a> tegi orqali qo\'shiladi.'
        },
        {
            question: 'HTML da satrni yangi qatorga o\'tkazish uchun qaysi teg ishlatiladi?',
            options: [
                '<br>',
                '<lb>',
                '<newline>',
                '<break>'
            ],
            answer: 0,
            explanation: 'Satrni yangi qatorga o\'tkazish uchun <br> tegidan foydalaniladi.'
        },
        {
            question: 'HTML da ro\'yxatlar qanday yaratiladi?',
            options: [
                '<list> va <item>',
                '<ul> yoki <ol> va <li>',
                '<dl> va <dt>',
                '<ul> va <ol>'
            ],
            answer: 1,
            explanation: 'Ro\'yxatlar <ul> (tartibsiz) yoki <ol> (tartibli) va <li> (ro\'yxat elementi) teglari orqali yaratiladi.'
        }
    ],
    
    // Test 2: HTML Tahrirlovchi Dasturlar
    'tahrirlovchilar': [
        {
            question: 'Qaysi dastur HTML tahrirlash uchun mo\'ljallangan emas?',
            options: [
                'Visual Studio Code',
                'Sublime Text',
                'Microsoft Word',
                'Atom'
            ],
            answer: 2,
            explanation: 'Microsoft Word - bu matn muharriri, HTML tahrirlash uchun mo\'ljallanmagan.'
        },
        {
            question: 'Qaysi IDE (Integratsiyalashgan ishlab chiqish muhiti) veb-dasturlash uchun eng ko\'p ishlatiladi?',
            options: [
                'Visual Studio Code',
                'Notepad',
                'WordPad',
                'Paint'
            ],
            answer: 0,
            explanation: 'Visual Studio Code - bu eng mashhur va keng qo\'llaniladigan veb-dasturlash IDE laridan biri.'
        },
        {
            question: 'Qaysi tahrirlovchi "Emmet" plaginini o\'zida olib keladi?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Hammasi'
            ],
            answer: 3,
            explanation: 'Barcha keltirilgan tahrirlovchilar Emmet ni qo\'llab-quvvatlaydi.'
        },
        {
            question: 'Qaysi tahrirlovchi Microsoft tomonidan ishlab chiqilgan?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Brackets'
            ],
            answer: 1,
            explanation: 'Visual Studio Code Microsoft tomonidan ishlab chiqilgan.'
        },
        {
            question: 'Qaysi tahrirlovchi "Brackets" deb nomlangan?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Brackets'
            ],
            answer: 3,
            explanation: 'Brackets - bu Adobe tomonidan ishlab chiqilgan tahrirlovchi.'
        },
        {
            question: 'Qaysi tahrirlovchi tez ishlashi bilan mashhur?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Brackets'
            ],
            answer: 0,
            explanation: 'Sublime Text tez ishlashi bilan mashhur.'
        },
        {
            question: 'Qaysi tahrirlovchi "GitHub" tomonidan ishlab chiqilgan?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Brackets'
            ],
            answer: 2,
            explanation: 'Atom - GitHub tomonidan ishlab chiqilgan.'
        },
        {
            question: 'Qaysi tahrirlovchida "Live Server" kengaytmasi mavjud?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Barchasida'
            ],
            answer: 3,
            explanation: 'Barcha tahrirlovchilarda Live Server kengaytmasi mavjud.'
        },
        {
            question: 'Qaysi tahrirlovchi "Teletype" funksiyasiga ega?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Barchasida'
            ],
            answer: 2,
            explanation: 'Atom tahrirlovchisida "Teletype" funksiyasi mavjud.'
        },
        {
            question: 'Qaysi tahrirlovchi "Marketplace" orqali kengaytmalarni qo\'shish imkonini beradi?',
            options: [
                'Sublime Text',
                'Visual Studio Code',
                'Atom',
                'Barchasida'
            ],
            answer: 3,
            explanation: 'Barcha tahrirlovchilar kengaytmalar qo\'shish imkonini beradi.'
        }
    ],
    
    // Add more tests for other lessons here...
    'boshlangich': [
        // 10 questions for boshlang'ich lesson
    ],
    'element': [
        // 10 questions for element lesson
    ],
    'atribut': [
        // 10 questions for atribut lesson
    ]
};

// Test system functionality
let currentTest = [];
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let testInProgress = false;

function startTest(lessonId) {
    if (!tests[lessonId] || tests[lessonId].length === 0) {
        alert('Ushbu dars uchun testlar hozircha mavjud emas!');
        return;
    }
    
    currentTest = [...tests[lessonId]];
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    testInProgress = true;
    
    // Show test container
    const testContainer = document.getElementById('test-container');
    testContainer.classList.remove('hidden');
    
    // Hide main content
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show test navigation
    document.getElementById('test-navigation').classList.remove('hidden');
    
    // Load first question
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestion >= currentTest.length) {
        showResults();
        return;
    }
    
    const question = currentTest[currentQuestion];
    const questionElement = document.getElementById('question');
    const optionsElement = document.getElementById('options');
    const questionNumber = document.getElementById('question-number');
    
    questionNumber.textContent = `Savol ${currentQuestion + 1} / ${currentTest.length}`;
    questionElement.textContent = question.question;
    
    // Clear previous options
    optionsElement.innerHTML = '';
    
    // Add new options
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'bg-gray-700 hover:bg-gray-600 p-4 rounded-lg cursor-pointer transition-colors mb-2';
        optionElement.innerHTML = `
            <input type="radio" id="option${index}" name="option" value="${index}" class="hidden">
            <label for="option${index}" class="cursor-pointer flex items-center">
                <span class="flex items-center justify-center w-5 h-5 border border-gray-500 rounded-full mr-3"></span>
                ${option}
            </label>
        `;
        
        optionElement.addEventListener('click', () => {
            document.querySelectorAll('#options div').forEach(opt => {
                opt.classList.remove('border-purple-500', 'bg-purple-500/10');
            });
            optionElement.classList.add('border-purple-500', 'bg-purple-500/10');
            document.querySelector(`#option${index}`).checked = true;
        });
        
        optionsElement.appendChild(optionElement);
    });
    
    // Update progress
    const progress = ((currentQuestion) / currentTest.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
    
    // Update navigation buttons
    document.getElementById('prev-btn').disabled = currentQuestion === 0;
    document.getElementById('next-btn').textContent = currentQuestion === currentTest.length - 1 ? 'Yakunlash' : 'Keyingisi';
}

function nextQuestion() {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    
    if (!selectedOption) {
        alert('Iltimos, javobni tanlang!');
        return;
    }
    
    const answer = parseInt(selectedOption.value);
    userAnswers[currentQuestion] = answer;
    
    if (answer === currentTest[currentQuestion].answer) {
        score++;
    }
    
    currentQuestion++;
    
    if (currentQuestion < currentTest.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
        
        // Restore previous answer if exists
        if (userAnswers[currentQuestion] !== undefined) {
            const prevOption = document.querySelector(`#option${userAnswers[currentQuestion]}`);
            if (prevOption) {
                prevOption.checked = true;
                prevOption.parentElement.parentElement.classList.add('border-purple-500', 'bg-purple-500/10');
            }
        }
    }
}

function showResults() {
    testInProgress = false;
    
    const testContainer = document.getElementById('test-container');
    testContainer.innerHTML = `
        <div class="bg-gray-800 rounded-xl p-8 text-center max-w-3xl mx-auto">
            <div class="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas fa-trophy text-4xl text-yellow-400"></i>
            </div>
            <h2 class="text-2xl font-bold text-white mb-4">Test yakunlandi!</h2>
            <div class="text-4xl font-bold text-green-400 mb-6">${score} / ${currentTest.length}</div>
            <div class="w-full bg-gray-700 rounded-full h-4 mb-8">
                <div class="bg-gradient-to-r from-green-500 to-emerald-500 h-4 rounded-full" style="width: ${(score / currentTest.length) * 100}%"></div>
            </div>
            <div class="space-y-4 mb-8 text-left">
                ${currentTest.map((question, index) => {
                    const isCorrect = userAnswers[index] === question.answer;
                    return `
                        <div class="p-4 rounded-lg ${isCorrect ? 'bg-green-900/30 border-l-4 border-green-500' : 'bg-red-900/30 border-l-4 border-red-500'}">
                            <div class="flex justify-between items-center mb-2">
                                <h4 class="font-medium">${index + 1}. ${question.question}</h4>
                                ${isCorrect ? 
                                    '<span class="text-green-400"><i class="fas fa-check"></i> To\'g\'ri</span>' : 
                                    '<span class="text-red-400"><i class="fas fa-times"></i> Noto\'g\'ri</span>'
                                }
                            </div>
                            <p class="text-sm text-gray-300">${question.explanation}</p>
                            <p class="text-sm mt-2">
                                <span class="font-medium">To'g'ri javob:</span> 
                                <span class="text-green-300">${question.options[question.answer]}</span>
                            </p>
                            ${!isCorrect ? `
                                <p class="text-sm mt-1">
                                    <span class="font-medium">Sizning javobingiz:</span> 
                                    <span class="text-red-300">${userAnswers[index] !== undefined ? question.options[userAnswers[index]] : 'Javob bermadingiz'}</span>
                                </p>
                            ` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
            <button onclick="closeTest()" class="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors">
                <i class="fas fa-arrow-left mr-2"></i> Darsga qaytish
            </button>
        </div>
    `;
}

function closeTest() {
    testInProgress = false;
    document.getElementById('test-container').classList.add('hidden');
    document.getElementById('test-navigation').classList.add('hidden');
    
    // Show the current section again
    const currentSection = window.location.hash.substring(1) || 'kirish';
    document.getElementById(currentSection).style.display = 'block';
}

// Initialize test buttons
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to all test buttons
    document.querySelectorAll('[data-test]').forEach(button => {
        button.addEventListener('click', function() {
            const lessonId = this.getAttribute('data-test');
            startTest(lessonId);
        });
    });
    
    // Navigation buttons
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('prev-btn').addEventListener('click', prevQuestion);
    
    // Handle keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!testInProgress) return;
        
        if (e.key === 'ArrowRight' || e.key === 'Enter') {
            nextQuestion();
        } else if (e.key === 'ArrowLeft') {
            prevQuestion();
        } else if (e.key >= '1' && e.key <= '4') {
            const index = parseInt(e.key) - 1;
            const option = document.querySelector(`#option${index}`);
            if (option) {
                option.checked = true;
                option.dispatchEvent(new Event('change'));
            }
        }
    });
});
