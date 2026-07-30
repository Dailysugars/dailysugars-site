// ============================================================
//  FIȘIER DE CONFIGURARE — DAILY SUGARS
// ============================================================
//  Acesta e SINGURUL fișier pe care ar trebui să-l editezi ca
//  să actualizezi site-ul. Nu trebuie să atingi logic.js,
//  styles.css sau vreun fișier .html.
//
//  Reguli simple:
//   - Nu șterge virgulele, ghilimelele sau acoladele { }.
//   - Poți edita orice text din interiorul ghilimelelor " ".
//   - Un rând care începe cu "//" e doar o notă, nu contează
//     pentru site (îl poți lăsa cum e).
// ============================================================

const CONFIG = {

    // ------------------------------------------------------------
    // 1. EMAIL DE CONTACT
    // Aici ajung mesajele trimise prin formularul de pe Contact.
    // ------------------------------------------------------------
    contactEmail: "contact@dailysugars.com",


    // ------------------------------------------------------------
    // 2. FUS ORAR ADRIAN
    // Ceasul "ADRIAN'S TIME" din bara de sus se calculează din
    // valoarea de mai jos. Când Adrian se mută în altă țară,
    // schimbă DOAR aceste două rânduri.
    //
    // Lista completă de fusuri orare acceptate (caută-ți orașul):
    // https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
    // Exemple: "Europe/Bucharest", "Asia/Tokyo", "America/New_York"
    // ------------------------------------------------------------
    adrianTimezone: "Asia/Kuala_Lumpur",
    adrianLocationLabel: "Kuala Lumpur, Malaysia",


    // ------------------------------------------------------------
    // 3. REȚELE SOCIALE
    // Apar automat în footer (pe toate paginile) și pe pagina
    // "Links & Parteneri". Poți edita URL-urile sau eticheta.
    // ------------------------------------------------------------
    socialLinks: [
        { name: "YouTube",   url: "https://www.youtube.com/@DailySugars",  handle: "Daily Sugars" },
        { name: "Instagram", url: "https://www.instagram.com/adryan_ra",   handle: "@adryan_ra" },
        { name: "Facebook",  url: "https://www.facebook.com/daily.sugars", handle: "Adrian RA" },
        { name: "TikTok",    url: "https://www.tiktok.com/@adryan_ra",     handle: "@adryan_ra" },
        { name: "Patreon",    url: "https://www.patreon.com/cw/dailysugars",     handle: "Daily Sugars" }
    ],


    // ------------------------------------------------------------
    // 4. PARTENERI / SPONSORI / LINKURI AFILIATE
    // Fiecare rând de mai jos devine automat un buton mare pe
    // pagina "Links & Parteneri" (links.html).
    //
    // CA SĂ ADAUGI UN PARTENER NOU: copiază exact blocul dintre
    // { și }, lipește-l pe un rând nou în lista de mai jos, și
    // completează informațiile tale. Nu uita virgula "," după
    // fiecare bloc, în afară de ultimul.
    //
    // Exemplu (șterge "//" din față ca să-l activezi):
    // {
    //     name: "Heymondo International",
    //     url: "https://heymondo.com/?utm_medium=Afiliado&utm_source=DAILYSUGARS&utm_campaign=PRINCIPAL&cod_descuento=DAILYSUGARS&ag_campaign=DAILYSUGARS&agencia=R8zMBxuIzEexWHBHyr8hBAve7a8ISN4AA2dpmDB1",
    //     description: "Reducere 5%",
    //     badge: "Partener"
    // },
    // ------------------------------------------------------------
    partnerLinks: [
        // -- adaugă parteneri noi aici, urmând exemplul de mai sus --
        {
         name: "Heymondo International",
         url: "https://heymondo.com/?utm_medium=Afiliado&utm_source=DAILYSUGARS&utm_campaign=PRINCIPAL&cod_descuento=DAILYSUGARS&ag_campaign=DAILYSUGARS&agencia=R8zMBxuIzEexWHBHyr8hBAve7a8ISN4AA2dpmDB1",
         description: "Reducere 5%",
         badge: "Partener"
        },
        {
         name: "Heymondo Romania",
         url: "https://heymondo.ro/?utm_medium=Afiliado&utm_source=DAILYSUGARS_RO&utm_campaign=PRINCIPAL&cod_descuento=DAILYSUGARS_RO&ag_campaign=BIO&agencia=JIUrHIKIGbQBPUnvhtsGWY1nJmOQVWeY7kmkk5W9",
         description: "Reducere 5%",
         badge: "Partener"
        },


    ],
    audienceLastUpdated: 'July 2026',  // schimbă data când actualizezi stats


};
