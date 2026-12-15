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
    {"id": "autos-chocadores", "n": 1, "k": "fam", "x": 967, "y": 344, "wait": 1, "hmin": 1.25, "pas": "full,promo", "pr": "braulio,oby", "name": "Autos Chocadores", "d": {"es": "Los clásicos autitos chocadores, para jugar en familia.", "en": "Classic bumper cars for the whole family.", "pt": "Os clássicos carrinhos de bate-bate, para brincar em família."}},
    {"id": "baile-de-las-tazas", "n": 2, "k": "fam", "x": 930, "y": 125, "wait": 1, "hmin": 0.9, "pas": "full,promo", "pr": "yoni,oby", "name": "Baile de las Tazas", "d": {"es": "Tazas gigantes que giran: vos decidís qué tan rápido.", "en": "Giant spinning teacups: you decide how fast.", "pt": "Xícaras gigantes que giram: você decide a velocidade."}},
    {"id": "botes-del-pantano", "n": 3, "k": "fam", "x": 645, "y": 215, "wait": 1, "hmin": 1.0, "pas": "full,promo", "pr": "yoni,oby", "name": "Botes del Pantano", "d": {"es": "Un paseo en bote entre los pantanos del parque.", "en": "A boat ride through the park’s swamps.", "pt": "Um passeio de barco pelos pântanos do parque."}},
    {"id": "botes-en-el-nilo", "n": 4, "k": "fam", "x": 745, "y": 214, "wait": 1, "hmin": 1.1, "pas": "full", "name": "Botes en el Nilo", "d": {"es": "Paseo en bote por el Nilo, tranquilo y para toda la familia.", "en": "A gentle boat ride down the Nile for the whole family.", "pt": "Passeio de barco pelo Nilo, tranquilo e para toda a família."}},
    {"id": "capitan-pirana", "n": 5, "k": "adr", "x": 934, "y": 484, "wait": 1, "hmin": 1.3, "pas": "full", "pr": "oso,oby", "name": "Capitán Piraña", "d": {"es": "Un barco pirata que se balancea cada vez más alto, hasta quedar casi vertical.", "en": "A pirate ship that swings higher and higher, almost to vertical.", "pt": "Um barco pirata que balança cada vez mais alto, quase na vertical."}},
    {"id": "carrousel", "n": 6, "k": "fam", "x": 654, "y": 372, "wait": 1, "pas": "full,promo", "name": "Carrousel", "d": {"es": "El carrusel clásico del parque, para chicos y grandes.", "en": "The park’s classic carousel, for kids and grown-ups.", "pt": "O carrossel clássico do parque, para crianças e adultos."}, "acomp": {"es": "Menores de 1,00 m suben con un adulto responsable.", "en": "Riders under 1.00 m must ride with an adult.", "pt": "Menores de 1,00 m sobem com um adulto responsável."}},
    {"id": "carrousel-musical", "n": 7, "k": "inf", "x": 467, "y": 180, "hmin": 0.9, "pas": "full,promo", "name": "Carrousel Musical", "d": {"es": "Un carrusel con música para los más chicos.", "en": "A musical carousel for the little ones.", "pt": "Um carrossel musical para os pequenos."}},
    {"id": "chiquitren", "n": 8, "k": "inf", "x": 549, "y": 205, "hmin": 0.7, "pas": "full,promo", "name": "Chiquitren", "d": {"es": "El trencito de la zona infantil.", "en": "The little train in the kids area.", "pt": "O trenzinho da área infantil."}},
    {"id": "desorbitados", "n": 9, "k": "adr", "x": 1324, "y": 500, "wait": 1, "hmin": 1.4, "pas": "full", "pr": "oso,oby", "name": "Desorbitados", "d": {"es": "Giros y balanceo a gran altura: de las más intensas del parque.", "en": "Spins and swings high in the air: one of the most intense rides in the park.", "pt": "Giros e balanços nas alturas: uma das mais intensas do parque."}, "acomp": {"es": "Menores de 12 años suben con un adulto responsable.", "en": "Under-12s must ride with a responsible adult.", "pt": "Menores de 12 anos sobem com um adulto responsável."}},
    {"id": "el-canguro", "n": 10, "k": "inf", "x": 387, "y": 164, "hmin": 1.1, "pas": "full,promo", "name": "El Canguro", "d": {"es": "Saltitos de canguro para los más chicos.", "en": "Kangaroo hops for little ones.", "pt": "Pulinhos de canguru para os pequenos."}},
    {"id": "el-infierno", "n": 11, "k": "adr", "x": 1304, "y": 307, "wait": 1, "hmin": 1.2, "pas": "full", "name": "El Infierno", "d": {"es": "Una aventura bajo techo entre fuego y oscuridad. Los viernes no funciona.", "en": "An indoor adventure through fire and darkness. Closed on Fridays.", "pt": "Uma aventura coberta entre fogo e escuridão. Não funciona às sextas."}, "acomp": {"es": "Entre 1,20 y 1,40 m suben con un adulto responsable.", "en": "Riders between 1.20 and 1.40 m must ride with an adult.", "pt": "Entre 1,20 e 1,40 m sobem com um adulto responsável."}},
    {"id": "karting-race", "n": 12, "k": "fam", "x": 848, "y": 466, "wait": 1, "hmin": 1.3, "pas": "ninguno", "name": "Karting Race", "d": {"es": "Carreras de karting en pista. Se paga aparte.", "en": "Go-kart racing on a track. Paid separately.", "pt": "Corridas de kart na pista. Pago à parte."}},
    {"id": "mini-barco-pirata", "n": 13, "k": "inf", "x": 412, "y": 200, "hmin": 0.9, "pas": "full,promo", "name": "Mini Barco Pirata", "d": {"es": "Un barco pirata a la medida de los más chicos.", "en": "A pirate ship sized for little ones.", "pt": "Um barco pirata do tamanho dos pequenos."}},
    {"id": "elefantes-voladores", "n": 14, "k": "inf", "x": 434, "y": 200, "hmin": 0.9, "pas": "full,promo", "name": "Elefantes Voladores", "d": {"es": "Elefantes que giran y suben: los chicos manejan la altura.", "en": "Spinning flying elephants: kids control the height.", "pt": "Elefantes voadores que giram: as crianças controlam a altura."}},
    {"id": "mini-sillas-voladoras", "n": 15, "k": "inf", "x": 412, "y": 223, "hmin": 0.9, "pas": "full,promo", "name": "Mini Sillas Voladoras", "d": {"es": "Las sillas voladoras para los más chicos.", "en": "Flying swings for the little ones.", "pt": "As cadeiras voadoras para os pequenos."}},
    {"id": "plaza-blanda", "n": 16, "k": "inf", "x": 434, "y": 223, "pas": "full,promo", "name": "Plaza Blanda", "d": {"es": "Juegos blandos para que los más chicos salten y trepen.", "en": "Soft play area for little ones to jump and climb.", "pt": "Brinquedos macios para os pequenos pularem e escalarem."}},
    {"id": "panda-y-mico", "n": 17, "k": "inf", "x": 455, "y": 214, "hmin": 0.7, "pas": "full,promo", "name": "Panda y Mico", "d": {"es": "Una vuelta con Panda y Mico para los más chicos.", "en": "A ride with Panda and Mico for little ones.", "pt": "Uma volta com Panda e Mico para os pequenos."}},
    {"id": "la-cueva-de-dinos", "n": 18, "k": "fam", "x": 1257, "y": 103, "wait": 1, "hmin": 1.1, "pas": "full,promo", "name": "La Cueva de Dinos", "d": {"es": "Un recorrido entre dinosaurios dentro de la cueva.", "en": "A ride among dinosaurs inside the cave.", "pt": "Um percurso entre dinossauros dentro da caverna."}, "acomp": {"es": "Entre 1,10 y 1,30 m suben con un adulto responsable.", "en": "Riders between 1.10 and 1.30 m must ride with an adult.", "pt": "Entre 1,10 e 1,30 m sobem com um adulto responsável."}},
    {"id": "la-maldicion-de-anubis", "n": 19, "k": "fam", "x": 504, "y": 241, "wait": 1, "hmin": 1.2, "pas": "full,promo", "name": "La Maldición de Anubis", "d": {"es": "Una aventura egipcia entre momias y tesoros.", "en": "An Egyptian adventure among mummies and treasures.", "pt": "Uma aventura egípcia entre múmias e tesouros."}, "acomp": {"es": "Entre 1,20 y 1,40 m suben con un adulto responsable.", "en": "Riders between 1.20 and 1.40 m must ride with an adult.", "pt": "Entre 1,20 e 1,40 m sobem com um adulto responsável."}},
    {"id": "la-mansion-del-terror", "n": 20, "k": "fam", "x": 1028, "y": 549, "wait": 1, "hmin": 1.1, "pas": "full,promo", "name": "La Mansión del Terror", "d": {"es": "La casa del terror del parque. ¿Te animás a entrar?", "en": "The park’s haunted house. Dare to go in?", "pt": "A casa do terror do parque. Tem coragem de entrar?"}},
    {"id": "mini-convoy", "n": 21, "k": "inf", "x": 337, "y": 165, "hmin": 0.9, "pas": "full,promo", "name": "Mini Convoy", "d": {"es": "Camioncitos en caravana por la zona infantil.", "en": "Little trucks in a convoy around the kids area.", "pt": "Caminhõezinhos em comboio pela área infantil."}},
    {"id": "mini-jet", "n": 22, "k": "inf", "x": 414, "y": 152, "hmin": 0.7, "pas": "full,promo", "name": "Mini Jet", "d": {"es": "Aviones que giran y suben, para pilotos chiquitos.", "en": "Spinning jets for little pilots.", "pt": "Aviõezinhos que giram e sobem, para pequenos pilotos."}},
    {"id": "mini-tazas", "n": 23, "k": "inf", "x": 362, "y": 165, "hmin": 0.9, "pas": "full,promo", "name": "Mini Tazas", "d": {"es": "Tazas que giran, versión infantil.", "en": "Spinning teacups, kids’ version.", "pt": "Xícaras que giram, versão infantil."}},
    {"id": "montana-rusa-boomerang", "n": 24, "k": "adr", "x": 1242, "y": 604, "wait": 1, "hmin": 1.2, "pas": "full", "pr": "braulio,oby", "name": "Montaña Rusa Boomerang", "d": {"es": "Montaña rusa de 37,5 m de altura que llega a 75 km/h, hacia adelante y hacia atrás.", "en": "A 37.5 m tall roller coaster that reaches 75 km/h, forwards and backwards.", "pt": "Montanha-russa de 37,5 m de altura que chega a 75 km/h, para frente e para trás."}, "acomp": {"es": "Menores de 10 años suben con un adulto responsable.", "en": "Under-10s must ride with a responsible adult.", "pt": "Menores de 10 anos sobem com um adulto responsável."}},
    {"id": "montana-rusa-el-desafio", "n": 25, "k": "adr", "x": 1408, "y": 396, "wait": 1, "hmin": 1.3, "pas": "full", "name": "Montaña Rusa El Desafío", "d": {"es": "Montaña rusa con giros y vueltas al revés, para los que buscan lo más fuerte.", "en": "A roller coaster with twists and inversions, for those who want the strongest ride.", "pt": "Montanha-russa com giros e voltas invertidas, para quem busca o mais forte."}, "acomp": {"es": "Menores de 10 años suben con un adulto responsable.", "en": "Under-10s must ride with a responsible adult.", "pt": "Menores de 10 anos sobem com um adulto responsável."}},
    {"id": "montana-rusa-el-vigia", "n": 26, "k": "adr", "x": 226, "y": 148, "wait": 1, "hmin": 1.1, "pas": "full", "pr": "yoni,oby", "name": "Montaña Rusa El Vigía", "d": {"es": "Montaña rusa junto al volcán, ideal para la primera vez.", "en": "A coaster by the volcano, perfect for a first coaster ride.", "pt": "Montanha-russa ao lado do vulcão, ideal para a primeira vez."}, "acomp": {"es": "Entre 1,10 y 1,20 m suben con un adulto responsable.", "en": "Riders between 1.10 and 1.20 m must ride with an adult.", "pt": "Entre 1,10 e 1,20 m sobem com um adulto responsável."}},
    {"id": "saltos-del-delta", "n": 27, "k": "adr", "x": 1137, "y": 480, "wait": 1, "hmin": 1.1, "pas": "full", "name": "Montaña Rusa Saltos del Delta", "d": {"es": "La montaña rusa de agua del parque: preparate para mojarte.", "en": "The park’s log flume: get ready to get wet.", "pt": "A montanha-russa aquática do parque: prepare-se para se molhar."}, "acomp": {"es": "Entre 1,10 y 1,30 m suben con un adulto responsable.", "en": "Riders between 1.10 and 1.30 m must ride with an adult.", "pt": "Entre 1,10 e 1,30 m sobem com um adulto responsável."}},
    {"id": "montana-rusa-torbellino", "n": 28, "k": "adr", "x": 675, "y": 162, "wait": 1, "hmin": 1.3, "pas": "full", "name": "Montaña Rusa Torbellino", "d": {"es": "Curvas cerradas y bajadas rápidas en carritos pequeños.", "en": "Tight turns and quick drops in small cars.", "pt": "Curvas fechadas e descidas rápidas em carrinhos pequenos."}},
    {"id": "orcas-voladoras", "n": 29, "k": "fam", "x": 600, "y": 416, "wait": 1, "hmin": 1.0, "pas": "full,promo", "pr": "yoni,oby", "name": "Orcas Voladoras", "d": {"es": "Orcas que giran y suben: vos manejás la altura.", "en": "Spinning orcas that rise up: you control the height.", "pt": "Orcas que giram e sobem: você controla a altura."}, "acomp": {"es": "No apto para menores de 4 años. De 4 a 6 años, con un adulto.", "en": "Not suitable under age 4. Ages 4 to 6 ride with an adult.", "pt": "Não indicado para menores de 4 anos. De 4 a 6 anos, com um adulto."}},
    {"id": "paseo-de-la-suerte", "n": 30, "k": "fam", "x": 1083, "y": 428, "wait": 1, "pas": "ninguno", "name": "Paseo de la Suerte", "d": {"es": "Juegos de destreza con premios. Se paga aparte.", "en": "Games of skill with prizes. Paid separately.", "pt": "Jogos de habilidade com prêmios. Pago à parte."}},
    {"id": "pendulum", "n": 31, "k": "adr", "x": 784, "y": 109, "wait": 1, "hmin": 1.4, "pas": "full", "pr": "oso,oby", "name": "Pendulum", "d": {"es": "Un péndulo gigante que te lleva de un lado al otro, cada vez más alto.", "en": "A giant pendulum that swings you side to side, higher each time.", "pt": "Um pêndulo gigante que leva você de um lado ao outro, cada vez mais alto."}, "acomp": {"es": "Menores de 12 años suben con un adulto responsable.", "en": "Under-12s must ride with a responsible adult.", "pt": "Menores de 12 anos sobem com um adulto responsável."}},
    {"id": "pulpo", "n": 32, "k": "fam", "x": 1100, "y": 349, "wait": 1, "hmin": 1.3, "pas": "full,promo", "pr": "oso,oby", "name": "Pulpo", "d": {"es": "Los brazos del pulpo giran y suben y bajan sin parar.", "en": "The octopus arms spin and rise and fall nonstop.", "pt": "Os braços do polvo giram e sobem e descem sem parar."}},
    {"id": "samba", "n": 33, "k": "fam", "x": 1026, "y": 375, "wait": 1, "hmin": 1.3, "pas": "full,promo", "pr": "braulio,oby", "name": "Samba", "d": {"es": "Una plataforma que gira y salta al ritmo de la música.", "en": "A platform that spins and bounces to the music.", "pt": "Uma plataforma que gira e pula no ritmo da música."}},
    {"id": "sillas-voladoras", "n": 34, "k": "fam", "x": 1021, "y": 206, "wait": 1, "hmin": 1.2, "pas": "full,promo", "pr": "braulio,oby", "name": "Sillas Voladoras", "d": {"es": "Sillas que giran en el aire con vista a todo el parque.", "en": "Swings that spin through the air with views over the park.", "pt": "Cadeiras que giram no ar com vista para o parque todo."}},
    {"id": "space-prison", "n": 35, "k": "adr", "x": 1044, "y": 315, "wait": 1, "pas": "ninguno", "name": "Space Prison", "d": {"es": "Experiencia de realidad virtual en una prisión espacial. Se paga aparte.", "en": "A virtual reality experience inside a space prison. Paid separately.", "pt": "Experiência de realidade virtual em uma prisão espacial. Pago à parte."}},
    {"id": "vertigo-xtremo", "n": 36, "k": "adr", "x": 836, "y": 389, "wait": 1, "hmin": 1.3, "pas": "ninguno", "name": "Vértigo Xtremo", "d": {"es": "Caída y balanceo extremos en la torre del parque. Se paga aparte.", "en": "Extreme drop and swing on the park’s tower. Paid separately.", "pt": "Queda e balanço extremos na torre do parque. Pago à parte."}},
    {"id": "vuelo-en-globo", "n": 37, "k": "inf", "x": 467, "y": 161, "hmin": 0.7, "pas": "full,promo", "name": "Vuelo en Globo", "d": {"es": "Globos que suben y giran despacito.", "en": "Balloons that gently rise and spin.", "pt": "Balões que sobem e giram devagar."}},
    {"id": "vuelo-todo-terreno", "n": 38, "k": "fam", "x": 814, "y": 297, "wait": 1, "hmin": 0.9, "pas": "full", "pr": "yoni,oby", "name": "Vuelo Todo Terreno", "d": {"es": "Vehículos todo terreno que giran y vuelan en círculo.", "en": "Off-road vehicles that spin and fly in a circle.", "pt": "Veículos off-road que giram e voam em círculo."}},
    {"id": "vuelta-al-mundo", "n": 39, "k": "fam", "x": 1055, "y": 100, "wait": 1, "hmin": 0.7, "pas": "full,promo", "pr": "oso,braulio,oby", "name": "Vuelta al Mundo", "d": {"es": "La rueda del parque, con vista al Río Luján y al Delta.", "en": "The park’s Ferris wheel, with views of the Luján River and the Delta.", "pt": "A roda-gigante do parque, com vista para o Rio Luján e o Delta."}},
    {"id": "vuelta-en-carreta", "n": 40, "k": "inf", "x": 508, "y": 174, "hmin": 0.9, "pas": "full,promo", "name": "Vuelta en Carreta", "d": {"es": "Un paseo en carreta por la zona infantil.", "en": "A wagon ride around the kids area.", "pt": "Um passeio de carroça pela área infantil."}},
    {"id": "tutankamon", "n": 41, "k": "show", "x": 1300, "y": 229, "pas": "full,promo", "name": "La Revancha de Tutankamón", "d": {"es": "El teatro del parque: shows de Tutankamón y las momias. Los viernes no hay shows.", "en": "The park theatre: Tutankamón and the mummies shows. No shows on Fridays.", "pt": "O teatro do parque: shows de Tutankamón e as múmias. Não há shows às sextas."}},
    {"id": "escenario-principal", "n": 42, "k": "show", "x": 682, "y": 344, "pas": "full,promo", "name": "Escenario Principal", "d": {"es": "Shows con los personajes del parque durante el día. Mirá los horarios en Shows. Los viernes no hay shows.", "en": "Shows with the park characters during the day. See times under Shows. No shows on Fridays.", "pt": "Shows com os personagens do parque durante o dia. Veja os horários em Shows. Não há shows às sextas."}},
    {"id": "banos", "k": "serv", "ic": "wc", "x": 881, "y": 247, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos2", "k": "serv", "ic": "wc", "x": 554, "y": 396, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos3", "k": "serv", "ic": "wc", "x": 1420, "y": 275, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos4", "k": "serv", "ic": "wc", "x": 496, "y": 258, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "banos5", "k": "serv", "ic": "wc", "x": 1088, "y": 566, "name": "Baños", "d": {"es": "Baños del parque.", "en": "Park restrooms.", "pt": "Banheiros do parque."}},
    {"id": "boleteria-y-kiosco", "k": "tick", "x": 564, "y": 175, "name": "Boletería y Kiosco", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-y-kiosco2", "k": "tick", "x": 1211, "y": 483, "name": "Boletería y Kiosco", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-y-kiosco3", "k": "tick", "x": 1031, "y": 440, "name": "Boletería y Kiosco", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-vertigo-xtremo", "k": "tick", "x": 799, "y": 401, "name": "Boletería Vértigo Xtremo", "d": {"es": "Boletería y kiosco: pulseras, pasaportes e informes.", "en": "Ticket office and kiosk: wristbands, passports and information.", "pt": "Bilheteria e quiosque: pulseiras, passaportes e informações."}},
    {"id": "boleteria-principal", "k": "tick", "x": 617, "y": 728, "name": "Boletería Principal y Registro", "d": {"es": "Pasaportes, pases rápidos y registro. Toda persona desde los 3 años abona pasaporte, y los pasaportes incluyen seguro de lluvia.", "en": "Passes, fast passes and registration. Everyone aged 3 and over needs a pass, and passes include rain insurance.", "pt": "Passaportes, passes rápidos e cadastro. Todos a partir de 3 anos pagam passaporte, e os passaportes incluem seguro de chuva."}},
    {"id": "rabieta", "k": "food", "x": 904, "y": 393, "ft": ["fast", "veg"], "name": "Rabieta", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "food-truck", "k": "food", "x": 616, "y": 264, "ft": ["fast", "vegan", "veg"], "name": "Food Truck", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "gondola-anillo-frigor", "k": "food", "x": 745, "y": 446, "ft": ["cafe", "fast", "vegan", "veg"], "name": "Góndola Anillo Frigor", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-fanta-sin-tacc", "k": "food", "x": 1197, "y": 141, "ft": ["burger", "kiosk", "gf"], "name": "Góndola Fanta SIN TACC", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-kiddies-frigor", "k": "food", "x": 447, "y": 137, "ft": ["cafe", "fast", "vegan", "veg"], "name": "Góndola Kiddies Frigor", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-momia-coca-cola", "k": "food", "x": 952, "y": 262, "ft": ["fast", "veg"], "name": "Góndola Momia Coca-Cola", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-rusa-coca-cola", "k": "food", "x": 1205, "y": 308, "ft": ["fast", "burger", "veg"], "name": "Góndola Rusa Coca-Cola", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "gondola-vertigo-frigor", "k": "food", "x": 1222, "y": 554, "ft": ["cafe", "fast", "vegan", "veg"], "name": "Góndola Vértigo Frigor", "d": {"es": "Góndola con bebidas, helados y snacks.", "en": "Kiosk with drinks, ice cream and snacks.", "pt": "Quiosque com bebidas, sorvetes e lanches."}},
    {"id": "burger-vib", "k": "food", "x": 683, "y": 293, "ft": ["fast", "burger", "veg"], "name": "Burger VIB Hamburguesas Premium", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "restaurante-mogambo", "k": "food", "x": 537, "y": 222, "ft": ["cafe", "burger", "rest", "gf", "vegan", "veg"], "name": "Restaurante Mogambo", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "tostado", "k": "food", "x": 899, "y": 290, "ft": ["cafe", "rest", "gf", "vegan", "veg"], "name": "Tostado", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "winners-pub", "k": "food", "x": 566, "y": 356, "ft": ["cafe", "burger", "rest", "gf", "vegan", "veg"], "name": "Winners Pub", "d": {"es": "Para comer o tomar algo sin salir del parque.", "en": "Grab a bite or a drink without leaving the park.", "pt": "Para comer ou beber algo sem sair do parque."}},
    {"id": "anillo-central", "k": "meet", "x": 629, "y": 505, "name": "Punto de encuentro Anillo Central", "d": {"es": "Punto de encuentro. Si se separan del grupo, vengan acá.", "en": "Meeting point. If you get separated from your group, come here.", "pt": "Ponto de encontro. Se vocês se separarem, venham para cá."}},
    {"id": "plaza", "k": "meet", "x": 901, "y": 579, "name": "Punto de encuentro Plaza", "d": {"es": "Punto de encuentro. Si se separan del grupo, vengan acá.", "en": "Meeting point. If you get separated from your group, come here.", "pt": "Ponto de encontro. Se vocês se separarem, venham para cá."}},
    {"id": "coca-cola", "k": "meet", "x": 1118, "y": 118, "name": "Punto de encuentro Coca-Cola", "d": {"es": "Punto de encuentro. Si se separan del grupo, vengan acá.", "en": "Meeting point. If you get separated from your group, come here.", "pt": "Ponto de encontro. Se vocês se separarem, venham para cá."}},
    {"id": "rampa", "k": "serv", "ic": "ramp", "x": 554, "y": 253, "name": "Rampa", "d": {"es": "Rampa de acceso para sillas de ruedas y cochecitos.", "en": "Access ramp for wheelchairs and strollers.", "pt": "Rampa de acesso para cadeiras de rodas e carrinhos."}},
    {"id": "aquafan", "k": "aqua", "x": 440, "y": 330, "name": "Aquafan", "d": {"es": "El parque acuático del Parque de la Costa: pileta de olas, toboganes y solárium. Abre en temporada de verano.", "en": "Parque de la Costa's water park: wave pool, slides and sun deck. Open in the summer season.", "pt": "O parque aquático do Parque de la Costa: piscina de ondas, toboáguas e solário. Abre na temporada de verão."}},
    {"id": "arco", "k": "serv", "ic": "cam", "foto": 1, "x": 655, "y": 585, "name": "Arco de entrada", "d": {"es": "La foto clásica del parque: el arco de entrada, con el marco oficial.", "en": "The classic park photo: the entrance arch, with the official frame.", "pt": "A foto clássica do parque: o arco de entrada, com a moldura oficial."}},
    {"id": "personajes", "k": "serv", "ic": "cam", "foto": 1, "x": 622, "y": 478, "name": "Estatua de los personajes", "d": {"es": "Sacate una foto con los personajes del parque.", "en": "Take a photo with the park characters.", "pt": "Tire uma foto com os personagens do parque."}},
    {"id": "entrada", "k": "tick", "ic": "gate", "x": 655, "y": 690, "name": "Entrada principal", "d": {"es": "Vivanco 1509, Tigre. Enfrente está la Estación Delta del Tren de la Costa. La estación Tigre del Tren Mitre queda a 10 minutos caminando, y los colectivos 60 y 21 llegan a la rotonda de la estación Tigre. El parque abre desde las 11 h.", "en": "Vivanco 1509, Tigre. Delta station (Tren de la Costa) is right across the street. Tigre station on the Mitre line is a 10-minute walk, and buses 60 and 21 stop at the Tigre station roundabout. The park opens at 11 am.", "pt": "Vivanco 1509, Tigre. Em frente fica a Estação Delta do Tren de la Costa. A estação Tigre do trem Mitre fica a 10 minutos a pé, e os ônibus 60 e 21 param na rotatória da estação Tigre. O parque abre a partir das 11h."}}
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
   "s": "maint",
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
   "s": "maint",
   "w": 0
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
   "s": "open",
   "w": 5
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
    "es": "El parque abre desde las 11 h. El primer show arranca a las 12:30 en el Escenario Principal.",
    "en": "The park opens at 11 am. The first show starts at 12:30 on the Main Stage.",
    "pt": "O parque abre a partir das 11h. O primeiro show começa às 12h30 no Palco Principal."
   }
  },
  {
   "id": "a2",
   "ts": 0,
   "type": "alert",
   "t": {
    "es": "Mantenimiento anual preventivo",
    "en": "Annual preventive maintenance",
    "pt": "Manutenção anual preventiva"
   },
   "x": {
    "es": "La Cueva de los Dinos y la Montaña Rusa Boomerang están en mantenimiento. Los viernes no funcionan El Infierno ni los shows.",
    "en": "La Cueva de los Dinos and the Boomerang coaster are under maintenance. On Fridays, El Infierno and the shows are not available.",
    "pt": "La Cueva de los Dinos e a Montanha-Russa Boomerang estão em manutenção. Às sextas, El Infierno e os shows não funcionam."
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
    "montana-rusa-el-desafio",
    "desorbitados"
   ],
   "c": "#ea580c",
   "t": {
    "es": "Después de la adrenalina: combo VIB",
    "en": "After the thrills: VIB combo",
    "pt": "Depois da adrenalina: combo VIB"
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
  },
  {
   "id": "g5",
   "h": "13:30",
   "poi": "tutankamon",
   "t": {
    "es": "La Revancha de Tutankamón y las Momias",
    "en": "The Revenge of Tutankamón & the Mummies",
    "pt": "A Vingança de Tutankamón e as Múmias"
   }
  },
  {
   "id": "g6",
   "h": "16:30",
   "poi": "tutankamon",
   "t": {
    "es": "Musical de Momias",
    "en": "Mummies Musical",
    "pt": "Musical das Múmias"
   }
  },
  {
   "id": "g7",
   "h": "18:00",
   "poi": "escenario-principal",
   "t": {
    "es": "Oso, Braulio y Yoni",
    "en": "Oso, Braulio & Yoni",
    "pt": "Oso, Braulio e Yoni"
   }
  }
 ]
};
  const KEY = 'pdlc_live_v1', EVK = 'pdlc_ev_v1';
  // Sala de prueba: el panel publica en el servidor y los celulares que escanean su QR lo reciben al instante.
  const API = 'https://nexos-mapas.diegoperezmartinez85.workers.dev', DEMO = 'pdlc', SK = 'pdlc_sala';
  let SALA = null;
  try { const q = new URLSearchParams(location.search).get('sala'); if (q && /^[a-z0-9]{6,12}$/.test(q)) { SALA = q; localStorage.setItem(SK, q); } else SALA = localStorage.getItem(SK); } catch (e) {}
  const SURL = () => API + '/sala?d=' + DEMO + '&s=' + SALA;
  let pt = 0;
  function push(s) { if (!SALA) return; clearTimeout(pt); pt = setTimeout(() => { fetch(SURL(), { method: 'POST', body: JSON.stringify(s) }).catch(() => {}); }, 250); }
  function salaNew() { SALA = (Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 5)).replace(/[^a-z0-9]/g, '').slice(0, 8).padEnd(6, '7'); try { localStorage.setItem(SK, SALA); } catch (e) {} return SALA; }
  async function salaInit() { if (!SALA) salaNew(); try { const r = await fetch(SURL(), { cache: 'no-store' }).then(r => r.json()); const cur = load(); if (!r.j || (cur.v || 0) > (r.j.v || 0)) { if (!cur.v) cur.v = 1; push(cur); } else if ((r.j.v || 0) > (cur.v || 0)) { try { localStorage.setItem(KEY, JSON.stringify(r.j)); } catch (e) {} } } catch (e) {} return SALA; }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.st) return s; } catch (e) {}
    return JSON.parse(JSON.stringify(DEF));
  }
  let bc = null; try { bc = new BroadcastChannel('pdlc'); } catch (e) {}
  function save(s) { s.v = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} if (bc) bc.postMessage({ k: 'live' }); push(s); }
  function reset() { try { localStorage.removeItem(KEY); localStorage.removeItem(EVK); } catch (e) {} if (bc) bc.postMessage({ k: 'live' }); if (SALA) { const d = JSON.parse(JSON.stringify(DEF)); d.v = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} push(d); } }
  function ev(type, data) {
    let a = []; try { a = JSON.parse(localStorage.getItem(EVK) || '[]'); } catch (e) {}
    const it = { ts: Date.now(), type, ...data, k: Math.random().toString(36).slice(2, 10) }; a.unshift(it); a = a.slice(0, 40);
    if (SALA) fetch(API + '/sala/ev?d=' + DEMO + '&s=' + SALA, { method: 'POST', body: JSON.stringify(it) }).catch(() => {});
    try { localStorage.setItem(EVK, JSON.stringify(a)); } catch (e) {}
    if (bc) bc.postMessage({ k: 'ev' });
  }
  function evs() { try { return JSON.parse(localStorage.getItem(EVK) || '[]'); } catch (e) { return []; } }
  function on(fn) {
    if (bc) bc.onmessage = m => fn(m.data && m.data.k);
    window.addEventListener('storage', e => { if (e.key === KEY) fn('live'); if (e.key === EVK) fn('ev'); });
    async function poll() {
      if (!SALA || document.hidden) return;
      try {
        const r = await fetch(SURL(), { cache: 'no-store' }).then(r => r.json());
        if (r.j && r.j.st && (r.j.v || 0) > (load().v || 0)) { try { localStorage.setItem(KEY, JSON.stringify(r.j)); } catch (e) {} fn('live'); }
        if (r.e && r.e.length) { const a = evs(); const id = x => x.k || (x.ts + x.type); const ks = new Set(a.map(id)); const add = r.e.filter(x => x && x.ts && !ks.has(id(x))); if (add.length) { const m = add.concat(a).sort((x, y) => y.ts - x.ts).slice(0, 40); try { localStorage.setItem(EVK, JSON.stringify(m)); } catch (e) {} fn('ev'); } }
      } catch (e) {}
    }
    setInterval(poll, 3000); poll(); document.addEventListener('visibilitychange', poll);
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
  return { sala: () => SALA, salaNew, salaInit, weather, CAT, POIS, NODES, EDGES, M_PER_UNIT, DEF, load, save, reset, ev, evs, on, FLAGS, LNAME, LANGS, lang, setLang, W: 1500, H: 907, START: 'entrada' };
})();
