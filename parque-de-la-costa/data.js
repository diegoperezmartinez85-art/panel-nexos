// Parque de la Costa · datos compartidos por el mapa y el panel (vista previa Nexos)
window.PDLC = (function () {
  const CAT = {
    adr:  { c: '#dc2626', es: 'Adrenalina', en: 'Thrill rides', pt: 'Radicais', ic: 'bolt' },
    fam:  { c: '#f97316', es: 'Familiar', en: 'Family', pt: 'Família', ic: 'star' },
    inf:  { c: '#9333ea', es: 'Infantil', en: 'Kids', pt: 'Infantil', ic: 'kids' },
    show: { c: '#db2777', es: 'Shows', en: 'Shows', pt: 'Shows', ic: 'mic' },
    aqua: { c: '#0284c7', es: 'Aquafan', en: 'Aquafan', pt: 'Aquafan', ic: 'wave' },
    food: { c: '#b45309', es: 'Gastronomía', en: 'Food', pt: 'Comer', ic: 'food' },
    meet: { c: '#2563eb', es: 'Encuentro', en: 'Meeting points', pt: 'Encontro', ic: 'pin' },
    serv: { c: '#475569', es: 'Servicios', en: 'Services', pt: 'Serviços', ic: 'info' },
    tick: { c: '#0f766e', es: 'Boleterías', en: 'Tickets', pt: 'Bilheterias', ic: 'ticket' }
  };
  // x,y in map units (1500 x 907), taken from the park's own web map.
  const POIS = [
    {"id": "autos-chocadores", "n": 1, "k": "fam", "x": 967, "y": 344, "wait": 1, "pas": "full,promo", "pr": "braulio,oby", "name": "Autos Chocadores", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "baile-de-las-tazas", "n": 2, "k": "fam", "x": 930, "y": 125, "wait": 1, "pas": "full,promo", "pr": "yoni,oby", "name": "Baile de las Tazas", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "botes-del-pantano", "n": 3, "k": "fam", "x": 645, "y": 215, "wait": 1, "pas": "full,promo", "pr": "yoni,oby", "name": "Botes del Pantano", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "botes-en-el-nilo", "n": 4, "k": "fam", "x": 745, "y": 214, "wait": 1, "pas": "full", "name": "Botes en el Nilo", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "capitan-pirana", "n": 5, "k": "adr", "x": 934, "y": 484, "wait": 1, "pas": "full", "pr": "oso,oby", "name": "Capitán Piraña", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "carrousel", "n": 6, "k": "fam", "x": 654, "y": 372, "wait": 1, "pas": "full,promo", "name": "Carrousel", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "carrousel-musical", "n": 7, "k": "inf", "x": 467, "y": 180, "pas": "full,promo", "name": "Carrousel Musical", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "chiquitren", "n": 8, "k": "inf", "x": 549, "y": 205, "pas": "full,promo", "name": "Chiquitren", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "desorbitados", "n": 9, "k": "adr", "x": 1324, "y": 500, "wait": 1, "hmin": 1.4, "pas": "full", "pr": "oso,oby", "name": "Desorbitados", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "el-canguro", "n": 10, "k": "inf", "x": 387, "y": 164, "pas": "full,promo", "name": "El Canguro", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "el-infierno", "n": 11, "k": "adr", "x": 1304, "y": 307, "wait": 1, "pas": "full", "name": "El Infierno", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "karting-race", "n": 12, "k": "fam", "x": 848, "y": 466, "wait": 1, "pas": "ninguno", "name": "Karting Race", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "mini-barco-pirata", "n": 13, "k": "inf", "x": 412, "y": 200, "pas": "full,promo", "name": "Mini Barco Pirata", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "elefantes-voladores", "n": 14, "k": "inf", "x": 434, "y": 200, "pas": "full,promo", "name": "Elefantes Voladores", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "mini-sillas-voladoras", "n": 15, "k": "inf", "x": 412, "y": 223, "pas": "full,promo", "name": "Mini Sillas Voladoras", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "plaza-blanda", "n": 16, "k": "inf", "x": 434, "y": 223, "pas": "full,promo", "name": "Plaza Blanda", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "panda-y-mico", "n": 17, "k": "inf", "x": 455, "y": 214, "pas": "full,promo", "name": "Panda y Mico", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "la-cueva-de-dinos", "n": 18, "k": "fam", "x": 1257, "y": 103, "wait": 1, "pas": "full,promo", "name": "La Cueva de Dinos", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "la-maldicion-de-anubis", "n": 19, "k": "fam", "x": 504, "y": 241, "wait": 1, "pas": "full,promo", "name": "La Maldición de Anubis", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "la-mansion-del-terror", "n": 20, "k": "fam", "x": 1028, "y": 549, "wait": 1, "pas": "full,promo", "name": "La Mansión del Terror", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "mini-convoy", "n": 21, "k": "inf", "x": 337, "y": 165, "pas": "full,promo", "name": "Mini Convoy", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "mini-jet", "n": 22, "k": "inf", "x": 414, "y": 152, "pas": "full,promo", "name": "Mini Jet", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "mini-tazas", "n": 23, "k": "inf", "x": 362, "y": 165, "pas": "full,promo", "name": "Mini Tazas", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "montana-rusa-boomerang", "n": 24, "k": "adr", "x": 1242, "y": 604, "wait": 1, "pas": "full", "pr": "braulio,oby", "name": "Montaña Rusa Boomerang", "d": {"es": "Montaña rusa de 37,5 m de altura que llega a 75 km/h, hacia adelante y hacia atrás.", "en": "A 37.5 m tall roller coaster that reaches 75 km/h, forwards and backwards.", "pt": "Montanha-russa de 37,5 m de altura que chega a 75 km/h, para frente e para trás."}},
    {"id": "montana-rusa-el-desafio", "n": 25, "k": "adr", "x": 1408, "y": 396, "wait": 1, "pas": "full", "name": "Montaña Rusa El Desafío", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "montana-rusa-el-vigia", "n": 26, "k": "adr", "x": 226, "y": 148, "wait": 1, "pas": "full", "pr": "yoni,oby", "name": "Montaña Rusa El Vigía", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "saltos-del-delta", "n": 27, "k": "adr", "x": 1137, "y": 480, "wait": 1, "pas": "full", "name": "Montaña Rusa Saltos del Delta", "d": {"es": "La montaña rusa de agua del parque: preparate para mojarte.", "en": "The park's log flume: get ready to get wet.", "pt": "A montanha-russa aquática do parque: prepare-se para se molhar."}},
    {"id": "montana-rusa-torbellino", "n": 28, "k": "adr", "x": 675, "y": 162, "wait": 1, "pas": "full", "name": "Montaña Rusa Torbellino", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "orcas-voladoras", "n": 29, "k": "fam", "x": 600, "y": 416, "wait": 1, "pas": "full,promo", "pr": "yoni,oby", "name": "Orcas Voladoras", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "paseo-de-la-suerte", "n": 30, "k": "fam", "x": 1083, "y": 428, "wait": 1, "pas": "ninguno", "name": "Paseo de la Suerte", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "pendulum", "n": 31, "k": "adr", "x": 784, "y": 109, "wait": 1, "pas": "full", "pr": "oso,oby", "name": "Pendulum", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "pulpo", "n": 32, "k": "fam", "x": 1100, "y": 349, "wait": 1, "pas": "full,promo", "pr": "oso,oby", "name": "Pulpo", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "samba", "n": 33, "k": "fam", "x": 1026, "y": 375, "wait": 1, "pas": "full,promo", "pr": "braulio,oby", "name": "Samba", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "sillas-voladoras", "n": 34, "k": "fam", "x": 1021, "y": 206, "wait": 1, "pas": "full,promo", "pr": "braulio,oby", "name": "Sillas Voladoras", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "space-prison", "n": 35, "k": "adr", "x": 1044, "y": 315, "wait": 1, "pas": "ninguno", "name": "Space Prison", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "vertigo-xtremo", "n": 36, "k": "adr", "x": 836, "y": 389, "wait": 1, "pas": "ninguno", "name": "Vértigo Xtremo", "d": {"es": "Atracción de adrenalina, para los que buscan emociones fuertes. Revisá la altura mínima en el ingreso.", "en": "A thrill ride for adrenaline seekers. Check the minimum height at the entrance.", "pt": "Atração radical, para quem busca emoção. Confira a altura mínima na entrada."}},
    {"id": "vuelo-en-globo", "n": 37, "k": "inf", "x": 467, "y": 161, "pas": "full,promo", "name": "Vuelo en Globo", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "vuelo-todo-terreno", "n": 38, "k": "fam", "x": 814, "y": 297, "wait": 1, "pas": "full", "pr": "yoni,oby", "name": "Vuelo Todo Terreno", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "vuelta-al-mundo", "n": 39, "k": "fam", "x": 1055, "y": 100, "wait": 1, "pas": "full,promo", "pr": "oso,braulio,oby", "name": "Vuelta al Mundo", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "vuelta-en-carreta", "n": 40, "k": "inf", "x": 508, "y": 174, "pas": "full,promo", "name": "Vuelta en Carreta", "d": {"es": "Atracción de la zona infantil, pensada para los más chicos.", "en": "A ride in the kids area, made for little ones.", "pt": "Atração da área infantil, pensada para os pequenos."}},
    {"id": "tutankamon", "n": 41, "k": "fam", "x": 1300, "y": 229, "wait": 1, "pas": "full,promo", "name": "La Revancha de Tutankamón", "d": {"es": "Atracción para disfrutar en familia, grandes y chicos.", "en": "A ride the whole family can enjoy together.", "pt": "Atração para curtir em família, adultos e crianças."}},
    {"id": "escenario-principal", "n": 42, "k": "show", "x": 682, "y": 344, "pas": "full,promo", "name": "Escenario Principal", "d": {"es": "Shows en vivo con los personajes del parque durante todo el día. Mirá los horarios en Shows.", "en": "Live shows with the park characters all day long. See times under Shows.", "pt": "Shows ao vivo com os personagens do parque o dia todo. Veja os horários em Shows."}},
    {"id": "banos", "k": "serv", "ic": "wc", "x": 881, "y": 247, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos2", "k": "serv", "ic": "wc", "x": 554, "y": 396, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos3", "k": "serv", "ic": "wc", "x": 1420, "y": 275, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos4", "k": "serv", "ic": "wc", "x": 496, "y": 258, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos5", "k": "serv", "ic": "wc", "x": 1088, "y": 566, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "boleteria-y-kiosco", "k": "tick", "x": 564, "y": 175, "name": "Boletería y Kiosco", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-y-kiosco2", "k": "tick", "x": 1211, "y": 483, "name": "Boletería y Kiosco", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-y-kiosco3", "k": "tick", "x": 1031, "y": 440, "name": "Boletería y Kiosco", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-vertigo-xtremo", "k": "tick", "x": 799, "y": 401, "name": "Boletería Vértigo Xtremo", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-principal", "k": "tick", "x": 617, "y": 728, "name": "Boletería Principal y Registro", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "rabieta", "k": "food", "x": 904, "y": 393, "name": "Rabieta", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "food-truck", "k": "food", "x": 616, "y": 264, "name": "Food Truck", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "gondola-anillo-frigor", "k": "food", "x": 745, "y": 446, "name": "Góndola Anillo Frigor", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-fanta-sin-tacc", "k": "food", "x": 1197, "y": 141, "name": "Góndola Fanta SIN TACC", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-kiddies-frigor", "k": "food", "x": 447, "y": 137, "name": "Góndola Kiddies Frigor", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-momia-coca-cola", "k": "food", "x": 952, "y": 262, "name": "Góndola Momia Coca-Cola", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-rusa-coca-cola", "k": "food", "x": 1205, "y": 308, "name": "Góndola Rusa Coca-Cola", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-vertigo-frigor", "k": "food", "x": 1222, "y": 554, "name": "Góndola Vértigo Frigor", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "burger-vib", "k": "food", "x": 683, "y": 293, "name": "Burger VIB Hamburguesas Premium", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "restaurante-mogambo", "k": "food", "x": 537, "y": 222, "name": "Restaurante Mogambo", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "tostado", "k": "food", "x": 899, "y": 290, "name": "Tostado", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "winners-pub", "k": "food", "x": 566, "y": 356, "name": "Winners Pub", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "anillo-central", "k": "meet", "x": 629, "y": 505, "name": "Punto de encuentro Anillo Central", "d": {"es": "Punto de encuentro. Si se separan del grupo, vengan acá.", "en": "Meeting point. If you get separated from your group, come here.", "pt": "Ponto de encontro. Se vocês se separarem, venham para cá."}},
    {"id": "plaza", "k": "meet", "x": 901, "y": 579, "name": "Punto de encuentro Plaza", "d": {"es": "Punto de encuentro. Si se separan del grupo, vengan acá.", "en": "Meeting point. If you get separated from your group, come here.", "pt": "Ponto de encontro. Se vocês se separarem, venham para cá."}},
    {"id": "coca-cola", "k": "meet", "x": 1118, "y": 118, "name": "Punto de encuentro Coca-Cola", "d": {"es": "Punto de encuentro. Si se separan del grupo, vengan acá.", "en": "Meeting point. If you get separated from your group, come here.", "pt": "Ponto de encontro. Se vocês se separarem, venham para cá."}},
    {"id": "rampa", "k": "serv", "ic": "ramp", "x": 554, "y": 253, "name": "Rampa", "d": {"es": "Rampa de acceso para sillas de ruedas y cochecitos.", "en": "Access ramp for wheelchairs and strollers.", "pt": "Rampa de acesso para cadeiras de rodas e carrinhos."}},
    {"id": "aquafan", "k": "aqua", "x": 440, "y": 330, "name": "Aquafan", "d": {"es": "El parque acuático del Parque de la Costa: pileta de olas, toboganes y solárium. Abre en temporada de verano.", "en": "Parque de la Costa's water park: wave pool, slides and sun deck. Open in the summer season.", "pt": "O parque aquático do Parque de la Costa: piscina de ondas, toboáguas e solário. Abre na temporada de verão."}},
    {"id": "arco", "k": "serv", "ic": "cam", "foto": 1, "x": 655, "y": 585, "name": "Arco de entrada", "d": {"es": "La foto clásica del parque: el arco de entrada, con el marco oficial.", "en": "The classic park photo: the entrance arch, with the official frame.", "pt": "A foto clássica do parque: o arco de entrada, com a moldura oficial."}},
    {"id": "personajes", "k": "serv", "ic": "cam", "foto": 1, "x": 622, "y": 478, "name": "Estatua de los personajes", "d": {"es": "Sacate una foto con los personajes del parque.", "en": "Take a photo with the park characters.", "pt": "Tire uma foto com os personagens do parque."}},
    {"id": "entrada", "k": "tick", "ic": "gate", "x": 655, "y": 690, "name": "Entrada principal", "d": {"es": "Ingreso al parque por calle Vivanco, junto a la Boletería Principal y al estacionamiento.", "en": "Park entrance on Vivanco street, next to the Main Ticket Office and the car park.", "pt": "Entrada do parque pela rua Vivanco, ao lado da Bilheteria Principal e do estacionamento."}}
  ];
  // Walking graph (map units). Edges are undirected.
  const NODES = {"E0": [655, 705], "E1": [655, 615], "C0": [640, 525], "C1": [770, 530], "P1": [900, 580], "X4": [990, 600], "S1": [1090, 600], "S2": [1200, 530], "S3": [1290, 430], "S4": [1360, 370], "S5": [1250, 375], "X3": [1180, 415], "X6": [1000, 410], "X1": [880, 300], "G1": [560, 470], "G2": [575, 360], "G3": [600, 285], "G4": [578, 215], "K1": [520, 165], "K2": [440, 160], "K3": [360, 165], "K5": [285, 175], "K4": [610, 160], "A1": [470, 410], "A2": [330, 440], "A3": [200, 330], "M1": [700, 450], "M2": [720, 330], "M3": [770, 240], "N1": [840, 200], "N2": [900, 178], "N3": [1000, 172], "N4": [1090, 190], "N5": [1130, 150], "N6": [1180, 250], "N7": [1220, 150]};
  const EDGES = 'E0-E1 E1-C0 C0-G1 C0-M1 C0-C1 C1-P1 P1-X4 X4-S1 S1-S2 S2-S3 S3-S4 S3-S5 S5-X3 X3-N6 N6-N4 N4-N5 N5-N7 N7-N6 N4-N3 N3-N2 N2-N1 N1-M3 M3-M2 M2-M1 M2-G2 G1-G2 G2-G3 G3-G4 G4-K4 G4-K1 K1-K2 K2-K3 K3-K5 G1-A1 A1-A2 A2-A3 X1-N1 X1-X6 X6-X3 M1-C1 X1-M2'.split(' ').map(e => e.split('-'));
  const M_PER_UNIT = 0.34; // ~ 14 ha park
  const DEF = {
 "v": 0,
 "st": {
  "autos-chocadores": {
   "s": "open",
   "w": 5
  },
  "baile-de-las-tazas": {
   "s": "open",
   "w": 10
  },
  "botes-del-pantano": {
   "s": "open",
   "w": 0
  },
  "botes-en-el-nilo": {
   "s": "open",
   "w": 15
  },
  "capitan-pirana": {
   "s": "open",
   "w": 15
  },
  "carrousel": {
   "s": "open",
   "w": 5
  },
  "desorbitados": {
   "s": "open",
   "w": 20
  },
  "el-infierno": {
   "s": "open",
   "w": 25
  },
  "karting-race": {
   "s": "open",
   "w": 10
  },
  "la-cueva-de-dinos": {
   "s": "open",
   "w": 0
  },
  "la-maldicion-de-anubis": {
   "s": "open",
   "w": 5
  },
  "la-mansion-del-terror": {
   "s": "open",
   "w": 10
  },
  "montana-rusa-boomerang": {
   "s": "open",
   "w": 10
  },
  "montana-rusa-el-desafio": {
   "s": "open",
   "w": 40
  },
  "montana-rusa-el-vigia": {
   "s": "open",
   "w": 35
  },
  "saltos-del-delta": {
   "s": "open",
   "w": 20
  },
  "montana-rusa-torbellino": {
   "s": "open",
   "w": 15
  },
  "orcas-voladoras": {
   "s": "open",
   "w": 5
  },
  "paseo-de-la-suerte": {
   "s": "open",
   "w": 5
  },
  "pendulum": {
   "s": "open",
   "w": 25
  },
  "pulpo": {
   "s": "open",
   "w": 10
  },
  "samba": {
   "s": "open",
   "w": 0
  },
  "sillas-voladoras": {
   "s": "open",
   "w": 15
  },
  "space-prison": {
   "s": "maint",
   "w": 0
  },
  "vertigo-xtremo": {
   "s": "open",
   "w": 15
  },
  "vuelo-todo-terreno": {
   "s": "open",
   "w": 5
  },
  "vuelta-al-mundo": {
   "s": "open",
   "w": 10
  },
  "tutankamon": {
   "s": "open",
   "w": 0
  }
 },
 "avisos": [
  {
   "id": "a1",
   "ts": 0,
   "type": "info",
   "t": {
    "es": "¡Bienvenidos al Parque de la Costa!",
    "en": "Welcome to Parque de la Costa!",
    "pt": "Bem-vindos ao Parque de la Costa!"
   },
   "x": {
    "es": "Hoy el parque abre de 11 a 19 h. El primer show arranca a las 12:30 en el Escenario Principal.",
    "en": "Today the park is open from 11 am to 7 pm. The first show starts at 12:30 on the Main Stage.",
    "pt": "Hoje o parque abre das 11h às 19h. O primeiro show começa às 12h30 no Palco Principal."
   }
  }
 ],
 "ads": [
  {
   "id": "m1",
   "tier": "main",
   "on": true,
   "by": "Coca-Cola",
   "pl": {
    "welcome": 1,
    "strip": 1,
    "frame": 1,
    "sheet": 1
   },
   "c": "#e41e2b",
   "t": {
    "es": "Refrescate con Coca-Cola",
    "en": "Cool off with Coca-Cola",
    "pt": "Refresque-se com Coca-Cola"
   },
   "x": {
    "es": "Bebida bien fría en las góndolas Coca-Cola del parque.",
    "en": "Ice-cold drinks at the Coca-Cola kiosks around the park.",
    "pt": "Bebida bem gelada nos quiosques Coca-Cola do parque."
   },
   "go": "gondola-rusa-coca-cola"
  },
  {
   "id": "m2",
   "tier": "main",
   "on": true,
   "by": "Frigor",
   "pl": {
    "strip": 1,
    "list": 1,
    "wx": 1
   },
   "c": "#1d4ed8",
   "t": {
    "es": "Hace calor: un Frigor te espera",
    "en": "Hot day? A Frigor is waiting",
    "pt": "Calor? Um Frigor te espera"
   },
   "x": {
    "es": "Helados en las góndolas Frigor, cerca de cada zona.",
    "en": "Ice cream at the Frigor kiosks, near every area.",
    "pt": "Sorvetes nos quiosques Frigor, perto de cada área."
   },
   "go": "gondola-anillo-frigor"
  },
  {
   "id": "s1",
   "tier": "sec",
   "on": true,
   "by": "Burger VIB",
   "poi": [
    "montana-rusa-boomerang",
    "desorbitados"
   ],
   "c": "#ea580c",
   "t": {
    "es": "Después del Boomerang: combo VIB",
    "en": "After the Boomerang: VIB combo",
    "pt": "Depois do Boomerang: combo VIB"
   },
   "x": {
    "es": "Hamburguesa premium + bebida. Mostrá este mapa en la caja.",
    "en": "Premium burger + drink. Show this map at the counter.",
    "pt": "Hambúrguer premium + bebida. Mostre este mapa no caixa."
   },
   "go": "burger-vib"
  },
  {
   "id": "s2",
   "tier": "sec",
   "on": true,
   "by": "Restaurante Mogambo",
   "poi": [
    "carrousel-musical",
    "chiquitren",
    "vuelo-en-globo"
   ],
   "c": "#16a34a",
   "t": {
    "es": "Menú infantil en Mogambo",
    "en": "Kids menu at Mogambo",
    "pt": "Menu infantil no Mogambo"
   },
   "x": {
    "es": "A pasos de la zona infantil, con mesas a la sombra.",
    "en": "Steps from the kids area, with shaded tables.",
    "pt": "A poucos passos da área infantil, com mesas na sombra."
   },
   "go": "restaurante-mogambo"
  },
  {
   "id": "s3",
   "tier": "sec",
   "on": true,
   "by": "Winners Pub",
   "poi": [
    "escenario-principal"
   ],
   "c": "#9333ea",
   "t": {
    "es": "Mirá el show y pasá por Winners",
    "en": "Catch the show, then stop by Winners",
    "pt": "Veja o show e passe no Winners"
   },
   "x": {
    "es": "Bebidas y snacks frente al Escenario Principal.",
    "en": "Drinks and snacks across from the Main Stage.",
    "pt": "Bebidas e petiscos em frente ao Palco Principal."
   },
   "go": "winners-pub"
  }
 ],
 "agenda": [
  {
   "id": "g1",
   "h": "12:30",
   "poi": "escenario-principal",
   "t": {
    "es": "Cara de Barro y los Personajes del Parque",
    "en": "Cara de Barro & the Park Characters",
    "pt": "Cara de Barro e os Personagens do Parque"
   }
  },
  {
   "id": "g2",
   "h": "14:00",
   "poi": "anillo-central",
   "t": {
    "es": "Desfile de personajes",
    "en": "Character parade",
    "pt": "Desfile de personagens"
   }
  },
  {
   "id": "g3",
   "h": "15:30",
   "poi": "escenario-principal",
   "t": {
    "es": "Las Princesas",
    "en": "The Princesses",
    "pt": "As Princesas"
   }
  },
  {
   "id": "g4",
   "h": "17:30",
   "poi": "escenario-principal",
   "t": {
    "es": "Musical de Películas",
    "en": "Movie Musical",
    "pt": "Musical de Filmes"
   }
  }
 ]
};
  const KEY = 'pdlc_live_v1', EVK = 'pdlc_ev_v1';
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.st) return s; } catch (e) {}
    return JSON.parse(JSON.stringify(DEF));
  }
  let bc = null; try { bc = new BroadcastChannel('pdlc'); } catch (e) {}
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
  const LNAME = { es: 'Español', en: 'English', pt: 'Português' };
  const LANGS = ['es', 'en', 'pt'];
  function lang() {
    try { const l = localStorage.getItem('pdlc_lang'); if (l && FLAGS[l]) return l; } catch (e) {}
    const n = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return n === 'pt' ? 'pt' : n === 'en' ? 'en' : 'es';
  }
  function setLang(l) { try { localStorage.setItem('pdlc_lang', l); } catch (e) {} }
  // weather fallback (used only if the live forecast can't be reached)
  const WX_SAMPLE = { cur: { t: 28, f: 30, code: 1, uv: 9, wind: 14 }, hours: [[11, 27, 5, 1], [12, 28, 5, 1], [13, 29, 10, 2], [14, 30, 10, 2], [15, 30, 20, 3], [16, 29, 55, 80], [17, 26, 40, 3]], sunset: '20:03', days: [['2026-12-16', 1, 30, 19, 10], ['2026-12-17', 3, 28, 18, 30], ['2026-12-18', 61, 24, 18, 80], ['2026-12-19', 2, 27, 17, 10], ['2026-12-20', 0, 31, 19, 5]], sample: true };
  async function weather() {
    try {
      const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-34.4174&longitude=-58.5786&current=temperature_2m,apparent_temperature,weather_code,uv_index,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=sunset,weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=6&timezone=America%2FArgentina%2FBuenos_Aires');
      const j = await r.json(); const c = j.current; const now = new Date(c.time); const hours = [];
      for (let i = 0; i < j.hourly.time.length && hours.length < 7; i++) { const d = new Date(j.hourly.time[i]); if (d >= new Date(now.getTime() - 3600e3 * 0.5)) hours.push([d.getHours(), Math.round(j.hourly.temperature_2m[i]), j.hourly.precipitation_probability[i] || 0, j.hourly.weather_code[i]]); }
      return { cur: { t: Math.round(c.temperature_2m), f: Math.round(c.apparent_temperature), code: c.weather_code, uv: Math.round(c.uv_index || 0), wind: Math.round(c.wind_speed_10m) }, hours, sunset: (j.daily.sunset[0] || '').slice(11, 16), days: j.daily.time.slice(1, 6).map((d, i) => [d, j.daily.weather_code[i + 1], Math.round(j.daily.temperature_2m_max[i + 1]), Math.round(j.daily.temperature_2m_min[i + 1]), j.daily.precipitation_probability_max[i + 1] || 0]) };
    } catch (e) { return WX_SAMPLE; }
  }
  return { weather, CAT, POIS, NODES, EDGES, M_PER_UNIT, DEF, load, save, reset, ev, evs, on, FLAGS, LNAME, LANGS, lang, setLang, W: 1500, H: 907, START: 'entrada' };
})();
