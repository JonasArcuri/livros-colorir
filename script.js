// Configurações
// [IMPORTANTE] Altere o número abaixo para o seu WhatsApp real
const WHATSAPP_NUMBER = "5547988814411";

// Mensagens padrão
const MSG_PADRAO = "Olá! Quero o Livro de Colorir Infantil (Animais) em PDF. Como faço para comprar?";
const MSG_DUVIDA = "Olá! Tenho dúvidas sobre o Livro de Colorir Infantil.";

// =========================================
// 1. Contador Regressivo (15 minutos)
// =========================================
function startCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;

    // 15 minutos em segundos = 15 * 60 = 900
    let timeLeft = 15 * 60;

    const timer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        // Formatação 00:00
        seconds = seconds < 10 ? '0' + seconds : seconds;
        let displayMinutes = minutes < 10 ? '0' + minutes : minutes;

        countdownEl.innerHTML = `${displayMinutes}:${seconds}`;

        if (timeLeft === 0) {
            clearInterval(timer);
            countdownEl.innerHTML = "00:00";
            // Opcional: Recarregar a página ou mostrar aviso
            // location.reload(); 
        } else {
            timeLeft--;
        }
    }, 1000);
}

// =========================================
// 2. Barra de Estoque (Animação)
// =========================================
function animateStockBar() {
    const stockBar = document.getElementById('stock-bar');
    const stockCount = document.getElementById('stock-count');

    if (!stockBar || !stockCount) return;

    // Simulação visual: diminui a barra levemente após 3 segundos
    setTimeout(() => {
        // Reduz width aleatoriamente para simular venda
        stockBar.style.width = "28%"; // Era 34%
        stockCount.innerText = "14/50 restantes";
    }, 5000);

    setTimeout(() => {
        stockBar.style.width = "24%";
        stockCount.innerText = "12/50 restantes";
    }, 12000);
}

// =========================================
// 3. Links do WhatsApp
// =========================================
function setupWhatsAppLinks() {
    const btns = document.querySelectorAll('.js-whatsapp-btn');

    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Verifica se é botão de dúvida ou compra
            const msg = btn.innerText.includes("dúvidas") ? MSG_DUVIDA : MSG_PADRAO;
            openWhatsApp(msg);
        });
    });
}

function openWhatsApp(message) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// =========================================
// 4. Formulário
// =========================================
const form = document.getElementById('leadForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const parentName = document.getElementById('parentName').value;
        const childAge = document.getElementById('childAge').value;

        const customMsg = `Olá! Meu nome é ${parentName}. Tenho interesse no livro para minha criança de ${childAge}. Como prossigo?`;
        openWhatsApp(customMsg);
    });
}

// =========================================
// 5. Accordion FAQ
// =========================================
const accordions = document.querySelectorAll('.accordion-header');
accordions.forEach(acc => {
    acc.addEventListener('click', function () {
        // Fecha outros abertos (opcional, estilo sanfona única)
        const currentActive = document.querySelector('.accordion-item.active');
        if (currentActive && currentActive !== this.parentElement) {
            currentActive.classList.remove('active');
        }

        this.parentElement.classList.toggle('active');
    });
});

// =========================================
// 6. Lightbox da Galeria
// =========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

if (lightbox && lightboxImg) {
    // Função global para ser chamada no onclick do HTML
    window.openLightbox = function (imgElement) {
        lightbox.style.display = "flex";
        lightboxImg.src = imgElement.src;
    }

    window.closeLightbox = function () {
        lightbox.style.display = "none";
    }

    // Fechar ao clicar fora da imagem
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// =========================================
// 7. Smooth Scroll
// =========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Se for link dummy (#), ignora
        if (this.getAttribute('href') === "#") return;

        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// =========================================
// 8. Simulação de Compras (Sales Pop)
// =========================================
const buyers = [
    { name: "Maria S.", city: "São Paulo, SP" },
    { name: "Fernanda L.", city: "Rio de Janeiro, RJ" },
    { name: "Patricia O.", city: "Curitiba, PR" },
    { name: "Juliana A.", city: "Salvador, BA" },
    { name: "Beatriz M.", city: "Belo Horizonte, MG" },
    { name: "Carla P.", city: "Porto Alegre, RS" },
    { name: "Renata F.", city: "Recife, PE" },
    { name: "Vanessa D.", city: "Brasília, DF" },
    { name: "Amanda R.", city: "Fortaleza, CE" },
    { name: "Bruna K.", city: "Manaus, AM" },
    { name: "Camila V.", city: "Goiânia, GO" },
    { name: "Daniela S.", city: "Belém, PA" },
    { name: "Eduarda M.", city: "Guarulhos, SP" },
    { name: "Fabiana T.", city: "Campinas, SP" },
    { name: "Gabriela B.", city: "São Luís, MA" },
    { name: "Helena G.", city: "Maceió, AL" },
    { name: "Isabela C.", city: "Campo Grande, MS" },
    { name: "Jessica F.", city: "Natal, RN" },
    { name: "Leticia H.", city: "Teresina, PI" },
    { name: "Mariana J.", city: "João Pessoa, PB" },
    { name: "Natália L.", city: "Aracaju, SE" },
    { name: "Olivia N.", city: "Cuiabá, MT" },
    { name: "Paula Q.", city: "Porto Velho, RO" },
    { name: "Raquel W.", city: "Florianópolis, SC" },
    { name: "Sabrina X.", city: "Macapá, AP" },
    { name: "Tatiana Y.", city: "Rio Branco, AC" },
    { name: "Úrsula Z.", city: "Vitória, ES" },
    { name: "Vitória D.", city: "Boa Vista, RR" }
];

function createSalesNotification() {
    // Criar elemento HTML dinamicamente
    const notification = document.createElement('div');
    notification.className = 'sales-notification';
    notification.innerHTML = `
        <img src="https://placehold.co/50x50/4CAF50/FFFFFF?text=✓" alt="Compra verificada">
        <div class="sales-info">
            <p><strong id="buyer-name">Nome</strong> acabou de comprar!</p>
            <span class="sales-time" id="buyer-loc">Localização</span>
        </div>
    `;
    document.body.appendChild(notification);

    return notification;
}

function startSalesSimulation() {
    const notification = createSalesNotification();
    const nameEl = notification.querySelector('#buyer-name');
    const locEl = notification.querySelector('#buyer-loc');

    function showNotification() {
        // Ignora se estiver em telas muito pequenas para não atrapalhar
        if (window.innerWidth < 360) return;

        // Escolher comprador aleatório
        const randomBuyer = buyers[Math.floor(Math.random() * buyers.length)];
        const minutesAgo = Math.floor(Math.random() * 5) + 1; // 1 a 5 min atrás

        nameEl.innerText = randomBuyer.name;
        locEl.innerText = `${randomBuyer.city} • há ${minutesAgo} min`;

        // Mostrar
        notification.classList.add('active');

        // Esconder após 4 segundos
        setTimeout(() => {
            notification.classList.remove('active');
        }, 4000);

        // Agendar próxima aparição (entre 10 e 20 segundos)
        const nextTime = Math.random() * (20000 - 10000) + 10000;
        setTimeout(showNotification, nextTime);
    }

    // Primeira aparição após 5 segundos
    setTimeout(showNotification, 5000);
}


// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    startCountdown();
    animateStockBar();
    setupWhatsAppLinks();
    startSalesSimulation();
});
