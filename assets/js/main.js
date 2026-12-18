document.addEventListener('DOMContentLoaded', () => {
    const translations = {
        en: {
            'a11y.skip': 'Skip to main content',
            'nav.experience': 'Experience',
            'nav.projects': 'Projects',
            'nav.skills': 'Skills',
            'nav.education': 'Education',
            'nav.contact': 'Contact',
            'nav.resume': 'Resume',
            'hero.availability': 'Open to Remote Roles • Sanaa, Yemen',
            'hero.name': 'Ahmed Ali Al-Kamal',
            'hero.role': 'Software Engineer — Full-Stack, Mobile & Odoo ERP',
            'hero.summary': 'Full-Stack and Mobile Software Engineer with end-to-end ownership of live production platforms and custom ERP systems. Experienced in independently architecting, developing, deploying, and maintaining web and mobile applications—from database design to payment gateway integrations, Docker containerization, and server administration.',
            'hero.ctaResume': 'Download Resume',
            'hero.ctaProjects': 'Selected Work',
            'snapshot.label': 'ENGINEERING PROFILE',
            'snapshot.focusLabel': 'Specializations',
            'snapshot.focusValue': 'Full-Stack Web, Mobile, Backend & Odoo 17 ERP',
            'snapshot.stackLabel': 'Core Stack',
            'snapshot.infraLabel': 'Data & Infra',
            'snapshot.eduLabel': 'Education',
            'snapshot.eduValue': 'B.Sc. Information Technology (2022 – 2026)',
            'snapshot.statusLabel': 'Availability',
            'snapshot.statusValue': 'Open to Remote Engineering Roles',
            'exp.kicker': 'PROFESSIONAL EXPERIENCE',
            'exp.title': 'Production Platforms & Engineering Work',
            'exp.shaheq.badge': 'Production • Remote',
            'exp.shaheq.role': 'Lead Full-Stack Developer (End-to-End Ownership)',
            'exp.shaheq.org': 'Shaheq Platform — Adventure Tourism & Booking System',
            'exp.shaheq.b1': 'Owned the complete technical lifecycle of a live booking and tourism platform, handling backend logic, administrative dashboards (Laravel & Laravel Nova), and database management.',
            'exp.shaheq.b2': 'Integrated electronic payment gateways and automated WhatsApp transactional notifications to streamline customer booking workflows.',
            'exp.shaheq.b3': 'Managed production server deployments, bilingual SEO optimization, and ongoing performance stability independently.',
            'exp.taknikat.badge': 'Production • Remote',
            'exp.taknikat.role': 'Full-Stack & Mobile Application Developer',
            'exp.taknikat.org': 'Taknikat Platform — Web & Mobile Ecosystem',
            'exp.taknikat.b1': 'Developed, maintained, and managed both the web platform and mobile application, ensuring reliable API communication and real-time data synchronization.',
            'exp.taknikat.b2': 'Executed end-to-end feature delivery, UI/UX responsiveness, and production issue resolution across the entire stack.',
            'exp.odoo.role': 'Odoo ERP & Python Developer',
            'exp.odoo.org': 'Custom ERP Modules & Maintenance System',
            'exp.odoo.b1': 'Built and customized Odoo 17 modules using Python, Odoo ORM, custom Models, and XML Views, including an equipment and asset maintenance tracking module.',
            'exp.odoo.b2': 'Implemented external system integrations via XML-RPC and JSON-RPC interfaces and containerized development environments using Docker and CI/CD workflows.',
            'exp.loom.badge': '2025 – 2026 • Graduation Project',
            'exp.loom.role': 'Full-Stack Developer — LoomApp',
            'exp.loom.org': 'Developer Team-Formation Platform',
            'exp.loom.b1': 'Engineered a full-stack team-matching platform with Django, PostgreSQL, and React JS featuring task management, real-time chat, role-based access control, and star-rating profiles.',
            'links.liveSite': 'Live Site',
            'links.liveDemo': 'Live Demo',
            'proj.kicker': 'SELECTED PROJECTS',
            'proj.title': 'Production Systems & Independent Engineering',
            'proj.subtitle': 'Commercial production platforms and ERP modules alongside independent systems, WebAssembly, and 3D engineering projects.',
            'proj.viewAll': 'View All Projects',
            'projectsPage.kicker': 'PROJECT ARCHIVE',
            'projectsPage.title': 'Engineering & Production Projects',
            'projectsPage.subtitle': 'Live commercial platforms, Odoo 17 ERP modules, full-stack applications, and independent systems & 3D engineering projects.',
            'filter.all': 'All',
            'filter.production': 'Production',
            'filter.erp': 'Odoo ERP',
            'filter.fullstack': 'Full-Stack & Mobile',
            'filter.independent': 'Independent & 3D',
            'skills.kicker': 'TECHNICAL EXPERTISE',
            'skills.title': 'Core Engineering Stack',
            'skills.erpBackend': 'ERP & Backend',
            'skills.frontendMobile': 'Frontend & Mobile',
            'skills.dbDevops': 'Databases & DevOps',
            'skills.practices': 'Engineering Practices',
            'edu.kicker': 'BACKGROUND',
            'edu.title': 'Education & Languages',
            'edu.degree': 'B.Sc. in Information Technology',
            'edu.university': 'University of Modern Sciences (UMS) — Sanaa, Yemen',
            'edu.gradProject': 'Graduation Project: LoomApp — Full-stack developer team-formation platform built with Django, PostgreSQL, and React JS.',
            'edu.langTitle': 'Languages',
            'edu.arabic': 'Arabic',
            'edu.arabicLevel': 'Native',
            'edu.english': 'English',
            'edu.englishLevel': 'Professional Working Proficiency',
            'contact.kicker': 'CONTACT',
            'contact.title': "Let's Work Together",
            'contact.text': 'Open to remote Software Engineer, Full-Stack, Backend, and Odoo ERP opportunities. Reach out directly or send a message below.',
            'contact.emailLabel': 'Email',
            'contact.phoneLabel': 'Phone (Click to copy)',
            'contact.locationLabel': 'Location',
            'contact.locationValue': 'Sanaa, Yemen • Open to Remote',
            'contact.nameLabel': 'Name',
            'contact.emailFieldLabel': 'Email',
            'contact.messageLabel': 'Message',
            'contact.namePlaceholder': 'Your name',
            'contact.emailPlaceholder': 'you@company.com',
            'contact.messagePlaceholder': 'Tell me about the role or project...',
            'contact.send': 'Send Message',
            'contact.sending': 'Sending...',
            'contact.sent': 'Message sent successfully. Thank you for reaching out.',
            'contact.error': 'Could not send message right now. Please email Ahmaad.website@gmail.com directly.',
            'toast.copied': 'Phone number copied to clipboard',
            'projects.loadError': 'Unable to load projects right now. Please refresh or try again later.',
            'projects.empty': 'No projects match this category.',
            'footer.copy': '© 2026 Ahmed Ali Al-Kamal. Software Engineer — Sanaa, Yemen (Open to Remote).',
            'footer.email': 'Email',
            'footer.resume': 'Resume (PDF)',
            'pageTitle.home': 'Ahmed Ali Al-Kamal | Software Engineer',
            'pageTitle.projects': 'Projects | Ahmed Ali Al-Kamal'
        },
        ar: {
            'a11y.skip': 'تخطي إلى المحتوى الرئيسي',
            'nav.experience': 'الخبرات',
            'nav.projects': 'المشاريع',
            'nav.skills': 'المهارات',
            'nav.education': 'التعليم',
            'nav.contact': 'تواصل',
            'nav.resume': 'السيرة الذاتية',
            'hero.availability': 'متاح للعمل عن بُعد • صنعاء، اليمن',
            'hero.name': 'أحمد علي الكمال',
            'hero.role': 'مهندس برمجيات — Full-Stack وتطبيقات الموبايل وأنظمة Odoo ERP',
            'hero.summary': 'مهندس برمجيات Full-Stack وتطبيقات موبايل بخبرة عملية في إدارة وتشغيل منصات إنتاج حية وأنظمة ERP مخصصة من البداية حتى الإطلاق. متمرّس في تصميم البنية البرمجية وقواعد البيانات، وربط بوابات الدفع، واستخدام Docker، وإدارة الخوادم والعمل عن بُعد.',
            'hero.ctaResume': 'تحميل السيرة الذاتية',
            'hero.ctaProjects': 'أبرز الأعمال',
            'snapshot.label': 'الملف الهندسي',
            'snapshot.focusLabel': 'التخصصات',
            'snapshot.focusValue': 'تطوير الويب المتكامل، الموبايل، الخلفية، و Odoo 17 ERP',
            'snapshot.stackLabel': 'التقنيات الأساسية',
            'snapshot.infraLabel': 'البيانات والبنية التحتية',
            'snapshot.eduLabel': 'التعليم',
            'snapshot.eduValue': 'بكالوريوس تقنية المعلومات (2022 – 2026)',
            'snapshot.statusLabel': 'الحالة الوظيفية',
            'snapshot.statusValue': 'متاح لفرص العمل الهندسية عن بُعد',
            'exp.kicker': 'الخبرات العملية',
            'exp.title': 'منصات الإنتاج والعمل الهندسي',
            'exp.shaheq.badge': 'إنتاج فعلي • عن بُعد',
            'exp.shaheq.role': 'مطور Full-Stack رئيسي (ملكية تقنية كاملة)',
            'exp.shaheq.org': 'منصة شاهق (Shaheq) — نظام حجوزات وسياحة مغامرات',
            'exp.shaheq.b1': 'تولّيت دورة الحياة التقنية الكاملة لمنصة حجوزات وسياحة عاملة، شاملةً منطق الخلفية ولوحات الإدارة (Laravel و Laravel Nova) وإدارة قواعد البيانات.',
            'exp.shaheq.b2': 'ربطت بوابات الدفع الإلكتروني وأتمتة إشعارات المعاملات عبر واتساب لتبسيط تجربة الحجز للعملاء.',
            'exp.shaheq.b3': 'أدرت النشر على خوادم الإنتاج وتحسين محركات البحث ثنائي اللغة واستقرار الأداء بشكل مستقل.',
            'exp.taknikat.badge': 'إنتاج فعلي • عن بُعد',
            'exp.taknikat.role': 'مطور Full-Stack وتطبيقات موبايل',
            'exp.taknikat.org': 'منصة تقنيات (Taknikat) — منظومة ويب وتطبيق موبايل',
            'exp.taknikat.b1': 'طوّرت وأدرت منصة الويب وتطبيق الموبايل مع ضمان موثوقية التواصل عبر الـ API والمزامنة الفورية للبيانات.',
            'exp.taknikat.b2': 'نفّذت الميزات عبر كامل الطبقات البرمجية، وحسّنت استجابة الواجهات وتجربة المستخدم، وعالجت أعطال بيئة الإنتاج.',
            'exp.odoo.role': 'مطور أنظمة Odoo ERP و Python',
            'exp.odoo.org': 'وحدات ERP مخصصة ونظام صيانة الأصول',
            'exp.odoo.b1': 'بنيت وخصصت وحدات Odoo 17 باستخدام Python و Odoo ORM والنماذج المخصصة و XML Views، بما في ذلك وحدة تتبع صيانة المعدات والأصول.',
            'exp.odoo.b2': 'نفّذت تكاملات مع أنظمة خارجية عبر واجهات XML-RPC و JSON-RPC، وجهّزت بيئات التطوير بالحاويات عبر Docker ومسارات CI/CD.',
            'exp.loom.badge': '2025 – 2026 • مشروع التخرج',
            'exp.loom.role': 'مطور Full-Stack — منصة LoomApp',
            'exp.loom.org': 'منصة لتكوين فرق المطورين',
            'exp.loom.b1': 'صممت وطوّرت منصة متكاملة لتكوين فرق العمل باستخدام Django و PostgreSQL و React JS، تضم إدارة المهام والمحادثة الفورية والتحكم بالصلاحيات (RBAC) وتقييم الملفات.',
            'links.liveSite': 'الموقع الحي',
            'links.liveDemo': 'معاينة حية',
            'proj.kicker': 'مشاريع مختارة',
            'proj.title': 'أنظمة الإنتاج والمشاريع الهندسية المستقلة',
            'proj.subtitle': 'منصات إنتاج تجارية ووحدات ERP إلى جانب مشاريع هندسية مستقلة في WebAssembly والأنظمة ثلاثية الأبعاد.',
            'proj.viewAll': 'عرض جميع المشاريع',
            'projectsPage.kicker': 'أرشيف المشاريع',
            'projectsPage.title': 'المشاريع الهندسية ومنصات الإنتاج',
            'projectsPage.subtitle': 'منصات تجارية حية، وحدات Odoo 17 ERP، تطبيقات ويب وموبايل، ومشاريع مستقلة في WebAssembly والألعاب ثلاثية الأبعاد.',
            'filter.all': 'الكل',
            'filter.production': 'منصات الإنتاج',
            'filter.erp': 'أنظمة Odoo ERP',
            'filter.fullstack': 'Full-Stack وموبايل',
            'filter.independent': 'مشاريع مستقلة و 3D',
            'skills.kicker': 'الخبرات التقنية',
            'skills.title': 'المكدس الهندسي الأساسي',
            'skills.erpBackend': 'أنظمة ERP والخلفية',
            'skills.frontendMobile': 'الواجهة الأمامية والموبايل',
            'skills.dbDevops': 'قواعد البيانات و DevOps',
            'skills.practices': 'الممارسات الهندسية',
            'edu.kicker': 'الخلفية الأكاديمية',
            'edu.title': 'التعليم واللغات',
            'edu.degree': 'بكالوريوس تقنية المعلومات',
            'edu.university': 'جامعة العلوم الحديثة (UMS) — صنعاء، اليمن',
            'edu.gradProject': 'مشروع التخرج: LoomApp — منصة متكاملة لتكوين فرق المطورين مبنية بـ Django و PostgreSQL و React JS.',
            'edu.langTitle': 'اللغات',
            'edu.arabic': 'العربية',
            'edu.arabicLevel': 'اللغة الأم',
            'edu.english': 'الإنجليزية',
            'edu.englishLevel': 'كفاءة مهنية في بيئة العمل',
            'contact.kicker': 'التواصل',
            'contact.title': 'لنتعاون معاً',
            'contact.text': 'متاح لفرص العمل عن بُعد كمهندس برمجيات Full-Stack أو Backend أو مطور Odoo ERP. تواصل معي مباشرة أو أرسل رسالة أدناه.',
            'contact.emailLabel': 'البريد الإلكتروني',
            'contact.phoneLabel': 'الهاتف (اضغط للنسخ)',
            'contact.locationLabel': 'الموقع',
            'contact.locationValue': 'صنعاء، اليمن • متاح للعمل عن بُعد',
            'contact.nameLabel': 'الاسم',
            'contact.emailFieldLabel': 'البريد الإلكتروني',
            'contact.messageLabel': 'الرسالة',
            'contact.namePlaceholder': 'اسمك الكريم',
            'contact.emailPlaceholder': 'name@company.com',
            'contact.messagePlaceholder': 'حدثني عن الوظيفة أو المشروع...',
            'contact.send': 'إرسال الرسالة',
            'contact.sending': 'جارٍ الإرسال...',
            'contact.sent': 'تم إرسال رسالتك بنجاح. شكراً لتواصلك.',
            'contact.error': 'تعذّر إرسال الرسالة حالياً. يمكنك مراسلتي مباشرة عبر Ahmaad.website@gmail.com.',
            'toast.copied': 'تم نسخ رقم الهاتف',
            'projects.loadError': 'تعذّر تحميل المشاريع حالياً. يرجى تحديث الصفحة والمحاولة لاحقاً.',
            'projects.empty': 'لا توجد مشاريع ضمن هذا التصنيف.',
            'footer.copy': '© 2026 أحمد علي الكمال. مهندس برمجيات — صنعاء، اليمن (متاح للعمل عن بُعد).',
            'footer.email': 'البريد الإلكتروني',
            'footer.resume': 'السيرة الذاتية (PDF)',
            'pageTitle.home': 'أحمد علي الكمال | مهندس برمجيات',
            'pageTitle.projects': 'المشاريع | أحمد علي الكمال'
        }
    };

    let currentLang = localStorage.getItem('site-lang') || 'en';
    if (!translations[currentLang]) currentLang = 'en';

    let loadedProjects = null;
    let activeFilter = 'all';

    function t(key) {
        return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = String(str ?? '');
        return div.innerHTML;
    }

    function renderFooter() {
        const footer = document.getElementById('site-footer');
        if (!footer) return;
        footer.innerHTML = `
            <div class="container footer-inner">
                <span>${escapeHtml(t('footer.copy'))}</span>
                <div class="footer-links">
                    <a href="https://github.com/12Ahm-webSite" target="_blank" rel="noopener noreferrer" dir="ltr">GitHub</a>
                    <a href="mailto:Ahmaad.website@gmail.com">${escapeHtml(t('footer.email'))}</a>
                    <a href="docs/Ahmed-Al-Kamal-Resume.pdf" target="_blank" rel="noopener noreferrer">${escapeHtml(t('footer.resume'))}</a>
                </div>
            </div>
        `;
    }

    function applyLanguage(lang) {
        currentLang = translations[lang] ? lang : 'en';
        const isAr = currentLang === 'ar';
        document.documentElement.lang = currentLang;
        document.documentElement.dir = isAr ? 'rtl' : 'ltr';
        localStorage.setItem('site-lang', currentLang);

        const isProjectsPage = Boolean(document.getElementById('projects-container'));
        document.title = t(isProjectsPage ? 'pageTitle.projects' : 'pageTitle.home');

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.dataset.i18n;
            if (translations[currentLang][key]) {
                el.textContent = translations[currentLang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.dataset.i18nPlaceholder;
            if (translations[currentLang][key]) {
                el.placeholder = translations[currentLang][key];
            }
        });

        const langToggle = document.getElementById('lang-toggle');
        if (langToggle) {
            langToggle.textContent = isAr ? 'EN' : 'العربية';
            langToggle.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
        }

        const phoneBtn = document.getElementById('phone-card');
        if (phoneBtn) {
            phoneBtn.setAttribute('aria-label', isAr ? 'نسخ رقم الهاتف' : 'Copy phone number');
        }

        renderFooter();
        if (loadedProjects) {
            renderAllProjectViews();
        }
    }

    // Theme handling
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    function updateThemeIcon(isDark) {
        if (!themeIcon) return;
        themeIcon.innerHTML = isDark
            ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>'
            : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
    }

    const savedTheme = localStorage.getItem('color-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    document.documentElement.classList.toggle('dark', initialDark);
    updateThemeIcon(initialDark);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark);
        });
    }

    // Mobile Menu
    const menuBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    function closeMobileMenu() {
        if (!menuBtn || !mobileMenu) return;
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
    }

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            menuBtn.setAttribute('aria-expanded', String(!isHidden));
        });

        mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                closeMobileMenu();
                menuBtn.focus();
            }
        });
    }

    // Scroll reveal
    let revealObserver = null;
    if ('IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );
        document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
    } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('active'));
    }

    // Copy phone number
    const phoneCard = document.getElementById('phone-card');
    function showToast(msg) {
        const existing = document.querySelector('.copy-notification');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.className = 'copy-notification';
        toast.textContent = msg;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2200);
    }

    if (phoneCard) {
        const fallbackCopy = (text) => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast(t('toast.copied'));
        };

        phoneCard.addEventListener('click', () => {
            const phoneEl = document.getElementById('phone-number');
            const phone = phoneEl ? phoneEl.getAttribute('data-phone') : '+967 770923337';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(phone)
                    .then(() => showToast(t('toast.copied')))
                    .catch(() => fallbackCopy(phone));
            } else {
                fallbackCopy(phone);
            }
        });
    }

    // Contact form AJAX submission (progressive enhancement)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;
            formStatus.className = 'form-status';
            formStatus.textContent = t('contact.sending');

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: { Accept: 'application/json' }
                });
                if (response.ok) {
                    contactForm.reset();
                    formStatus.classList.add('is-success');
                    formStatus.textContent = t('contact.sent');
                } else {
                    throw new Error('Request failed');
                }
            } catch {
                formStatus.classList.add('is-error');
                formStatus.textContent = t('contact.error');
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }

    // Projects rendering
    function badgeClassFor(category) {
        if (category === 'production') return 'badge-production';
        if (category === 'erp') return 'badge-erp';
        if (category === 'independent') return 'badge-independent';
        return 'badge-academic';
    }

    function createProjectCard(project) {
        const title = (project.title && (project.title[currentLang] || project.title.en)) || '';
        const subtitle = (project.subtitle && (project.subtitle[currentLang] || project.subtitle.en)) || '';
        const badge = (project.badge && (project.badge[currentLang] || project.badge.en)) || '';
        const description = (project.description && (project.description[currentLang] || project.description.en)) || '';

        const links = [];
        if (project.websiteLink) {
            links.push(`
                <a href="${escapeHtml(project.websiteLink)}" target="_blank" rel="noopener noreferrer" class="project-icon-link" aria-label="${escapeHtml(title)} — ${escapeHtml(t('links.liveSite'))}" title="${escapeHtml(t('links.liveSite'))}">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                </a>
            `);
        }
        if (project.githubLink) {
            links.push(`
                <a href="${escapeHtml(project.githubLink)}" target="_blank" rel="noopener noreferrer" class="project-icon-link" aria-label="${escapeHtml(title)} — GitHub" title="GitHub">
                    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"></path>
                    </svg>
                </a>
            `);
        }

        const secondaryHtml = project.secondaryLink
            ? `<div class="project-extra-links"><a href="${escapeHtml(project.secondaryLink.url)}" target="_blank" rel="noopener noreferrer" class="text-link">${escapeHtml(project.secondaryLink.label[currentLang] || project.secondaryLink.label.en)}</a></div>`
            : '';

        const tagsHtml = Array.isArray(project.tags) && project.tags.length
            ? `<div class="tag-row" dir="ltr">${project.tags.map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join('')}</div>`
            : '';

        const article = document.createElement('article');
        article.className = 'project-card';
        article.innerHTML = `
            <div class="project-card-top">
                <span class="project-badge ${badgeClassFor(project.category)}">${escapeHtml(badge)}</span>
                <div class="project-links">${links.join('')}</div>
            </div>
            <h3 class="project-title">${escapeHtml(title)}</h3>
            <p class="project-subtitle">${escapeHtml(subtitle)}</p>
            <p class="project-desc">${escapeHtml(description)}</p>
            ${secondaryHtml}
            ${tagsHtml}
        `;
        return article;
    }

    function renderProjectList(container, items) {
        if (!container) return;
        container.innerHTML = '';
        if (!items.length) {
            container.innerHTML = `<p class="section-subtitle">${escapeHtml(t('projects.empty'))}</p>`;
            return;
        }
        items.forEach((project) => container.appendChild(createProjectCard(project)));
    }

    function renderAllProjectViews() {
        const featuredContainer = document.getElementById('featured-projects-container');
        const archiveContainer = document.getElementById('projects-container');

        if (featuredContainer) {
            renderProjectList(featuredContainer, loadedProjects.filter((p) => p.featured));
        }
        if (archiveContainer) {
            const filtered = activeFilter === 'all'
                ? loadedProjects
                : loadedProjects.filter((p) => p.category === activeFilter);
            renderProjectList(archiveContainer, filtered);
        }
    }

    const featuredContainer = document.getElementById('featured-projects-container');
    const archiveContainer = document.getElementById('projects-container');

    if (featuredContainer || archiveContainer) {
        fetch('./projects.json')
            .then((response) => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then((data) => {
                loadedProjects = Array.isArray(data) ? data : [];
                renderAllProjectViews();
            })
            .catch((error) => {
                console.error('Error loading projects:', error);
                const msg = `<p class="section-subtitle">${escapeHtml(t('projects.loadError'))}</p>`;
                if (featuredContainer) featuredContainer.innerHTML = msg;
                if (archiveContainer) archiveContainer.innerHTML = msg;
            });
    }

    // Filter buttons on projects.html
    document.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            activeFilter = btn.dataset.filter || 'all';
            if (loadedProjects) renderAllProjectViews();
        });
    });

    // Language toggle
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            applyLanguage(currentLang === 'en' ? 'ar' : 'en');
        });
    }

    // Initial language setup
    applyLanguage(currentLang);
});
