const content = {
    en: {
        heroTitle: "WARSA-AI",
        heroDesc: "The ultimate digital ecosystem merging AI with Pakistan's ancient soul.",
        btnHeritage: "DISCOVER HERITAGE",
        btnBot: "INSAF-AI BOT",
        timeTitle: "AI HERITAGE TIME-MACHINE",
        legalTitle: "INSAF-AI ADVISOR",
        legalDesc: "Urdu-first AI legal advisor for travelers. Know your rights, travel laws, and emergency procedures.",
        wellnessTitle: "HIKMAT-GRAPH",
        wellnessDesc: "The Ancestral Wellness Library. Visualizing the power of Pakistan's native grains and pink salt.",
        ecoTitle: "ECO-REWARDS",
        ecoDesc: "Earn Green Coins by supporting local artisans or reporting environmental hazards.",
        chatWelcome: "Assalam-o-Alaikum! How can I help you regarding your travel rights in Pakistan today?"
    },
    ur: {
        heroTitle: "ورثہ-AI",
        heroDesc: "پاکستان کی قدیم روح کے ساتھ AI کو ضم کرنے والا حتمی ڈیجیٹل ماحولیاتی نظام۔",
        btnHeritage: "ورثہ دریافت کریں",
        btnBot: "انصاف-AI بوٹ",
        timeTitle: "AI ورثہ ٹائم مشین",
        legalTitle: "انصاف-AI مشیر",
        legalDesc: "سیاحوں کے لیے اردو میں پہلی AI قانونی مشیر۔ اپنے حقوق، سفری قوانین اور ہنگامی طریقہ کار کو جانیں۔",
        wellnessTitle: "حکمت-گراف",
        wellnessDesc: "آبائی فلاح و بہبود کی لائبریری۔ پاکستان کے مقامی اناج اور گلابی نمک کی طاقت کا نقشہ۔",
        ecoTitle: "ایکو-انعامات",
        ecoDesc: "مقامی کاریگروں کی حمایت کر کے یا ماحولیاتی خطرات کی اطلاع دے کر گرین کوئنز کمائیں۔",
        chatWelcome: "اسلام و علیکم! میں آج پاکستان میں آپ کے سفری حقوق کے حوالے سے آپ کی کیا مدد کر سکتا ہوں؟"
    }
};

let currentLang = 'en';

function init() {
    setupInteractivity();
    setupEventListeners();
    initAnimations();
}

function setupInteractivity() {
    // Custom Cursor tracking
    const cursor = document.getElementById('custom-cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Time Machine Slider
    const slider = document.getElementById('time-slider');
    const overlay = document.getElementById('slider-overlay');

    if (slider) {
        slider.addEventListener('input', (e) => {
            const val = e.target.value;
            overlay.style.width = val + '%';
        });
    }
}

function toggleBot() {
    const bot = document.getElementById('insaf-bot');
    const isVisible = bot.style.display === 'flex';
    bot.style.display = isVisible ? 'none' : 'flex';

    if (!isVisible) {
        gsap.from("#insaf-bot", { y: 100, opacity: 0, duration: 0.5, ease: "power3.out" });
    }
}

function setupEventListeners() {
    document.getElementById('lang-toggle').addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ur' : 'en';
        updateContent();
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        body.setAttribute('data-theme', newTheme);
    });
}

function updateContent() {
    const data = content[currentLang];
    document.getElementById('hero-title').innerText = data.heroTitle;
    document.getElementById('hero-desc').innerText = data.heroDesc;
    document.getElementById('lang-toggle').innerText = currentLang === 'en' ? 'اردو' : 'English';

    // Update module texts
    document.querySelector('.time-machine').previousElementSibling.innerText = data.timeTitle;
    document.getElementById('card-legal-title').innerText = data.legalTitle;
    document.getElementById('card-legal-desc').innerText = data.legalDesc;
    document.getElementById('card-wellness-title').innerText = data.wellnessTitle;
    document.getElementById('card-wellness-desc').innerText = data.wellnessDesc;
    document.getElementById('card-eco-title').innerText = data.ecoTitle;
    document.getElementById('card-eco-desc').innerText = data.ecoDesc;

    // Bot welcome message
    document.querySelector('.bot-header').innerText = data.legalTitle;
    document.getElementById('chat-messages').firstElementChild.innerText = data.chatWelcome;

    if (currentLang === 'ur') {
        document.body.classList.add('rtl');
    } else {
        document.body.classList.remove('rtl');
    }
}

function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-content > *", {
        y: 80,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power4.out"
    });

    gsap.from(".feature-card", {
        scrollTrigger: {
            trigger: ".ecosystem-grid",
            start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });
}

window.onload = init;
window.toggleBot = toggleBot; // Expose to HTML
