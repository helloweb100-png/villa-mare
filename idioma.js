/* ==========================================================
   VILLA MARE · Selector de idioma (Español / English)
   El HTML está escrito en español. Este archivo traduce los textos al inglés
   al vuelo con un diccionario [español, inglés] y guarda la elección del visitante.
   Se carga antes de script.js. También funciona con ?lang=en en el enlace.
   ========================================================== */
(function () {
  'use strict';

  const D = [
    /* ---- Cabecera y menú ---- */
    ['Villa Mare | Estudios y apartamentos en Playa del Carmen Centro', 'Villa Mare | Studios and apartments in Downtown Playa del Carmen'],
    ['Condominio hotel vacacional en el Centro de Playa del Carmen: apartamentos con dormitorio privado y estudios con cocineta y cama queen. Reserva por WhatsApp.', 'Vacation condo hotel in Downtown Playa del Carmen: apartments with a private bedroom and studios with a kitchenette and queen bed. Book via WhatsApp.'],
    ['Villa Mare | Vive donde todos vacacionan', 'Villa Mare | Live where everyone vacations'],
    ['Estudios y apartamentos en el Centro de Playa del Carmen con cama queen size y cocineta con barra desayunadora.', 'Studios and apartments in Downtown Playa del Carmen with a queen-size bed and a kitchenette with a breakfast bar.'],
    ['Logotipo de Villa Mare', 'Villa Mare logo'],
    ['Preparando tu Caribe…', 'Getting your Caribbean ready…'],
    ['Inicio', 'Home'],
    ['Villa Mare, ir al inicio', 'Villa Mare, back to top'],
    ['Navegación principal', 'Main navigation'],
    ['Habitaciones', 'Rooms'],
    ['Un día', 'A day'],
    ['Amenidades', 'Amenities'],
    ['Playa', 'Beach'],
    ['Galería', 'Gallery'],
    ['Reservar', 'Book'],
    ['Abrir menú', 'Open menu'],
    ['Cerrar menú', 'Close menu'],
    ['Menú móvil', 'Mobile menu'],
    ['Atención de 8:00 a 23:00', 'Open 8:00 a.m. to 11:00 p.m.'],
    ['Hola Villa Mare, quiero información para reservar.', 'Hi Villa Mare, I\'d like information to book.'],

    /* ---- Hero ---- */
    ['Condominio hotel · Playa del Carmen', 'Condo hotel · Playa del Carmen'],
    ['Vive donde', 'Live where'],
    ['todos vacacionan.', 'everyone vacations.'],
    ['Estudios y apartamentos en el Centro de Playa del Carmen, con cama queen size, cocineta con barra desayunadora y tu propio ritmo de Caribe.', 'Studios and apartments in Downtown Playa del Carmen, with a queen-size bed, a kitchenette with a breakfast bar and your very own Caribbean rhythm.'],
    ['Quiero mi estancia en Playa', 'I want my stay in Playa'],
    ['Hola Villa Mare, quiero información para reservar mi estancia en Playa del Carmen.', 'Hi Villa Mare, I\'d like information to book my stay in Playa del Carmen.'],
    ['Ver las habitaciones', 'See the rooms'],
    ['Lo esencial', 'The essentials'],
    ['Cama queen size', 'Queen-size bed'],
    ['Cocineta con barra desayunadora', 'Kitchenette with breakfast bar'],
    ['Atención 8:00–23:00', 'Open 8:00 a.m.–11:00 p.m.'],
    ['Desliza para continuar', 'Scroll to continue'],
    ['Desliza', 'Scroll'],

    /* ---- Cinta ---- */
    ['Estudios, apartamentos, cama queen size, cocineta con barra desayunadora en Playa del Carmen', 'Studios, apartments, queen-size bed, kitchenette with breakfast bar in Playa del Carmen'],
    ['Estudios', 'Studios'],
    ['Apartamentos', 'Apartments'],
    ['Vive donde todos vacacionan', 'Live where everyone vacations'],

    /* ---- Manifiesto ---- */
    ['Bienvenida', 'Welcome'],
    ['Bienvenido a Villa Mare', 'Welcome to Villa Mare'],
    ['Quiero conocer Villa Mare', 'I want to get to know Villa Mare'],
    ['Patio tropical con plantas y andador de piedra en Villa Mare, Playa del Carmen', 'Tropical patio with plants and a stone walkway at Villa Mare, Playa del Carmen'],
    ['Patio de Villa Mare con luces cálidas por la noche', 'Villa Mare patio with warm lights at night'],
    ['VILLA MARE · CONDOMINIO HOTEL · PLAYA DEL CARMEN ·', 'VILLA MARE · CONDOMINIUM HOTEL · PLAYA DEL CARMEN ·'],

    /* ---- Habitaciones ---- */
    ['Dos tipos de habitación', 'Two room types'],
    ['Elige tu forma de', 'Choose your way to'],
    ['quedarte', 'stay'],
    ['Dos tipos de habitación, una misma idea: comodidad tipo departamento a un paso del Caribe.', 'Two room types, one idea: apartment-style comfort a step away from the Caribbean.'],
    ['Tipo de habitación', 'Room type'],
    ['Apartamento', 'Apartment'],
    ['Estudio', 'Studio'],
    ['Dormitorio con cama queen size y macramé en un apartamento de Villa Mare', 'Bedroom with a queen-size bed and macramé in a Villa Mare apartment'],
    ['Sala estancia con sofá cama y macramé en un apartamento de Villa Mare', 'Living area with a sofa bed and macramé in a Villa Mare apartment'],
    ['Cocineta con barra desayunadora de granito y platos azules', 'Kitchenette with a granite breakfast bar and blue plates'],
    ['Estilo departamento', 'Apartment style'],
    ['Apartamento: tu casa en el Caribe', 'Apartment: your home in the Caribbean'],
    ['Dormitorio privado con cama queen size, sala estancia con sofá cama y cocineta con barra desayunadora. Espacio para estirarte, cocinar algo rico y cerrar la puerta de tu cuarto.', 'Private bedroom with a queen-size bed, living area with a sofa bed and a kitchenette with a breakfast bar. Room to stretch out, cook something tasty and close your bedroom door.'],
    ['Dormitorio privado', 'Private bedroom'],
    ['Sala estancia con sofá cama', 'Living area with sofa bed'],
    ['Cocineta equipada: parrilla eléctrica, microondas, frigobar, tostador y cafetera', 'Equipped kitchenette: electric stovetop, microwave, mini fridge, toaster and coffee maker'],
    ['Ventilador de techo', 'Ceiling fan'],
    ['Todas las fotos del apartamento', 'All apartment photos'],
    ['Dormitorio con cama queen size, macramé y ventilador de techo', 'Bedroom with a queen-size bed, macramé and ceiling fan'],
    ['Cocineta con microondas, frigobar y tostador', 'Kitchenette with microwave, mini fridge and toaster'],
    ['Estudio monoambiente con sala y cocineta en un solo espacio en Villa Mare', 'Studio with living area and kitchenette in a single space at Villa Mare'],
    ['Cocineta con barra desayunadora y banquillos en un estudio de Villa Mare', 'Kitchenette with breakfast bar and stools in a Villa Mare studio'],
    ['Baño con lavabo de granito en Villa Mare', 'Bathroom with granite vanity at Villa Mare'],
    ['Estudio monoambiente', 'Open-plan studio'],
    ['Estudio: todo en un solo espacio, a tu manera', 'Studio: everything in one space, your way'],
    ['Monoambiente con cama queen size, cocineta con barra desayunadora y baño privado. Para vivir Playa ligero: salir temprano, volver al fresco.', 'Open-plan space with a queen-size bed, a kitchenette with a breakfast bar and a private bathroom. Live Playa light: head out early, come back to the cool.'],
    ['Baño privado', 'Private bathroom'],
    ['Un solo ambiente, cero estorbos', 'One open space, zero clutter'],
    ['Todas las fotos del estudio', 'All studio photos'],
    ['Estudio con cama queen size, baño privado, clóset y cocineta en un solo espacio', 'Studio with a queen-size bed, private bathroom, closet and kitchenette in a single space'],
    ['Estudio con cama queen size, ventilador de techo, clóset y cocineta al fondo', 'Studio with a queen-size bed, ceiling fan, closet and kitchenette in the back'],
    ['Estudio con barra desayunadora de granito, platos y cama al fondo', 'Studio with a granite breakfast bar, plates and the bed in the back'],
    ['Dormitorio con cama queen size, macramé y ventana', 'Bedroom with a queen-size bed, macramé and window'],
    ['Dormitorio con ventilador de techo, ventana y cama queen size', 'Bedroom with ceiling fan, window and queen-size bed'],
    ['Cocineta con barra desayunadora, banquillos y sofá cama', 'Kitchenette with breakfast bar, stools and sofa bed'],
    ['Cocineta con parrilla eléctrica, fregadero y microondas', 'Kitchenette with electric stovetop, sink and microwave'],
    ['Estoy listo para reservar mi apartamento', 'I\'m ready to book my apartment'],
    ['Estoy listo para reservar mi estudio', 'I\'m ready to book my studio'],
    ['Hola Villa Mare, quiero información para reservar un apartamento.', 'Hi Villa Mare, I\'d like information to book an apartment.'],
    ['Hola Villa Mare, quiero información para reservar un estudio.', 'Hi Villa Mare, I\'d like information to book a studio.'],

    /* ---- Cifras ---- */
    ['Lo esencial de Villa Mare', 'The essentials of Villa Mare'],
    ['Formas de quedarte: apartamento o estudio', 'Ways to stay: apartment or studio'],
    ['Cama queen size en cada habitación', 'Queen-size bed in every room'],
    ['de atención para tus reservaciones (8:00 a 23:00)', 'of service for your bookings (8:00 a.m. to 11:00 p.m.)'],

    /* ---- Un día en Villa Mare ---- */
    ['Un día en Villa Mare', 'A day at Villa Mare'],
    ['Cada hora,', 'Every hour,'],
    ['a tu ritmo', 'at your pace'],
    ['Patio tropical entre palmas y crotones al amanecer', 'Tropical patio among palms and crotons at sunrise'],
    ['Café en el patio', 'Coffee on the patio'],
    ['Entre palmas y crotones, la mañana empieza sin prisa.', 'Among palms and crotons, the morning starts without a rush.'],
    ['Cocineta con barra desayunadora y banquillos', 'Kitchenette with breakfast bar and stools'],
    ['Desayuno en tu barra', 'Breakfast at your bar'],
    ['Tu cocineta con barra desayunadora, para hacerlo a tu manera.', 'Your kitchenette with a breakfast bar, so you can do it your way.'],
    ['Dormitorio con cama queen size y macramé', 'Bedroom with a queen-size bed and macramé'],
    ['Siesta con brisa', 'Breezy siesta'],
    ['Cama queen, macramé y ventilador de techo.', 'Queen bed, macramé and a ceiling fan.'],
    ['Playa del Carmen con mar turquesa y arena clara', 'Playa del Carmen with turquoise sea and pale sand'],
    ['Hora del Caribe', 'Caribbean hour'],
    ['El mar te espera: sal, camina y regresa cuando quieras.', 'The sea is waiting: step out, stroll and come back whenever you like.'],
    ['Sala estancia con sofá cama y macramé', 'Living area with sofa bed and macramé'],
    ['Tarde en la sala', 'Evening in the living room'],
    ['Sofá cama para el descanso o para el maratón.', 'A sofa bed for resting or for a movie marathon.'],
    ['Luces cálidas', 'Warm lights'],
    ['El patio se enciende y la noche se pone suave.', 'The patio lights up and the night turns soft.'],
    ['¿Te imaginas despertando así?', 'Can you picture waking up like this?'],
    ['Quiero despertar así', 'I want to wake up like this'],
    ['Hola Villa Mare, quiero despertar en Playa del Carmen. ¿Me comparten disponibilidad?', 'Hi Villa Mare, I\'d like to wake up in Playa del Carmen. Could you share availability?'],

    /* ---- Amenidades ---- */
    ['Todo lo que necesitas', 'Everything you need'],
    ['Pensado para que solo', 'Designed so you just'],
    ['llegues y disfrutes', 'arrive and enjoy'],
    ['Cama queen size con macramé en Villa Mare', 'Queen-size bed with macramé at Villa Mare'],
    ['Descansa en una cama queen de verdad, con brisa de ventilador de techo.', 'Rest in a real queen bed, with the breeze of a ceiling fan.'],
    ['Cocineta con barra desayunadora de granito', 'Kitchenette with a granite breakfast bar'],
    ['Prepara tu café y desayuna como en casa.', 'Make your coffee and have breakfast like at home.'],
    ['Sofá cama', 'Sofa bed'],
    ['Sala estancia en los apartamentos.', 'Living area in the apartments.'],
    ['Baño privado con lavabo de granito', 'Private bathroom with granite vanity'],
    ['En los estudios monoambiente.', 'In the open-plan studios.'],
    ['Cocineta equipada', 'Equipped kitchenette'],
    ['Parrilla eléctrica, microondas, frigobar, tostador y cafetera.', 'Electric stovetop, microwave, mini fridge, toaster and coffee maker.'],
    ['Fresco y silencio para tu descanso.', 'Cool air and quiet for your rest.'],
    ['Patio con crotones y palmas en Villa Mare', 'Patio with crotons and palms at Villa Mare'],
    ['Patio tropical', 'Tropical patio'],
    ['Verde, sombra y una mesa para compartir.', 'Greenery, shade and a table to share.'],
    ['Quiero saber qué incluye mi habitación', 'I want to know what my room includes'],
    ['Hola Villa Mare, quiero saber qué incluye mi habitación.', 'Hi Villa Mare, I\'d like to know what my room includes.'],

    /* ---- Playa ---- */
    ['El mar hace el resto.', 'The sea does the rest.'],
    ['Sal a caminar, vuelve al fresco de tu patio.', 'Go for a walk, come back to the cool of your patio.'],
    ['Quiero ver cómo llegar', 'I want to see how to get there'],
    ['Imagen referencial de Playa del Carmen', 'Reference image of Playa del Carmen'],

    /* ---- Vecindario ---- */
    ['Vecindario', 'Neighborhood'],
    ['Centro de Playa del Carmen', 'Downtown Playa del Carmen'],
    ['La Quinta Avenida, la playa y', 'Fifth Avenue, the beach and'],
    ['tú en medio', 'you in the middle'],
    ['Villa Mare está en el Centro de Playa del Carmen, el corazón del movimiento: restaurantes, tiendas, música y el mar a la vuelta.', 'Villa Mare is in Downtown Playa del Carmen, the heart of the action: restaurants, shops, music and the sea around the corner.'],
    ['Cómo llegar', 'Get directions'],
    ['Aquí estás', 'You are here'],
    ['Calle con restaurantes en el Centro de Playa del Carmen', 'Street with restaurants in Downtown Playa del Carmen'],
    ['Quinta Avenida', 'Fifth Avenue'],
    ['Imagen referencial', 'Reference image'],
    ['Muelle y costa de Playa del Carmen', 'Pier and coast of Playa del Carmen'],
    ['La playa', 'The beach'],

    /* ---- Galería ---- */
    ['Galería viva', 'Living gallery'],
    ['Mira Villa Mare', 'See Villa Mare'],
    ['por dentro', 'from the inside'],
    ['Ampliar: patio tropical', 'Enlarge: tropical patio'],
    ['Ampliar: cocineta con barra desayunadora', 'Enlarge: kitchenette with breakfast bar'],
    ['Ampliar: dormitorio con cama queen', 'Enlarge: bedroom with queen bed'],
    ['Ampliar: estudio monoambiente', 'Enlarge: open-plan studio'],
    ['Ampliar: cocineta equipada', 'Enlarge: equipped kitchenette'],
    ['Ampliar: estudio con cama queen y baño privado', 'Enlarge: studio with queen bed and private bathroom'],
    ['Ampliar: estudio con barra desayunadora', 'Enlarge: studio with breakfast bar'],
    ['Ampliar: cocineta con fregadero y microondas', 'Enlarge: kitchenette with sink and microwave'],
    ['Ampliar: andador del patio con flores', 'Enlarge: patio walkway with flowers'],
    ['Ampliar: patio con luces cálidas', 'Enlarge: patio with warm lights'],
    ['Ampliar: patio con crotones', 'Enlarge: patio with crotons'],
    ['Ampliar: barra desayunadora', 'Enlarge: breakfast bar'],
    ['Ampliar: sala estancia', 'Enlarge: living area'],
    ['Ampliar: baño con lavabo de granito', 'Enlarge: bathroom with granite vanity'],
    ['Ampliar: cocineta con barra y sofá cama', 'Enlarge: kitchenette with bar and sofa bed'],
    ['Ampliar: dormitorio con cama queen y macramé', 'Enlarge: bedroom with queen bed and macramé'],
    ['Ampliar: dormitorio con ventana', 'Enlarge: bedroom with window'],
    ['Ampliar: dormitorio con ventilador de techo', 'Enlarge: bedroom with ceiling fan'],
    ['Ampliar: estudio con cama y clóset', 'Enlarge: studio with bed and closet'],
    ['Patio tropical con plantas y andador de piedra en Villa Mare', 'Tropical patio with plants and a stone walkway at Villa Mare'],
    ['Dormitorio con cama queen size y macramé', 'Bedroom with a queen-size bed and macramé'],
    ['Estudio monoambiente con sala y cocineta en un solo espacio', 'Studio with living area and kitchenette in a single space'],
    ['Andador del patio con plantas, palmas y flores rosas en Villa Mare', 'Patio walkway with plants, palms and pink flowers at Villa Mare'],
    ['Quiero vivirlo en persona', 'I want to experience it in person'],
    ['Hola Villa Mare, quiero conocer las habitaciones en persona. ¿Me comparten disponibilidad?', 'Hi Villa Mare, I\'d like to see the rooms in person. Could you share availability?'],
    ['Galería ampliada', 'Enlarged gallery'],
    ['Cerrar galería', 'Close gallery'],
    ['Foto anterior', 'Previous photo'],
    ['Foto siguiente', 'Next photo'],

    /* ---- Cómo reservar ---- */
    ['Cómo reservar', 'How to book'],
    ['Tres pasos y', 'Three steps and'],
    ['ya estás en Playa', 'you\'re in Playa'],
    ['Cuéntanos tus fechas', 'Tell us your dates'],
    ['Escríbenos por WhatsApp con tu llegada, tu salida y cuántas personas viajan.', 'Message us on WhatsApp with your arrival, your departure and how many people are traveling.'],
    ['Elige tu forma de quedarte', 'Choose your way to stay'],
    ['Estudio monoambiente o apartamento con dormitorio privado: te ayudamos a escoger el que va contigo.', 'Open-plan studio or apartment with a private bedroom: we\'ll help you pick the one that suits you.'],
    ['Confirma y llega a Playa', 'Confirm and arrive in Playa'],
    ['Te confirmamos los detalles de tu reservación y solo falta que empaques el bloqueador.', 'We confirm the details of your booking and all that\'s left is for you to pack the sunscreen.'],
    ['Estoy listo, quiero apartar mis fechas', 'I\'m ready, I want to hold my dates'],
    ['Hola Villa Mare, estoy listo para apartar mis fechas. ¿Me ayudan?', 'Hi Villa Mare, I\'m ready to hold my dates. Can you help me?'],

    /* ---- Preguntas ---- */
    ['Preguntas', 'FAQ'],
    ['Preguntas frecuentes', 'Frequently asked questions'],
    ['Resolvemos', 'We answer'],
    ['tus dudas', 'your questions'],
    ['¿Qué tipos de habitación hay?', 'What room types are there?'],
    ['Apartamentos con dormitorio privado y cama queen, sala estancia con sofá cama y cocineta con barra desayunadora; y estudios monoambiente con cama queen, cocineta con barra desayunadora y baño privado.', 'Apartments with a private bedroom and queen bed, living area with a sofa bed and a kitchenette with a breakfast bar; and open-plan studios with a queen bed, a kitchenette with a breakfast bar and a private bathroom.'],
    ['¿Las habitaciones tienen cocina?', 'Do the rooms have a kitchen?'],
    ['Sí: cocineta con barra desayunadora.', 'Yes: a kitchenette with a breakfast bar.'],
    ['¿Los estudios tienen baño privado?', 'Do the studios have a private bathroom?'],
    ['Sí.', 'Yes.'],
    ['¿Cómo reservo?', 'How do I book?'],
    ['Por WhatsApp o llamando al', 'By WhatsApp or by calling'],
    ['¿En qué horario atienden?', 'What are your opening hours?'],
    ['De 8:00 a.m. a 11:00 p.m.', 'From 8:00 a.m. to 11:00 p.m.'],
    ['¿Dónde están?', 'Where are you located?'],
    ['Aún tengo una duda, escríbeles', 'I still have a question, message them'],
    ['Hola Villa Mare, tengo una duda antes de reservar.', 'Hi Villa Mare, I have a question before booking.'],

    /* ---- Reserva ---- */
    ['Amanece otra vez', 'Sunrise again'],
    ['¿Listo para tu', 'Ready for your'],
    ['Caribe', 'Caribbean'],
    ['Cuéntanos tus fechas y arma tu escapada. Te atendemos de 8:00 a 23:00.', 'Tell us your dates and plan your getaway. We\'re here from 8:00 a.m. to 11:00 p.m.'],
    ['Teléfono / WhatsApp', 'Phone / WhatsApp'],
    ['Dirección', 'Address'],
    ['Horario de atención', 'Opening hours'],
    ['8:00 a.m. a 11:00 p.m.', '8:00 a.m. to 11:00 p.m.'],
    ['Formulario de reservación', 'Booking form'],
    ['Nombre *', 'Name *'],
    ['Llegada', 'Check-in'],
    ['Salida', 'Check-out'],
    ['Huéspedes', 'Guests'],
    ['Habitación', 'Room'],
    ['Aún no lo sé', 'Not sure yet'],
    ['Mensaje (opcional)', 'Message (optional)'],
    ['Apartar mis fechas por WhatsApp', 'Hold my dates via WhatsApp'],
    ['Se abrirá WhatsApp con tu mensaje listo para enviar.', 'WhatsApp will open with your message ready to send.'],
    ['Escribe tu nombre para saber cómo llamarte.', 'Enter your name so we know what to call you.'],
    ['Esa fecha ya pasó.', 'That date has already passed.'],
    ['La salida debe ser después de la llegada.', 'Check-out must be after check-in.'],
    ['Indica de 1 a 20 huéspedes.', 'Enter 1 to 20 guests.'],

    /* ---- Pie y flotantes ---- */
    ['Enlaces del pie', 'Footer links'],
    ['Vive donde todos vacacionan.', 'Live where everyone vacations.'],
    ['Atención: 8:00 a 23:00', 'Open: 8:00 a.m. to 11:00 p.m.'],
    ['© 2026 Villa Mare. Condominio hotel en Playa del Carmen.', '© 2026 Villa Mare. Condominium hotel in Playa del Carmen.'],
    ['Escribir por WhatsApp a Villa Mare', 'Message Villa Mare on WhatsApp'],
    ['¿Hablamos? Escríbenos', 'Shall we talk? Message us'],
    ['Volver arriba', 'Back to top']
  ];

  const toEN = new Map(D);
  const toES = new Map(D.map(p => [p[1], p[0]]));

  // Manifiesto: el motor lo parte en palabras, así que se cambia el bloque completo.
  const MAN_EN = 'A condo hotel where you arrive at an <em class="hl">apartment</em>, not a room. Queen bed, kitchenette and a <em class="hl">tropical patio</em> to experience <em class="hl">Playa del Carmen</em> just like a local.';
  const manEl = document.querySelector('[data-words]');
  const MAN_ES = manEl ? manEl.innerHTML : '';

  const ATTRS = ['alt', 'aria-label', 'data-msg'];
  const META = ['meta[name="description"]', 'meta[property="og:title"]', 'meta[property="og:description"]'];
  const callbacks = [];
  const html = document.documentElement;

  function tr(s, lang) {
    if (!s) return s;
    const k = s.trim();
    if (!k) return s;
    const v = (lang === 'en' ? toEN : toES).get(k.replace(/\s+/g, ' '));
    return v === undefined ? s : s.replace(k, () => v);
  }

  function skip(el) {
    return !!el.closest('script,style,noscript,[data-words],#h1,#langBtn');
  }

  function apply(lang) {
    // Textos
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (!n.parentElement || skip(n.parentElement)) continue;
      const t = tr(n.nodeValue, lang);
      if (t !== n.nodeValue) n.nodeValue = t;
    }
    // Atributos (alt, aria-label, mensajes de WhatsApp)
    document.querySelectorAll('[alt],[aria-label],[data-msg]').forEach(el => {
      if (el.id === 'langBtn' || el.id === 'h1') return;
      ATTRS.forEach(a => {
        if (!el.hasAttribute(a)) return;
        const v = el.getAttribute(a);
        const t = tr(v, lang);
        if (t !== v) el.setAttribute(a, t);
      });
    });
    // Titular del hero (el motor lo divide en letras: se cambia el texto y se vuelve a dividir)
    document.querySelectorAll('#h1 .tx').forEach(tx => {
      const t = tr(tx.textContent, lang);
      if (t !== tx.textContent) tx.textContent = t;
    });
    // Manifiesto
    if (manEl) manEl.innerHTML = lang === 'en' ? MAN_EN : MAN_ES;
    // Cabecera del documento
    document.title = tr(document.title, lang);
    META.forEach(sel => {
      const m = document.querySelector(sel);
      if (m) m.setAttribute('content', tr(m.getAttribute('content'), lang));
    });
    html.lang = lang === 'en' ? 'en' : 'es-MX';
    // Botón del selector: muestra el idioma al que se cambiaría
    const btn = document.getElementById('langBtn');
    const txt = document.getElementById('langTxt');
    if (btn && txt) {
      txt.textContent = lang === 'en' ? 'ES' : 'EN';
      btn.lang = lang === 'en' ? 'es' : 'en';
      btn.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
    }
  }

  const api = {
    lang: 'es',
    t(s) { return this.lang === 'en' ? tr(s, 'en') : s; },
    onChange(fn) { callbacks.push(fn); },
    set(lang, user) {
      if (lang !== 'en') lang = 'es';
      if (lang === this.lang && !user) return;
      this.lang = lang;
      apply(lang);
      try { localStorage.setItem('vm-lang', lang); } catch (e) { /* sin almacenamiento */ }
      if (user) callbacks.forEach(fn => fn(lang));
    }
  };
  window.VMLang = api;

  // Idioma inicial: ?lang=en|es en el enlace, o lo que el visitante eligió la última vez
  let start = 'es';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    start = q === 'en' || q === 'es' ? q : (localStorage.getItem('vm-lang') || 'es');
  } catch (e) { /* sin almacenamiento */ }
  api.lang = start === 'en' ? 'en' : 'es';
  if (api.lang === 'en') apply('en');

  const btn = document.getElementById('langBtn');
  if (btn) btn.addEventListener('click', () => api.set(api.lang === 'en' ? 'es' : 'en', true));
})();
