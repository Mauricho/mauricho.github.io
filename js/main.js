/* ===================================================
   MAURICHO — CV & PORTAFOLIO
   JavaScript principal
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initProjectCards();
    initLanguageSwitcher();
    initScrollReveal();
    initCircuitCanvas();
    initContactForm();
    initWhatsAppLink();
    initCurrentYear();
    initSmoothScrollSpy();
});

/* ===================================================
   1. NAVBAR: efecto al hacer scroll
   =================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = () => {
        if (window.scrollY > 40) {
            navbar.style.boxShadow = '0 8px 30px rgba(0,0,0,0.35)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
}

/* ===================================================
   2. MENÚ MÓVIL (hamburguesa)
   =================================================== */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (!hamburger || !navMenu) return;

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    hamburger.addEventListener('click', toggleMenu);
    hamburger.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') toggleMenu();
    });

    // Cerrar menú al hacer click en un enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ===================================================
   3. RESALTAR ENLACE ACTIVO SEGÚN SCROLL
   =================================================== */
function initSmoothScrollSpy() {

    const sections = document.querySelectorAll(
        'main section, footer.footer-section'
    );

    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    if (!sections.length || !navLinks.length) return;

    function updateActiveSection() {

        const offset = (navbar?.offsetHeight || 0) + 30; /* Altura de la barra de navegación */
        const scrollPosition = window.scrollY + offset; /* Posición vertical del desplazamiento */

        let currentSection = sections[0].id;

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY; /* Posición del elemento respecto a la ventana */

            if (scrollPosition >= sectionTop) {
                currentSection = section.id;
            }
        });

        // Detectar el final de la página
        if (
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5
        ) {
            currentSection = sections[sections.length - 1].id;
        }

        navLinks.forEach(link => {
            link.classList.toggle( /* Activar o desactivar el resultado */
                'active',
                link.getAttribute('href') === `#${currentSection}`
            );
        });
    }

    /* Indicamos que el evento no cancelará el desplazamiento */
    window.addEventListener('scroll', updateActiveSection, {
        passive: true
    });

    window.addEventListener('resize', updateActiveSection);

    updateActiveSection();
}

/* ===================================================
   4. ANIMACIÓN DE FONDO: CIRCUITO ELECTRÓNICO (Canvas)
   =================================================== */
function initCircuitCanvas() {
    const canvas = document.getElementById('circuitCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width, height, nodes;
    const NODE_COUNT = 55;
    const MAX_DIST = 150;

    function resize() {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    }

    function createNodes() {
        nodes = [];
        for (let i = 0; i < NODE_COUNT; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                r: Math.random() * 1.8 + 1
            });
        }
    }

    function drawFrame() {
        ctx.clearRect(0, 0, width, height);

        // Actualizar posiciones
        nodes.forEach(n => {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 0 || n.x > width) n.vx *= -1;
            if (n.y < 0 || n.y > height) n.vy *= -1;
        });

        // Dibujar conexiones (líneas tipo circuito)
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MAX_DIST) {
                    const opacity = (1 - dist / MAX_DIST) * 0.35;
                    ctx.strokeStyle = `rgba(0, 229, 255, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }
        }

        // Dibujar nodos (puntos brillantes)
        nodes.forEach(n => {
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 229, 255, 0.75)';
            ctx.fill();
        });

        requestAnimationFrame(drawFrame);
    }

    resize();
    createNodes();
    drawFrame();

    window.addEventListener('resize', () => {
        resize();
        createNodes();
    });
}

/* ===================================================
   5. SCROLL REVEAL (animación de aparición)
   =================================================== */
function initScrollReveal() {
    const targets = document.querySelectorAll(
        '.university-card, .experience-card, .skill-card, .timeline-item, .footer-info, .footer-form, .section-title, .section-subtitle'
    );
    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    targets.forEach(el => observer.observe(el));
}


// 2. Mantienes la función contenedora para que la web no se rompa
function initContactForm() {
    const form = document.getElementById('contactForm');

    // Protección por si estás en otra página que no tiene el formulario
    if (!form) return;

    // Inicializamos EmailJS justo al activar el formulario para asegurar que esté listo
    if (typeof emailjs !== 'undefined') {
        emailjs.init("jXYeXLP42UlipNysH");
    } else {
        console.error("La librería de EmailJS no se ha cargado en el HTML.");
        return;
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Validamos rápidamente que no envíen campos vacíos
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        if (!name || !email || !message) return;

        // Enviamos el formulario con EmailJS
        emailjs.sendForm('service_zckfiao', 'template_wobi7a5', this)
            .then(function() {
                // 1. Buscamos el idioma actual de la página (ej: 'es', 'en', 'it')
                const currentLang = document.documentElement.lang || 'es'; // Si por alguna razón no está definido, usamos español ('es') por defecto.

                // 2. Obtenemos el mensaje de éxito traducido desde tus diccionarios
                const successMsg = TRANSLATIONS[currentLang]['form.success'] || '¡Mensaje enviado con éxito!';

                alert(successMsg);
                form.reset(); // Esto limpia los campos del formulario tras enviarlo
            },
            function(error) {
                console.error("EmailJS Error:", error);

                const currentLang = document.documentElement.lang || 'es';
                const errorMsg = TRANSLATIONS[currentLang]?.['form.error'] || 'Fallo al enviar el mensaje.';

                alert(errorMsg + '\nStatus: ' + error.status + '\nText: ' + error.text);
            });
            // function(error) {
            //     const currentLang = document.documentElement.lang || 'es';
            //     const errorMsg = TRANSLATIONS[currentLang]['form.error'] || 'Fallo al enviar el mensaje.';

            //     alert(errorMsg + ' (Error: ' + error.status + ')');
            // });
    });
}

/* =====================================================
   7. ENLACE SEGURO DE WHATSAPP (Ofuscación anti-bots)
   ===================================================== */
function initWhatsAppLink() {
    const wspLink = document.getElementById('wsp-link');

    // Si el botón no existe en el HTML, salimos de la función sin tirar error
    if (!wspLink) return;

    wspLink.addEventListener('click', function(e) {
        const code = "39";
        const num = "3452420285"; // Reemplaza por tu número de Italia real sin el "+"

        // Asignamos el enlace dinámicamente en la milésima de segundo del clic
        this.href = "https://wa.me/" + code + num;
    });
}

/* ===================================================
   8. AÑO ACTUAL EN EL FOOTER
   =================================================== */
function initCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ===================================================
   9. SISTEMA DE TRADUCCIÓN (ES / IT / EN)
   =================================================== */
const TRANSLATIONS = {
    es: {
        'nav.home': 'Inicio',
        'nav.portfolio': 'Portafolio',
        'nav.contact': 'Contacto',

        'hero.kicker': 'Electrónica · Computación · Ingeniería',
        'hero.cta.projects': '<i class="fa-solid fa-diagram-project"></i> Ver Proyectos',
        'hero.cta.contact': '<i class="fa-solid fa-paper-plane"></i> Contactarme',
        'hero.scroll': 'Desplázate',

        'portfolio.title': 'Portafolio de Proyectos',
        'portfolio.subtitle': 'Proyectos académicos y personales de ingeniería',
        'portfolio.academic': 'Otros trabajos académicos',
        'portfolio.personal': 'Proyectos personales',

        'hint.hover': 'Pasa el mouse para más info',
        'project.more': 'Ver detalles',
        'project.less': 'Ver menos',

        'project.repository': 'Ver repositorio',
        'project.private': 'Documentación bajo solicitud',

        // --- Proyectos ordenados cronológicamente (Más reciente a más antiguo) ---

        'project1.date': 'Agosto 2025',
        'project1.title': 'Servidor Ubuntu (Home Lab)',
        'project1.tag': 'Redes y Sistemas',
        'project1.desc': 'Despliegue y administración de un servidor local basado en Ubuntu Server, alojado en hardware optimizado (mejora térmica, ampliación de RAM a 4GB y migración a SSD). El servidor actúa como nodo central de infraestructura, desplegando servicios de red esenciales: VPN WireGuard para acceso remoto seguro, Pi-hole para bloqueo de anuncios a nivel de DNS, RustDesk para administración remota de equipos, y Nginx como servidor web y proxy inverso para alojar aplicaciones, incluyendo este propio portafolio.',
        'project1.stack': 'Ubuntu Server,WireGuard,Pi-hole,RustDesk,Nginx,Home Lab,Linux',

        'project2.date': 'Diciembre 2024',
        'project2.title': 'Etapa de Potencia para Ultrasonido',
        'project2.tag': 'Electrónica de Potencia',
        'project2.desc': 'Diseño, construcción y validación experimental de una etapa de potencia para la excitación de un transductor piezoeléctrico ultrasónico, destinada a mitigar la proliferación de algas en cuerpos de agua. El sistema utiliza un ESP32 para generar señales PWM de alta frecuencia mediante el módulo LEDC del ESP-IDF. La etapa de potencia está constituida por MOSFET IRF740 en configuración de puente H completo (full-bridge), controlados mediante drivers IR2110. Se obtuvieron experimentalmente tensiones de salida de ±150 V a 200 kHz. El diseño incorpora capacitores bootstrap, tiempo muerto para evitar la conducción simultánea de los MOSFET de una misma rama, resistencias pull-down y diodos de libre circulación.',
        'project2.stack': 'ESP32,ESP-IDF,MOSFET,PWM,Puente H,Electrónica de potencia,Instrumentación,PCB',

        'project8.date': 'Agosto 2024',
        'project8.title': 'Modulación LoRa — Reproducción de un artículo científico',
        'project8.tag': 'Comunicaciones Digitales',
        'project8.desc': 'Reproducción del artículo de Lorenzo Vangelista <em>Frequency Shift Chirp Modulation: The LoRa Modulation</em>. Análisis matemático e implementación en Python de la cadena completa de comunicación, incluyendo modulación, modelado del canal, demodulación y evaluación de BER/SER. Resultados contrastados con la publicación original mediante sucesivas revisiones académicas.',
        'project8.stack': 'CSS,Python,BER/SER,LoRa,AWGN,DSP',

        'project3.date': 'Marzo 2024',
        'project3.title': 'Sistema experimental de control de posición',
        'project3.tag': 'Sistemas Embebidos',
        'project3.desc': 'Desarrollo de un sistema de puntería y detección automática de objetivos. El sistema utiliza un sensor LIDAR montado sobre un servomotor que realiza un barrido continuo de 180° para medir distancias y detectar la presencia de objetivos. Un microcontrolador ESP32 procesa los datos y controla un segundo servomotor para orientar el cañón. Una vez alineado con el objetivo, se activa un emisor láser. La estructura mecánica fue diseñada en SketchUp y fabricada mediante impresión 3D.',
        'project3.stack': 'ESP32,Sensor LIDAR,Servomotores,Impresión 3D,SketchUp,Automatización',

        'project4.date': 'Febrero 2024',
        'project4.title': 'Prototipo experimental de cuadricóptero',
        'project4.tag': 'Sistemas de Control',
        'project4.desc': 'Diseño y construcción de un prototipo experimental de cuadricóptero basado en ESP32 y MPU6050. El proyecto abarcó el desarrollo del modelo matemático, el estudio de la dinámica rotacional, la estimación de orientación y la implementación de algoritmos de control. Aunque se consiguió el despegue, no se alcanzó un vuelo estabilizado debido a las limitaciones de tiempo y a la necesidad de perfeccionar el hardware y los algoritmos de control. El trabajo constituyó una base de conocimientos para posteriores proyectos de sistemas embebidos, sensores inerciales y control.',
        'project4.stack': 'ESP32,MPU6050,Filtro de Kalman,Control PID,ESC,Wi-Fi,ESP-IDF',
        'project4.summary': 'Modelado dinámico, sensores inerciales y control. Despegue experimental conseguido; vuelo estabilizado pendiente de desarrollo.',

        'project5.date': 'Junio 2023',
        'project5.title': 'Control de Temperatura Industrial',
        'project5.tag': 'Electrónica Digital',
        'project5.desc': 'Desarrollo de un sistema de control de temperatura para una plancha industrial mediante un PIC16F887. El sistema utiliza una termocupla para la realimentación y permite al usuario establecer la temperatura consigna, visualizándose el valor deseado y el actual en un display LCD 16x2. El control de potencia se realiza mediante la conmutación de un TRIAC, sincronizado con la red AC mediante un detector de cruce por cero (zero-crossing detector) implementado con un optoacoplador. El firmware fue escrito íntegramente en lenguaje ensamblador (Assembler), aprovechando los módulos periféricos del microcontrolador (ADC, Timers, PWM). El hardware se fabricó mediante el método de planchado (toner transfer) y se simuló en Proteus.',
        'project5.stack': 'PIC16F887,Assembly,ADC,TRIAC,Proteus,MPLAB',

        'project6.date': 'Agosto 2021',
        'project6.title': 'Osciloscopio digital con Raspberry Pi Pico',
        'project6.tag': 'Instrumentación Digital',
        'project6.desc': 'Desarrollo de un osciloscopio digital de bajo costo utilizando una Raspberry Pi como unidad de procesamiento y adquisición de datos, y un smartphone como interfaz gráfica. La señal de entrada se digitaliza en los pines GPIO de la Raspberry Pi. La comunicación entre el smartphone y la SBC (Single Board Computer) se realiza mediante conexión USB OTG (On-The-Go). Se integró una aplicación móvil para la visualización e interpretación de los datos en tiempo real.',
        'project6.stack': 'Raspberry Pi,Adquisición de Datos,USB OTG,Procesamiento de Señales,GPIO',

        'project7.date': 'Enero 2021',
        'project7.title': 'Fuente de Laboratorio Regulable',
        'project7.tag': 'Electrónica Analógica',
        'project7.desc': 'Diseño y adaptación de una fuente de laboratorio a partir de una fuente ATX. Se implementó un sistema de regulación de tensión lineal mediante un potenciómetro y se integraron instrumentos de medición digitales (voltímetro y amperímetro). Incluye salidas fijas (12V, 5V, 3.3V) y conectores banana. Adicionalmente, se incorporó un módulo de medición para el monitoreo de tensión y corriente en salidas USB, optimizando la herramienta para pruebas de circuitos transistorizados.',
        'project7.stack': 'Fuente ATX,Instrumentación,PCB,Electrónica Analógica,Regulación Lineal',

        'project9.date': 'Julio 2025',
        'project9.title': 'Amplificador operacional discreto',
        'project9.tag': 'Electrónica analógica',
        'project9.desc': 'Construcción y caracterización experimental de circuitos transistorizados mediante tres trabajos de laboratorio, orientados al desarrollo de un amplificador operacional discreto. Análisis por etapas, mediciones y documentación técnica.',
        'project9.stack': 'BJT,LTspice,PCB,Electrónica analógica,Instrumentación,Mediciones',

        'project10.date': 'Noviembre 2024',
        'project10.title': 'Desarrollo de periféricos STM32',
        'project10.tag': 'Sistemas embebidos','project10.desc': 'Proyecto académico colaborativo orientado al desarrollo de sistemas embebidos y periféricos de microcontroladores STM32. Implementación de firmware con y sin FreeRTOS, adquisición analógica mediante ADC, comunicación UART, gestión de interrupciones y control de periféricos. El desarrollo incluyó documentación técnica y trabajo colaborativo mediante GitHub.',
        'project10.stack': 'STM32,C,FreeRTOS,ADC,UART,Git,GitHub',

        'project11.date': 'Febrero 2026',
        'project11.title': 'Caracterización electromagnética (EMC)',
        'project11.tag': 'Metrología y compatibilidad electromagnética',
        'project11.desc': 'Participación en ensayos académicos de emisiones conducidas y radiadas en el laboratorio de compatibilidad electromagnética de UNISA. Análisis de resultados experimentales, incertidumbre de medida, límites normativos y elaboración de un informe técnico de ensayos.',
        'project11.stack': 'EMC,EMI,LISN,EN 55022,EN 55032,Metrología',

        'academic.optimal': 'Control Óptimo Avanzado',
        'academic.daci': 'Diseño Analógico de Circuitos Integrados (DACI)',
        'academic.computing': 'Sistemas de Computación',
        'academic.electrical': 'Instalaciones Eléctricas',
        'academic.control': 'Sistemas de Control II',
        'academic.software': 'Batalla Naval — Ingeniería de Software',

        // ----------------------------------------------------------------------------------

        'contact.title': 'Conectemos',
        'contact.text': '¿Tienes un proyecto en mente o quieres saber más sobre mi trabajo? Escríbeme o encuéntrame en mis redes.',
        'contact.download': 'Descargar portfolio',

        'form.name.label': 'Nombre',
        'form.name.placeholder': 'Tu nombre',
        'form.email.label': 'Correo',
        'form.email.placeholder': 'tu@correo.com',
        'form.message.label': 'Mensaje',
        'form.message.placeholder': 'Escribe tu mensaje...',
        'form.submit': 'Enviar Mensaje',
        // 'form.note': 'Se abrirá tu cliente de correo predeterminado.',
        'form.success': '¡Mensaje enviado con éxito!',
        'form.error': 'Fallo al enviar el mensaje. Por favor, intenta de nuevo.',

        'footer.rights': 'Todos los derechos reservados.',
        'footer.made': 'Diseñado &amp; desarrollado con <i class="fa-solid fa-heart"></i> y mucho <i class="fa-solid fa-mug-hot"></i>'
    },

    it: {
        'nav.home': 'Home',
        'nav.portfolio': 'Portfolio',
        'nav.contact': 'Contatti',

        'hero.kicker': 'Elettronica · Informatica · Ingegneria',
        'hero.cta.projects': '<i class="fa-solid fa-diagram-project"></i> Visualizza progetti',
        'hero.cta.contact': '<i class="fa-solid fa-paper-plane"></i> Contattami',
        'hero.scroll': 'Scorri',

        'portfolio.title': 'Portfolio di Progetti',
        'portfolio.subtitle': 'Progetti accademici e personali di ingegneria',
        'portfolio.academic': 'Altri progetti accademici',
        'portfolio.personal': 'Progetti personali',

        'hint.hover': 'Passa il mouse per maggiori informazioni',
        'project.more': 'Mostra dettagli',
        'project.less': 'Mostra meno',

        'project.repository': 'Visualizza repository',
        'project.private': 'Documentazione su richiesta',

        // --- Progetti ---

        'project1.date': 'Agosto 2025',
        'project1.title': 'Server Ubuntu (Home Lab)',
        'project1.tag': 'Reti e Sistemi',
        'project1.desc': 'Installazione e amministrazione di un server locale basato su Ubuntu Server, ospitato su hardware ottimizzato mediante il miglioramento della dissipazione termica, l’espansione della RAM a 4 GB e la migrazione a SSD. Il server opera come nodo centrale dell’infrastruttura, fornendo servizi di rete essenziali: VPN WireGuard per l’accesso remoto sicuro, Pi-hole per il blocco della pubblicità a livello DNS, RustDesk per l’amministrazione remota dei dispositivi e Nginx come server web e reverse proxy per ospitare applicazioni, incluso questo stesso portfolio.',
        'project1.stack': 'Ubuntu Server,WireGuard,Pi-hole,RustDesk,Nginx,Home Lab,Linux',

        'project2.date': 'Dicembre 2024',
        'project2.title': 'Stadio di Potenza per Ultrasuoni',
        'project2.tag': 'Elettronica di Potenza',
        'project2.desc': 'Progettazione, realizzazione e validazione sperimentale di uno stadio di potenza per il pilotaggio di un trasduttore piezoelettrico a ultrasuoni, finalizzato al contenimento della proliferazione algale nei corpi idrici. Il sistema utilizza un ESP32 per generare segnali PWM ad alta frequenza mediante il modulo LEDC di ESP-IDF. Lo stadio di potenza è costituito da MOSFET IRF740 in configurazione a ponte H completo (full-bridge), pilotati tramite gate driver IR2110. Le misure sperimentali hanno evidenziato tensioni di uscita di ±150 V a 200 kHz. Il circuito integra condensatori di bootstrap, tempi morti per evitare la conduzione simultanea dei MOSFET dello stesso ramo, resistenze di pull-down e diodi di ricircolo.',
        'project2.stack': 'ESP32,ESP-IDF,MOSFET,PWM,Ponte H,Elettronica di potenza,Strumentazione,PCB',

        'project8.date': 'Agosto 2024',
        'project8.title': 'Modulazione LoRa — Riproduzione di un articolo scientifico',
        'project8.tag': 'Comunicazioni Digitali',
        'project8.desc': 'Riproduzione dell’articolo scientifico di Lorenzo Vangelista <em>Frequency Shift Chirp Modulation: The LoRa Modulation</em>. Analisi matematica e implementazione in Python dell’intera catena di comunicazione, comprendente modulazione, modellazione del canale, demodulazione e valutazione di BER/SER. Risultati confrontati con la pubblicazione originale attraverso successive revisioni accademiche.',
        'project8.stack': 'CSS,Python,BER/SER,LoRa,AWGN,DSP',

        'project3.date': 'Marzo 2024',
        'project3.title': 'Sistema sperimentale di controllo della posizione',
        'project3.tag': 'Sistemi Embedded',
        'project3.desc': 'Sviluppo di un sistema di puntamento e rilevamento automatico di bersagli. Il sistema utilizza un sensore LiDAR montato su un servomotore che esegue una scansione continua di 180° per misurare le distanze e rilevare la presenza di bersagli. Un microcontrollore ESP32 elabora i dati e controlla un secondo servomotore per orientare il cannone. Una volta raggiunto l’allineamento con il bersaglio, viene attivato un emettitore laser. La struttura meccanica è stata progettata in SketchUp e realizzata mediante stampa 3D.',
        'project3.stack': 'ESP32,Sensore LiDAR,Servomotori,Stampa 3D,SketchUp,Automazione',

        'project4.date': 'Febbraio 2024',
        'project4.title': 'Prototipo sperimentale di quadricottero',
        'project4.tag': 'Sistemi di Controllo',
        'project4.desc': 'Progettazione e realizzazione di un prototipo sperimentale di quadricottero basato su ESP32 e MPU6050. Il progetto ha compreso lo sviluppo del modello matematico, lo studio della dinamica rotazionale, la stima dell’orientamento e l’implementazione di algoritmi di controllo. Sebbene sia stato ottenuto il decollo, non è stato raggiunto un volo stabilizzato a causa dei limiti di tempo e della necessità di perfezionare l’hardware e gli algoritmi di controllo. Il lavoro ha costituito una base di conoscenze per successivi progetti di sistemi embedded, sensori inerziali e controllo.',
        'project4.stack': 'ESP32,MPU6050,Filtro di Kalman,Controllo PID,ESC,Wi-Fi,ESP-IDF',
        'project4.summary': 'Modellazione dinamica, sensori inerziali e controllo. Decollo sperimentale ottenuto; volo stabilizzato ancora da sviluppare.',

        'project5.date': 'Giugno 2023',
        'project5.title': 'Controllo della Temperatura Industriale',
        'project5.tag': 'Elettronica Digitale',
        'project5.desc': 'Sviluppo di un sistema di controllo della temperatura per una piastra riscaldante industriale mediante un PIC16F887. Il sistema utilizza una termocoppia per la retroazione e consente all’utente di impostare la temperatura di riferimento, visualizzando il valore desiderato e quello attuale su un display LCD 16x2. Il controllo della potenza avviene mediante la commutazione di un TRIAC, sincronizzata con la rete AC tramite un rilevatore di passaggio per lo zero (zero-crossing detector) realizzato con un optoaccoppiatore. Il firmware è stato scritto interamente in linguaggio Assembly, utilizzando le periferiche del microcontrollore (ADC, Timer, PWM). L’hardware è stato realizzato mediante la tecnica del trasferimento del toner (toner transfer) e simulato in Proteus.',
        'project5.stack': 'PIC16F887,Assembly,ADC,TRIAC,Proteus,MPLAB',

        'project6.date': 'Agosto 2021',
        'project6.title': 'Oscilloscopio digitale con Raspberry Pi Pico',
        'project6.tag': 'Strumentazione Digitale',
        'project6.desc': 'Sviluppo di un oscilloscopio digitale a basso costo utilizzando una Raspberry Pi come unità di elaborazione e acquisizione dati e uno smartphone come interfaccia grafica. Il segnale di ingresso viene digitalizzato tramite i pin GPIO della Raspberry Pi. La comunicazione tra lo smartphone e la SBC (Single Board Computer) avviene mediante una connessione USB OTG (On-The-Go). È stata integrata un’applicazione mobile per la visualizzazione e l’interpretazione dei dati in tempo reale.',
        'project6.stack': 'Raspberry Pi,Acquisizione dati,USB OTG,Elaborazione dei segnali,GPIO',

        'project7.date': 'Gennaio 2021',
        'project7.title': 'Alimentatore da Laboratorio Regolabile',
        'project7.tag': 'Elettronica Analogica',
        'project7.desc': 'Progettazione e adattamento di un alimentatore da laboratorio a partire da un alimentatore ATX. È stato implementato un sistema di regolazione lineare della tensione mediante un potenziometro e sono stati integrati strumenti di misura digitali (voltmetro e amperometro). Include uscite fisse (12 V, 5 V, 3.3 V) e connettori a banana. È stato inoltre integrato un modulo di misura per il monitoraggio della tensione e della corrente delle uscite USB, ottimizzando lo strumento per le prove di circuiti a transistor.',
        'project7.stack': 'Alimentatore ATX,Strumentazione,PCB,Elettronica analogica,Regolazione lineare',

        'project9.date': 'Luglio 2025',
        'project9.title': 'Amplificatore operazionale a componenti discreti',
        'project9.tag': 'Elettronica analogica',
        'project9.desc': 'Realizzazione e caratterizzazione sperimentale di circuiti a transistor attraverso tre attività di laboratorio, finalizzate allo sviluppo di un amplificatore operazionale a componenti discreti. Analisi dei singoli stadi, misure e documentazione tecnica.',
        'project9.stack': 'BJT,LTspice,PCB,Elettronica analogica,Strumentazione,Misure',

        'project10.date': 'Novembre 2024',
        'project10.title': 'Sviluppo di periferiche STM32',
        'project10.tag': 'Sistemi embedded',
        'project10.desc': 'Progetto accademico di gruppo orientato allo sviluppo di sistemi embedded e periferiche dei microcontrollori STM32. Implementazione del firmware con e senza FreeRTOS, acquisizione analogica tramite ADC, comunicazione UART, gestione degli interrupt e controllo delle periferiche. Lo sviluppo ha incluso documentazione tecnica e collaborazione tramite GitHub.',
        'project10.stack': 'STM32,C,FreeRTOS,ADC,UART,Git,GitHub',

        'project11.date': 'Febbraio 2026',
        'project11.title': 'Caratterizzazione elettromagnetica (EMC)',
        'project11.tag': 'Metrologia e compatibilità elettromagnetica',
        'project11.desc': 'Partecipazione a prove accademiche di emissione condotta e irradiata presso il laboratorio di compatibilità elettromagnetica di UNISA. Analisi dei risultati sperimentali, dell’incertezza di misura e dei limiti normativi, con redazione di un rapporto tecnico di prova.',
        'project11.stack': 'EMC,EMI,LISN,EN 55022,EN 55032,Metrologia',

        'academic.optimal': 'Controllo ottimo avanzato',
        'academic.daci': 'Progettazione analogica di circuiti integrati (DACI)',
        'academic.computing': 'Sistemi di elaborazione',
        'academic.electrical': 'Impianti elettrici',
        'academic.control': 'Sistemi di controllo II',
        'academic.software': 'Battaglia navale — Ingegneria del software',

        // ----------------------------------------------------------------------------------

        'contact.title': 'Connettiamoci',
        'contact.text': 'Hai un progetto in mente o vuoi saperne di più sul mio lavoro? Scrivimi o trovami sui miei social.',
        'contact.download': 'Scarica portfolio',

        'form.name.label': 'Nome',
        'form.name.placeholder': 'Il tuo nome',
        'form.email.label': 'Email',
        'form.email.placeholder': 'tua@email.com',
        'form.message.label': 'Messaggio',
        'form.message.placeholder': 'Scrivi il tuo messaggio...',
        'form.submit': 'Invia Messaggio',
        // 'form.note': 'Si aprirà il tuo client di posta predefinito.',
        'form.success': 'Messaggio inviato con successo!',
        'form.error': 'Impossibile inviare il messaggio. Riprova.',

        'footer.rights': 'Tutti i diritti riservati.',
        'footer.made': 'Progettato &amp; sviluppato con <i class="fa-solid fa-heart"></i> e tanto <i class="fa-solid fa-mug-hot"></i>'
    },

    en: {
        'nav.home': 'Home',
        'nav.portfolio': 'Portfolio',
        'nav.contact': 'Contact',

        'hero.kicker': 'Electronics · Computing · Engineering',
        'hero.cta.projects': '<i class="fa-solid fa-diagram-project"></i> View Projects',
        'hero.cta.contact': '<i class="fa-solid fa-paper-plane"></i> Contact Me',
        'hero.scroll': 'Scroll Down',

        'portfolio.title': 'Project Portfolio',
        'portfolio.subtitle': 'Academic and personal engineering projects',
        'portfolio.academic': 'Additional Academic Projects',
        'portfolio.personal': 'Personal Projects',

        'hint.hover': 'Hover for more information',
        'project.more': 'View Details',
        'project.less': 'Show Less',

        'project.repository': 'View Repository',
        'project.private': 'Documentation Available on Request',

        // --- Projects ---

        'project1.date': 'August 2025',
        'project1.title': 'Ubuntu Server (Home Lab)',
        'project1.tag': 'Networking & Systems',
        'project1.desc': 'Deployment and administration of a local server based on Ubuntu Server, hosted on optimized hardware with improved thermal management, a RAM upgrade to 4 GB and migration to an SSD. The server operates as the central infrastructure node, providing essential network services: WireGuard VPN for secure remote access, Pi-hole for DNS-level ad blocking, RustDesk for remote device administration, and Nginx as a web server and reverse proxy for hosting applications, including this portfolio.',
        'project1.stack': 'Ubuntu Server,WireGuard,Pi-hole,RustDesk,Nginx,Home Lab,Linux',

        'project2.date': 'December 2024',
        'project2.title': 'Ultrasonic Power Stage',
        'project2.tag': 'Power Electronics',
        'project2.desc': 'Design, implementation and experimental validation of a power stage for driving an ultrasonic piezoelectric transducer intended to mitigate algal growth in water bodies. An ESP32 generates high-frequency PWM signals using the ESP-IDF LEDC peripheral. The power stage consists of IRF740 MOSFETs arranged in a full-bridge (H-bridge) topology and driven by IR2110 gate drivers. Experimental measurements demonstrated output voltages of ±150 V at 200 kHz. The circuit incorporates bootstrap capacitors, dead-time control to prevent shoot-through, pull-down resistors and freewheeling diodes.',
        'project2.stack': 'ESP32,ESP-IDF,MOSFET,PWM,H-Bridge,Power Electronics,Instrumentation,PCB',

        'project8.date': 'August 2024',
        'project8.title': 'LoRa Modulation — Research Paper Reproduction',
        'project8.tag': 'Digital Communications',
        'project8.desc': 'Reproduction of Lorenzo Vangelista’s research paper <em>Frequency Shift Chirp Modulation: The LoRa Modulation</em>. Mathematical analysis and Python implementation of the complete communication chain, including modulation, channel modeling, demodulation and BER/SER evaluation. Results validated against the original publication through iterative academic review.',
        'project8.stack': 'CSS,Python,BER/SER,LoRa,AWGN,DSP',

        'project3.date': 'March 2024',
        'project3.title': 'Experimental Position Control System',
        'project3.tag': 'Embedded Systems',
        'project3.desc': 'Development of an automatic aiming and target detection system. The system uses a LiDAR sensor mounted on a servomotor that performs a continuous 180° scan to measure distances and detect the presence of targets. An ESP32 microcontroller processes the data and controls a second servomotor to orient the cannon. Once aligned with the target, a laser emitter is activated. The mechanical structure was designed in SketchUp and manufactured using 3D printing.',
        'project3.stack': 'ESP32,LiDAR Sensor,Servomotors,3D Printing,SketchUp,Automation',

        'project4.date': 'February 2024',
        'project4.title': 'Experimental Quadcopter Prototype',
        'project4.tag': 'Control Systems',
        'project4.desc': 'Design and construction of an experimental quadcopter prototype based on ESP32 and MPU6050. The project involved mathematical modeling, rotational dynamics, orientation estimation and control algorithm implementation. Although takeoff was achieved, stabilized flight was not attained due to time constraints and the need for further hardware and control algorithm refinement. The project provided a technical foundation for subsequent work in embedded systems, inertial sensors and control systems.',
        'project4.stack': 'ESP32,MPU6050,Kalman Filter,PID Control,ESC,Wi-Fi,ESP-IDF',
        'project4.summary': 'Dynamic modeling, inertial sensors and control. Experimental takeoff achieved; stabilized flight requires further development.',

        'project5.date': 'June 2023',
        'project5.title': 'Industrial Temperature Control',
        'project5.tag': 'Digital Electronics',
        'project5.desc': 'Development of a temperature control system for an industrial heating plate using a PIC16F887 microcontroller. The system uses a thermocouple for feedback and allows the user to set the desired temperature, displaying both the setpoint and the current temperature on a 16x2 LCD. Power control is achieved through TRIAC switching, synchronized with the AC mains using an optocoupler-based zero-crossing detector. The firmware was written entirely in Assembly language, utilizing the microcontroller peripherals (ADC, Timers, PWM). The hardware was manufactured using the toner transfer method and simulated in Proteus.',
        'project5.stack': 'PIC16F887,Assembly,ADC,TRIAC,Proteus,MPLAB',

        'project6.date': 'August 2021',
        'project6.title': 'Raspberry Pi Pico Digital Oscilloscope',
        'project6.tag': 'Digital Instrumentation',
        'project6.desc': 'Development of a low-cost digital oscilloscope using a Raspberry Pi as the processing and data acquisition unit and a smartphone as the graphical interface. The input signal is digitized through the Raspberry Pi GPIO pins. Communication between the smartphone and the SBC (Single Board Computer) is established through a USB OTG (On-The-Go) connection. A mobile application was integrated for real-time data visualization and interpretation.',
        'project6.stack': 'Raspberry Pi,Data Acquisition,USB OTG,Signal Processing,GPIO',

        'project7.date': 'January 2021',
        'project7.title': 'Adjustable Laboratory Power Supply',
        'project7.tag': 'Analog Electronics',
        'project7.desc': 'Design and adaptation of a laboratory power supply based on an ATX power supply unit. A potentiometer-controlled linear voltage regulation system was implemented, together with integrated digital measuring instruments (voltmeter and ammeter). The unit provides fixed outputs (12 V, 5 V and 3.3 V) and banana connectors. An additional measurement module was incorporated to monitor voltage and current at the USB outputs, optimizing the equipment for testing transistor-based circuits.',
        'project7.stack': 'ATX Power Supply,Instrumentation,PCB,Analog Electronics,Linear Regulation',

        'project9.date': 'July 2025',
        'project9.title': 'Discrete Operational Amplifier',
        'project9.tag': 'Analog Electronics',
        'project9.desc': 'Construction and experimental characterization of transistor circuits through three laboratory assignments focused on developing a discrete operational amplifier. Stage-by-stage analysis, measurements and technical documentation.',
        'project9.stack': 'BJT,LTspice,PCB,Analog Electronics,Instrumentation,Measurements',

        'project10.date': 'November 2024',
        'project10.title': 'STM32 Peripheral Development',
        'project10.tag': 'Embedded Systems',
        'project10.desc': 'Collaborative academic project focused on embedded systems and STM32 microcontroller peripheral development. Firmware implementation with and without FreeRTOS, analog data acquisition using ADC, UART communication, interrupt handling and peripheral control. Development included technical documentation and team collaboration through GitHub.',
        'project10.stack': 'STM32,C,FreeRTOS,ADC,UART,Git,GitHub',

        'project11.date': 'February 2026',
        'project11.title': 'Electromagnetic Compatibility Testing (EMC)',
        'project11.tag': 'Metrology and Electromagnetic Compatibility',
        'project11.desc': 'Participation in academic conducted and radiated emissions testing at the UNISA electromagnetic compatibility laboratory. Analysis of experimental results, measurement uncertainty and regulatory limits, together with the preparation of a technical test report.',
        'project11.stack': 'EMC,EMI,LISN,EN 55022,EN 55032,Metrology',

        'academic.optimal': 'Advanced Optimal Control',
        'academic.daci': 'Analog Integrated Circuit Design (DACI)',
        'academic.computing': 'Computer Systems',
        'academic.electrical': 'Electrical Installations',
        'academic.control': 'Control Systems II',
        'academic.software': 'Battleship — Software Engineering',

        // ----------------------------------------------------------------------------------

        'contact.title': "Let's Connect",
        'contact.text': "Have a project in mind or want to know more about my work? Write to me or find me on my social media.",
        'contact.download': 'Download Portfolio',

        'form.name.label': 'Name',
        'form.name.placeholder': 'Your name',
        'form.email.label': 'Email',
        'form.email.placeholder': 'you@email.com',
        'form.message.label': 'Message',
        'form.message.placeholder': 'Write your message...',
        'form.submit': 'Send Message',
        // 'form.note': 'Your default email client will open.',
        'form.success': 'Message sent successfully!',
        'form.error': 'Failed to send the message. Please try again.',

        'footer.rights': 'All rights reserved.',
        'footer.made': 'Designed &amp; developed with <i class="fa-solid fa-heart"></i> and a lot of <i class="fa-solid fa-mug-hot"></i>'
    }
};

function initLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    if (!langButtons.length) return;

    const savedLang = localStorage.getItem('mauricho_lang') || 'es';
    applyLanguage(savedLang);

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            applyLanguage(lang);
            localStorage.setItem('mauricho_lang', lang);
        });
    });
}

function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang];
    if (!dict) return;

    // Actualizar atributos lang del documento
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);

    // Actualizar textos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    // Actualizar placeholders con data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    // Actualizar stacks de tecnologías (data-i18n-stack)
    document.querySelectorAll('[data-i18n-stack]').forEach(el => {
        const key = el.getAttribute('data-i18n-stack');
        if (dict[key] !== undefined) {
            // Separa la cadena por comas, elimina espacios extra y genera los spans
            const items = dict[key].split(',');
            el.innerHTML = items.map(item => `<span>${item.trim()}</span>`).join('');
        }
    });

    // Marcar botón de idioma activo
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Actualizar enlace de descarga del portfolio
    const portfolioLink = document.getElementById('portfolio-download');

    if (portfolioLink) {
        portfolioLink.setAttribute(
            'href',
            `pdf/Portfolio_${lang.toUpperCase()}.pdf`
        );
    }
}

/* ===================================================
   10. PROJECT CARDS - MOBILE INTERACTION
   =================================================== */

function initProjectCards() {

    const cards = document.querySelectorAll('.project-card');

    cards.forEach((card, index) => {

        /* Buscamos todas las tarjetas */
        const front = card.querySelector('.project-card-front');
        const back = card.querySelector('.project-card-back');

        if (!front || !back) return;

        back.id = `project-details-${index + 1}`;

        /* Creamos un botón */
        const button = document.createElement('button');

        /* Insertamos el botón dentro de la cara frontal */
        button.type = 'button';
        button.className = 'project-toggle';
        button.dataset.i18n = 'project.more';
        button.textContent = 'Ver detalles';

        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', back.id);

        front.appendChild(button);

        card.classList.add('has-project-toggle');

        /* Detecta el evento: click */
        button.addEventListener('click', () => {

            /* Activa o desactiva la clase */
            const expanded = card.classList.toggle('is-expanded');

            /* Mostramos u ocultamos la descripción */
            const key = expanded
                ? 'project.less'
                : 'project.more';

            button.dataset.i18n = key;

            button.setAttribute(
                'aria-expanded',
                String(expanded)
            );

            /* Actualiza el texto del botón según el idioma */
            const lang = document.documentElement.lang || 'es';

            button.textContent =
                TRANSLATIONS[lang]?.[key] ||
                TRANSLATIONS.es[key];
        });
    });
}