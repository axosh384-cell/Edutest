// AI Chat Assistant - Integrated with EduPlatform
// DOM Elements
const aiButton = document.createElement('button');
aiButton.id = 'aiButton';
aiButton.className = 'fixed bottom-8 left-8 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-lg z-50 flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:scale-110 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50';
aiButton.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-8 h-8">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
        <path d="M12 6C10.9 6 10 6.9 10 8C10 9.1 10.9 10 12 10C13.1 10 14 9.1 14 8C14 6.9 13.1 6 12 6ZM12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18C14 16.9 13.1 16 12 16Z" fill="currentColor"/>
    </svg>
`;

// Chat container
const chatContainer = document.createElement('div');
chatContainer.id = 'aiChatContainer';
chatContainer.className = 'fixed bottom-24 left-8 w-96 h-[600px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700 transform transition-all duration-300 opacity-0 translate-y-4 invisible';
chatContainer.innerHTML = `
    <div class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 flex justify-between items-center">
        <h3 class="font-semibold text-lg">AI Yordamchi</h3>
        <button id="closeChat" class="text-white hover:text-gray-200 focus:outline-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
        </button>
    </div>
    <div id="chatMessages" class="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
        <div class="message ai-message">
            <p>Assalomu alaykum! Men sun'iy intellekt yordamchiman. Sizga qanday yordam bera olaman?</p>
        </div>
    </div>
    <div class="border-t border-gray-200 dark:border-gray-700 p-3 bg-white dark:bg-gray-800">
        <div class="flex items-center">
            <input type="text" id="userInput" class="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-l-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Xabaringizni yozing..." autocomplete="off">
            <button id="sendButton" class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-3 rounded-r-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    </div>
`;

// Add elements to the body
function addElementsToDOM() {
    // Make sure elements don't already exist
    if (!document.getElementById('aiButton')) {
        document.body.appendChild(aiButton);
        console.log('AI Button added to DOM');
    }
    
    if (!document.getElementById('aiChatContainer')) {
        document.body.appendChild(chatContainer);
        console.log('Chat container added to DOM');
    }
    
    // Force button to be visible
    aiButton.style.display = 'flex';
    aiButton.style.zIndex = '9999';
    
    // Log button position and visibility
    console.log('AI Button styles:', {
        display: window.getComputedStyle(aiButton).display,
        visibility: window.getComputedStyle(aiButton).visibility,
        position: window.getComputedStyle(aiButton).position,
        zIndex: window.getComputedStyle(aiButton).zIndex
    });
}

// Add elements when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addElementsToDOM);
} else {
    addElementsToDOM();
}

// Chat state
let isChatOpen = false;
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const closeButton = document.getElementById('closeChat');

// AI Responses Database
const aiResponses = {
    "salom": "Salom! Men sun'iy intellekt yordamchiman. Sizga qanday yordam bera olaman?",
    "assalomu alaykum": "Va alaykum assalom! Sun'iy intellekt yordamchisiga xush kelibsiz. Sizga qanday yordam bera olaman?",
    "yordam": "Men quyidagi mavzularda yordam bera olaman:\n- Dasturlash tillari (JavaScript, Python, Java, va h.k.)\n- Veb-dasturlash\n- Ma'lumotlar tuzilmasi va algoritmlar\n- Sun'iy intellekt va mashina o'rganish\n\nQanday mavzuda yordam kerak?",
    "html": "HTML (HyperText Markup Language) - veb-sahifalarning asosiy tuzilishini yaratish uchun ishlatiladigan belgilash tili. Asosiy xususiyatlari:\n- Veb-sahifalarning skeletini yaratish\n- Elementlarni belgilash uchun teglardan foydalanadi\n- Brauzer tomonidan tushuniladi\n- CSS va JavaScript bilan birgalikda ishlatiladi",
    "css": "CSS (Cascading Style Sheets) - veb-sahifalarning ko'rinishi va dizaynini boshqarish uchun ishlatiladigan uslublar jadvali tili. Asosiy xususiyatlari:\n- Veb-sahifalarning ko'rinishini boshqarish\n- Turli qurilmalarga moslashuvchan dizayn yaratish\n- Animatsiyalar va o'tish effektlari\n- Qayta ishlatiladigan uslublar yaratish",
    "javascript": "JavaScript - veb-sahifalarga interaktivlik qo'shish uchun ishlatiladigan dasturlash tili. Asosiy xususiyatlari:\n- Dinamik, interpretatsiya qilinadigan til\n- Klient tomonida ishlaydi\n- Keng qo'llab-quvvatlanadigan kutubxonalar va frameworklar\n- Asinxron dasturlashni qo'llab-quvvatlaydi",
    "python": "Python - oson o'rganiladigan, kuchli va ko'p qirrali dasturlash tili. Asosiy afzalliklari:\n- Oddiy va tushinarli sintaksis\n- Keng standart kutubxona\n- Sun'iy intellekt, ma'lumotlar tahlili, veb-ilovalar yaratishda keng qo'llaniladi\n- Katta hamjamiyat tomonidan qo'llab-quvvatlanadi",
    "default": "Kechirasiz, tushunmadim. Iltimos, batafsilroq yozing yoki quyidagi mavzulardan birini tanlang:\n\n- Dasturlash tillari haqida ma'lumot\n- Texnologik masalalar\n- Kod yozishda yordam\n- Boshqa savollar\n\nSizga qanday yordam bera olaman?",
    "error": "Uzr, xatolik yuz berdi. Iltimos, birozdan so'ng qayta urinib ko'ring yoki savolingizni boshqacha ifodalab ko'ring."
};

// Initialize chat
function initializeChat() {
    console.log('Initializing chat...');
    
    // Make sure elements exist
    if (!aiButton || !closeButton || !sendButton || !userInput) {
        console.error('One or more required elements are missing:', {
            aiButton: !!aiButton,
            closeButton: !!closeButton,
            sendButton: !!sendButton,
            userInput: !!userInput
        });
        return;
    }
    
    // Toggle chat window
    aiButton.onclick = toggleChat;
    closeButton.onclick = toggleChat;
    
    // Send message on button click
    sendButton.onclick = sendMessage;
    
    // Send message on Enter key
    userInput.onkeypress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };
    
    console.log('Chat initialized successfully');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeChat);
} else {
    // DOM already loaded, initialize immediately
    setTimeout(initializeChat, 100);
}

// Toggle chat visibility
function toggleChat(e) {
    if (e) e.preventDefault();
    
    const chat = document.getElementById('aiChatContainer');
    if (!chat) {
        console.error('Chat container not found!');
        return;
    }
    
    console.log('Toggling chat. Current state:', { isChatOpen });
    
    if (isChatOpen) {
        // Hide chat
        chat.style.display = 'none';
        chat.classList.remove('opacity-100', 'translate-y-0', 'visible');
        chat.classList.add('opacity-0', 'translate-y-4', 'invisible');
    } else {
        // Show chat
        chat.style.display = 'flex';
        chat.classList.remove('opacity-0', 'translate-y-4', 'invisible');
        chat.classList.add('opacity-100', 'translate-y-0', 'visible');
        
        // Focus input after a small delay to ensure it's visible
        setTimeout(() => {
            if (userInput) userInput.focus();
        }, 100);
    }
    
    isChatOpen = !isChatOpen;
    console.log('Chat toggled. New state:', { isChatOpen });
}

// Send message function
async function sendMessage() {
    const message = userInput.value.trim();
    if (message === '') return;
    
    // Clear input and disable while processing
    userInput.value = '';
    userInput.disabled = true;
    sendButton.disabled = true;
    
    // Add user message to chat
    addMessage(message, 'user-message');
    
    // Show typing indicator
    showTypingIndicator();
    
    try {
        // Simulate AI thinking with a natural delay
        const response = await getAIResponseWithDelay(message.toLowerCase());
        
        // Hide typing indicator
        hideTypingIndicator();
        
        // Add AI response (split into multiple messages if needed)
        if (response.includes('\n\n')) {
            const parts = response.split('\n\n');
            for (let i = 0; i < parts.length; i++) {
                await addMessageWithDelay(parts[i], 'ai-message', i * 500);
            }
        } else {
            addMessage(response, 'ai-message');
        }
    } catch (error) {
        console.error('Error:', error);
        hideTypingIndicator();
        addMessage(aiResponses['error'], 'ai-message');
    } finally {
        // Re-enable input
        userInput.disabled = false;
        sendButton.disabled = false;
        userInput.focus();
    }
}

// Add message with delay for more natural conversation flow
function addMessageWithDelay(text, className, delay = 0) {
    return new Promise(resolve => {
        setTimeout(() => {
            addMessage(text, className);
            resolve();
        }, delay);
    });
}

// Get AI response with simulated delay
function getAIResponseWithDelay(message) {
    return new Promise(resolve => {
        // Random delay between 0.5s and 1.5s for more natural feel
        const delay = 500 + Math.random() * 1000;
        
        setTimeout(() => {
            const response = getAIResponse(message);
            resolve(response);
        }, delay);
    });
}

// Add message to chat with smooth animation
function addMessage(text, className) {
    const messageDiv = document.createElement('div');
    const isUserMessage = className.includes('user');
    
    // Set message div classes
    messageDiv.className = `message ${className} p-3 rounded-lg max-w-[80%] text-sm `;
    
    // Add appropriate classes based on message type
    if (isUserMessage) {
        messageDiv.classList.add('ml-auto', 'bg-purple-100', 'dark:bg-purple-900', 'text-purple-900', 'dark:text-purple-100');
    } else {
        messageDiv.classList.add('mr-auto', 'bg-white', 'dark:bg-gray-800', 'border', 'border-gray-200', 'dark:border-gray-700', 'text-gray-800', 'dark:text-gray-100');
    }
    
    // Add typing animation for AI messages
    if (className === 'ai-message') {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(10px)';
        messageDiv.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    }
    
    // Preserve line breaks in the message
    const lines = text.split('\n');
    lines.forEach((line, index) => {
        if (line.trim() === '') return;
        if (index > 0) messageDiv.appendChild(document.createElement('br'));
        messageDiv.appendChild(document.createTextNode(line));
    });
    
    chatMessages.appendChild(messageDiv);
    
    // Animate the message
    if (className === 'ai-message') {
        // Trigger reflow
        void messageDiv.offsetWidth;
        
        // Animate in
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
    }
    
    // Auto-scroll to bottom with smooth animation
    chatMessages.scrollTo({
        top: chatMessages.scrollHeight,
        behavior: 'smooth'
    });
    
    return messageDiv;
}

// Show typing indicator
function showTypingIndicator() {
    // Remove any existing typing indicator
    hideTypingIndicator();
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator flex space-x-1 p-3 bg-white dark:bg-gray-800 rounded-lg max-w-[80%] w-fit';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style="animation-delay: 0s"></div>
        <div class="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style="animation-delay: 0.2s"></div>
        <div class="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style="animation-delay: 0.4s"></div>
    `;
    
    // Add to chat with animation
    typingDiv.style.opacity = '0';
    typingDiv.style.transform = 'translateY(10px)';
    typingDiv.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    
    chatMessages.appendChild(typingDiv);
    
    // Trigger reflow
    void typingDiv.offsetWidth;
    
    // Animate in
    typingDiv.style.opacity = '1';
    typingDiv.style.transform = 'translateY(0)';
    
    // Auto-scroll to show typing indicator
    chatMessages.scrollTo({
        top: chatMessages.scrollHeight,
        behavior: 'smooth'
    });
}

// Hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        // Animate out before removing
        typingIndicator.style.opacity = '0';
        typingIndicator.style.transform = 'translateY(-10px)';
        
        // Remove after animation completes
        setTimeout(() => {
            if (typingIndicator && typingIndicator.parentNode) {
                typingIndicator.parentNode.removeChild(typingIndicator);
            }
        }, 300);
    }
}

// Get AI response
function getAIResponse(message) {
    // Check for exact matches first
    if (aiResponses[message]) {
        return aiResponses[message];
    }
    
    // Check for partial matches
    for (const [key, value] of Object.entries(aiResponses)) {
        if (message.includes(key)) {
            return value;
        }
    }
    
    // Check for programming language related questions
    const programmingKeywords = ['dasturlash', 'kod', 'til', 'programming', 'code', 'language'];
    const hasProgrammingKeyword = programmingKeywords.some(keyword => 
        message.toLowerCase().includes(keyword)
    );
    
    if (hasProgrammingKeyword) {
        return "Dasturlash haqida savolingiz bormi? Men quyidagi dasturlash tillari haqida ma'lumot bera olaman:\n\n" +
        "- JavaScript\n" +
        "- Python\n" +
        "- Java\n" +
        "- C++\n" +
        "- PHP\n" +
        "- va boshqalar...\n\n" +
        "Qaysi dasturlash tili haqida ko'proq bilmoqchisiz?";
    }
    
    // Default response with more helpful information
    return aiResponses['default'];
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
    }
    
    .animate-bounce {
        animation: bounce 1.5s infinite;
    }
    
    .message {
        transition: all 0.3s ease;
    }`;

document.head.appendChild(style);
