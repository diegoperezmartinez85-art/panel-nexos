// Cascanéia · datos compartidos por el mapa y el panel (demo Nexos)
window.CASC = (function () {
  const CAT = {
    slide: { c: '#e11d48', pt: 'Toboáguas', es: 'Toboganes', en: 'Water slides', ic: 'slide' },
    pool:  { c: '#0284c7', pt: 'Piscinas', es: 'Piletas', en: 'Pools', ic: 'wave' },
    kids:  { c: '#9333ea', pt: 'Infantil', es: 'Infantil', en: 'Kids', ic: 'kids' },
    fun:   { c: '#16a34a', pt: 'Diversão', es: 'Diversión', en: 'Fun', ic: 'star' },
    food:  { c: '#ea580c', pt: 'Comer', es: 'Comer', en: 'Food', ic: 'food' },
    serv:  { c: '#475569', pt: 'Serviços', es: 'Servicios', en: 'Services', ic: 'info' },
    hotel: { c: '#a16207', pt: 'Hotel', es: 'Hotel', en: 'Hotel', ic: 'bed' },
    nature:{ c: '#15803d', pt: 'Natureza', es: 'Naturaleza', en: 'Nature', ic: 'leaf' },
    entr:  { c: '#0f766e', pt: 'Entradas', es: 'Entradas', en: 'Entrances', ic: 'gate' }
  };
  // x,y in map units (1400 x 720). n = number on the park's printed map.
  const L = (pt, es, en) => ({ pt, es, en });
  const POIS = [
    { id: 'p1', n: 1, k: 'entr', x: 228, y: 584, name: L('Portal de Entrada', 'Portal de entrada', 'Entrance gate'), d: L('Chegada de quem vem de ônibus. Siga a trilha arborizada até o parque.', 'Llegada de quienes vienen en micro. Seguí el sendero arbolado hasta el parque.', 'Arrival point for buses. Follow the tree-lined path to the park.') },
    { id: 'p2', n: 2, k: 'entr', x: 294, y: 562, name: L('Entrada Secundária', 'Entrada secundaria', 'Secondary entrance'), d: L('Acesso alternativo pela trilha do riacho.', 'Acceso alternativo por el sendero del arroyo.', 'Alternative access along the creek path.') },
    { id: 'p3', n: 3, k: 'entr', x: 598, y: 538, name: L('Entrada Principal', 'Entrada principal', 'Main entrance'), d: L('Entrada principal do parque, ao lado da bilheteria e do estacionamento de carros.', 'Entrada principal del parque, junto a boletería y al estacionamiento de autos.', 'Main park entrance, next to the ticket office and car park.') },
    { id: 'p4', n: 4, k: 'serv', x: 652, y: 556, name: L('Bilheteria', 'Boletería', 'Ticket office'), d: L('Ingressos, pulseiras e informações. Compre antecipado pelo site e evite fila.', 'Entradas, pulseras e informes. Comprá anticipado en la web y evitá la fila.', 'Tickets, wristbands and information. Buy online in advance to skip the line.') },
    { id: 'p5', n: 5, k: 'food', x: 588, y: 438, name: L('Restaurante', 'Restaurante', 'Restaurant'), d: L('Buffet com comida caseira, pratos executivos e opções kids. Área coberta.', 'Buffet de comida casera, platos ejecutivos y opciones para chicos. Área techada.', 'Home-style buffet, set meals and kids options. Covered area.'), h: '11:30–15:30' },
    { id: 'p6', n: 6, k: 'slide', x: 724, y: 380, name: L('Rampão', 'Rampão', 'Rampão'), d: L('Rampa larga e rápida para descer na boia. Diversão garantida para a família.', 'Rampa ancha y rápida para bajar en gomón. Diversión asegurada para toda la familia.', 'A wide, fast ramp you ride on a float. Fun for the whole family.'), lvl: 2, hmin: 1.2, wait: 1 },
    { id: 'p7', n: 7, k: 'slide', x: 836, y: 400, name: L('Toboloko', 'Toboloko', 'Toboloko'), d: L('Pistas lado a lado para apostar corrida com a turma.', 'Pistas lado a lado para correr carreras con amigos.', 'Side-by-side lanes to race your friends.'), lvl: 2, hmin: 1.1, wait: 1 },
    { id: 'p8', n: 8, k: 'slide', x: 1090, y: 600, name: L('Desatino', 'Desatino', 'Desatino'), d: L('Ondulações em sequência e chegada na piscina de amortecimento.', 'Ondulaciones en serie y llegada a la pileta de frenado.', 'A run of bumps that ends in the splash pool.'), lvl: 3, hmin: 1.3, wait: 1 },
    { id: 'p9', n: 9, k: 'kids', x: 1028, y: 508, name: L('Jardim das Águas', 'Jardín de las Aguas', 'Water Garden'), d: L('Jatos e esguichos para os pequenos brincarem com segurança.', 'Chorros y rociadores para que los más chicos jueguen seguros.', 'Jets and sprays for little ones to play safely.'), depth: '0,30 m' },
    { id: 'p10', n: 10, k: 'kids', x: 960, y: 396, name: L('Acqua Kids · Área Infantil', 'Acqua Kids · Área infantil', 'Acqua Kids · Kids area'), d: L('Mini toboáguas, baldão e brinquedos aquáticos. Supervisão de monitores.', 'Mini toboganes, balde gigante y juegos de agua. Con monitores.', 'Mini slides, tipping bucket and water toys. Lifeguards on duty.'), depth: '0,40 m', wait: 1 },
    { id: 'p11', foto: 1, n: 11, k: 'pool', x: 886, y: 326, name: L('Piscina Principal Aquecida', 'Pileta principal climatizada', 'Main heated pool'), d: L('A maior piscina do parque, com água aquecida e espreguiçadeiras ao redor.', 'La pileta más grande del parque, con agua climatizada y reposeras alrededor.', 'The biggest pool in the park, heated, with sun loungers all around.'), temp: 1, depth: '1,20 m' },
    { id: 'p12', n: 12, k: 'food', x: 648, y: 296, name: L('Burger Park 1 · Loja do Parque', 'Burger Park 1 · Tienda del parque', 'Burger Park 1 · Park shop'), d: L('Hambúrgueres, porções e bebidas geladas. Loja com boias, protetor e lembranças.', 'Hamburguesas, porciones y bebidas frías. Tienda con flotadores, protector y recuerdos.', 'Burgers, snacks and cold drinks. Shop with floats, sunscreen and souvenirs.'), h: '10:00–17:30' },
    { id: 'p13', n: 13, k: 'fun', x: 830, y: 224, name: L('Quadra de Futebol Society', 'Cancha de fútbol 7', 'Five-a-side pitch'), d: L('Quadra de grama sintética. Reserve horário na Central.', 'Cancha de césped sintético. Reservá turno en la Central.', 'Artificial turf pitch. Book a slot at the Service Centre.') },
    { id: 'p14', foto: 1, n: 14, k: 'fun', x: 882, y: 136, name: L('Yoop! · Balanço Gigante', 'Yoop! · Hamaca gigante', 'Yoop! · Giant swing'), d: L('O maior balanço de Santa Catarina. Adrenalina pura com vista para a mata.', 'La hamaca más grande de Santa Catarina. Adrenalina pura con vista al bosque.', 'The biggest swing in Santa Catarina. Pure adrenaline with a forest view.'), lvl: 3, hmin: 1.4, wait: 1 },
    { id: 'p15', n: 15, k: 'food', x: 760, y: 98, name: L('Burger Park 2 · Sala de Jogos', 'Burger Park 2 · Sala de juegos', 'Burger Park 2 · Games room'), d: L('Lanches, açaí e sala com pebolim e sinuca.', 'Snacks, açaí y sala con metegol y pool.', 'Snacks, açaí and a room with foosball and pool.'), h: '10:00–17:00' },
    { id: 'p16', n: 16, k: 'slide', x: 752, y: 168, name: L('Abismo', 'Abismo', 'Abismo'), d: L('Queda quase vertical: o mais radical do parque.', 'Caída casi vertical: el más extremo del parque.', 'An almost vertical drop: the most extreme ride in the park.'), lvl: 3, hmin: 1.4, wait: 1 },
    { id: 'p17', n: 17, k: 'pool', x: 652, y: 90, name: L('Piscina Tranquila', 'Pileta tranquila', 'Quiet pool'), d: L('Para relaxar longe da agitação, cercada pela mata.', 'Para relajarse lejos del movimiento, rodeada de bosque.', 'A place to relax away from the bustle, surrounded by forest.'), depth: '1,10 m' },
    { id: 'p18', n: 18, k: 'slide', x: 640, y: 172, name: L('Karacol', 'Karacol', 'Karacol'), d: L('Toboágua em espiral que termina na Piscina do Karacol.', 'Tobogán en espiral que termina en la Pileta del Karacol.', 'A spiral slide that ends in the Karacol Pool.'), lvl: 2, hmin: 1.2, wait: 1 },
    { id: 'p19', n: 19, k: 'slide', x: 572, y: 172, name: L('Tornado', 'Tornado', 'Tornado'), d: L('Entre no funil e gire até cair na piscina.', 'Entrá al embudo y girá hasta caer en la pileta.', 'Enter the funnel and spin until you drop into the pool.'), lvl: 3, hmin: 1.3, wait: 1 },
    { id: 'p20', n: 20, k: 'slide', x: 604, y: 118, name: L('Kamikaze', 'Kamikaze', 'Kamikaze'), d: L('Reta de alta velocidade, saída do alto da torre.', 'Recta de alta velocidad desde lo alto de la torre.', 'A high-speed straight drop from the top of the tower.'), lvl: 3, hmin: 1.4, wait: 1 },
    { id: 'p21', foto: 1, n: 21, k: 'pool', x: 486, y: 236, name: L('Piscina do Karacol', 'Pileta del Karacol', 'Karacol Pool'), d: L('Piscina em anel ao redor da ilha, onde chegam os toboáguas da torre.', 'Pileta en anillo alrededor de la isla, donde llegan los toboganes de la torre.', 'A ring-shaped pool around an island, where the tower slides splash down.'), depth: '1,00 m' },
    { id: 'p22', n: 22, k: 'nature', x: 540, y: 78, name: L('Trilha da Cachoeira', 'Sendero de la cascada', 'Waterfall trail'), d: L('Caminhada leve pela Mata Atlântica até a cachoeira.', 'Caminata suave por la Mata Atlántica hasta la cascada.', 'An easy walk through the Atlantic Forest to the waterfall.') },
    { id: 'p23', foto: 1, n: 23, k: 'nature', x: 806, y: 62, name: L('Cachoeira', 'Cascada', 'Waterfall'), d: L('Queda d\'água natural. Ótimo lugar para fotos.', 'Salto de agua natural. Ideal para fotos.', 'A natural waterfall. A great spot for photos.') },
    { id: 'p24', n: 24, k: 'serv', x: 846, y: 262, name: L('Central de Recarga e Guarda-Volumes', 'Central de recarga y guardabolsos', 'Top-up & lockers centre'), d: L('Recarga da pulseira, aluguel de armários e espreguiçadeiras.', 'Recarga de pulsera, alquiler de lockers y reposeras.', 'Wristband top-up, locker and sun lounger rental.') },
    { id: 'p25', n: 25, k: 'hotel', x: 798, y: 458, name: L('Área VIP Hotel', 'Área VIP del hotel', 'Hotel VIP area'), d: L('Área exclusiva para hóspedes, com piscina e bangalôs.', 'Área exclusiva para huéspedes, con pileta y cabañas.', 'Guests-only area with pool and cabanas.') },
    { id: 'p26', n: 26, k: 'hotel', x: 1046, y: 270, name: L('Hotel Villa Di Acqua', 'Hotel Villa Di Acqua', 'Hotel Villa Di Acqua'), d: L('Hospedagem dentro do parque, blocos 1 a 8.', 'Alojamiento dentro del parque, bloques 1 a 8.', 'On-site hotel, blocks 1 to 8.') },
    { id: 'f1', n: 0, k: 'fun', ic: 'cam', foto: 1, x: 690, y: 520, name: L('Letreiro Cascanéia', 'Cartel Cascanéia', 'Cascanéia sign'), d: L('O clássico do parque: a foto com o letreiro na chegada.', 'El clásico del parque: la foto con el cartel en la llegada.', 'The park classic: a photo with the sign at the entrance.') },
    { id: 'amb', n: 0, k: 'serv', ic: 'aid', x: 780, y: 360, name: L('Ambulatório', 'Enfermería', 'First aid'), d: L('Atendimento de primeiros socorros durante todo o horário do parque.', 'Primeros auxilios durante todo el horario del parque.', 'First aid during all opening hours.') },
    { id: 'wc1', n: 0, k: 'serv', ic: 'wc', x: 560, y: 352, name: L('Sanitários e Vestiários', 'Baños y vestuarios', 'Toilets & changing rooms'), d: L('Vestiários com chuveiro quente e sanitário especial.', 'Vestuarios con ducha caliente y baño accesible.', 'Changing rooms with hot showers and an accessible toilet.') },
    { id: 'wc2', n: 0, k: 'serv', ic: 'wc', x: 716, y: 254, name: L('Sanitário Familiar e Fraldário', 'Baño familiar y cambiador', 'Family toilet & baby change'), d: L('Banheiro familiar com trocador de fraldas.', 'Baño familiar con cambiador de pañales.', 'Family toilet with baby changing table.') },
    { id: 'wc3', n: 0, k: 'serv', ic: 'wc', x: 794, y: 132, name: L('Sanitários', 'Baños', 'Toilets'), d: L('Sanitários próximos aos toboáguas radicais.', 'Baños cerca de los toboganes extremos.', 'Toilets near the extreme slides.') },
    { id: 'pk1', n: 0, k: 'serv', ic: 'bus', x: 158, y: 656, name: L('Estacionamento de Ônibus', 'Estacionamiento de micros', 'Bus parking'), d: L('Embarque e desembarque de excursões.', 'Ascenso y descenso de excursiones.', 'Drop-off and pick-up for tour buses.') },
    { id: 'pk2', n: 0, k: 'serv', ic: 'car', x: 710, y: 664, name: L('Estacionamento de Carros', 'Estacionamiento de autos', 'Car park'), d: L('Estacionamento próximo à Entrada Principal.', 'Estacionamiento junto a la entrada principal.', 'Parking next to the main entrance.') }
  ];
  // Walking graph (map units). Edges are undirected.
  const NODES = {
    bus: [170, 640], t1: [172, 540], t2: [204, 410], t3: [262, 290], t4: [345, 200], t5: [420, 150],
    tr1: [470, 110], tr2: [540, 80], tr3: [640, 60], tr4: [740, 50], tr5: [800, 72],
    s0: [296, 600], s1: [332, 476], s2: [410, 372], s3: [470, 322],
    car: [706, 650], c1: [690, 610], m3: [610, 560], n1: [630, 500], n2: [690, 470], n3: [620, 420], n4: [640, 360],
    pz: [470, 300], pz2: [400, 252], n7: [560, 300], n6: [640, 250], n8: [600, 210], n9: [690, 190], n10: [700, 120], n11: [770, 120],
    n12: [850, 160], n13: [800, 250], n14: [770, 330], n15: [810, 400], n16: [770, 490], n17: [880, 390], n18: [940, 260],
    n19: [960, 440], n20: [1000, 470], n21: [1050, 540], n22: [1080, 580], n24: [1000, 300], n25: [740, 560], n26: [840, 570], n27: [960, 580], n28: [1100, 480]
  };
  const EDGES = 'bus-t1 t1-t2 t2-t3 t3-t4 t4-t5 t5-tr1 tr1-tr2 tr2-tr3 tr3-tr4 tr4-tr5 t4-pz2 pz2-pz t5-pz2 s0-s1 s1-s2 s2-s3 s3-pz pz-n7 n7-n4 n7-n8 n7-n6 n6-n8 n8-n9 n6-n9 n9-n10 n10-tr3 n10-n11 n11-tr5 n11-n12 n9-n13 n6-n13 n13-n12 n13-n18 n13-n14 n6-n4 n4-n14 n4-n3 n3-n1 n3-n2 n2-n14 n2-n1 n1-m3 m3-c1 c1-car n2-n25 n25-c1 n25-n16 n16-n15 n15-n14 n15-n17 n17-n18 n18-n24 n17-n19 n19-n20 n20-n21 n21-n22 n20-n28 n24-n28 n21-n27 n27-n26 n26-n25 n26-n16 bus-s0 m3-n25'.split(' ').map(e => e.split('-'));
  const M_PER_UNIT = 0.55; // ~ 100.000 m² park
  const DEF = {
    v: 0,
    temp: 31,
    st: { p6: { s: 'open', w: 5 }, p7: { s: 'open', w: 10 }, p8: { s: 'open', w: 15 }, p10: { s: 'open', w: 0 }, p14: { s: 'open', w: 20 }, p16: { s: 'open', w: 25 }, p18: { s: 'open', w: 10 }, p19: { s: 'maint', w: 0 }, p20: { s: 'open', w: 15 } },
    avisos: [
      { id: 'a1', ts: 0, type: 'info', t: L('Bem-vindos ao Cascanéia!', '¡Bienvenidos a Cascanéia!', 'Welcome to Cascanéia!'), x: L('Hoje a piscina principal está a 31 °C. Hidroginástica às 11h e 15h.', 'Hoy la pileta principal está a 31 °C. Aquagym a las 11 y a las 15.', 'The main pool is at 31 °C today. Aqua aerobics at 11 am and 3 pm.') }
    ],
    ads: [
      { id: 'ad1', on: true, by: 'Burger Park', pl: { sheet: 1, strip: 1, list: 1 }, poi: ['p11', 'p21', 'p17', 'p14', 'p16'], c: '#ea580c', t: L('Combo Burger Park: lanche + refri R$ 39', 'Combo Burger Park: hamburguesa + gaseosa R$ 39', 'Burger Park combo: burger + soda R$ 39'), x: L('Mostre este mapa no caixa do Burger Park 1.', 'Mostrá este mapa en la caja del Burger Park 1.', 'Show this map at the Burger Park 1 counter.'), go: 'p12' },
      { id: 'ad2', on: true, by: 'Sol de Verão', pl: { sheet: 1, strip: 1, frame: 1 }, poi: ['p6', 'p7', 'p8', 'p18', 'p20', 'p10', 'p9'], c: '#0284c7', t: L('Protetor solar FPS 50 na Loja do Parque', 'Protector solar FPS 50 en la tienda del parque', 'SPF 50 sunscreen at the Park Shop'), x: L('Reaplique a cada 2 horas. 10% off com a pulseira.', 'Reaplicá cada 2 horas. 10% off con la pulsera.', 'Reapply every 2 hours. 10% off with your wristband.'), go: 'p12' },
      { id: 'ad3', on: false, by: 'Villa Di Acqua', pl: { sheet: 1, list: 1 }, poi: ['p26', 'p25'], c: '#a16207', t: L('Fique mais um dia: diária com 20% off', 'Quedate un día más: noche con 20% off', 'Stay one more day: 20% off tonight'), x: L('Consulte a recepção do Hotel Villa Di Acqua.', 'Consultá en la recepción del Hotel Villa Di Acqua.', 'Ask at the Hotel Villa Di Acqua front desk.'), go: 'p26' }
    ],
    agenda: [
      { id: 'g1', h: '11:00', poi: 'p11', t: L('Hidroginástica', 'Aquagym', 'Aqua aerobics') },
      { id: 'g2', h: '13:30', poi: 'p10', t: L('Recreação infantil com monitores', 'Recreación infantil con monitores', 'Kids activities with instructors') },
      { id: 'g3', h: '15:00', poi: 'p11', t: L('Hidroginástica', 'Aquagym', 'Aqua aerobics') },
      { id: 'g4', h: '16:00', poi: 'p22', t: L('Caminhada guiada até a cachoeira', 'Caminata guiada a la cascada', 'Guided walk to the waterfall') }
    ]
  };
  const KEY = 'casc_live_v2', EVK = 'casc_ev_v2';
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.st) return s; } catch (e) {}
    return JSON.parse(JSON.stringify(DEF));
  }
  let bc = null; try { bc = new BroadcastChannel('casc'); } catch (e) {}
  function save(s) { s.v = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} if (bc) bc.postMessage({ k: 'live' }); }
  function reset() { try { localStorage.removeItem(KEY); localStorage.removeItem(EVK); } catch (e) {} if (bc) bc.postMessage({ k: 'live' }); }
  function ev(type, data) {
    let a = []; try { a = JSON.parse(localStorage.getItem(EVK) || '[]'); } catch (e) {}
    a.unshift({ ts: Date.now(), type, ...data }); a = a.slice(0, 40);
    try { localStorage.setItem(EVK, JSON.stringify(a)); } catch (e) {}
    if (bc) bc.postMessage({ k: 'ev' });
  }
  function evs() { try { return JSON.parse(localStorage.getItem(EVK) || '[]'); } catch (e) { return []; } }
  function on(fn) {
    if (bc) bc.onmessage = m => fn(m.data && m.data.k);
    window.addEventListener('storage', e => { if (e.key === KEY) fn('live'); if (e.key === EVK) fn('ev'); });
  }
  const FLAGS = {
    pt: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#009c3b"/><path d="M15 2.5 27 10 15 17.5 3 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.4" fill="#002776"/><path d="M10.8 9.2q4.2-1.4 8.4 1.4" stroke="#fff" stroke-width=".9" fill="none"/></svg>',
    es: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#75aadb"/><rect y="6.67" width="30" height="6.67" fill="#fff"/><circle cx="15" cy="10" r="2.2" fill="#f6b40e"/></svg>',
    en: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0 0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/></svg>'
  };
  const LNAME = { pt: 'Português', es: 'Español', en: 'English' };
  function lang() {
    try { const l = localStorage.getItem('casc_lang'); if (l && FLAGS[l]) return l; } catch (e) {}
    const n = (navigator.language || 'pt').slice(0, 2).toLowerCase();
    return n === 'es' ? 'es' : n === 'en' ? 'en' : 'pt';
  }
  function setLang(l) { try { localStorage.setItem('casc_lang', l); } catch (e) {} }
  // weather fallback (used only if the live forecast can't be reached)
  const WX_SAMPLE = { cur: { t: 29, f: 32, code: 1, uv: 9, wind: 8 }, hours: [[11, 29, 5, 1], [12, 30, 5, 1], [13, 31, 10, 2], [14, 31, 20, 3], [15, 30, 45, 80], [16, 28, 60, 95], [17, 26, 30, 3]], sunset: '19:42', days: [['2026-12-13', 1, 31, 21, 10], ['2026-12-14', 3, 29, 20, 40], ['2026-12-15', 61, 25, 19, 80], ['2026-12-16', 2, 28, 19, 20], ['2026-12-17', 0, 32, 21, 5]], sample: true };
  async function weather() {
    try {
      const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-26.837&longitude=-49.0154&current=temperature_2m,apparent_temperature,weather_code,uv_index,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=sunset,weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=6&timezone=America%2FSao_Paulo');
      const j = await r.json(); const c = j.current; const now = new Date(c.time); const hours = [];
      for (let i = 0; i < j.hourly.time.length && hours.length < 7; i++) { const d = new Date(j.hourly.time[i]); if (d >= new Date(now.getTime() - 3600e3 * 0.5)) hours.push([d.getHours(), Math.round(j.hourly.temperature_2m[i]), j.hourly.precipitation_probability[i] || 0, j.hourly.weather_code[i]]); }
      return { cur: { t: Math.round(c.temperature_2m), f: Math.round(c.apparent_temperature), code: c.weather_code, uv: Math.round(c.uv_index || 0), wind: Math.round(c.wind_speed_10m) }, hours, sunset: (j.daily.sunset[0] || '').slice(11, 16), days: j.daily.time.slice(1, 6).map((d, i) => [d, j.daily.weather_code[i + 1], Math.round(j.daily.temperature_2m_max[i + 1]), Math.round(j.daily.temperature_2m_min[i + 1]), j.daily.precipitation_probability_max[i + 1] || 0]) };
    } catch (e) { return WX_SAMPLE; }
  }
  return { weather, CAT, POIS, NODES, EDGES, M_PER_UNIT, DEF, load, save, reset, ev, evs, on, FLAGS, LNAME, lang, setLang, W: 1400, H: 720 };
})();
