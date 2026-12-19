// =====================
// SLAYDER: AL-JABR
// =====================

const images = [
    "images/aljabr.png",
    "images/aljabr1.png",
    "images/aljabr2.png",
    "images/aljabr3.png",
    "images/aljabr4.png"
];

let currentSlide = 0;

function changeSlide(direction) {

    currentSlide =
        (currentSlide + direction + images.length)
        % images.length;

    document.getElementById("aljabr-slide").src =
        images[currentSlide];

    document.getElementById("slide-counter").textContent =
        `${currentSlide + 1} / ${images.length}`;
}

// =====================
// SLAYDER: PROPHARM
// =====================

const propharmImages = [
    "images/propharm.png",
    "images/propharm1.png",
    "images/propharm2.png",
    "images/propharm3.png",
    "images/propharm4.png"
];

let propharmIndex = 0;

function changePropharmSlide(direction) {
    propharmIndex += direction;

    if (propharmIndex >= propharmImages.length) {
        propharmIndex = 0;
    }

    if (propharmIndex < 0) {
        propharmIndex = propharmImages.length - 1;
    }

    document.getElementById("propharm-slide").src =
        propharmImages[propharmIndex];

    document.getElementById("propharm-counter").textContent =
        `${propharmIndex + 1} / ${propharmImages.length}`;
}

// =====================
// TIL ALMASHTIRISH (UZ / EN)
// =====================

const LANG_KEY = "numan0v-lang";
const TELEGRAM_URL = "https://t.me/numan0v_r";

const translations = {
    en: {
        docTitle: "Muhammadrizo Numanov | Web Developer | numan0v",

        navHome: "Home",
        navAbout: "About",
        navProjects: "Projects",
        navServices: "Services",
        navContact: "Contact",

        heroHello: "HELLO, I'M",
        heroRole: "Web Developer.",
        heroDesc: "I build modern, responsive websites for businesses and individuals.",
        heroView: "View Projects",
        heroContact: "Contact Me",

        aboutLabel: "GET TO KNOW ME",
        aboutTitle: "About <span>Me</span>",
        aboutHeading: "I'm Muhammadrizo, a Web Developer.",
        aboutP1: "I am a passionate web developer from Uzbekistan. I create modern, responsive and user-friendly websites for businesses and individuals.",
        aboutP2: "I enjoy learning new technologies and building projects that solve real-world problems.",
        aboutGithub: "My GitHub",

        skillsLabel: "WHAT I KNOW",
        skillsTitle: "My <span>Skills</span>",
        skillHtml: "Website structure",
        skillCss: "Modern responsive design",
        skillPython: "Programming",
        skillDjango: "Backend development",
        skillGit: "Version control",
        skillLinux: "Development environment",

        projLabel: "MY RECENT WORK",
        projTitle: "Featured <span>Projects</span>",
        bhDesc: "A sports car dealership website with a searchable catalog, favorites, detail modal and a validated contact form.",
        ajDesc: "A school library management system for managing students, books, borrowing and returning books.",
        ppDesc: "A pharmaceutical website project built using HTML and CSS.",
        grDesc: "A premium restaurant demo website featuring an elegant design, food menu, photo gallery and responsive layout.",
        tagResponsive: "Responsive",
        liveDemo: "Live Demo ↗",

        svcLabel: "WHAT I OFFER",
        svcTitle: "My <span>Services</span>",
        svcLandingTitle: "Landing Page",
        svcLandingDesc: "Modern websites for products and advertising.",
        svcBusinessTitle: "Business Website",
        svcBusinessDesc: "Professional websites for small businesses.",
        svcPortfolioTitle: "Portfolio Website",
        svcPortfolioDesc: "Personal websites to showcase your work.",
        svcResponsiveTitle: "Responsive Design",
        svcResponsiveDesc: "Mobile-friendly and responsive websites.",
        priceFrom: "From {amount} UZS",
        orderNow: "Order Now",
        orderMsg: "Hello! I'd like to order: {service}",

        contactLabel: "GET IN TOUCH",
        contactTitle: "Contact <span>Me</span>",
        contactDesc: "Have a project in mind? Let's work together!",

        footer: "© 2026 numan0v. All rights reserved."
    },

    uz: {
        docTitle: "Muhammadrizo Numanov | Veb-dasturchi | numan0v",

        navHome: "Bosh sahifa",
        navAbout: "Men haqimda",
        navProjects: "Loyihalar",
        navServices: "Xizmatlar",
        navContact: "Aloqa",

        heroHello: "SALOM, MEN",
        heroRole: "Veb-dasturchi.",
        heroDesc: "Men biznes va jismoniy shaxslar uchun zamonaviy, moslashuvchan veb-saytlar yarataman.",
        heroView: "Loyihalarni ko‘rish",
        heroContact: "Bog‘lanish",

        aboutLabel: "MENI YAQINROQ TANING",
        aboutTitle: "Men <span>haqimda</span>",
        aboutHeading: "Men Muhammadrizo, veb-dasturchiman.",
        aboutP1: "Men O‘zbekistonlik, ishtiyoqli veb-dasturchiman. Biznes va jismoniy shaxslar uchun zamonaviy, moslashuvchan va qulay veb-saytlar yarataman.",
        aboutP2: "Yangi texnologiyalarni o‘rganish va real muammolarni hal qiladigan loyihalar yaratishni yaxshi ko‘raman.",
        aboutGithub: "Mening GitHub’im",

        skillsLabel: "NIMALARNI BILAMAN",
        skillsTitle: "Mening <span>ko‘nikmalarim</span>",
        skillHtml: "Sayt tuzilmasi",
        skillCss: "Zamonaviy moslashuvchan dizayn",
        skillPython: "Dasturlash",
        skillDjango: "Backend ishlab chiqish",
        skillGit: "Versiyalarni boshqarish",
        skillLinux: "Ishlab chiqish muhiti",

        projLabel: "SO‘NGGI ISHLARIM",
        projTitle: "Tanlangan <span>loyihalar</span>",
        bhDesc: "Qidiruvli katalog, sevimlilar, batafsil oynasi va tekshiruvli aloqa formasi bor sport avtomobillari salon sayti.",
        ajDesc: "O‘quvchilar, kitoblar hamda kitob berish va qaytarish jarayonini boshqaradigan maktab kutubxonasi tizimi.",
        ppDesc: "HTML va CSS da yaratilgan dorixona veb-sayti loyihasi.",
        grDesc: "Zamonaviy dizayn, taomnoma, fotogalereya va moslashuvchan ko‘rinishga ega premium restoran demo-sayti.",
        tagResponsive: "Moslashuvchan",
        liveDemo: "Jonli demo ↗",

        svcLabel: "NIMA TAKLIF QILAMAN",
        svcTitle: "Mening <span>xizmatlarim</span>",
        svcLandingTitle: "Landing sahifa",
        svcLandingDesc: "Mahsulot va reklama uchun zamonaviy saytlar.",
        svcBusinessTitle: "Biznes sayt",
        svcBusinessDesc: "Kichik bizneslar uchun professional saytlar.",
        svcPortfolioTitle: "Portfolio sayt",
        svcPortfolioDesc: "Ishlaringizni namoyish etish uchun shaxsiy saytlar.",
        svcResponsiveTitle: "Moslashuvchan dizayn",
        svcResponsiveDesc: "Telefonlarga moslashgan zamonaviy saytlar.",
        priceFrom: "{amount} so‘mdan",
        orderNow: "Buyurtma berish",
        orderMsg: "Salom! Buyurtma bermoqchiman: {service}",

        contactLabel: "BOG‘LANING",
        contactTitle: "Men bilan <span>bog‘laning</span>",
        contactDesc: "Loyihangiz bormi? Birga ishlaymiz!",

        footer: "© 2026 numan0v. Barcha huquqlar himoyalangan."
    }
};

function getSavedLanguage() {
    try {
        const saved = localStorage.getItem(LANG_KEY);
        if (saved === "uz" || saved === "en") return saved;
    } catch (error) {
        // Xotira yopiq bo'lsa, brauzer tiliga qaraymiz
    }

    const browserLang = (navigator.language || "").toLowerCase();
    return browserLang.startsWith("uz") ? "uz" : "en";
}

function applyLanguage(lang) {
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.title = dict.docTitle;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        let text = dict[el.dataset.i18n];
        if (text === undefined) return;

        if (el.dataset.amount) {
            text = text.replace("{amount}", el.dataset.amount);
        }

        el.textContent = text;
    });

    // Tarkibida <span> bor sarlavhalar (matnlarni men yozganman, xavfsiz)
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const html = dict[el.dataset.i18nHtml];
        if (html !== undefined) el.innerHTML = html;
    });

    // "Buyurtma berish" tugmalari Telegramni tayyor xabar bilan ochadi
    document.querySelectorAll("[data-order]").forEach(link => {
        const service = dict[link.dataset.order];
        const message = dict.orderMsg.replace("{service}", service);
        link.href = `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
    });

    document.querySelectorAll(".lang-btn").forEach(btn => {
        const isActive = btn.dataset.lang === lang;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
        localStorage.setItem(LANG_KEY, lang);
    } catch (error) {
        // Saqlanmasa ham sayt ishlayveradi
    }
}

document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

applyLanguage(getSavedLanguage());