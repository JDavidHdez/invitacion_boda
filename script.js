/* =========================================================
   INVITACIÓN · David & Keila
   - Lectura por código único en URL (?id=B21JX2901)
   - Validación con array de invitados
   - GSAP + ScrollTrigger para flores SVG (esquinas, parallax, stroke)
   - Sobre de apertura, calendario .ics, galería, música, etc.
========================================================= */

/* ---------------------------------------------------------
   1) LISTA DE INVITADOS
   --------------------------------------------------------- */
const GUESTS = {
    "B21JX2901": { nombre: "Familia Hernández Solis", pases: 3 },
    "K77MN1834": { nombre: "Carlos & Ana",      pases: 2 },
    "L09QR4521": { nombre: "Familia Martínez",  pases: 5 },
    "P12VT9988": { nombre: "Familia Molina Cerna",     pases: 3 },
    "DEMO":      { nombre: "Invitado de Prueba", pases: 2 }
};

/* Fecha del evento */
const WEDDING_DATE = new Date('2027-01-02T15:00:00-06:00');
const WEDDING_END  = new Date('2027-01-02T22:00:00-06:00');
const WHATSAPP     = '50375896581';


/* ---------------------------------------------------------
   2) VALIDACIÓN POR CÓDIGO
   --------------------------------------------------------- */
const params = new URLSearchParams(window.location.search);
let code = (params.get('id') || params.get('code') || '').toString().trim().toUpperCase();

console.log('📋 URL completa:', window.location.href);
console.log('📋 URL params:', Object.fromEntries(params));
console.log('🔑 Código extraído:', code);
console.log('✅ Códigos disponibles:', Object.keys(GUESTS));

// Si no hay código, usar DEMO
if(!code || code === ''){
    code = 'DEMO';
    console.log('⚠️ Sin código, usando DEMO');
}

const guest = GUESTS[code];
console.log('👤 Invitado encontrado:', guest);

const envelopeScreen = document.getElementById('envelopeScreen');
const invalidScreen  = document.getElementById('invalidScreen');
const invitation     = document.getElementById('invitation');
const envelopeGuest  = document.getElementById('envelopeGuest');

let validInvitation = false;

if(guest){
    // Código válido o DEMO
    console.log('✅ Código válido:', code);
    showInvitation(guest);
    validInvitation = true;
}

// Solo ejecutar si NO es válida
if(!validInvitation){
    console.log('❌ Código inválido:', code);
    envelopeScreen.style.display = 'none';
    invalidScreen.style.display = 'flex';
    document.body.classList.add('locked');
}

function showInvitation(g){
    const personasTxt = g.pases === 1 ? '1 persona' : `${g.pases} personas`;
    envelopeGuest.textContent = g.nombre;

    document.getElementById('guestName').innerHTML =
        `Invitación para <br><strong>${g.nombre}</strong>`;

    document.getElementById('guestPeople').innerHTML =
        `Reservación para <strong>${personasTxt}</strong>`;

    // Mostrar pantalla correcta explícitamente con display
    envelopeScreen.style.display = 'flex';
    invalidScreen.style.display = 'none';
    invitation.hidden = false;

    // Bloquear scroll mientras el sobre está visible
    document.body.classList.add('locked');
    console.log('✅ Pantalla de sobre activada para:', g.nombre);
}


/* ---------------------------------------------------------
   3) SOBRE DE APERTURA
   --------------------------------------------------------- */
const envelope    = document.getElementById('envelope');
const envOpenBtn  = document.getElementById('envOpenBtn');
const musicEl     = document.getElementById('music');

function openEnvelope(){

    if(envelope.classList.contains('open')) return;
    envelope.classList.add('open');

    // Intentar reproducir música tras gesto del usuario
    if(musicEl){
        musicEl.volume = 0.6;
        musicEl.play().then(()=>{
            musicState = true;
            updateMusicUI();
        }).catch(()=>{ /* el navegador puede bloquear; el usuario podrá reactivar */ });
    }

    setTimeout(()=>{
        envelopeScreen.classList.add('gone');
        setTimeout(()=>{
            envelopeScreen.style.display = 'none';
            document.body.classList.remove('locked');
            document.getElementById('musicFab').classList.add('show');
            initScrollAnimations();
            createPetals();
            window.scrollTo(0,0);
        }, 800);
    }, 1600);
}

envelope.addEventListener('click', openEnvelope);
envOpenBtn.addEventListener('click', openEnvelope);


/* ---------------------------------------------------------
   4) COUNTDOWN
   --------------------------------------------------------- */
function updateCountdown(){
    const distance = WEDDING_DATE.getTime() - Date.now();
    if(distance <= 0){
        ['days','hours','minutes','seconds'].forEach(id =>
            document.getElementById(id).innerText = '00');
        return;
    }
    const d = Math.floor(distance / 86400000);
    const h = Math.floor((distance % 86400000) / 3600000);
    const m = Math.floor((distance % 3600000) / 60000);
    const s = Math.floor((distance % 60000) / 1000);
    document.getElementById('days').innerText    = String(d).padStart(2,'0');
    document.getElementById('hours').innerText   = String(h).padStart(2,'0');
    document.getElementById('minutes').innerText = String(m).padStart(2,'0');
    document.getElementById('seconds').innerText = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);


/* ---------------------------------------------------------
   5) CONFIRMAR ASISTENCIA (WhatsApp)
   --------------------------------------------------------- */
document.getElementById('confirmBtn').addEventListener('click', () => {
    const success = document.getElementById('success');
    success.style.display = 'block';
    success.animate(
        [{ opacity:0, transform:'translateY(15px)' },
         { opacity:1, transform:'translateY(0)' }],
        { duration:700, easing:'ease' }
    );

    const g = guest || GUESTS.DEMO;
    const personasTxt = g.pases === 1 ? '1 persona' : `${g.pases} personas`;
    const msg =
`Hola, confirmo mi asistencia a la boda de David & Keila.
Invitación para: ${g.nombre}.
Reservación para: ${personasTxt}.
Código: ${code || 'DEMO'}`;

    setTimeout(() => {
        window.open(
            `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,
            '_blank'
        );
    }, 1200);
});


/* ---------------------------------------------------------
   6) MÚSICA (botón panel + FAB flotante)
   --------------------------------------------------------- */
const musicBtn = document.getElementById('musicBtn');
const musicFab = document.getElementById('musicFab');
let musicState = false;

function updateMusicUI(){
    musicBtn.innerHTML = musicState ? '❚❚' : '▶';
    musicFab.classList.toggle('playing', musicState);
}

function toggleMusic(){
    if(!musicEl) return;
    if(!musicState){
        musicEl.play().then(()=>{ musicState = true; updateMusicUI(); }).catch(()=>{});
    } else {
        musicEl.pause();
        musicState = false;
        updateMusicUI();
    }
}

musicBtn.addEventListener('click', toggleMusic);
musicFab.addEventListener('click', toggleMusic);


/* ---------------------------------------------------------
   7) AGREGAR AL CALENDARIO
   --------------------------------------------------------- */
function fmtICS(d){
    return d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/, '');
}

document.getElementById('addGoogle').addEventListener('click', () => {
    const start = fmtICS(WEDDING_DATE);
    const end   = fmtICS(WEDDING_END);
    const url =
        `https://calendar.google.com/calendar/render?action=TEMPLATE` +
        `&text=${encodeURIComponent('Boda David & Keila')}` +
        `&dates=${start}/${end}` +
        `&details=${encodeURIComponent('¡Nos casamos! Te esperamos.')}` +
        `&location=${encodeURIComponent('Planes de Renderos, San Salvador')}`;
    window.open(url, '_blank');
});

document.getElementById('addIcs').addEventListener('click', () => {
    const ics =
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//David & Keila//Wedding//ES
BEGIN:VEVENT
UID:david-keila-2027@wedding
DTSTAMP:${fmtICS(new Date())}
DTSTART:${fmtICS(WEDDING_DATE)}
DTEND:${fmtICS(WEDDING_END)}
SUMMARY:Boda David & Keila
DESCRIPTION:¡Nos casamos! Te esperamos.
LOCATION:Planes de Renderos, San Salvador
END:VEVENT
END:VCALENDAR`;
    const blob = new Blob([ics], { type:'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Boda-David-Keila.ics';
    a.click();
    URL.revokeObjectURL(url);
});


/* ---------------------------------------------------------
   8) PÉTALOS FLOTANTES (creados al abrir el sobre)
   --------------------------------------------------------- */
function createPetals(){
    for(let i = 0; i < 22; i++){
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.left   = Math.random() * 100 + 'vw';
        petal.style.top    = (-20 - Math.random()*200) + 'px';
        const size = Math.random()*10 + 8;
        petal.style.width  = size + 'px';
        petal.style.height = size + 'px';
        petal.style.background = Math.random() > 0.5
            ? 'var(--bud)' : 'var(--leaf-soft)';
        petal.style.opacity = (Math.random()*0.4 + 0.3).toFixed(2);
        document.body.appendChild(petal);

        if(window.gsap){
            gsap.to(petal, {
                y: window.innerHeight + 100,
                x: '+=' + (Math.random()*120 - 60),
                rotation: Math.random()*720 - 360,
                duration: Math.random()*8 + 8,
                delay: Math.random()*6,
                ease: 'none',
                repeat: -1,
                onRepeat(){
                    gsap.set(petal, {
                        y: -50,
                        x: Math.random() * window.innerWidth - parseFloat(petal.style.left)
                    });
                }
            });
        }
    }
}


/* ---------------------------------------------------------
   9) GSAP · SCROLL ANIMATIONS
   --------------------------------------------------------- */
function initScrollAnimations(){

    if(!window.gsap || !window.ScrollTrigger){
        // Fallback simple
        document.querySelectorAll('.card').forEach(card => {
            card.style.opacity = 1;
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* === Cards: aparecen suaves al entrar al viewport === */
    gsap.utils.toArray('.card').forEach(card => {
        gsap.from(card, {
            opacity: 0,
            y: 60,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    /* === Esquinas de cards: crecen y rotan suavemente === */
    gsap.utils.toArray('.card-corner').forEach(el => {
        gsap.from(el, {
            scale: 0,
            rotation: '-=60',
            opacity: 0,
            duration: 1.4,
            ease: 'back.out(1.6)',
            scrollTrigger: {
                trigger: el.closest('section'),
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    /* === Flores de fondo: PARALLAX al hacer scroll === */
    gsap.utils.toArray('.bg-flower').forEach(el => {
        const depth = parseFloat(el.dataset.depth) ||
                      (Math.random() * 0.5 + 0.3);
        gsap.to(el, {
            yPercent: -30 * depth,
            ease: 'none',
            scrollTrigger: {
                trigger: el.closest('section'),
                start: 'top bottom',
                end:   'bottom top',
                scrub: true
            }
        });
    });

    /* === Flores grandes: entran rotando y escalando al entrar a su sección === */
    gsap.utils.toArray('section').forEach(sec => {
        const flowers = sec.querySelectorAll('.bg-flower');
        if(!flowers.length) return;
        gsap.from(flowers, {
            scale: 0.4,
            rotation: '-=30',
            opacity: 0,
            duration: 1.6,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: sec,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    /* === Flores PNG grandes: rotación sutil continua === */
    gsap.utils.toArray('.fl-h1, .fl-d1, .fl-r1, .fl-v1').forEach(el => {
        gsap.to(el, {
            rotation: '+=6',
            duration: 7,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
        });
    });

    /* === Hero: zoom-out sutil al hacer scroll === */
    gsap.to('.hero-card', {
        scale: 0.92,
        opacity: 0.7,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end:   'bottom top',
            scrub: true
        }
    });

    /* === Timeline items: cascada === */
    gsap.from('.timeline-item', {
        opacity: 0,
        x: -40,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.timeline',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });

    /* === Galería: aparición escalonada === */
    gsap.from('.gallery-item', {
        opacity: 0,
        scale: 0.85,
        y: 30,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.gallery',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });

    /* === Swatches: pop === */
    gsap.from('.swatch', {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(2)',
        scrollTrigger: {
            trigger: '.palette',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
}
