// صفحات التسجيل والمصادقة

document.addEventListener('DOMContentLoaded', function() {
    // ============ تسجيل الدخول ============
    if (document.getElementById('loginForm')) {
        initLoginPage();
    }
    
    // ============ إنشاء حساب ============
    if (document.getElementById('registerForm')) {
        initRegisterPage();
    }
});

// ============ تسجيل الدخول ============
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');
    const loginBtn = document.getElementById('loginBtn');
    const loginSpinner = document.getElementById('loginSpinner');
    const userTypeBtns = document.querySelectorAll('.user-type-btn');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const socialBtns = document.querySelectorAll('.social-btn');
    
    let currentUserType = 'client';
    
    // تبديل نوع المستخدم
    userTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            userTypeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentUserType = this.dataset.type;
            console.log(`نوع المستخدم المحدد: ${currentUserType}`);
        });
    });
    
    // إظهار/إخفاء كلمة المرور
    passwordToggle.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
    
    // التحقق من صحة البريد الإلكتروني
    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        const emailError = document.getElementById('emailError');
        
        if (!email) {
            emailError.textContent = 'البريد الإلكتروني مطلوب';
            this.classList.add('error');
        } else if (!isValidEmail(email)) {
            emailError.textContent = 'البريد الإلكتروني غير صالح';
            this.classList.add('error');
        } else {
            emailError.textContent = '';
            this.classList.remove('error');
        }
    });
    
    // التحقق من كلمة المرور
    passwordInput.addEventListener('blur', function() {
        const password = this.value;
        const passwordError = document.getElementById('passwordError');
        
        if (!password) {
            passwordError.textContent = 'كلمة المرور مطلوبة';
            this.classList.add('error');
        } else if (password.length < 6) {
            passwordError.textContent = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
            this.classList.add('error');
        } else {
            passwordError.textContent = '';
            this.classList.remove('error');
        }
    });
    
    // تسجيل الدخول
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        // التحقق من الحقول
        let isValid = true;
        
        if (!email || !isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'يرجى إدخال بريد إلكتروني صالح';
            emailInput.classList.add('error');
            isValid = false;
        }
        
        if (!password || password.length < 6) {
            document.getElementById('passwordError').textContent = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
            passwordInput.classList.add('error');
            isValid = false;
        }
        
        if (!isValid) {
            showErrorNotification('يرجى تصحيح الأخطاء في النموذج');
            return;
        }
        
        // عرض حالة التحميل
        loginBtn.disabled = true;
        loginSpinner.style.display = 'block';
        loginBtn.innerHTML = `
            <i class="fas fa-sign-in-alt"></i>
            جاري تسجيل الدخول...
            ${loginBtn.innerHTML}
        `;
        
        // محاكاة تسجيل الدخول
        setTimeout(() => {
            // في الواقع، هنا سيكون اتصال بالـ API
            console.log('تسجيل الدخول:', { email, password, rememberMe, userType: currentUserType });
            
            // عرض رسالة النجاح
            loginForm.style.display = 'none';
            welcomeMessage.style.display = 'block';
            
            // توجيه بعد 2 ثانية
            setTimeout(() => {
                let redirectUrl = '';
                switch(currentUserType) {
                    case 'client':
                        redirectUrl = 'client-dashboard.html';
                        break;
                    case 'expert':
                        redirectUrl = 'expert-dashboard.html';
                        break;
                    case 'admin':
                        redirectUrl = 'admin-dashboard.html';
                        break;
                    default:
                        redirectUrl = 'index.html';
                }
                
                // في الواقع: window.location.href = redirectUrl;
                console.log(`سيتم التوجيه إلى: ${redirectUrl}`);
                
                // عرض رسالة محاكاة للتوجيه
                document.querySelector('.welcome-content p').textContent = 'تم تسجيل الدخول بنجاح! اضغط للاستمرار';
                
                // إضافة زر للمتابعة (للتجربة فقط)
                if (!document.querySelector('.continue-btn')) {
                    const continueBtn = document.createElement('button');
                    continueBtn.className = 'success-btn continue-btn';
                    continueBtn.textContent = 'المتابعة إلى لوحة التحكم';
                    continueBtn.onclick = function() {
                        alert(`سيتم التوجيه إلى ${redirectUrl} (هذا محاكاة فقط)`);
                    };
                    document.querySelector('.welcome-content').appendChild(continueBtn);
                }
                
            }, 2000);
            
        }, 1500);
    });
    
    // تسجيل الدخول الاجتماعي
    socialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google-btn') ? 'Google' : 'Facebook';
            showNotification(`سيتم تسجيل الدخول باستخدام ${provider} (محاكاة)`);
            
            // في الواقع: window.location.href = `/auth/${provider.toLowerCase()}`;
        });
    });
}

// ============ إنشاء حساب ============
function initRegisterPage() {
    const registerForm = document.getElementById('registerForm');
    const accountTypeCards = document.querySelectorAll('.account-type-card');
    const nextStepBtns = document.querySelectorAll('.next-step-btn');
    const prevStepBtns = document.querySelectorAll('.prev-step-btn');
    const steps = document.querySelectorAll('.step-content');
    const stepIndicators = document.querySelectorAll('.step');
    const bioTextarea = document.getElementById('bio');
    const charCount = document.getElementById('charCount');
    const regPasswordInput = document.getElementById('regPassword');
    const regPasswordToggle = document.getElementById('regPasswordToggle');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const registerBtn = document.getElementById('registerBtn');
    const registerSpinner = document.getElementById('registerSpinner');
    const successMessage = document.getElementById('successMessage');
    
    let currentStep = 1;
    let accountType = 'expert'; // نوع الحساب الافتراضي
    let formData = {};
    
    // اختيار نوع الحساب
    accountTypeCards.forEach(card => {
        card.addEventListener('click', function() {
            accountTypeCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            accountType = this.dataset.type;
            console.log(`نوع الحساب المحدد: ${accountType}`);
            
            // إخفاء الخطوة 2 إذا كان حساب عميل
            if (accountType === 'client') {
                document.querySelector('.step[data-step="2"]').style.opacity = '0.3';
                if (currentStep === 2) {
                    goToStep(3);
                }
            } else {
                document.querySelector('.step[data-step="2"]').style.opacity = '1';
            }
        });
    });
    
    // عداد أحرف السيرة الذاتية
    bioTextarea.addEventListener('input', function() {
        const count = this.value.length;
        charCount.textContent = count;
        
        if (count > 450) {
            charCount.style.color = '#ff4757';
        } else if (count > 300) {
            charCount.style.color = '#ffa502';
        } else {
            charCount.style.color = '#2ed573';
        }
    });
    
    // إظهار/إخفاء كلمة المرور
    regPasswordToggle.addEventListener('click', function() {
        const type = regPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        regPasswordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    });
    
    // قوة كلمة المرور
    regPasswordInput.addEventListener('input', function() {
        const password = this.value;
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        const passwordStrength = document.getElementById('passwordStrength');
        
        // إزالة جميع الفئات السابقة
        passwordStrength.className = 'password-strength';
        
        let strength = 0;
        let feedback = '';
        
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        switch(strength) {
            case 0:
            case 1:
                passwordStrength.classList.add('password-weak');
                strengthText.textContent = 'ضعيفة جداً';
                break;
            case 2:
                passwordStrength.classList.add('password-weak');
                strengthText.textContent = 'ضعيفة';
                break;
            case 3:
                passwordStrength.classList.add('password-medium');
                strengthText.textContent = 'متوسطة';
                break;
            case 4:
                passwordStrength.classList.add('password-good');
                strengthText.textContent = 'جيدة';
                break;
            case 5:
                passwordStrength.classList.add('password-strong');
                strengthText.textContent = 'قوية جداً';
                break;
        }
        
        // التحقق من تطابق كلمة المرور
        if (confirmPasswordInput.value) {
            validatePasswordMatch();
        }
    });
    
    // التحقق من تطابق كلمة المرور
    confirmPasswordInput.addEventListener('input', validatePasswordMatch);
    
    function validatePasswordMatch() {
        const password = regPasswordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const errorElement = document.getElementById('confirmPasswordError');
        
        if (confirmPassword && password !== confirmPassword) {
            errorElement.textContent = 'كلمة المرور غير متطابقة';
            confirmPasswordInput.classList.add('error');
            return false;
        } else {
            errorElement.textContent = '';
            confirmPasswordInput.classList.remove('error');
            return true;
        }
    }
    
    // التنقل بين الخطوات
    nextStepBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const nextStep = parseInt(this.dataset.next);
            
            // التحقق من صحة البيانات قبل الانتقال
            if (!validateStep(currentStep)) {
                showErrorNotification('يرجى ملء جميع الحقول المطلوبة بشكل صحيح');
                return;
            }
            
            goToStep(nextStep);
        });
    });
    
    prevStepBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const prevStep = parseInt(this.dataset.prev);
            goToStep(prevStep);
        });
    });
    
    function goToStep(step) {
        // تحديث الخطوات النشطة
        steps.forEach(s => s.classList.remove('active'));
        stepIndicators.forEach(s => s.classList.remove('active'));
        
        // إظهار الخطوة المطلوبة
        document.getElementById(`step${step}`).classList.add('active');
        
        // تحديث المؤشر
        for (let i = 1; i <= step; i++) {
            document.querySelector(`.step[data-step="${i}"]`).classList.add('active');
        }
        
        currentStep = step;
        
        // إخفاء الخطوة 2 إذا كان حساب عميل
        if (accountType === 'client' && step === 2) {
            goToStep(3);
        }
    }
    
    // التحقق من صحة كل خطوة
    function validateStep(step) {
        let isValid = true;
        
        switch(step) {
            case 1:
                const fullName = document.getElementById('fullName').value.trim();
                const email = document.getElementById('regEmail').value.trim();
                const phone = document.getElementById('phone').value.trim();
                const password = regPasswordInput.value;
                const confirmPassword = confirmPasswordInput.value;
                
                if (!fullName) {
                    document.getElementById('fullNameError').textContent = 'الاسم الكامل مطلوب';
                    isValid = false;
                }
                
                if (!email || !isValidEmail(email)) {
                    document.getElementById('regEmailError').textContent = 'يرجى إدخال بريد إلكتروني صالح';
                    isValid = false;
                }
                
                if (!phone || !isValidPhone(phone)) {
                    document.getElementById('phoneError').textContent = 'يرجى إدخال رقم هاتف صالح';
                    isValid = false;
                }
                
                if (!password || password.length < 6) {
                    isValid = false;
                }
                
                if (!validatePasswordMatch()) {
                    isValid = false;
                }
                
                // حفظ البيانات
                formData = {
                    ...formData,
                    fullName,
                    email,
                    phone,
                    password,
                    accountType
                };
                break;
                
            case 2:
                const specialization = document.getElementById('specialization').value;
                const experience = document.getElementById('experience').value;
                const hourlyRate = document.getElementById('hourlyRate').value;
                const bio = bioTextarea.value;
                
                if (!specialization || !experience || !hourlyRate) {
                    isValid = false;
                }
                
                // حفظ البيانات المهنية
                formData = {
                    ...formData,
                    specialization,
                    experience,
                    hourlyRate,
                    bio
                };
                break;
        }
        
        return isValid;
    }
    
    // إنشاء الحساب
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // التحقق من الموافقة على الشروط
        const termsAgreement = document.getElementById('termsAgreement').checked;
        if (!termsAgreement) {
            showErrorNotification('يجب الموافقة على شروط الاستخدام');
            return;
        }
        
        // التحقق النهائي من جميع الخطوات
        if (!validateStep(1) || (accountType === 'expert' && !validateStep(2))) {
            showErrorNotification('يرجى التأكد من صحة جميع البيانات');
            goToStep(1);
            return;
        }
        
        // إضافة الاشتراك في النشرة البريدية
        formData.newsletter = document.getElementById('newsletter').checked;
        
        // عرض حالة التحميل
        registerBtn.disabled = true;
        registerSpinner.style.display = 'block';
        registerBtn.innerHTML = `
            <i class="fas fa-user-plus"></i>
            جاري إنشاء الحساب...
            ${registerBtn.innerHTML}
        `;
        
        // محاكاة إنشاء الحساب
        setTimeout(() => {
            // في الواقع، هنا سيكون اتصال بالـ API
            console.log('إنشاء حساب:', formData);
            
            // عرض رسالة النجاح
            registerForm.style.display = 'none';
            successMessage.style.display = 'block';
            
            // في الواقع: إرسال بريد التفعيل، توجيه المستخدم، الخ.
            
        }, 2000);
    });
}

// ============ دوال مساعدة ============

// التحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// التحقق من صحة رقم الهاتف (مثال للجزائر)
function isValidPhone(phone) {
    const re = /^(05|06|07)[0-9]{8}$/;
    return re.test(phone);
}

// عرض إشعار خطأ
// عرض إشعار خطأ
function showErrorNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification error-notification';
    notification.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // إضافة التنسيق
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff4757, #ff3838);
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 5px 20px rgba(255, 71, 87, 0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInDown 0.3s ease-out;
        max-width: 500px;
        margin: 0 auto;
    `;
    
    document.body.appendChild(notification);
    
    // زر الإغلاق
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        margin-right: auto;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.3s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.3)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'rgba(255, 255, 255, 0.2)';
    });
    
    closeBtn.addEventListener('click', function() {
        notification.style.animation = 'slideOutUp 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    });
    
    // الإزالة التلقائية بعد 5 ثوانٍ
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutUp 0.3s ease-out forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// عرض إشعار نجاح
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification success-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // إضافة التنسيق
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 20px;
        right: 20px;
        background: linear-gradient(45deg, #2ed573, #1dd1a1);
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 5px 20px rgba(46, 213, 115, 0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInDown 0.3s ease-out;
        max-width: 500px;
        margin: 0 auto;
    `;
    
    document.body.appendChild(notification);
    
    // زر الإغلاق
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        margin-right: auto;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.3s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.3)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'rgba(255, 255, 255, 0.2)';
    });
    
    closeBtn.addEventListener('click', function() {
        notification.style.animation = 'slideOutUp 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    });
    
    // الإزالة التلقائية بعد 5 ثوانٍ
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutUp 0.3s ease-out forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// إضافة أنيميشن CSS ديناميكياً
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInDown {
        from {
            transform: translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutUp {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(-100%);
            opacity: 0;
        }
    }
    
    .form-input.error {
        border-color: #ff4757 !important;
        background: rgba(255, 71, 87, 0.05) !important;
    }
    
    .form-input.error:focus {
        box-shadow: 0 0 0 3px rgba(255, 71, 87, 0.1) !important;
    }
    
    /* تحسين التمرير */
    .form-textarea::-webkit-scrollbar {
        width: 8px;
    }
    
    .form-textarea::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 4px;
    }
    
    .form-textarea::-webkit-scrollbar-thumb {
        background: #18C6F8;
        border-radius: 4px;
    }
    
    .form-textarea::-webkit-scrollbar-thumb:hover {
        background: #0ea5e9;
    }
`;
document.head.appendChild(style);

// تحسين تجربة المستخدم على الجوال
function initMobileOptimizations() {
    // منع تكبير النص عند التركيز على المدخلات في iOS
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            setTimeout(() => {
                window.scrollTo(0, 0);
            }, 100);
        });
    });
    
    // إضافة تأخير لللمس للتحكم في التمرير
    let touchStartY = 0;
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });
    
    document.addEventListener('touchmove', function(e) {
        // إذا كان التركيز على textarea، السماح بالتمرير
        if (document.activeElement.tagName === 'TEXTAREA') {
            return;
        }
        
        // منع التمرير السلبي على الهواتف
        const touchY = e.touches[0].clientY;
        const diff = touchStartY - touchY;
        
        // إذا كان التمرير لأعلى وكانت الصفحة في الأعلى
        if (diff < 0 && window.pageYOffset === 0) {
            e.preventDefault();
        }
    }, { passive: false });
}

// تهيئة تحسينات الجوال
if ('ontouchstart' in window) {
    initMobileOptimizations();
}

// مصادقة الحقول في الوقت الحقيقي
function initRealTimeValidation() {
    const emailFields = document.querySelectorAll('input[type="email"]');
    const phoneFields = document.querySelectorAll('input[type="tel"]');
    const passwordFields = document.querySelectorAll('input[type="password"]');
    
    emailFields.forEach(field => {
        field.addEventListener('input', function() {
            const email = this.value.trim();
            const errorElement = this.parentElement.nextElementSibling;
            
            if (email && !isValidEmail(email)) {
                if (errorElement && errorElement.classList.contains('error-message')) {
                    errorElement.textContent = 'البريد الإلكتروني غير صالح';
                    this.classList.add('error');
                }
            } else if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.textContent = '';
                this.classList.remove('error');
            }
        });
    });
    
    phoneFields.forEach(field => {
        field.addEventListener('input', function() {
            const phone = this.value.trim();
            const errorElement = this.parentElement.nextElementSibling;
            
            if (phone && !isValidPhone(phone)) {
                if (errorElement && errorElement.classList.contains('error-message')) {
                    errorElement.textContent = 'رقم الهاتف غير صالح';
                    this.classList.add('error');
                }
            } else if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.textContent = '';
                this.classList.remove('error');
            }
        });
    });
    
    passwordFields.forEach(field => {
        field.addEventListener('input', function() {
            const password = this.value;
            const errorElement = this.parentElement.nextElementSibling;
            
            if (password && password.length < 6) {
                if (errorElement && errorElement.classList.contains('error-message')) {
                    errorElement.textContent = 'يجب أن تكون 6 أحرف على الأقل';
                    this.classList.add('error');
                }
            } else if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.textContent = '';
                this.classList.remove('error');
            }
        });
    });
}

// بدء مصادقة الوقت الحقيقي
initRealTimeValidation();

// حفظ بيانات النموذج مؤقتاً
function initFormDataPersistence() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const formId = form.id || 'form_' + Math.random().toString(36).substr(2, 9);
        
        // استعادة البيانات المحفوظة
        const savedData = localStorage.getItem(`form_${formId}`);
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                Object.keys(data).forEach(key => {
                    const element = form.querySelector(`[name="${key}"]`) || 
                                    form.querySelector(`#${key}`);
                    if (element && (element.type === 'text' || 
                                    element.type === 'email' || 
                                    element.type === 'tel' || 
                                    element.type === 'password' ||
                                    element.tagName === 'TEXTAREA' ||
                                    element.tagName === 'SELECT')) {
                        element.value = data[key];
                        
                        // تشغيل الأحداث
                        if (element.tagName === 'SELECT') {
                            element.dispatchEvent(new Event('change'));
                        }
                        element.dispatchEvent(new Event('input'));
                    }
                });
            } catch (e) {
                console.error('Error restoring form data:', e);
            }
        }
        
        // حفظ البيانات عند التغيير
        const saveFormData = () => {
            const formData = {};
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                const name = input.name || input.id;
                if (name && input.type !== 'password') { // لا نحفظ كلمات المرور
                    formData[name] = input.value;
                }
            });
            
            localStorage.setItem(`form_${formId}`, JSON.stringify(formData));
        };
        
        // الاستماع للتغييرات
        form.addEventListener('input', saveFormData);
        form.addEventListener('change', saveFormData);
        
        // مسح البيانات عند الإرسال الناجح
        form.addEventListener('submit', function() {
            setTimeout(() => {
                localStorage.removeItem(`form_${formId}`);
            }, 1000);
        });
    });
}

// بدء حفظ البيانات
initFormDataPersistence();

// تأثيرات إضافية للتحميل
function createLoadingOverlay(message = 'جاري التحميل...') {
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
        <div class="loading-content">
            <div class="spinner"></div>
            <p>${message}</p>
        </div>
    `;
    
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 26, 47, 0.95);
        backdrop-filter: blur(10px);
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    `;
    
    const loadingContent = overlay.querySelector('.loading-content');
    loadingContent.style.cssText = `
        text-align: center;
        color: white;
    `;
    
    const spinner = overlay.querySelector('.spinner');
    spinner.style.cssText = `
        width: 50px;
        height: 50px;
        border: 5px solid rgba(24, 198, 248, 0.3);
        border-top: 5px solid #18C6F8;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
    `;
    
    document.body.appendChild(overlay);
    return overlay;
}

// إضافة تأثير اهتزاز للحقول الخاطئة
function shakeElement(element) {
    element.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// إضافة أنيميشن الاهتزاز
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// تحسين إمكانية الوصول
function initAccessibility() {
    // إضافة labels لجميع الحقول
    const inputsWithoutLabels = document.querySelectorAll('input:not([id]), textarea:not([id])');
    inputsWithoutLabels.forEach((input, index) => {
        if (!input.id) {
            input.id = `input_${index}_${Date.now()}`;
        }
        if (!input.getAttribute('aria-label')) {
            input.setAttribute('aria-label', input.placeholder || 'حقل إدخال');
        }
    });
    
    // تحسين التنقل باستخدام Tab
    const focusableElements = document.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach((element, index) => {
        element.setAttribute('tabindex', index + 1);
    });
    
    // إضافة رسائل ARIA للإشعارات
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.style.cssText = `
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    `;
    document.body.appendChild(liveRegion);
    
    // تحديث منطقة ARIA الحية
    window.announceToScreenReader = function(message) {
        liveRegion.textContent = '';
        setTimeout(() => {
            liveRegion.textContent = message;
        }, 100);
    };
}

// بدء تحسينات إمكانية الوصول
initAccessibility();

console.log('نظام المصادقة جاهز للاستخدام! 🚀');
    