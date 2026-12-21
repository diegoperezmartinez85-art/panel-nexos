/* Costa Esmeralda · estado compartido mapa <-> panel (demo: mismo navegador; real: servidor nexos-mapas) */
(function () {
  const now = Date.now(), H = 3600e3, D = 24 * H;
  const DEF = {
    st: 1,
    demo: true,
    ads: [
      { id: 'a1', demo: true, brand: 'Bosque Propiedades', color: '#10b981', img: '', title: 'Vendé tu lote en Costa Esmeralda',
        text: 'Tasación sin cargo en 48 h. Más de 15 años en el barrio.', cta: 'Escribinos por WhatsApp', url: 'https://wa.me/5491100000000',
        places: ['ficha'], barrios: [], active: true, views: 1840, taps: 132 },
      { id: 'a2', demo: true, brand: 'Casa Duna Constructora', color: '#f59e0b', img: '', title: 'Construí tu casa con llave en mano',
        text: 'Proyecto y obra en 9 meses, aprobado por el barrio.', cta: 'Ver modelos', url: 'https://example.com',
        places: ['franja', 'ficha'], barrios: [4, 6, 10, 11], active: true, views: 2210, taps: 96 },
      { id: 'a3', demo: true, brand: 'Costa Café Delivery', color: '#ef4444', img: '', title: 'Delivery a tu lote',
        text: 'Pedí y te lo llevamos con este mapa. Envío sin cargo desde $25.000.', cta: 'Pedir ahora', url: 'https://wa.me/5491100000000',
        places: ['recorrido', 'franja', 'punto'], barrios: [], pin: 'Proveeduría', active: true, views: 1505, taps: 171 }
    ],
    news: [
      { id: 'n1', ts: now - 2 * H, type: 'aviso', title: 'Bandera amarilla y negra: mar dudoso', body: 'Mar con corriente hacia el sur. Bañarse solo frente a los puestos de guardavidas.', pop: true },
      { id: 'n2', ts: now - 20 * H, type: 'noticia', title: 'Nuevo horario de la proveeduría', body: 'Desde el 15/12 abre todos los días de 8 a 22 h.', pop: false },
      { id: 'n3', ts: now - 2 * D, type: 'noticia', title: 'Costa Bus: temporada de verano', body: 'El recorrido interno pasa cada 20 minutos de 9 a 20 h por los accesos, paradores y club houses.', pop: false }
    ],
    listings: [{"id": "v0", "demo": true, "b": 10, "n": 48, "op": "venta", "price": 64000, "cur": "USD", "per": "", "desc": "Lote de 1.021 m²", "agency": "Bosque Propiedades", "wa": "5491100000000", "consultas": 16}, {"id": "v1", "demo": true, "b": 10, "n": 142, "op": "venta", "price": 77000, "cur": "USD", "per": "", "desc": "Lote de 1.030 m²", "agency": "Médanos Inmobiliaria", "wa": "5491100000000", "consultas": 10}, {"id": "v2", "demo": true, "b": 4, "n": 40, "op": "venta", "price": 79000, "cur": "USD", "per": "", "desc": "Lote de 1.217 m²", "agency": "Costa Norte Negocios", "wa": "5491100000000", "consultas": 16}, {"id": "v3", "demo": true, "b": 8, "n": 156, "op": "venta", "price": 84000, "cur": "USD", "per": "", "desc": "Lote de 1.311 m²", "agency": "Bosque Propiedades", "wa": "5491100000000", "consultas": 6}, {"id": "v4", "demo": true, "b": 9, "n": 224, "op": "venta", "price": 90000, "cur": "USD", "per": "", "desc": "Lote de 998 m²", "agency": "Médanos Inmobiliaria", "wa": "5491100000000", "consultas": 4}, {"id": "v5", "demo": true, "b": 11, "n": 509, "op": "venta", "price": 131000, "cur": "USD", "per": "", "desc": "Lote de 1.646 m²", "agency": "Costa Norte Negocios", "wa": "5491100000000", "consultas": 15}, {"id": "v6", "demo": true, "b": 7, "n": 13, "op": "venta", "price": 64000, "cur": "USD", "per": "", "desc": "Lote de 1.007 m²", "agency": "Bosque Propiedades", "wa": "5491100000000", "consultas": 10}, {"id": "v7", "demo": true, "b": 1, "n": 479, "op": "venta", "price": 67000, "cur": "USD", "per": "", "desc": "Lote de 1.051 m²", "agency": "Médanos Inmobiliaria", "wa": "5491100000000", "consultas": 7}, {"id": "v8", "demo": true, "b": 12, "n": 69, "op": "alquiler", "price": 3900, "cur": "USD", "per": "la quincena", "desc": "Casa 3 dorm. con quincho", "agency": "Costa Norte Negocios", "wa": "5491100000000", "consultas": 7}, {"id": "v9", "demo": true, "b": 9, "n": 336, "op": "alquiler", "price": 5200, "cur": "USD", "per": "la quincena", "desc": "Casa 3 dorm. con pileta", "agency": "Bosque Propiedades", "wa": "5491100000000", "consultas": 12}, {"id": "v10", "demo": true, "b": 8, "n": 620, "op": "alquiler", "price": 5200, "cur": "USD", "per": "la quincena", "desc": "Casa 4 dorm. con parque", "agency": "Médanos Inmobiliaria", "wa": "5491100000000", "consultas": 6}, {"id": "v11", "demo": true, "b": 6, "n": 462, "op": "alquiler", "price": 5200, "cur": "USD", "per": "la quincena", "desc": "Casa 4 dorm. con parque", "agency": "Costa Norte Negocios", "wa": "5491100000000", "consultas": 14}, {"id": "v12", "demo": true, "b": 3, "n": 485, "op": "venta", "price": 65000, "cur": "USD", "per": "", "desc": "Lote de 1.000 m²", "agency": "Bosque Propiedades", "wa": "5491100000000", "consultas": 5}, {"id": "v13", "demo": true, "b": 11, "n": 442, "op": "alquiler", "price": 5200, "cur": "USD", "per": "la quincena", "desc": "Casa 3 dorm. con pileta", "agency": "Médanos Inmobiliaria", "wa": "5491100000000", "consultas": 9}],
    beach: { flag: 'amarilla', guard: true, hours: '9 a 19 h', note: 'Corriente hacia el sur', updated: now - 2 * H },
    services: [
      { id: 's1', name: 'Proveeduría', open: true, hours: '8 a 22 h' },
      { id: 's2', name: 'Parador Punta Norte', open: true, hours: '10 a 20 h' },
      { id: 's3', name: 'Parador Cabo Suelto', open: true, hours: '10 a 20 h' },
      { id: 's4', name: 'Club House Golf', open: true, hours: '8 a 21 h' },
      { id: 's5', name: 'Club House Deportivo y gimnasio', open: false, hours: 'Reabre 16 h' }
    ],
    agenda: [
      { id: 'g1', d: 0, h: '08:30', t: 'Yoga al amanecer', p: 'Parador Cabo Suelto' },
      { id: 'g2', d: 0, h: '17:00', t: 'Clínica de tenis para chicos', p: 'Canchas de tenis, paddle y fútbol' },
      { id: 'g3', d: 1, h: '09:00', t: 'Torneo de golf · 9 hoyos', p: 'Club House Golf' },
      { id: 'g4', d: 2, h: '19:30', t: 'Música en vivo al atardecer', p: 'Parador Punta Norte' }
    ]
  };
  const KEY = 'ce_live_v2', EVK = 'ce_ev_v1';
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.st) {
      // 21/12: los ejemplos ya no usan el cartel de inicio
      if (!s.m21 && Array.isArray(s.ads)) { s.ads.forEach(a => { if (a.demo && Array.isArray(a.places)) a.places = a.places.filter(p => p !== 'inicio'); }); s.m21 = 1; }
      return s; } } catch (e) {}
    return JSON.parse(JSON.stringify(DEF));
  }
  let bc = null; try { bc = new BroadcastChannel('ce_live'); } catch (e) {}
  function save(s) { s.v = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { alert('No hay más espacio para imágenes en esta demo. Probá con una imagen más liviana.'); } if (bc) bc.postMessage({ k: 'live' }); }
  function reset() { try { localStorage.removeItem(KEY); localStorage.removeItem(EVK); } catch (e) {} if (bc) bc.postMessage({ k: 'live' }); }
  function ev(type, data) {
    let a = []; try { a = JSON.parse(localStorage.getItem(EVK) || '[]'); } catch (e) {}
    a.unshift(Object.assign({ ts: Date.now(), type }, data || {})); a = a.slice(0, 60);
    try { localStorage.setItem(EVK, JSON.stringify(a)); } catch (e) {}
    if (bc) bc.postMessage({ k: 'ev' });
  }
  function evs() { try { return JSON.parse(localStorage.getItem(EVK) || '[]'); } catch (e) { return []; } }
  function on(fn) {
    if (bc) bc.onmessage = m => fn(m.data && m.data.k);
    window.addEventListener('storage', e => { if (e.key === KEY) fn('live'); if (e.key === EVK) fn('ev'); });
  }
  // Código de banderas de la costa argentina: [fondo, nombre, significado, color de brillo]
  const FLAG = {
    celeste: ['#38bdf8', 'Bandera celeste', 'Mar bueno', '#38bdf8'],
    amarilla: ['linear-gradient(90deg,#facc15 50%,#111 50%)', 'Bandera amarilla y negra', 'Mar dudoso', '#facc15'],
    rojanegra: ['linear-gradient(90deg,#ef4444 50%,#111 50%)', 'Bandera roja y negra', 'Mar peligroso', '#ef4444'],
    roja: ['#ef4444', 'Bandera roja', 'Prohibido bañarse', '#ef4444'],
    negra: ['#0b0b0b', 'Bandera negra', 'Tormenta eléctrica: salir del agua y de la playa', '#94a3b8'],
    sin: ['#94a3b8', 'Sin guardavidas', 'Fuera de horario', '#94a3b8']
  };
  Object.defineProperty(FLAG, 'verde', { value: FLAG.celeste, enumerable: false });
  window.CE = { DEF, load, save, reset, ev, evs, on, FLAG };
})();
