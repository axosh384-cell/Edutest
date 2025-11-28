// Set theme function
function setTheme(theme) {
    const html = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = themeToggleBtn?.querySelector('.fa-sun');
    const moonIcon = themeToggleBtn?.querySelector('.fa-moon');
    
    html.setAttribute('data-theme', theme);
    
    if (theme === 'dark') {
        html.classList.add('dark');
        sunIcon?.classList.remove('hidden');
        moonIcon?.classList.add('hidden');
    } else {
        html.classList.remove('dark');
        sunIcon?.classList.add('hidden');
        moonIcon?.classList.remove('hidden');
    }
}

// Load color mode from localStorage or system preference
function loadColorMode() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        setTheme(systemPrefersDark ? 'dark' : 'light');
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Load saved theme
    loadColorMode();
    
    // DOM Elements
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileMenuBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Create scroll to top button if it doesn't exist
    let scrollToTopBtn = document.getElementById('scroll-to-top');
    if (!scrollToTopBtn) {
        scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollToTopBtn.id = 'scroll-to-top';
        scrollToTopBtn.className = 'fixed bottom-8 right-8 w-12 h-12 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 transform translate-y-20 opacity-0';
        document.body.appendChild(scrollToTopBtn);
    }

    // Toggle theme
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('theme', newTheme);
            setTheme(newTheme);
        });
    }
    
    // Toggle mobile menu
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });
    

    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.remove('translate-y-20', 'opacity-0');
            scrollToTopBtn.classList.add('translate-y-0', 'opacity-100');
        } else {
            scrollToTopBtn.classList.add('translate-y-20', 'opacity-0');
            scrollToTopBtn.classList.remove('translate-y-0', 'opacity-100');
        }
    });

    // Initialize everything
    init();
});

// Set theme function
function setTheme(theme) {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    
    // Update theme icon
    const sunIcon = document.querySelector('.fa-sun');
    const moonIcon = document.querySelector('.fa-moon');
    
    if (theme === 'dark') {
        sunIcon?.classList.add('hidden');
        moonIcon?.classList.remove('hidden');
    } else {
        sunIcon?.classList.remove('hidden');
        moonIcon?.classList.add('hidden');
    }
    
    // Add transition class
    document.body.classList.add('theme-transition');
    
    // Remove transition class after animation completes
    setTimeout(() => {
        document.body.classList.remove('theme-transition');
    }, 300);
}

// Load color mode from localStorage or system preference
function loadColorMode() {
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
}

// Initialize everything
function init() {
    // Load saved theme or use system preference
    loadColorMode();
    
    // Add loaded class to body to enable transitions
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Initialize course cards when DOM is ready
    function initCourseCards() {
        const courseCards = document.querySelectorAll('.course-card');
        if (!courseCards.length) {
            console.log('No course cards found, will retry...');
            setTimeout(initCourseCards, 500);
            return;
        }
        
        courseCards.forEach(card => {
            const courseId = card.getAttribute('data-course');
            if (courseId) {
                // Make card clickable
                card.style.cursor = 'pointer';
                
                card.addEventListener('click', (e) => {
                    // Check if clicked on a link inside the card
                    if (e.target.tagName === 'A' || e.target.closest('a')) {
                        return;
                    }
                    openCourse(courseId, e);
                });
                
                // Add click handler for the start button if it exists
                const startBtn = card.querySelector('.start-course');
                if (startBtn) {
                    startBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        openCourse(courseId, e);
                    });
                }
            }
        });
        
        console.log('Course cards initialized successfully');
    }
    
    // Initialize course cards with retry mechanism
    initCourseCards();
    
    // Add hover animations to cards
    function initCardAnimations() {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const icon = card.querySelector('i');
            if (icon) {
                card.addEventListener('mouseenter', () => {
                    if (window.gsap) {
                        gsap.to(icon, { 
                            y: -5, 
                            scale: 1.1, 
                            duration: 0.3, 
                            ease: 'power2.out' 
                        });
                    }
                });
                
                card.addEventListener('mouseleave', () => {
                    if (window.gsap) {
                        gsap.to(icon, { 
                            y: 0, 
                            scale: 1, 
                            duration: 0.3, 
                            ease: 'power2.out' 
                        });
                    }
                });
            }
        });
    }
    
    // Initialize card animations when GSAP is loaded
    if (window.gsap) {
        initCardAnimations();
    } else {
        // If GSAP isn't loaded yet, wait for it
        const checkGSAP = setInterval(() => {
            if (window.gsap) {
                clearInterval(checkGSAP);
                initCardAnimations();
            }
        }, 100);
    }
    
    // Close modal when clicking outside
    function initModalClose() {
        const modal = document.getElementById('lessons-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeLessons();
                }
            });
            
            // Add close button event if it exists
            const closeBtn = document.getElementById('close-lessons');
            if (closeBtn) {
                closeBtn.onclick = closeLessons;
            }
        } else {
            // If modal doesn't exist yet, try again later
            setTimeout(initModalClose, 100);
        }
    }
    
    // Initialize modal close behavior
    initModalClose();
    
    // Add error handling for missing elements
    window.addEventListener('error', function(e) {
        console.error('JavaScript error:', e.message, 'in', e.filename, 'line', e.lineno);
    });
}

// Course data
const coursesData = {
    html: {
        title: 'HTML5 Asoslari',
        description: 'Veb-sahifalar yaratishning asosiy tushunchalari va amaliyotlari',
        lessons: [
            { id: 1, title: 'HTML ga kirish', duration: '08:20', completed: true },
            { id: 2, title: 'HTML tahrirlovchi dasturlar', duration: '10:15', completed: true },
            { id: 3, title: 'HTML boshlang\'ich', duration: '12:40', completed: true },
            { id: 4, title: 'HTML element', duration: '15:30', completed: false },
            { id: 5, title: 'HTML atribut', duration: '14:20', completed: false },
            { id: 6, title: 'HTML headerlar', duration: '11:45', completed: false },
            { id: 7, title: 'HTML pragraflari', duration: '09:30', completed: false },
            { id: 8, title: 'HTMLda "style"lar', duration: '16:15', completed: false },
            { id: 9, title: 'HTML textlarni formatlash', duration: '18:20', completed: false },
            { id: 10, title: 'HTML iqtibos elementlari', duration: '13:10', completed: false },
            { id: 11, title: 'HTML da comment (sharxlar)', duration: '07:45', completed: false },
            { id: 12, title: 'HTML ranglari', duration: '14:30', completed: false },
            { id: 13, title: 'HTML RGB, RGBA, HEX', duration: '16:25', completed: false },
            { id: 14, title: 'HTMLda CSSni qo\'llash uslublari', duration: '20:15', completed: false },
            { id: 15, title: 'HTML havolalar', duration: '15:10', completed: false },
            { id: 16, title: 'HTML da rasmlar', duration: '18:40', completed: false },
            { id: 17, title: 'HTML orqa fon rasmlar', duration: '12:20', completed: false },
            { id: 18, title: 'HTML <picture> Element', duration: '14:50', completed: false },
            { id: 19, title: 'HTMLda jadvallar', duration: '22:15', completed: false },
            { id: 20, title: 'HTML Listlar', duration: '16:30', completed: false },
            { id: 21, title: 'HTML blok va chiziqli elementlar', duration: '13:45', completed: false },
            { id: 22, title: 'HTMLda class attributi', duration: '17:20', completed: false },
            { id: 23, title: 'HTML id Attributi', duration: '11:15', completed: false },
            { id: 24, title: 'HTML Iframe', duration: '19:30', completed: false },
            { id: 25, title: 'HTMLda JavaScript', duration: '21:10', completed: false },
            { id: 26, title: 'HTML - Head Elementi', duration: '14:25', completed: false },
            { id: 27, title: 'HTML Computer Code Elementlari', duration: '16:40', completed: false },
            { id: 28, title: 'HTML entities', duration: '12:10', completed: false },
            { id: 29, title: 'HTML belgilar', duration: '10:50', completed: false },
            { id: 30, title: 'HTML emojilari', duration: '09:15', completed: false },
            { id: 31, title: 'HTML Form Attributes', duration: '18:25', completed: false },
            { id: 32, title: 'HTML Forms', duration: '20:30', completed: false },
            { id: 33, title: 'HTML Form Elements', duration: '17:15', completed: false },
            { id: 34, title: 'HTML Input Type', duration: '22:40', completed: false },
            { id: 35, title: 'HTML input atribute', duration: '19:50', completed: false },
            { id: 36, title: 'Amaliy loyiha: Shaxsiy veb-sahifa', duration: '45:00', completed: false },
            { id: 37, title: 'Test: HTML bilimlaringizni sinab ko\'ring', duration: 'Test', completed: false, isTest: true }
        ]
    },
    // Add other courses here...
};

// Open course function
function openCourse(courseId, event) {
    if (event) event.preventDefault();
    
    const course = coursesData[courseId];
    if (!course) {
        console.error('Kurs topilmadi:', courseId);
        return;
    }

    // Show lessons modal
    const modal = document.getElementById('lessons-modal');
    if (modal) {
        // Clear any existing modal content
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.innerHTML = `
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold" id="course-title">${course.title}</h2>
                    <button onclick="closeLessons()" class="text-gray-400 hover:text-white">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
                <div class="flex flex-col md:flex-row gap-8 min-h-[70vh] overflow-hidden">
                    <!-- Navigation Sidebar -->
                    <div class="w-full md:w-64 flex-shrink-0 bg-gray-800 rounded-lg p-4 h-[70vh] overflow-y-auto">
                        <div class="mb-6">
                            <h2 class="text-xl font-bold text-purple-400 mb-4">${course.title}</h2>
                            <div class="space-y-2 overflow-y-auto max-h-[60vh] pr-2 sidebar" id="lessons-list">
                                ${course.lessons.map((lesson, index) => `
                                    <a href="#" data-lesson-id="${lesson.id}" 
                                       class="block px-4 py-2 hover:bg-gray-700 rounded transition-colors ${index === 0 ? 'bg-purple-600' : ''}">
                                        ${index + 1}. ${lesson.title}
                                    </a>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    </div>

                    <!-- Main Content -->
                    <div id="lesson-content" class="flex-1 bg-gray-800 rounded-lg p-6 overflow-y-auto max-h-[70vh]">
                        ${course.id === 'html' ? `
                            <!-- HTML Specific Content -->
                            <div class="prose max-w-none">
                                <h1 class="text-3xl font-bold text-purple-400 mb-6">${course.lessons[0].title}</h1>
                                <p>HTML (HyperText Markup Language) - bu veb-sahifalarni yaratish uchun ishlatiladigan standart belgilash tili hisoblanadi.</p>
                                
                                <div class="bg-gray-700/50 p-4 rounded-lg my-4 border-l-4 border-purple-500">
                                    <p class="font-medium text-purple-300">Eslatma:</p>
                                    <p>HTML dasturlash tili emas, balki belgilash tili hisoblanadi. U veb-sahifalarning tuzilishini belgilash uchun ishlatiladi.</p>
                                </div>
                                
                                <h3 class="text-xl font-semibold mt-6 mb-3">HTML asosiy tushunchalari:</h3>
                                <ul class="list-disc pl-6 space-y-2">
                                    <li>HTML - veb-sahifalarni yaratish uchun standart belgilash tili</li>
                                    <li>HTML elementlar yordamida veb-sahifaning tuzilishini belgilaydi</li>
                                    <li>HTML fayllar .html kengaytmasiga ega bo'ladi</li>
                                    <li>HTML brauzer tomonidan tushuniladi va foydalanuvchiga ko'rsatiladi</li>
                                </ul>
                                
                                <h3 class="text-xl font-semibold mt-6 mb-3">Oddiy HTML hujjati:</h3>
                                <div class="bg-gray-900 p-4 rounded-lg overflow-x-auto">
                                    <pre><code class="language-html">&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;Mening birinchi veb-sahifam&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Salom, dunyo!&lt;/h1&gt;
    &lt;p&gt;Bu mening birinchi veb-sahifam.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                                </div>
                            </div>
                        ` : `
                            <!-- Default content for other courses -->
                            <div class="flex items-center justify-center h-full">
                                <div class="text-center">
                                    <i class="fas fa-book-open text-5xl text-gray-500 mb-4"></i>
                                    <p class="text-gray-400">Darslik kontenti tez orada yuklanadi...</p>
                                </div>
                            </div>
                        `}
                    </div>
                </div>
            `;
        }
        
        modal.classList.remove('opacity-0', 'invisible');
        modal.classList.add('opacity-100', 'visible');
        document.body.style.overflow = 'hidden';
    }
    
    // Add click handlers for lesson navigation
    setTimeout(() => {
        document.querySelectorAll('.sidebar a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const lessonId = link.getAttribute('data-lesson-id');
                if (lessonId) {
                    // Update active state
                    document.querySelectorAll('.sidebar a').forEach(a => a.classList.remove('bg-purple-600'));
                    link.classList.add('bg-purple-600');
                    
                    // Load lesson content
                    loadLessonContent(courseId, parseInt(lessonId));
                }
            });
        });
    }, 100);
}

// Render lessons list
function renderLessons(course) {
    const lessonsContainer = document.getElementById('lessons-list');
    if (!lessonsContainer) {
        console.error('Darslar ro\'yxati konteyneri topilmadi');
        return;
    }
    
    // Clear previous content
    lessonsContainer.innerHTML = '';
    
    // Get course ID
    const courseId = Object.keys(coursesData).find(key => coursesData[key] === course);
    
    // Add each lesson to the list
    course.lessons.forEach(lesson => {
        const lessonElement = document.createElement('div');
        lessonElement.className = `lesson-item p-4 rounded-lg border mb-3 cursor-pointer transition-colors hover:bg-gray-800/50 ${
            lesson.completed ? 'border-green-500/30' : 'border-gray-700'
        }`;
        
        lessonElement.dataset.lessonId = lesson.id;
        
        lessonElement.innerHTML = `
            <div class="flex items-center justify-between">
                <div class="flex items-center">
                    <div class="w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                        lesson.isTest ? 'bg-yellow-600/20' : 'bg-purple-600/20'
                    }">
                        <span class="text-sm font-medium">${lesson.id}</span>
                    </div>
                    <span class="lesson-title font-medium ${
                        lesson.isTest ? 'text-yellow-400' : ''
                    }">
                        ${lesson.title}
                        ${lesson.completed ? '<i class="fas fa-check text-green-400 ml-2"></i>' : ''}
                    </span>
                </div>
                <span class="text-sm text-gray-400">${lesson.duration}</span>
            </div>
        `;
        
        lessonElement.addEventListener('click', () => {
            if (lesson.isTest) {
                startTest(lesson);
            } else {
                loadLessonContent(courseId, lesson.id);
            }
        });
        
        lessonsContainer.appendChild(lessonElement);
    });
    
    // Add close button event
    const closeBtn = document.getElementById('close-lessons');
    if (closeBtn) {
        closeBtn.onclick = closeLessons;
    }
}

// Load lesson content
async function loadLessonContent(courseId, lessonId) {
    const contentArea = document.getElementById('lesson-content');
    const course = coursesData[courseId];
    if (!course || !contentArea) return;
    
    const lesson = course.lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    try {
        // Show loading state
        contentArea.innerHTML = `
            <div class="flex items-center justify-center h-64">
                <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        `;
        
        // Load content from external file
        let response;
        let content;
        
        // Try both possible file naming patterns
        try {
            // First try with the original pattern (e.g., html_1.html)
            response = await fetch(`lessons/${courseId}_${lessonId}.html`);
            if (!response.ok) throw new Error('File not found');
            content = await response.text();
        } catch (e) {
            console.log('Trying alternative file name pattern...');
            // If that fails, try with the new pattern (e.g., html_1_new.html)
            response = await fetch(`lessons/${courseId}_${lessonId}_new.html`);
            if (!response.ok) throw new Error('Dars topilmadi');
            content = await response.text();
        }
        
        contentArea.innerHTML = content;
        
        // Update active lesson in the list
        document.querySelectorAll('.lesson-item').forEach(item => {
            item.classList.remove('bg-purple-600/20', 'border-purple-500');
            if (parseInt(item.dataset.lessonId) === lessonId) {
                item.classList.add('bg-purple-600/20', 'border-purple-500');
            }
        });
        
        // Mark as completed if not already
        if (!lesson.completed) {
            lesson.completed = true;
            const lessonItem = document.querySelector(`.lesson-item[data-lesson-id="${lessonId}"]`);
            if (lessonItem) {
                const checkIcon = document.createElement('i');
                checkIcon.className = 'fas fa-check text-green-400 ml-2';
                const titleSpan = lessonItem.querySelector('.lesson-title');
                if (titleSpan && !titleSpan.querySelector('.fa-check')) {
                    titleSpan.appendChild(checkIcon);
                }
            }
        }
        
    } catch (error) {
        console.error('Xatolik yuz berdi:', error);
        contentArea.innerHTML = `
            <div class="text-center p-8">
                <i class="fas fa-exclamation-triangle text-yellow-500 text-4xl mb-4"></i>
                <h3 class="text-xl font-semibold text-white mb-2">Xatolik yuz berdi</h3>
                <p class="text-gray-400">Dars yuklanmadi. Iltimos, keyinroq urinib ko'ring.</p>
            </div>
        `;
    }
}

// Start test function
function startTest(lesson) {
    // Implementation for starting a test
    console.log('Starting test for lesson:', lesson.title);
    // Add your test starting logic here
}

// Close lessons modal
function closeLessons() {
    const modal = document.getElementById('lessons-modal');
    if (modal) {
        modal.classList.remove('opacity-100', 'visible');
        modal.classList.add('opacity-0', 'invisible');
        document.body.style.overflow = 'auto';
    }
}

// Close test modal
function closeTest() {
    const modal = document.getElementById('test-modal');
    if (modal) {
        modal.classList.remove('opacity-100', 'visible');
        modal.classList.add('opacity-0', 'invisible');
    }
}

// Initialize AOS (Animate On Scroll)
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });
}
