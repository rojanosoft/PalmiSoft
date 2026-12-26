/**
 * PALMISOFT - JavaScript Functionality
 * Handles navigation, form validation, animations, and user interactions
 */

// ============= EMAILJS INITIALIZATION =============
// Pasos para configurar el envío de correos:
// 1. Crea una cuenta gratuita en https://www.emailjs.com/
// 2. Agrega un servicio de correo (Gmail) y autoriza con contacto@palmisoft.com.co
// 3. Crea una plantilla de email con las variables:
//    {{from_name}}, {{from_email}}, {{phone}}, {{company}}, {{subject}}, {{message}}
// 4. Reemplaza los tres valores de TODO a continuación con tus credenciales
(function () {
    if (typeof emailjs !== 'undefined') {
        emailjs.init('yHLOKk7EiGOdvK2ZZ'); // TODO: Reemplaza con tu Public Key de EmailJS
    }
})();

// ============= I18N HELPER =============
// Wraps PalmiI18n.t() with a fallback to the raw key.
function _t(key) {
    return (window.PalmiI18n || { t: function(k) { return k; } }).t(key);
}

// ============= ANALYTICS EVENTS (GOOGLE TAG MANAGER) =============
// Never send personal data (name, email, phone, message) to dataLayer.
function trackEvent(name, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name }, params));
}

// whatsapp_click: any link to wa.me, with the part of the page where it was clicked
document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="https://wa.me/"]');
    if (!link) return;
    let location = 'content';
    if (link.closest('.footer')) location = 'footer';
    else if (link.classList.contains('whatsapp-btn')) location = 'floating_button';
    else if (link.closest('.app-hero')) location = 'hero';
    else if (link.closest('.contact-info')) location = 'contact_info';
    trackEvent('whatsapp_click', { click_location: location });
});

// ============= SIMPLE MATH CAPTCHA =============
let captchaAnswer = null;

function generateCaptcha() {
    const ops = ['+', '−'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a = Math.floor(Math.random() * 12) + 2;   // 2-13
    let b = Math.floor(Math.random() * 10) + 1;   // 1-10
    if (op === '−' && b > a) { const tmp = a; a = b; b = tmp; }  // evitar negativos
    captchaAnswer = op === '+' ? a + b : a - b;
    const question = _t('form.captcha.question');
    const textEl = document.getElementById('captcha-text');
    if (textEl) textEl.textContent = `${question} ${a} ${op} ${b}?`;
    const input = document.getElementById('captcha-input');
    if (input) { input.value = ''; input.classList.remove('error'); }
    const err = document.getElementById('captcha-error');
    if (err) err.textContent = '';
}

// ============= MOBILE NAVIGATION ============= 
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    const spans = mobileMenuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
    }
});

// ============= SMOOTH SCROLLING ============= 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});
// ============= CAPTCHA INIT =============
document.addEventListener('DOMContentLoaded', function () {
    generateCaptcha();
    const refreshBtn = document.getElementById('captcha-refresh');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
            generateCaptcha();
            const input = document.getElementById('captcha-input');
            if (input) input.focus();
        });
    }
});
// ============= HEADER SCROLL EFFECT ============= 
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    // Add shadow on scroll
    if (currentScroll > 50) {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// ============= ACTIVE NAVIGATION LINK ============= 
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============= FORM VALIDATION ============= 
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        let isValid = true;
        
        // Validate nombre
        const nombre = document.getElementById('nombre');
        if (!nombre.value.trim() || nombre.value.trim().length < 3) {
            showError('nombre', _t('errors.nombre.submit'));
            isValid = false;
        }
        
        // Validate email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value)) {
            showError('email', _t('errors.email.submit'));
            isValid = false;
        }
        
        // Validate telefono
        const telefono = document.getElementById('telefono');
        const telefonoRegex = /^[0-9+\s\-()]+$/;
        if (!telefono.value.trim() || !telefonoRegex.test(telefono.value)) {
            showError('telefono', _t('errors.telefono.submit'));
            isValid = false;
        }
        
        // Validate asunto
        const asunto = document.getElementById('asunto');
        if (!asunto.value) {
            showError('asunto', _t('errors.asunto.submit'));
            isValid = false;
        }
        
        // Validate mensaje
        const mensaje = document.getElementById('mensaje');
        if (!mensaje.value.trim() || mensaje.value.trim().length < 10) {
            showError('mensaje', _t('errors.mensaje.submit'));
            isValid = false;
        }
        
        // Validate privacidad
        const privacidad = document.getElementById('privacidad');
        if (!privacidad.checked) {
            showError('privacidad', _t('errors.privacidad.submit'));
            isValid = false;
        }

        // Validate CAPTCHA
        const captchaInput = document.getElementById('captcha-input');
        const captchaVal = captchaInput ? parseInt(captchaInput.value, 10) : NaN;
        if (!captchaInput || captchaInput.value.trim() === '' || isNaN(captchaVal)) {
            showError('captcha-input', _t('errors.captcha.empty'));
            isValid = false;
        } else if (captchaVal !== captchaAnswer) {
            showError('captcha-input', _t('errors.captcha.wrong'));
            generateCaptcha();
            isValid = false;
        }

        // If form is valid
        if (isValid) {
            // Simulate form submission
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + _t('form.sending');

            // Remover error previo, si existe
            const prevError = contactForm.querySelector('.form-submit-error');
            if (prevError) prevError.remove();

            // Enviar correo vía EmailJS
            // TODO: Reemplaza 'YOUR_SERVICE_ID' y 'YOUR_TEMPLATE_ID' con tus valores de EmailJS
            emailjs.send('service_acmkgtf', 'template_05etxzv', {
                from_name:  nombre.value.trim(),
                from_email: email.value.trim(),
                phone:      telefono.value.trim(),
                company:    document.getElementById('empresa').value.trim() || 'No especificada',
                subject:    asunto.value + getAppInterestSubject(asunto.value),
                message:    mensaje.value.trim(),
                to_email:   'contacto@palmisoft.com.co'
            }).then(function () {
                trackEvent('generate_lead', {
                    lead_subject: asunto.value,
                    lead_plan: (appInterest && appInterest.subject === asunto.value && appInterest.plan) || 'none'
                });
                // Éxito: ocultar formulario y mostrar mensaje de éxito
                contactForm.style.display = 'none';
                successMessage.style.display = 'block';
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                submitButton.disabled = false;
                submitButton.innerHTML = originalText;
            }).catch(function (error) {
                // Error al enviar: mostrar mensaje de error
                console.error('Error al enviar el mensaje:', error);
                submitButton.disabled = false;
                submitButton.innerHTML = originalText;
                const errorDiv = document.createElement('div');
                errorDiv.className = 'form-submit-error';
                errorDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> ' + _t('errors.sendFail');
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                contactForm.insertBefore(errorDiv, submitBtn);
                setTimeout(function () { if (errorDiv.parentNode) errorDiv.remove(); }, 7000);
            });
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.form-input.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
    
    // Real-time validation
    const formInputs = contactForm.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    // Handle "Send Another Message" button
    const sendAnotherButton = document.getElementById('sendAnother');
    if (sendAnotherButton) {
        sendAnotherButton.addEventListener('click', function() {
            successMessage.style.display = 'none';
            contactForm.style.display = 'block';
            contactForm.reset();
            clearErrors();
            generateCaptcha();
            applyAppInterest();
            contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
}

// ============= FORM VALIDATION HELPERS ============= 
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    field.classList.add('error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearErrors() {
    const errorInputs = document.querySelectorAll('.form-input.error');
    errorInputs.forEach(input => {
        input.classList.remove('error');
    });
    
    const errorMessages = document.querySelectorAll('.form-error');
    errorMessages.forEach(error => {
        error.textContent = '';
    });
}

function validateField(field) {
    const fieldId = field.id;
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    field.classList.remove('error');
    if (errorElement) {
        errorElement.textContent = '';
    }
    
    let isValid = true;
    let errorMessage = '';
    
    switch(fieldId) {
        case 'nombre':
            if (!field.value.trim() || field.value.trim().length < 3) {
                isValid = false;
                errorMessage = _t('errors.nombre.validate');
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!field.value.trim() || !emailRegex.test(field.value)) {
                isValid = false;
                errorMessage = _t('errors.email.validate');
            }
            break;
            
        case 'telefono':
            const telefonoRegex = /^[0-9+\s\-()]+$/;
            if (!field.value.trim() || !telefonoRegex.test(field.value)) {
                isValid = false;
                errorMessage = _t('errors.telefono.validate');
            }
            break;
            
        case 'asunto':
            if (!field.value) {
                isValid = false;
                errorMessage = _t('errors.asunto.validate');
            }
            break;
            
        case 'mensaje':
            if (!field.value.trim() || field.value.trim().length < 10) {
                isValid = false;
                errorMessage = _t('errors.mensaje.validate');
            }
            break;
            
        case 'privacidad':
            if (!field.checked) {
                isValid = false;
                errorMessage = _t('errors.privacidad.validate');
            }
            break;
    }
    
    if (!isValid) {
        field.classList.add('error');
        if (errorElement) {
            errorElement.textContent = errorMessage;
        }
    }
    
    return isValid;
}

// ============= APP INTEREST (contacto.html?app=...&plan=...) =============
// App pages link to the contact form with ?app=<key>&plan=<key>.
// The form then preselects the subject, shows a banner and prefills the message.
// Plan values map to i18n keys holding the plan name.
const PALMI_APPS = {
    mipos: {
        name: 'miPOS',
        plans: {
            pos: 'mipos.plans.p1.name',
            facturacion: 'mipos.plans.p2.name',
            prueba: 'mipos.trial.name'
        }
    },
    mipantalla: {
        name: 'miPantalla',
        plans: {
            demo: 'mipantalla.demo.name'
        }
    }
};

// Services link to contacto.html?servicio=<key>&plan=<key>. `subject` is the #asunto option value.
const PALMI_SERVICES = {
    web: {
        subject: 'paginas-web',
        plans: {
            esencial: 'webs.plans.p1.name',
            pro: 'webs.plans.p2.name',
            business: 'webs.plans.p3.name',
            negocio: 'webs.plans.p4.name'
        }
    },
    android: { subject: 'apps-android', plans: {} },
    medida: { subject: 'desarrollo', plans: {} },
    chatbots: { subject: 'chatbots', plans: {} }
};

let appInterest = null;       // { name | nameKey, planKey, plan, subject } parsed from the URL
let appInterestMessage = '';  // last auto-filled message, to detect user edits

function parseAppInterest() {
    const has = Object.prototype.hasOwnProperty;
    const params = new URLSearchParams(window.location.search);
    const appKey = params.get('app');
    const serviceKey = params.get('servicio');
    const planKey = params.get('plan');
    if (serviceKey && has.call(PALMI_SERVICES, serviceKey)) {
        const service = PALMI_SERVICES[serviceKey];
        return {
            nameKey: 'form.serviceInterest.' + serviceKey,
            subject: service.subject,
            planKey: planKey && has.call(service.plans, planKey) ? service.plans[planKey] : null,
            plan: planKey && has.call(service.plans, planKey) ? planKey : null
        };
    }
    if (!appKey || !has.call(PALMI_APPS, appKey)) return null;
    const app = PALMI_APPS[appKey];
    return {
        name: app.name,
        subject: 'aplicacion',
        planKey: planKey && has.call(app.plans, planKey) ? app.plans[planKey] : null,
        plan: planKey && has.call(app.plans, planKey) ? appKey + '_' + planKey : null
    };
}

function buildAppInterestMessage() {
    const plan = appInterest.planKey ? ' (' + _t(appInterest.planKey) + ')' : '';
    if (appInterest.nameKey) {
        return _t('form.serviceInterest.message').replace('{servicio}', _t(appInterest.nameKey)).replace('{plan}', plan);
    }
    return _t('form.interest.message').replace('{app}', appInterest.name).replace('{plan}', plan);
}

function applyAppInterest() {
    const banner = document.getElementById('app-interest');
    if (!appInterest || !banner) return;

    const nameEl = document.getElementById('app-interest-name');
    if (appInterest.nameKey) {
        const labelEl = document.getElementById('app-interest-label');
        labelEl.setAttribute('data-i18n', 'form.serviceInterest.label');
        labelEl.textContent = _t('form.serviceInterest.label');
        nameEl.setAttribute('data-i18n', appInterest.nameKey);
        nameEl.textContent = _t(appInterest.nameKey);
    } else {
        nameEl.textContent = appInterest.name;
    }
    const planEl = document.getElementById('app-interest-plan');
    if (appInterest.planKey) {
        planEl.setAttribute('data-i18n', appInterest.planKey);  // re-translated by PalmiI18n.apply()
        planEl.textContent = _t(appInterest.planKey);
        planEl.hidden = false;
    }
    banner.hidden = false;

    document.getElementById('asunto').value = appInterest.subject;
    const mensaje = document.getElementById('mensaje');
    if (!mensaje.value.trim() || mensaje.value === appInterestMessage) {
        appInterestMessage = buildAppInterestMessage();
        mensaje.value = appInterestMessage;
    }
}

// Suffix for the EmailJS subject, always in Spanish for the PalmiSoft inbox
function getAppInterestSubject(asuntoValue) {
    if (!appInterest || asuntoValue !== appInterest.subject) return '';
    const planName = appInterest.planKey && window.PalmiI18n
        ? window.PalmiI18n._get('es', appInterest.planKey)
        : '';
    if (appInterest.nameKey) return planName ? ': ' + planName : '';
    return ': ' + appInterest.name + (planName ? ' - ' + planName : '');
}

document.addEventListener('DOMContentLoaded', function () {
    appInterest = parseAppInterest();
    applyAppInterest();
});

// Translate the prefilled message on language change, unless the user edited it
document.addEventListener('palmi:langchange', function () {
    const mensaje = document.getElementById('mensaje');
    if (appInterest && mensaje && mensaje.value === appInterestMessage) {
        appInterestMessage = buildAppInterestMessage();
        mensaje.value = appInterestMessage;
    }
});

// ============= SCROLL ANIMATIONS =============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.service-card, .tech-category, .about-content, .app-card, .pricing-card, .blog-card');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// ============= COUNTER ANIMATION (for stats) ============= 
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '');
        }
    }, 16);
}

// Animate counters when they come into view
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const number = parseInt(entry.target.textContent.replace(/\D/g, ''));
            animateCounter(entry.target, number);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
});

// ============= ACCESSIBILITY ENHANCEMENTS ============= 
// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (mobileMenuToggle) {
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    }
});

// ============= PRELOAD OPTIMIZATION ============= 
// Add loading state to page
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// ============= CONSOLE BRANDING ============= 
console.log('%c🚀 PalmiSoft - Soluciones Tecnológicas', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%c¿Interesado en trabajar con nosotros?', 'color: #64748b; font-size: 14px;');
console.log('%cContacto: contacto@palmisoft.com.co | +57 314 874 5722', 'color: #0ea5e9; font-size: 12px;');
