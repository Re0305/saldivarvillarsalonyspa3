/* ═══════════════════════════════════════════════════
   Salón y Spa Saldívar Villar — Enhanced JS
   Vanilla JS · Cinematic Animations · Zero Dependencies
   ═══════════════════════════════════════════════════ */

// ── Data ─────────────────────────────────────────

const salonInfo = {
    name: "Salón y Spa Saldívar Villar",
    whatsapp: "527224802458",
};

// Lucide icon names for service categories
const serviceIcons = {
    corte: "scissors",
    color: "palette",
    capilar: "droplets",
    unas: "gem",
    pestanas: "eye",
    maquillaje: "sparkles",
    facial: "flower-2",
    depilacion: "sparkle",
    masajes: "hand",
};

const services = [
    {
        category: "Corte y Peinado",
        icon: serviceIcons.corte,
        items: [
            { name: "Corte para Dama, Caballero y Niño", description: "Cortes a la medida de tu estilo, adaptados a cada rostro y personalidad. ¡Renueva tu imagen!", benefit: "Estilo a tu medida" },
            { name: "Corte de Puntas", description: "Elimina las puntas dañadas y devuelve vida y movimiento a tu cabello", benefit: "Cabello saludable" },
            { name: "Corte en Seco", description: "Técnica de precisión que respeta la caída natural de tu cabello para un acabado perfecto", benefit: "Precisión total" },
            { name: "Fleco", description: "Dale un toque fresco y moderno a tu look con un fleco diseñado para realzar tu rostro", benefit: "Look renovado" },
            { name: "Peinado Sencillo", description: "Un peinado elegante y rápido para lucir impecable en tu día a día", benefit: "Elegancia diaria" },
            { name: "Peinado para Evento", description: "Bodas, XV años, graduaciones… Lucirás espectacular en cada ocasión especial con un peinado hecho para brillar", benefit: "Brilla en tu evento" },
            { name: "Trenzas", description: "Desde clásicas hasta creativas, trenzas que complementan cualquier estilo y ocasión", benefit: "Versatilidad" },
            { name: "Alaciado con Plancha", description: "Cabello liso, suave y con un brillo de espejo que dura todo el día", benefit: "Brillo de espejo" },
            { name: "Ondas y Rizos", description: "Ondas de playa, rizos definidos o bouncy curls: elige el volumen perfecto para ti", benefit: "Volumen perfecto" },
            { name: "Secado Profesional (Brushing)", description: "Un brushing profesional que te da cuerpo, movimiento y un acabado de salón", benefit: "Acabado de salón" },
            { name: "Recogidos", description: "Recogidos sofisticados y elegantes para cualquier evento o celebración", benefit: "Sofisticación total" },
            { name: "Aplicación de Extensiones", description: "Gana largo y volumen al instante con extensiones naturales indistinguibles", benefit: "Largo y volumen" },
        ],
    },
    {
        category: "Colorimetría",
        icon: serviceIcons.color,
        items: [
            { name: "Tinte Completo", description: "Color uniforme, vibrante y duradero de raíz a puntas. Transforma tu cabello completamente", benefit: "Color vibrante" },
            { name: "Retoque de Raíz", description: "Mantén tu color impecable con un retoque profesional que cuida tu cabello", benefit: "Siempre impecable" },
            { name: "Iluminaciones", description: "Reflejos sutiles que aportan luz, dimensión y un efecto de movimiento natural", benefit: "Luz natural" },
            { name: "Mechas", description: "Mechas clásicas o modernas para un contraste elegante que realza tu look", benefit: "Contraste elegante" },
            { name: "Balayage", description: "La técnica más demandada: transiciones suaves y un efecto 'sun-kissed' espectacular", benefit: "Efecto sun-kissed" },
            { name: "Babylights", description: "Hilos de luz ultrafinos para un rubio natural y sofisticado, como iluminado por el sol", benefit: "Rubio sofisticado" },
            { name: "Corrección de Color", description: "¿Un color que no te convenció? Nuestras expertos lo corrigen con técnica y cuidado", benefit: "Resultado garantizado" },
            { name: "Matiz", description: "Neutraliza tonos no deseados y refresca tu color para un acabado perfecto y uniforme", benefit: "Tono perfecto" },
            { name: "Decoloración", description: "Proceso profesional y controlado para aclarar tu cabello sin comprometerlo", benefit: "Aclarado seguro" },
            { name: "Baño de Color", description: "Reaviva el brillo y la intensidad de tu color con un tratamiento suave y nutritivo", benefit: "Brillo intenso" },
        ],
    },
    {
        category: "Tratamientos Capilares",
        icon: serviceIcons.capilar,
        items: [
            { name: "Hidratación Profunda", description: "Devuelve la suavidad, el brillo y la elasticidad a tu cabello reseco o maltratado", benefit: "Cabello renovado" },
            { name: "Reparación Capilar", description: "Tratamiento intensivo que reconstruye la fibra capilar desde adentro", benefit: "Fibra reconstruida" },
            { name: "Botox Capilar", description: "Rellena, sella y rejuvenece cada hebra para un cabello visiblemente más joven y sano", benefit: "Rejuvenecimiento" },
            { name: "Keratina / Alisado Permanente", description: "Di adiós al frizz con un alisado duradero que deja tu cabello manejable y sedoso", benefit: "Cero frizz" },
            { name: "Tratamiento Anti-Frizz", description: "Controla el encrespamiento y disfruta de un cabello suave y manejable por semanas", benefit: "Suavidad duradera" },
            { name: "Ampolletas", description: "Dosis concentradas de nutrientes que revitalizan tu cabello desde la primera aplicación", benefit: "Nutrición express" },
            { name: "Exfoliación Capilar", description: "Limpia profundamente el cuero cabelludo, elimina residuos y estimula el crecimiento", benefit: "Cuero sano" },
        ],
    },
    {
        category: "Uñas",
        icon: serviceIcons.unas,
        items: [
            { name: "Manicure Clásico", description: "Cuidado esencial para unas manos bonitas, limpias y bien cuidadas", benefit: "Manos cuidadas" },
            { name: "Manicure Spa", description: "Experiencia de lujo con exfoliación, mascarilla y masaje relajante para tus manos", benefit: "Experiencia premium" },
            { name: "Pedicure Clásico", description: "Cuida tus pies con un tratamiento profesional que los deja suaves y renovados", benefit: "Pies renovados" },
            { name: "Pedicure Spa", description: "Tratamiento completo de spa para tus pies: baño, exfoliación, mascarilla y masaje", benefit: "Confort total" },
            { name: "Esmaltado Tradicional", description: "Color impecable con acabado brillante en una amplia gama de tonos", benefit: "Acabado brillante" },
            { name: "Esmaltado en Gel", description: "Color duradero hasta 3 semanas con un brillo de espejo que no se descascara", benefit: "Duración máxima" },
            { name: "Uñas Acrílicas", description: "Largo, forma y resistencia perfectos. Diseños ilimitados para expresar tu estilo", benefit: "Resistencia y estilo" },
            { name: "Uñas de Polygel", description: "La última tendencia: ligeras como gel, fuertes como acrílico. Lo mejor de ambos mundos", benefit: "Ligeras y fuertes" },
            { name: "Relleno de Uñas", description: "Mantén tus uñas siempre perfectas con un relleno profesional y preciso", benefit: "Siempre perfectas" },
            { name: "Retiro de Acrílico o Gel", description: "Retiro seguro y cuidadoso que protege tu uña natural", benefit: "Uña protegida" },
            { name: "Diseño de Uñas / Nail Art", description: "Desde diseños minimalistas hasta los más creativos. Tus uñas, tu lienzo", benefit: "Arte en tus manos" },
        ],
    },
    {
        category: "Pestañas y Cejas",
        icon: serviceIcons.pestanas,
        items: [
            { name: "Diseño de Ceja", description: "Enmarca tu mirada con un diseño de cejas profesional adaptado a tu rostro", benefit: "Mirada definida" },
            { name: "Depilación de Ceja", description: "Cejas perfectamente delineadas con técnicas suaves y precisas", benefit: "Precisión" },
            { name: "Laminado de Ceja", description: "La tendencia más hot: cejas llenas, peinadas y perfectamente fijadas por semanas", benefit: "Cejas perfectas" },
            { name: "Tinte de Ceja", description: "Define y llena tus cejas con un tinte que luce natural y dura semanas", benefit: "Definición natural" },
            { name: "Extensiones de Pestañas", description: "Pestañas clásicas o volumen ruso: mirada intensa y espectacular sin necesidad de maquillaje", benefit: "Mirada intensa" },
            { name: "Lifting de Pestañas", description: "Riza y levanta tus pestañas naturales para una mirada abierta y juvenil", benefit: "Mirada abierta" },
            { name: "Tinte de Pestañas", description: "Dale color y profundidad a tus pestañas para un look natural pero impactante", benefit: "Profundidad natural" },
        ],
    },
    {
        category: "Maquillaje",
        icon: serviceIcons.maquillaje,
        items: [
            { name: "Maquillaje Social", description: "Look perfecto para cualquier evento social: natural, glamoroso o sofisticado", benefit: "Look perfecto" },
            { name: "Maquillaje para Novia", description: "Tu día merece un maquillaje impecable, duradero y que resalte tu belleza. ¡Brilla como nunca!", benefit: "Novia radiante" },
            { name: "Maquillaje para XV Años", description: "Celebra tu gran día con un maquillaje de ensueño diseñado para la quinceañera que eres", benefit: "Maquillaje de ensueño" },
            { name: "Maquillaje Artístico", description: "Creatividad sin límites para sesiones fotográficas, pasarelas o eventos temáticos", benefit: "Creatividad total" },
            { name: "Prueba de Maquillaje", description: "Asegura tu look ideal antes del gran día con una prueba personalizada", benefit: "Seguridad total" },
        ],
    },
    {
        category: "Servicios Faciales",
        icon: serviceIcons.facial,
        items: [
            { name: "Limpieza Facial Profunda", description: "Purifica, desintoxica y prepara tu piel para lucir radiante y libre de impurezas", benefit: "Piel purificada" },
            { name: "Facial Hidratante", description: "Baño de hidratación intenso que deja tu piel suave, luminosa y revitalizada", benefit: "Luminosidad" },
            { name: "Facial Antiacné", description: "Tratamiento especializado que combate el acné y regula la piel para un cutis limpio", benefit: "Cutis limpio" },
            { name: "Facial Antiedad", description: "Reduce arrugas y líneas de expresión con un tratamiento que devuelve firmeza y juventud", benefit: "Juventud renovada" },
            { name: "Mascarillas", description: "Mascarillas personalizadas según tu tipo de piel para un boost instantáneo de belleza", benefit: "Boost instantáneo" },
            { name: "Dermaplaning", description: "Exfoliación profesional que elimina células muertas y vello facial para una piel de porcelana", benefit: "Piel de porcelana" },
        ],
    },
    {
        category: "Depilación",
        icon: serviceIcons.depilacion,
        items: [
            { name: "Depilación con Cera", description: "Pierna, axila, bikini, rostro… Piel suave y libre de vello con resultados duraderos", benefit: "Suavidad duradera" },
            { name: "Depilación con Hilo", description: "Técnica ancestral de precisión ideal para cejas y rostro. Sin químicos, sin irritación", benefit: "Precisión sin irritación" },
            { name: "Depilación con Pinza", description: "Retoque perfecto para detalles que requieren máxima exactitud y cuidado", benefit: "Detalle perfecto" },
        ],
    },
    {
        category: "Masajes",
        icon: serviceIcons.masajes,
        items: [
            { name: "Masaje Relajante", description: "Libera el estrés y renueva tu energía con un masaje que te transporta a la calma absoluta", benefit: "Calma absoluta" },
            { name: "Masaje Descontracturante", description: "Alivia contracturas, dolores musculares y tensiones acumuladas con técnicas profundas", benefit: "Alivio profundo" },
            { name: "Masaje con Piedras Calientes", description: "Terapia milenaria que combina calor y presión para una relajación muscular completa", benefit: "Relajación completa" },
            { name: "Reflexología", description: "Estimula puntos de energía en tus pies para restablecer el equilibrio de todo tu cuerpo", benefit: "Equilibrio total" },
        ],
    },
];

const locations = [
    {
        id: 1,
        name: "Sucursal Toluca Centro",
        address: "Ignacio López Rayón 707",
        colony: "Col. Villada, Toluca de Lerdo, Edo. de México",
        available: true,
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.3!2d-99.656!3d19.282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDE2JzU1LjIiTiA5OcKwMzknMjIuOCJX!5e0!3m2!1ses-419!2smx!4v1700000000000!5m2!1ses-419!2smx",
    },
    {
        id: 2,
        name: "Sucursal Calimaya",
        address: "Próximamente",
        colony: "Calimaya, Estado de México",
        available: false,
        mapUrl: null,
    },
];

const benefits = [
    { title: "Profesionales Certificados", description: "Nuestro equipo cuenta con formación continua y las mejores certificaciones del sector.", icon: "🏆" },
    { title: "Productos Premium", description: "Usamos solo marcas de alta calidad que garantizan resultados extraordinarios.", icon: "💎" },
    { title: "Ambiente Exclusivo", description: "Un espacio diseñado para ofrecerte privacidad, confort y una experiencia sensorial completa.", icon: "✦" },
    { title: "Atención Personalizada", description: "Cada tratamiento se adapta a tus necesidades específicas para resultados únicos.", icon: "♥" },
    { title: "Precio Justo", description: "Calidad de primer nivel a precios accesibles. Tu bienestar no tiene por qué ser un lujo.", icon: "🛡" },
    { title: "Horarios Flexibles", description: "Nos adaptamos a tu agenda para que siempre puedas darte un momento de bienestar.", icon: "⏰" },
];

const testimonials = [
    { text: "Me hice un balayage y quedó espectacular, justo el tono que quería. Las estilistas son verdaderas artistas del color.", name: "María García", service: "Balayage", stars: 5 },
    { text: "El maquillaje para mi boda fue un sueño. Duró toda la noche sin retoques y las fotos quedaron perfectas. ¡Las recomiendo al 100%!", name: "Ana Rodríguez", service: "Maquillaje para Novia", stars: 5 },
    { text: "Mis uñas acrílicas con nail art siempre quedan increíbles. El diseño, la duración y la atención son de primer nivel.", name: "Laura Martínez", service: "Uñas Acrílicas / Nail Art", stars: 5 },
    { text: "El facial hidratante me dejó la piel como nueva, suave y luminosa. El masaje relajante fue el complemento perfecto. ¡Vuelvo seguro!", name: "Patricia López", service: "Facial Hidratante y Masaje", stars: 5 },
];

// ── Splash Screen ────────────────────────────────

window.addEventListener("load", () => {
    setTimeout(() => {
        const splash = document.getElementById("splash");
        splash.classList.add("hide");
        document.body.style.overflow = "";
    }, 3200);

    const hasSeenPromo = sessionStorage.getItem("promoSeen");
    if (!hasSeenPromo) {
        setTimeout(() => {
            document.getElementById("promoOverlay").classList.add("show");
        }, 5000);
    }

    // WhatsApp tooltip
    setTimeout(() => {
        const wrap = document.getElementById("whatsappWrap");
        if (wrap) wrap.classList.add("show-tooltip");
        setTimeout(() => {
            if (wrap) wrap.classList.remove("show-tooltip");
        }, 5000);
    }, 8000);
});

document.body.style.overflow = "hidden";

// ── Header Scroll ────────────────────────────────

window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    header.classList.toggle("scrolled", window.scrollY > 60);
});

// ── Mobile Menu ──────────────────────────────────

function toggleMobileMenu() {
    const menu = document.getElementById("mobileMenu");
    const toggle = document.getElementById("mobileToggle");
    menu.classList.toggle("open");
    toggle.classList.toggle("active");
    document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
}

function closeMobileMenu() {
    document.getElementById("mobileMenu").classList.remove("open");
    document.getElementById("mobileToggle").classList.remove("active");
    document.body.style.overflow = "";
}

// ── Smooth Scroll ────────────────────────────────

function scrollTo_(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ── WhatsApp ─────────────────────────────────────

function openWhatsApp(msg) {
    const message = msg || `¡Hola! Me gustaría agendar una cita en ${salonInfo.name}.`;
    window.open(`https://wa.me/${salonInfo.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
}

function promoWhatsApp() {
    openWhatsApp("¡Hola! Vi la promoción de apertura en Calimaya con 30% de descuento y me gustaría agendar una cita.");
    closePromo();
}

function closePromo() {
    document.getElementById("promoOverlay").classList.remove("show");
    sessionStorage.setItem("promoSeen", "true");
}

// ── Marquee ──────────────────────────────────────

function renderMarquee() {
    const track = document.getElementById("marqueeTrack");
    const items = [
        "Corte y Peinado", "Balayage", "Keratina", "Uñas Acrílicas",
        "Extensiones de Pestañas", "Maquillaje para Novia", "Facial Hidratante",
        "Depilación con Cera", "Masaje Relajante", "Botox Capilar",
        "Nail Art", "Lifting de Pestañas", "Reflexología", "Peinado para Evento"
    ];
    const sep = '<span class="sep">✦</span>';
    const content = items.map(i => `${i} ${sep}`).join(" ");
    // Duplicate for seamless loop
    track.innerHTML = `<div class="marquee-item">${content}</div><div class="marquee-item">${content}</div>`;
}

// ── Services ─────────────────────────────────────

let activeCategory = services[0].category;

function renderServiceTabs() {
    const container = document.getElementById("serviceTabs");
    container.innerHTML = services
        .map(
            (s) => `
    <button class="tab-btn${s.category === activeCategory ? " active" : ""}" onclick="setCategory('${s.category.replace(/'/g, "\\'")}')">
      <i data-lucide="${s.icon}"></i> <span>${s.category}</span>
    </button>
  `
        )
        .join("");
    // Render Lucide SVG icons inside tabs
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderServiceCards() {
    const active = services.find((s) => s.category === activeCategory);
    if (!active) return;

    const grid = document.getElementById("servicesGrid");
    grid.innerHTML = active.items
        .map(
            (item, i) => `
    <div class="service-card reveal" style="transition-delay:${i * 0.06}s">
      <h4>${item.name}</h4>
      <p>${item.description}</p>
      <span class="service-benefit">✦ ${item.benefit}</span>
    </div>
  `
        )
        .join("");

    // Re-observe new cards
    requestAnimationFrame(() => {
        grid.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    });
}

function setCategory(cat) {
    activeCategory = cat;
    renderServiceTabs();
    renderServiceCards();
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// ── Testimonials Carousel ────────────────────────

let currentTestimonial = 0;
let testimonialInterval;

function renderTestimonials() {
    const track = document.getElementById("testimonialTrack");
    const dots = document.getElementById("testimonialDots");

    track.innerHTML = testimonials
        .map(
            (t) => `
    <div class="testimonial-card">
      <div class="testimonial-inner">
        <div class="testimonial-stars">${"★".repeat(t.stars)}</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-service">${t.service}</div>
        </div>
      </div>
    </div>
  `
        )
        .join("");

    dots.innerHTML = testimonials
        .map((_, i) => `<button class="testimonial-dot${i === 0 ? " active" : ""}" onclick="goToTestimonial(${i})"></button>`)
        .join("");

    startTestimonialAutoplay();
}

function goToTestimonial(index) {
    currentTestimonial = index;
    const track = document.getElementById("testimonialTrack");
    track.style.transform = `translateX(-${index * 100}%)`;

    document.querySelectorAll(".testimonial-dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function nextTestimonial() {
    const next = (currentTestimonial + 1) % testimonials.length;
    goToTestimonial(next);
}

function startTestimonialAutoplay() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

// ── Gallery Lightbox ─────────────────────────────

function openLightbox(el) {
    const img = el.querySelector("img");
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    document.getElementById("lightbox").classList.remove("active");
    document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
});

// ── Booking Form ─────────────────────────────────

function populateBookingForm() {
    const serviceSelect = document.getElementById("fService");
    services.forEach((cat) => {
        const group = document.createElement("optgroup");
        group.label = cat.category;
        cat.items.forEach((item) => {
            const opt = document.createElement("option");
            opt.value = item.name;
            opt.textContent = item.name;
            group.appendChild(opt);
        });
        serviceSelect.appendChild(group);
    });

    const locSelect = document.getElementById("fLocation");
    locations.forEach((loc) => {
        const opt = document.createElement("option");
        opt.value = loc.name;
        opt.textContent = loc.name + (loc.available ? "" : " (Próximamente)");
        opt.disabled = !loc.available;
        locSelect.appendChild(opt);
    });

    // Initialize Flatpickr visual calendar
    const dateInput = document.getElementById("fDate");
    if (typeof flatpickr !== "undefined" && dateInput) {
        // Inject gold-themed calendar styles
        var s = document.createElement("style");
        s.textContent = ".flatpickr-calendar{background:rgba(20,20,20,.95)!important;backdrop-filter:blur(20px);border:1px solid rgba(201,169,110,.2)!important;border-radius:1rem!important;box-shadow:0 20px 60px rgba(0,0,0,.6)!important;z-index:200!important}" +
            ".flatpickr-months .flatpickr-month,.flatpickr-current-month .flatpickr-monthDropdown-months{background:transparent!important;color:#fff!important}" +
            ".flatpickr-current-month input.cur-year{color:#fff!important}" +
            ".flatpickr-months .flatpickr-prev-month,.flatpickr-months .flatpickr-next-month{fill:#c9a96e!important}" +
            ".flatpickr-months .flatpickr-prev-month svg,.flatpickr-months .flatpickr-next-month svg{fill:#c9a96e!important}" +
            "span.flatpickr-weekday{color:#c9a96e!important;font-weight:600!important}" +
            ".flatpickr-day{color:#ccc!important;border-radius:.5rem!important}" +
            ".flatpickr-day:hover{background:rgba(201,169,110,.15)!important;border-color:rgba(201,169,110,.3)!important;color:#fff!important}" +
            ".flatpickr-day.selected,.flatpickr-day.selected:hover{background:#c9a96e!important;border-color:transparent!important;color:#0a0a0a!important;font-weight:700!important}" +
            ".flatpickr-day.today{border-color:#c9a96e!important}" +
            ".flatpickr-day.flatpickr-disabled,.flatpickr-day.prevMonthDay,.flatpickr-day.nextMonthDay{color:#444!important}";
        document.head.appendChild(s);

        try {
            flatpickr(dateInput, {
                locale: "es",
                dateFormat: "j F Y",
                minDate: "today",
                disableMobile: true,
                clickOpens: true,
                allowInput: false,
                appendTo: document.body,
                disable: [function (d) { return d.getDay() === 0; }]
            });
        } catch (e) {
            console.error("Flatpickr:", e);
            dateInput.type = "date";
            dateInput.removeAttribute("readonly");
            dateInput.min = new Date().toISOString().split("T")[0];
        }
    } else {
        dateInput.type = "date";
        dateInput.removeAttribute("readonly");
        dateInput.min = new Date().toISOString().split("T")[0];
    }
}






function submitBooking(e) {
    e.preventDefault();

    const name = document.getElementById("fName").value;
    const service = document.getElementById("fService").value;
    const location = document.getElementById("fLocation").value;
    const date = document.getElementById("fDate").value;
    const timeOption = document.getElementById("fTime").selectedOptions[0].textContent;
    const message = document.getElementById("fMessage").value;

    const text = `¡Hola! Me gustaría agendar una cita en ${salonInfo.name}.

👤 *Nombre:* ${name}
✨ *Servicio:* ${service}
📍 *Sucursal:* ${location}
📅 *Fecha deseada:* ${date}
🕐 *Hora:* ${timeOption}
${message ? `📝 *Mensaje:* ${message}` : ""}

¡Gracias!`;

    const btn = document.getElementById("submitBtn");
    btn.innerHTML = "<span>⏳ Abriendo WhatsApp...</span>";
    btn.disabled = true;

    setTimeout(() => {
        openWhatsApp(text);
        btn.innerHTML = "<span>📩 Confirmar cita por WhatsApp</span>";
        btn.disabled = false;
    }, 600);
}

// ── Locations ────────────────────────────────────

function renderLocations() {
    const grid = document.getElementById("locationsGrid");
    grid.innerHTML = locations
        .map(
            (loc) => `
    <div class="location-card reveal">
      ${!loc.available ? '<span class="location-badge">Próximamente</span>' : ""}
      
      ${loc.available && loc.mapUrl
                    ? `<div class="location-map"><iframe src="${loc.mapUrl}" allowfullscreen loading="lazy" title="Mapa de ${loc.name}"></iframe></div>`
                    : `<div class="location-coming-soon"><div class="icon-circle">📍</div><p>¡Muy pronto aquí!</p></div>`
                }
      
      <div class="location-body">
        <h3>${loc.name}</h3>
        <div class="location-info">
          <div class="location-info-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <div>
              <div>${loc.address}</div>
              <small style="color:var(--gray-500)">${loc.colony}</small>
            </div>
          </div>
          ${loc.available
                    ? `
            <div class="location-info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <div>Lun - Sáb: 9:00 AM - 8:00 PM</div>
            </div>
            <div class="location-info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              <div>+52 722 480 24 58</div>
            </div>
          ` : ""
                }
        </div>
        <div class="location-actions">
          ${loc.available
                    ? `
            <a class="loc-btn-secondary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address + ", " + loc.colony)}" target="_blank" rel="noopener">
              🧭 Cómo llegar
            </a>
            <button class="loc-btn-primary" onclick="openWhatsApp('¡Hola! Me gustaría obtener más información sobre la sucursal ${loc.name.replace(/'/g, "\\'")}.')">
              ✆ Contactar
            </button>
          ` : `
            <button class="loc-btn-primary" style="width:100%" onclick="openWhatsApp('¡Hola! Me gustaría recibir notificación de apertura de la sucursal ${loc.name.replace(/'/g, "\\'")}.')">
              🔔 Recibir notificación de apertura
            </button>
          `
                }
        </div>
      </div>
    </div>
  `
        )
        .join("");
}

// ── Benefits ─────────────────────────────────────

function renderBenefits() {
    const grid = document.getElementById("benefitsGrid");
    grid.innerHTML = benefits
        .map(
            (b, i) => `
    <div class="benefit-card reveal" style="transition-delay:${i * 0.08}s">
      <div class="benefit-icon">${b.icon}</div>
      <h3>${b.title}</h3>
      <p>${b.description}</p>
    </div>
  `
        )
        .join("");
}

// ── Counter Animation ────────────────────────────

function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    if (isNaN(target)) return;
    const duration = 2000;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = "+" + Math.floor(target * eased);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ── Scroll Reveal ────────────────────────────────

let revealObserver;

function initReveal() {
    revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    // Counter animation trigger
                    const counter = entry.target.querySelector("[data-target]");
                    if (counter && !counter.dataset.animated) {
                        counter.dataset.animated = "true";
                        animateCounter(counter);
                    }
                }
            });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

// ── Parallax (subtle) ────────────────────────────

function initParallax() {
    const heroBg = document.getElementById("heroBg");
    if (!heroBg) return;

    window.addEventListener("scroll", () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }, { passive: true });
}

// ── Init ─────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
    renderMarquee();
    renderServiceTabs();
    renderServiceCards();
    renderTestimonials();
    populateBookingForm();
    renderLocations();
    renderBenefits();
    initParallax();

    requestAnimationFrame(() => {
        initReveal();
    });
});
