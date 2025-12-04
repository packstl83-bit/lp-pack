// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Fecha outros itens
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle do item clicado
        item.classList.toggle('active');
    });
});

// Animação de fade-in ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Adiciona animação aos elementos principais
const animatedElements = document.querySelectorAll('section, .feature-card, .gallery-item, .bonus-card, .testimonial-card, .pricing-card');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Contador de visitantes (simulado)
function updateVisitorCount() {
    const visitorCount = Math.floor(Math.random() * (150 - 80 + 1)) + 80;
    const countElement = document.getElementById('visitor-count');
    if (countElement) {
        countElement.textContent = visitorCount;
    }
}

// Atualiza contador a cada 5 segundos
setInterval(updateVisitorCount, 5000);

// Scroll suave para botões CTA
const ctaButtons = document.querySelectorAll('.cta-button');
ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Se o botão não tiver href, role para o preço
        if (!this.href || this.href === '#') {
            e.preventDefault();
            const pricingSection = document.querySelector('.pricing-section');
            if (pricingSection) {
                pricingSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Efeito de paralaxe removido para melhor legibilidade

// Carrossel de depoimentos (simplificado)
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function rotateTestimonials() {
    if (testimonialCards.length > 3) {
        testimonialCards.forEach((card, index) => {
            card.style.display = 'none';
        });
        
        for (let i = 0; i < 3; i++) {
            const index = (currentTestimonial + i) % testimonialCards.length;
            testimonialCards[index].style.display = 'block';
        }
        
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    }
}

// Inicia rotação de depoimentos se houver mais de 3
if (testimonialCards.length > 3) {
    setInterval(rotateTestimonials, 5000);
}

// Countdown timer (opcional - descomente para usar)
/*
function startCountdown(endDate) {
    const countdownElement = document.getElementById('countdown');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        if (countdownElement) {
            countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            if (countdownElement) {
                countdownElement.innerHTML = "OFERTA EXPIRADA";
            }
        }
    }
    
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// Exemplo: conta regressiva para 7 dias a partir de agora
const countdownDate = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
startCountdown(countdownDate);
*/

// Adiciona animação de pulse aos botões principais
document.querySelectorAll('.cta-button.primary-cta').forEach(button => {
    setInterval(() => {
        button.style.transform = 'scale(1.05)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
    }, 3000);
});

// Previne zoom em dispositivos móveis em inputs (melhor UX)
document.addEventListener('touchstart', function(e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

// Tracking de cliques em botões (útil para analytics)
document.querySelectorAll('.cta-button, .pricing-card a').forEach(element => {
    element.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        console.log('Botão clicado:', buttonText);
        
        // Aqui você pode adicionar código para enviar para Google Analytics, Facebook Pixel, etc.
        // Exemplo:
        // gtag('event', 'click', { 'event_category': 'CTA', 'event_label': buttonText });
    });
});

// Lazy loading de imagens
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// Adiciona efeito de hover cards em dispositivos touch
if ('ontouchstart' in window) {
    const cards = document.querySelectorAll('.feature-card, .bonus-card, .gallery-item');
    cards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        card.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Modal de Upsell
function openUpsellModal() {
    const modal = document.getElementById('upsellModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Previne scroll da página
    }
}

function closeUpsellModal() {
    const modal = document.getElementById('upsellModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restaura scroll
        
        // Scroll suave para o pacote básico
        const pricingSection = document.querySelector('.pricing-section');
        if (pricingSection) {
            setTimeout(() => {
                pricingSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    }
}

// Fecha modal ao clicar fora dele
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('upsellModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeUpsellModal();
            }
        });
    }
    
    // Adiciona evento ao botão "ESCOLHER O BÁSICO"
    const basicButtons = document.querySelectorAll('.pricing-card.basic .cta-button');
    basicButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openUpsellModal();
        });
    });
});

// Fecha modal com tecla ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeUpsellModal();
    }
});

// Sistema de Notificações de Compra (Prova Social)
const purchaseData = [
    { name: 'Maria Almeida', product: 'Pacote Básico', city: 'São Paulo, SP' },
    { name: 'João Silva', product: 'Pacote Premium', city: 'Rio de Janeiro, RJ' },
    { name: 'Ana Costa', product: 'Pacote Premium', city: 'Belo Horizonte, MG' },
    { name: 'Pedro Santos', product: 'Pacote Básico', city: 'Curitiba, PR' },
    { name: 'Carla Oliveira', product: 'Pacote Premium', city: 'Porto Alegre, RS' },
    { name: 'Lucas Ferreira', product: 'Pacote Premium', city: 'Brasília, DF' },
    { name: 'Juliana Souza', product: 'Pacote Básico', city: 'Salvador, BA' },
    { name: 'Ricardo Lima', product: 'Pacote Premium', city: 'Fortaleza, CE' },
    { name: 'Fernanda Rocha', product: 'Pacote Premium', city: 'Recife, PE' },
    { name: 'Marcos Dias', product: 'Pacote Básico', city: 'Manaus, AM' }
];

let notificationQueue = [];
let isShowingNotification = false;

function createPurchaseNotification(data) {
    const notification = document.createElement('div');
    notification.className = 'purchase-notification';
    
    const minutesAgo = Math.floor(Math.random() * 15) + 1;
    
    notification.innerHTML = `
        <div class="notification-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
        </div>
        <div class="notification-content">
            <div class="notification-name">${data.name}</div>
            <div class="notification-product">Comprou o ${data.product}</div>
            <div class="notification-time">há ${minutesAgo} minuto${minutesAgo > 1 ? 's' : ''} • ${data.city}</div>
        </div>
    `;
    
    return notification;
}

function showPurchaseNotification() {
    if (isShowingNotification || notificationQueue.length === 0) return;
    
    isShowingNotification = true;
    const container = document.getElementById('purchaseNotifications');
    const data = notificationQueue.shift();
    const notification = createPurchaseNotification(data);
    
    container.appendChild(notification);
    
    // Fecha a notificação ao clicar
    notification.addEventListener('click', function() {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            isShowingNotification = false;
        }, 300);
    });
    
    // Remove automaticamente após 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
        isShowingNotification = false;
        
        // Agenda próxima notificação
        if (notificationQueue.length > 0) {
            const nextDelay = Math.random() * 10000 + 5000; // Entre 5-15 segundos
            setTimeout(showPurchaseNotification, nextDelay);
        }
    }, 5000);
}

function initPurchaseNotifications() {
    // Embaralha as notificações
    const shuffled = [...purchaseData].sort(() => Math.random() - 0.5);
    notificationQueue = shuffled.slice(0, 5); // Pega 5 aleatórias
    
    // Mostra primeira notificação após 3 segundos
    setTimeout(() => {
        showPurchaseNotification();
        
        // Agenda as próximas
        let delay = Math.random() * 15000 + 10000; // Entre 10-25 segundos
        const showNext = () => {
            if (notificationQueue.length > 0 && !isShowingNotification) {
                setTimeout(() => {
                    showPurchaseNotification();
                    delay = Math.random() * 15000 + 10000;
                    showNext();
                }, delay);
            }
        };
        showNext();
    }, 3000);
}

// Inicia as notificações quando a página carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPurchaseNotifications);
} else {
    initPurchaseNotifications();
}

// Console log para debug
console.log('Mega Pack STL - Landing Page carregada com sucesso! 🚀');
console.log('Total de seções:', document.querySelectorAll('section').length);
console.log('Total de CTAs:', document.querySelectorAll('.cta-button').length);
