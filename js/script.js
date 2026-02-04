// Servicios Pro - JavaScript Interactivo
// ==========================================

// Configuración global
const CONFIG = {
    animationDuration: 600,
    scrollOffset: 80,
    whatsappNumber: '+5355786816', // Agrega tu número aquí (ejemplo: '5491234567890')
    email: 'martinezvazquezcarlosmanuel6@gmail.com'
};

// ==========================================
// 1. INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initScrollAnimations();
    initPlanButtons();
    initCTAButtons();
    initHeaderScroll();
    initMobileMenu();
    initFormValidation();
    initTooltips();
});

// ==========================================
// 2. SMOOTH SCROLL
// ==========================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^=”#”]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
        
            // Ignorar enlaces vacíos
            if (href === '#') {
                e.preventDefault();
                return;
            }
        
            const target = document.querySelector(href);
        
            if (target) {
                e.preventDefault();
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - CONFIG.scrollOffset;
            
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// 3. ANIMACIONES AL HACER SCROLL
// ==========================================

function initScrollAnimations() {
    const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            
                // Animar elementos hijos con delay
                const children = entry.target.querySelectorAll('.service-card, .plan-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observar secciones
    const sections = document.querySelectorAll('.services, .plans, .cta');
    sections.forEach(section => observer.observe(section));
}

// ==========================================
// 4. BOTONES DE PLANES
// ==========================================

function initPlanButtons() {
    const planButtons = document.querySelectorAll('.plan-button');


    planButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const planCard = e.target.closest('.plan-card');
            const planName = planCard.querySelector('.plan-title').textContent;
            const planType = planCard.querySelector('.plan-name').textContent;
        
            // Mensaje personalizado según el plan
            const message = `Hola! Estoy interesado en el plan: ${planType} - ${planName}`;
        
            // Redirigir a WhatsApp o mostrar modal
            if (CONFIG.whatsappNumber) {
                openWhatsApp(message);
            } else {
                showContactModal(planType, planName);
            }
        
            // Animación de click
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// ==========================================
// 5. BOTONES CTA
// ==========================================

function initCTAButtons() {
    const whatsappBtn = document.querySelector('.btn-whatsapp');
    const emailBtn = document.querySelector('.btn-email');


    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', (e) => {
            if (CONFIG.whatsappNumber) {
                e.preventDefault();
                const message = '¡Hola! Me gustaría obtener más información sobre sus servicios profesionales.';
                openWhatsApp(message);
            }
        });
    }

    if (emailBtn) {
        emailBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openEmail();
        });
    }
}

// ==========================================
// 6. FUNCIONES DE CONTACTO
// ==========================================

function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const url = 'https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}';
window.open(url, '_blank');
}

function openEmail() {
    const subject = 'Consulta sobre Servicios Profesionales';
    const body = 'Hola,%0D%0A%0D%0AMe gustaría obtener más información sobre sus servicios.%0D%0A%0D%0AGracias.';
window.location.href = 'mailto:${CONFIG.email}?subject=${subject}&body=${body}';
}

function showContactModal(planType, planName) {
    // Crear modal dinámico
    const modal = document.createElement('div');
    modal.className = 'contact-modal';
    modal.innerHTML = `
    <div class="modal-overlay"></div> 
    <div class="modal-content"> 
        <button class="modal-close">&times;</button> 
        <h3>Plan Seleccionado</h3> 
        <p><strong>${planType}</strong> - ${planName}</p> 
        <p>Por favor, contáctanos para más información:</p> 
        <div class="modal-buttons"> 
            <a href="mailto:${CONFIG.email}" class="btn btn-primary">Enviar Email</a> 
            <button class="btn btn-secondary modal-close-btn">Cerrar</button> 
        </div> 
    </div>
`;

    document.body.appendChild(modal);

    // Agregar estilos del modal
    addModalStyles();

    // Animar entrada
    setTimeout(() => modal.classList.add('show'), 10);

    // Cerrar modal
    const closeButtons = modal.querySelectorAll('.modal-close, .modal-close-btn, .modal-overlay');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        });
    });
}

function addModalStyles() {
    if (document.getElementById('modal-styles')) return;

    const style = document.createElement('style');
    style.id = 'modal-styles';
    style.textContent = `
        .contact-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
    
        .contact-modal.show {
            opacity: 1;
        }
    
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(5px);
        }
    
        .modal-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2.5rem;
            border-radius: 20px;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
    
        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #64748b;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
    
        .modal-close:hover {
            background: #f1f5f9;
            color: #0f172a;
        }
    
        .modal-content h3 {
            font-size: 1.8rem;
            margin-bottom: 1rem;
            color: #0f172a;
        }
    
        .modal-content p {
            margin-bottom: 1rem;
            color: #475569;
        }
    
        .modal-buttons {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
        }
    
        .modal-buttons .btn {
            flex: 1;
        }
    `;

    document.head.appendChild(style);
}

// ==========================================
// 7. HEADER SCROLL
// ==========================================

function initHeaderScroll() {
    const header = document.querySelector('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
    
        // Agregar sombra al header al hacer scroll
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
        }
    
        lastScroll = currentScroll;
    });
}

// ==========================================
// 8. MENÚ MÓVIL (OPCIONAL)
// ==========================================

function initMobileMenu() {
    // Si decides agregar un menú hamburguesa más adelante
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const nav = document.querySelector('.mobile-nav');
            nav.classList.toggle('active');
        });
    }
}

// ==========================================
// 9. VALIDACIÓN DE FORMULARIOS (OPCIONAL)
// ==========================================

function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validar campos
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    showFieldError(input, 'Este campo es requerido');
                } else {
                    clearFieldError(input);
                }
            });
            
            if (isValid) {
                // Procesar formulario
                console.log('Formulario válido');
                showSuccessMessage('¡Mensaje enviado con éxito!');
            }
        });
    });
}

function showFieldError(input, message) {
    input.classList.add('error');

    let errorMsg = input.nextElementSibling;
    if (!errorMsg || !errorMsg.classList.contains('error-message')) {
        errorMsg = document.createElement('span');
        errorMsg.className = 'error-message';
        input.parentNode.insertBefore(errorMsg, input.nextSibling);
    }

    errorMsg.textContent = message;
}

function clearFieldError(input) {
    input.classList.remove('error');
    const errorMsg = input.nextElementSibling;
    if (errorMsg && errorMsg.classList.contains('error-message')) {
        errorMsg.remove();
    }
}

function showSuccessMessage(message) {
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==========================================
// 10. TOOLTIPS (OPCIONAL)
// ==========================================

function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');


    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltipText = element.getAttribute('data-tooltip');
            showTooltip(e.target, tooltipText);
        });
    
        element.addEventListener('mouseleave', () => {
            hideTooltip();
        });
    });
}

function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;


    document.body.appendChild(tooltip);

    const rect = element.getBoundingClientRect();
    tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
    tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2)}px`;

    setTimeout(() => tooltip.classList.add('show'), 10);
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.classList.remove('show');
        setTimeout(() => tooltip.remove(), 200);
    }
}

// ==========================================
// 11. UTILIDADES
// ==========================================

// Detectar si el usuario está en móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Scroll suave a un elemento
function scrollToElement(element, offset = CONFIG.scrollOffset) {
    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Debounce function para optimizar eventos
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==========================================
// 12. EVENTOS PERSONALIZADOS
// ==========================================

// Agregar animación de partículas al hero (opcional)
function initHeroParticles() {
    const hero = document.querySelector('.hero');


    if (!hero || isMobile()) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'hero-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: rgba(37, 99, 235, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
    }
}

// ==========================================
// 13. ANALYTICS (OPCIONAL)
// ==========================================

function trackEvent(category, action, label) {
    // Integración con Google Analytics u otra plataforma
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }

    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Ejemplos de uso:
// trackEvent('Plan', 'Click', 'CV Premium');
// trackEvent('CTA', 'Click', 'WhatsApp');

// ==========================================
// EXPORTAR FUNCIONES (si usas módulos)
// ==========================================

// export { scrollToElement, isMobile, debounce, trackEvent };

console.log('🚀 Servicios Pro - JavaScript cargado correctamente')