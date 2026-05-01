// بيانات الخدمات
const services = [
    {
        icon: "⚖️",
        title: "استشارات قانونية",
        description: "استشارات قانونية متخصصة في جميع المجالات مع محامين معتمدين. تقديم حلول قانونية لمشاكل الأعمال والعقود."
    },
    {
        icon: "📊",
        title: "دراسات مالية",
        description: "دراسات الجدوى المالية والتحليل المالي لمشاريعك الاستثمارية. تحليل التكاليف والأرباح المتوقعة."
    },
    {
        icon: "👨‍💼",
        title: "خدمات محاسبية",
        description: "محاسبون معتمدون لجميع الخدمات الضريبية والمحاسبية. إعداد التقارير المالية والبيانات المحاسبية."
    },
    {
        icon: "💻",
        title: "بروتوتايب",
        description: "تصميم نموذج أولي تفاعلي لمشروعك التقني قبل التنفيذ. اختبار الفكرة قبل الاستثمار فيها."
    },
    {
        icon: "📋",
        title: "خطط مشاريع",
        description: "وضع خطط عمل متكاملة ودراسات تسويقية مفصلة. تحديد الأهداف والاستراتيجيات والموارد المطلوبة."
    },
    {
        icon: "🔍",
        title: "تحليل السوق",
        description: "تحليل السوق المنافسين وفرص النجاح لمشروعك. دراسة الجمهور المستهدف والمنافسة."
    },
    {
        icon: "📝",
        title: "توثيق العقود",
        description: "إعداد وصياغة العقود والاتفاقيات القانونية. مراجعة العقود وتعديلها حسب المتطلبات."
    },
    {
        icon: "🚀",
        title: "تسريع الأعمال",
        description: "خدمات استشارية لتسريع نمو أعمالك. تحسين العمليات وزيادة الإنتاجية."
    }
];

// DOM Elements
const typingText = document.getElementById('typingText');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
const servicesContainer = document.getElementById('servicesContainer');
const getStartedBtn = document.getElementById('getStartedBtn');
const exploreServicesBtn = document.getElementById('exploreServicesBtn');
const statsNumbers = document.querySelectorAll('.stat-number');

// نص الكتابة المتحركة
const typingTexts = [
    "منصتك الذكية لربط الخبراء بالعملاء",
    "ابحث عن الخبير المناسب لمشروعك",
    "استشارات قانونية ومالية ومحاسبية",
    "مكان واحد لجميع خدمات المشاريع"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingText.innerHTML = currentText.substring(0, charIndex - 1) + '<span class="typing-cursor"></span>';
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.innerHTML = currentText.substring(0, charIndex + 1) + '<span class="typing-cursor"></span>';
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeText, typingSpeed);
}

// إنشاء بطاقات الخدمات
function createServiceCards() {
    servicesContainer.innerHTML = ''; // تنظيف الحاوية أولاً
    
    services.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="card-icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <div class="card-glow"></div>
        `;
        
        // إضافة تأثير عند النقر
        card.addEventListener('click', function() {
            this.classList.add('clicked');
            setTimeout(() => this.classList.remove('clicked'), 300);
            
            // عرض رسالة وتوجيه لتسجيل الدخول
            showNotification(`خدمة: ${service.title}. للتوصيل بالخبراء، <a href="login.html" style="color: #18C6F8; font-weight: 600;">سجل دخولك</a>`);
        });
        
        servicesContainer.appendChild(card);
    });
}

// عرض الإشعارات
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #18C6F8, #0ea5e9);
        color: black;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// تشغيل الأرقام المتحركة
function animateStats() {
    statsNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + (stat.textContent.includes('%') ? '%' : '+');
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current) + (stat.textContent.includes('%') ? '%' : '+');
            }
        }, 20);
    });
}

// الكشف عن العناصر عند التمرير
function checkScroll() {
    const cards = document.querySelectorAll('.service-card');
    const sectionTop = servicesContainer.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (sectionTop < windowHeight - 100) {
        cards.forEach(card => {
            card.classList.add('visible');
        });
        
        // تشغيل الأرقام المتحركة عند ظهورها
        if (!statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    }
}

// تأثيرات للأزرار
function addButtonEffects() {
    const buttons = document.querySelectorAll('.cta-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// متغيرات
let statsAnimated = false;

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // بدء الكتابة المتحركة
    setTimeout(typeText, 1000);
    
    // إنشاء بطاقات الخدمات
    createServiceCards();
    
    // إضافة تأثيرات للأزرار
    addButtonEffects();
    
    // تفعيل القائمة المتنقلة
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        this.innerHTML = navLinks.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // تفعيل زر البدء
    getStartedBtn.addEventListener('click', function() {
        // إضافة تأثير اهتزاز
        this.style.animation = 'shake 0.5s';
        setTimeout(() => this.style.animation = '', 500);
        
        // عرض رسالة توجيهية
        setTimeout(() => {
            showNotification('جاري توجيهك إلى صفحة التسجيل...');
        }, 200);
    });
    
    // تفعيل زر استكشاف الخدمات
    exploreServicesBtn.addEventListener('click', function() {
        document.getElementById('servicesSection').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
        // تأثير النبض
        this.style.animation = 'pulse 1s';
        setTimeout(() => this.style.animation = '', 1000);
    });
    
    // التحقق من التمرير
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // التحقق عند التحميل
    
    // إضافة أنيميشن CSS إضافية
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .service-card.clicked {
            animation: pulse 0.3s;
        }
        
        /* تأثيرات للأزرار */
        .nav-item, .btn-login {
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .nav-item:hover {
            transform: translateY(-2px);
        }
        
        .btn-login:hover {
            transform: scale(1.05);
        }
        
        .logo-container {
            cursor: pointer;
            transition: transform 0.3s ease;
        }
        
        .logo-container:hover {
            transform: scale(1.05);
        }
    `;
    document.head.appendChild(style);
    
    // تأثيرات عشوائية للأشكال
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach(shape => {
        shape.addEventListener('mouseenter', function() {
            this.style.transform = `scale(1.2) rotate(${Math.random() * 360}deg)`;
        });
        
        shape.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    console.log('Starti تم التحميل بنجاح! 🚀');
});