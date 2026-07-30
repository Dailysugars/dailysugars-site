// ============================================================
//  LOGIC.JS — Daily Sugars
//  NU edita acest fișier ca să schimbi conținut (email, ceas,
//  linkuri). Toate valorile editabile sunt în config.js.
// ============================================================

// 1. COMPONENTE UI (Single Source of Truth)
// Footer-ul se construiește dinamic din CONFIG.socialLinks, ca
// să nu trebuiască editat în mai multe locuri.
function buildSocialLinksHtml() {
    return CONFIG.socialLinks
        .map(link => `<a href="${link.url}" target="_blank" rel="noopener">${link.name}: ${link.handle}</a>`)
        .join('\n');
}

const components = {
    navbar: `
        <nav class="navbar-custom d-flex justify-content-between align-items-center px-4 border-bottom border-danger">
            <div class="time-tracker text-start py-2">
                <span class="text-secondary small me-3">LOCAL: <span id="userTime" class="text-white fw-bold">--:--:--</span></span>
                <span class="text-danger small fw-bold">ADRIAN'S TIME: <span id="adrianTime" class="text-white">--:--:--</span></span>
            </div>
            <ul class="nav-links d-flex mb-0">
                <li><a class="bar_block" href="index.html">Home</a></li>
                <li><a class="bar_block" href="links.html">Links</a></li>
                <li><a class="bar_block" href="about.html">About</a></li>
                <li><a class="bar_block" href="audience.html">Audience</a></li>
                <li><a class="bar_block" href="contact.html">Contact</a></li>
            </ul>
        </nav>`,
    footer: () => `
        <footer class="footer-bar">
            <div class="container py-3">
                <div class="d-flex justify-content-between align-items-center flex-wrap">
                    ${buildSocialLinksHtml()}
                    <a href="mailto:${CONFIG.contactEmail}">Email: ${CONFIG.contactEmail}</a>
                </div>
            </div>
        </footer>`
};

// 2. LOGICĂ TIMP (Performanță ridicată)
function updateClocks() {
    const now = new Date();
    const userTimeElem = document.getElementById('userTime');
    const adrianTimeElem = document.getElementById('adrianTime');

    if (userTimeElem) userTimeElem.textContent = now.toLocaleTimeString('en-GB');

    if (adrianTimeElem) {
        try {
            adrianTimeElem.textContent = now.toLocaleTimeString('en-GB', { timeZone: CONFIG.adrianTimezone });
        } catch (e) {
            adrianTimeElem.textContent = "ERR";
        }
    }
}

// 3. LOGICĂ FORMULAR (validare + trimitere reală)
// Încearcă întâi Netlify Forms (gratuit, nelimitat, funcționează
// DOAR dacă site-ul e publicat pe Netlify — vezi comentariul din
// contact.html despre activarea notificării pe email).
// Dacă site-ul NU e găzduit pe Netlify, trimiterea eșuează silențios
// și formularul deschide automat clientul de email al vizitatorului
// (mailto:), ca mesajul să ajungă oricum la Adrian.
function encodeFormData(data) {
    return Object.keys(data)
        .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
        .join('&');
}

function sendViaMailtoFallback(name, email, typeLabel, message) {
    const subject = `[Site Daily Sugars] ${typeLabel} — mesaj de la ${name}`;
    const body =
        `Nume: ${name}\n` +
        `Email: ${email}\n` +
        `Categorie: ${typeLabel}\n\n` +
        `Mesaj:\n${message}`;

    const mailtoLink = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
}

function handleFormSubmit() {
    const form = document.getElementById('contactForm');
    const statusBox = document.getElementById('formStatus');
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const type = document.getElementById('inquiryType');
    const typeLabel = type.options[type.selectedIndex].text;
    const message = document.getElementById('userMessage').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message || type.selectedIndex === 0) {
        alert("STOP: Toate câmpurile sunt obligatorii. Te rog selectează o categorie.");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("STOP: Format de email invalid.");
        return;
    }

    const formData = {
        'form-name': 'contact',
        name: name,
        email: email,
        subject: typeLabel,
        message: message
    };

    fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData(formData)
    })
        .then(response => {
            if (!response.ok) throw new Error('Netlify Forms indisponibil (site-ul nu e găzduit pe Netlify?)');

            if (statusBox) {
                statusBox.textContent = `Mulțumim, ${name}! Mesajul a fost trimis cu succes.`;
                statusBox.classList.remove('d-none');
            }
            if (form) form.reset();
        })
        .catch(() => {
            // Fallback: site-ul nu e (încă) pe Netlify — trimitem prin mailto.
            sendViaMailtoFallback(name, email, typeLabel, message);
        });
}

// 4. LOGICĂ PAGINĂ LINKS (linktree parteneri)
// Construiește butoanele dinamic din CONFIG.socialLinks și
// CONFIG.partnerLinks. Rulează doar dacă pagina curentă are
// containerele #social-links-list și #partner-links-list.
function renderLinksPage() {
    const socialContainer = document.getElementById('social-links-list');
    const partnerContainer = document.getElementById('partner-links-list');
    const emptyState = document.getElementById('partner-links-empty');

    if (socialContainer) {
        socialContainer.innerHTML = CONFIG.socialLinks.map(link => `
            <a href="${link.url}" target="_blank" rel="noopener" class="link-btn">
                <span class="link-btn-name">${link.name}</span>
                <span class="link-btn-handle">${link.handle}</span>
            </a>
        `).join('');
    }

    if (partnerContainer) {
        if (CONFIG.partnerLinks.length === 0) {
            if (emptyState) emptyState.classList.remove('d-none');
        } else {
            if (emptyState) emptyState.classList.add('d-none');
            partnerContainer.innerHTML = CONFIG.partnerLinks.map(link => `
                <a href="${link.url}" target="_blank" rel="noopener" class="link-btn link-btn-partner">
                    ${link.badge ? `<span class="link-btn-badge">${link.badge}</span>` : ''}
                    <span class="link-btn-name">${link.name}</span>
                    ${link.description ? `<span class="link-btn-desc">${link.description}</span>` : ''}
                </a>
            `).join('');
        }
    }
}

// 5. INIȚIALIZARE APLICAȚIE (Single Entry Point)
function initApp() {
    const navPlaceholder = document.getElementById('nav-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (navPlaceholder) {
        navPlaceholder.outerHTML = components.navbar;
    }
    if (footerPlaceholder) {
        footerPlaceholder.outerHTML = components.footer();
    }

    // Start Ceas
    updateClocks();
    setInterval(updateClocks, 1000);

    // Event Listener Formular
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', handleFormSubmit);
    }

    // Pagina de linkuri (dacă e cazul)
    renderLinksPage();
    // Update audience page date
    const updateDateElem = document.getElementById('updateDate');
    if (updateDateElem) {
        updateDateElem.textContent = CONFIG.audienceLastUpdated;
    }
}

document.addEventListener('DOMContentLoaded', initApp);
