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

    // Pagina de linkuri (dacă e cazul)
    renderLinksPage();
    // Update audience page date
    const updateDateElem = document.getElementById('updateDate');
    if (updateDateElem) {
        updateDateElem.textContent = CONFIG.audienceLastUpdated;
    }
}

document.addEventListener('DOMContentLoaded', initApp);
