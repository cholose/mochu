// Base de datos de lugares, traducciones y tips para Buenos Aires
const APP_DATA = {
  "config": {
    "agencyWhatsApp": "5491122334455",
    "driverWhatsApp": "5491199887766",
    "mpLink": "",
    "mpAlias": "10.cholo",
    "prexAlias": "10.choloprex",
    "bnaCbu": "0110625730062513301251",
    "paypalEmail": "cholose99@gmail.com",
    "paypalClientId": "BAA7I1S-ssMXKWMMtn-XUs1t8wUpglRrJQK3s6mgj4qGMHTxAkdFQ4ScVONPUbOY2p6M13h6V4ibjVySCg",
    "paypalLink": "https://www.paypal.com/paypalme/cholose99",
    "passPriceArs": 1000,
    "passPriceUsd": 10,
    "passDays": 21,
    "supportWhatsApp": "5491123140019"
  },
  "places": [
    {
      "id": "place_mx7ihxki",
      "category": "tango",
      "name": "Cátulo Tango",
      "neighborhood": "Tomás Manuel de Anchorena",
      "address": "Anchorena 647",
      "lat": -34.601804,
      "lng": -58.409449,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx7ihxki.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "es una reconocida casa de tango ubicada en el barrio del Abasto, Buenos Aires, que ofrece cenas y espectáculos en vivo en homenaje al poeta Cátulo Castillo.",
        "en": "es una reconocida casa de tango ubicada en el barrio del Abasto, Buenos Aires, que ofrece cenas y espectáculos en vivo en homenaje al poeta Cátulo Castillo.",
        "pt": "es una reconocida casa de tango ubicada en el barrio del Abasto, Buenos Aires, que ofrece cenas y espectáculos en vivo en homenaje al poeta Cátulo Castillo."
      }
    },
    {
      "id": "place_mx60r9l4",
      "category": "food",
      "name": "Pića",
      "neighborhood": "Palermo Pacífico",
      "address": "cerviño 3596",
      "lat": -34.580021,
      "lng": -58.40973,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx60r9l4.jpg",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Excelente lugar recomendado por la casa.",
        "en": "Excelente lugar recomendado por la casa.",
        "pt": "Excelente lugar recomendado por la casa."
      }
    },
    {
      "id": "place_mx58i0gi",
      "category": "other",
      "name": "Aeropuerto Internacional Ezeiza",
      "neighborhood": "Partido de Ezeiza",
      "address": "Aeropuerto Internacional Ezeiza",
      "lat": -34.81054,
      "lng": -58.543114,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx58i0gi.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El Partido de Ezeiza es un municipio de la zona sur del Gran Buenos Aires, conocido principalmente por albergar al Aeropuerto Internacional Ministro Pistarini (",
        "en": "El Partido de Ezeiza es un municipio de la zona sur del Gran Buenos Aires, conocido principalmente por albergar al Aeropuerto Internacional Ministro Pistarini (",
        "pt": "El Partido de Ezeiza es un municipio de la zona sur del Gran Buenos Aires, conocido principalmente por albergar al Aeropuerto Internacional Ministro Pistarini ("
      }
    },
    {
      "id": "place_mx585nfe",
      "category": "parks",
      "name": "Jardín Botánico",
      "neighborhood": "Barrio Norte",
      "address": "Av. Sta. Fe 4200",
      "lat": -34.581288,
      "lng": -58.421453,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx585nfe.jpg",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "es un espacio verde histórico y Monumento Histórico Nacional ubicado en el barrio de Palermo, Ciudad Autónoma de Buenos Aires, diseñado por el paisajista francés Carlos Thays e inaugurado en 1898.",
        "en": "es un espacio verde histórico y Monumento Histórico Nacional ubicado en el barrio de Palermo, Ciudad Autónoma de Buenos Aires, diseñado por el paisajista francés Carlos Thays e inaugurado en 1898.",
        "pt": "es un espacio verde histórico y Monumento Histórico Nacional ubicado en el barrio de Palermo, Ciudad Autónoma de Buenos Aires, diseñado por el paisajista francés Carlos Thays e inaugurado en 1898."
      }
    },
    {
      "id": "place_mx55itql",
      "category": "other",
      "name": "Planetario",
      "neighborhood": "Palermo",
      "address": "Planetario Galileo Galilei",
      "lat": -34.569649,
      "lng": -58.411721,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx55itql.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "es el principal centro de divulgación astronómica de la Ciudad Autónoma de Buenos Aires, ubicado en la intersección de las avenidas General Sarmiento y Belisario Roldán, dentro del Parque Tres de Febrero (Bosques de Palermo)",
        "en": "es el principal centro de divulgación astronómica de la Ciudad Autónoma de Buenos Aires, ubicado en la intersección de las avenidas General Sarmiento y Belisario Roldán, dentro del Parque Tres de Febrero (Bosques de Palermo)",
        "pt": "es el principal centro de divulgación astronómica de la Ciudad Autónoma de Buenos Aires, ubicado en la intersección de las avenidas General Sarmiento y Belisario Roldán, dentro del Parque Tres de Febrero (Bosques de Palermo)"
      }
    },
    {
      "id": "place_mx54f9xl",
      "category": "other",
      "name": "Barrio Chino de Buenos Aires",
      "neighborhood": "Arribeños",
      "address": "Arribeños 2164",
      "lat": -34.557507,
      "lng": -58.450661,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx54f9xl.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": ". Comenzó a formarse en la década de 1980 con la llegada de inmigrantes de Taiwán, seguidos por comunidades de China continental, Japón y Corea del Sur.",
        "en": ". Comenzó a formarse en la década de 1980 con la llegada de inmigrantes de Taiwán, seguidos por comunidades de China continental, Japón y Corea del Sur.",
        "pt": ". Comenzó a formarse en la década de 1980 con la llegada de inmigrantes de Taiwán, seguidos por comunidades de China continental, Japón y Corea del Sur."
      }
    },
    {
      "id": "place_mx53qfor",
      "category": "other",
      "name": "Estadio Monumental",
      "neighborhood": "Avenida Guillermo Udaondo",
      "address": "Estadio Monumental",
      "lat": -34.545293,
      "lng": -58.449739,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx53qfor.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Inaugurado el 26 de mayo de 1938, cuenta actualmente con un aforo de 85.018 espectadores tras las obras de modernización que eliminaron la antigua pista de atletismo para acercar las tribunas al campo de juego.",
        "en": "Inaugurado el 26 de mayo de 1938, cuenta actualmente con un aforo de 85.018 espectadores tras las obras de modernización que eliminaron la antigua pista de atletismo para acercar las tribunas al campo de juego.",
        "pt": "Inaugurado el 26 de mayo de 1938, cuenta actualmente con un aforo de 85.018 espectadores tras las obras de modernización que eliminaron la antigua pista de atletismo para acercar las tribunas al campo de juego."
      }
    },
    {
      "id": "place_mx53bc33",
      "category": "other",
      "name": "Aeroparque Internacional Jorge Newbery",
      "neighborhood": "Palermo",
      "address": "Aeroparque Internacional Jorge Newbery",
      "lat": -34.559436,
      "lng": -58.41463,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx53bc33.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "es el principal aeropuerto de vuelos nacionales y regionales de la Argentina, ubicado frente al Río de la Plata en el barrio de Palermo, dentro de la Ciudad Autónoma de Buenos Aires",
        "en": "es el principal aeropuerto de vuelos nacionales y regionales de la Argentina, ubicado frente al Río de la Plata en el barrio de Palermo, dentro de la Ciudad Autónoma de Buenos Aires",
        "pt": "es el principal aeropuerto de vuelos nacionales y regionales de la Argentina, ubicado frente al Río de la Plata en el barrio de Palermo, dentro de la Ciudad Autónoma de Buenos Aires"
      }
    },
    {
      "id": "place_mx530w7c",
      "category": "other",
      "name": "Obelisco",
      "neighborhood": "Monserrat",
      "address": "Obelisco",
      "lat": -34.603709,
      "lng": -58.38163,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx530w7c.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "monumento histórico más emblemático de la capital argentina, ubicado en la Plaza de la República (intersección de las avenidas Corrientes y 9 de Julio).",
        "en": "monumento histórico más emblemático de la capital argentina, ubicado en la Plaza de la República (intersección de las avenidas Corrientes y 9 de Julio).",
        "pt": "monumento histórico más emblemático de la capital argentina, ubicado en la Plaza de la República (intersección de las avenidas Corrientes y 9 de Julio)."
      }
    },
    {
      "id": "place_mx52o4v6",
      "category": "other",
      "name": "puerto madero",
      "neighborhood": "Buenos Aires",
      "address": "Puerto Madero",
      "lat": -34.610376,
      "lng": -58.362207,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mx52o4v6.jpg",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Puerto Madero es un área renovada cercana al muelle. Sus edificios reconvertidos de ladrillos rojos contienen restaurantes de carnes de lujo populares entre los turistas y los que están de almuerzo de negocio",
        "en": "Puerto Madero es un área renovada cercana al muelle. Sus edificios reconvertidos de ladrillos rojos contienen restaurantes de carnes de lujo populares entre los turistas y los que están de almuerzo de negocio",
        "pt": "Puerto Madero es un área renovada cercana al muelle. Sus edificios reconvertidos de ladrillos rojos contienen restaurantes de carnes de lujo populares entre los turistas y los que están de almuerzo de negocio"
      }
    },
    {
      "id": "place_mwuxkg11",
      "category": "food",
      "name": "Roux",
      "neighborhood": "2300",
      "address": "Peña 2300, C1126ABF",
      "lat": -34.59067,
      "lng": -58.397424,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mxb6ilu8.jpg",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Lugar elegante y acogedor, especializado en vinos y comida latina y mediterránea fusionada.",
        "en": "Lugar elegante y acogedor, especializado en vinos y comida latina y mediterránea fusionada.",
        "pt": "Lugar elegante y acogedor, especializado en vinos y comida latina y mediterránea fusionada."
      }
    },
    {
      "id": "place_mworlt8b",
      "category": "food",
      "name": "Tilo",
      "neighborhood": "aguero",
      "address": "aguero 2298",
      "lat": -34.586567,
      "lng": -58.400397,
      "price": "$$",
      "tag": "Recomendado por juan",
      "image": "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "para dos bueno (Recomendado por juan)",
        "en": "para dos bueno (Recomendado por juan)",
        "pt": "para dos bueno (Recomendado por juan)"
      }
    },
    {
      "id": "place_mworkbsq",
      "category": "food",
      "name": "VALeRIO",
      "neighborhood": "Microcentro",
      "address": "Esmeralda 501",
      "lat": -34.602295,
      "lng": -58.378072,
      "price": "$$",
      "tag": "Recomendado",
      "image": "img/place_mworkbsq.jpg",
      "menu_url": "https://tilo-restocafe.github.io/cartaaguero/",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "tradicional cafetería, confitería y restaurante porteño fundada en 1976, ubicada en el microcentro de la Ciudad Autónoma de Buenos Aires.",
        "en": "tradicional cafetería, confitería y restaurante porteño fundada en 1976, ubicada en el microcentro de la Ciudad Autónoma de Buenos Aires.",
        "pt": "tradicional cafetería, confitería y restaurante porteño fundada en 1976, ubicada en el microcentro de la Ciudad Autónoma de Buenos Aires."
      }
    },
    {
      "id": "p1",
      "category": "food",
      "name": "Parrilla Don Julio",
      "neighborhood": "Palermo",
      "address": "",
      "lat": -34.5878,
      "lng": -58.4239,
      "price": "$$",
      "tag": "Top Mundial",
      "image": "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Considerada una de las mejores del mundo. Ojo: reservar con semanas de anticipación o ir a las 11:30 hs a hacer fila para el almuerzo.",
        "en": "Ranked among the world's best steakhouses. Tip: book weeks in advance or show up at 11:30 AM to wait for lunch walk-ins.",
        "pt": "Uma das melhores churrascarias do mundo. Dica: reserve com semanas de antecedência ou chegue às 11h30 para tentar vaga no almoço."
      }
    },
    {
      "id": "p2",
      "category": "food",
      "name": "Parrilla Peña",
      "neighborhood": "Tribunales / Centro",
      "address": "",
      "lat": -34.6033,
      "lng": -58.3905,
      "price": "$",
      "tag": "Bodegón Auténtico",
      "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Carne tierna y ambiente 100% porteño sin precios inflados para turistas. Te reciben con una empanada frita de cortesía.",
        "en": "Tender meat, true local atmosphere without tourist-trap prices. They welcome you with a complimentary fried empanada.",
        "pt": "Carne macia e ambiente autêntico portenho com preços justos. Recebem você com uma empanada frita de cortesia."
      }
    },
    {
      "id": "p3",
      "category": "pizzeria",
      "name": "Pizzería Güerrin",
      "neighborhood": "Calle Corrientes",
      "address": "",
      "lat": -34.6041,
      "lng": -58.3862,
      "price": "$",
      "tag": "Clásico Porteño",
      "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "La pizza al molde más famosa desde 1932. Pedí muzza al corte en el mostrador parado o sentate al fondo.",
        "en": "The most famous thick-crust pizza in town since 1932. Eat a slice standing at the counter or take a table in the back.",
        "pt": "A pizza mais famosa da cidade desde 1932. Peça uma fatia de mussarela no balcão em pé ou sente-se nos fundos."
      }
    },
    {
      "id": "t1",
      "category": "tango",
      "name": "Madero Tango",
      "neighborhood": "Puerto Madero",
      "address": "Madero Tango",
      "lat": -34.623701,
      "lng": -58.3638,
      "price": "$$",
      "tag": "Cena Show + Vista al Río",
      "image": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Show moderno con vista panorámica a los diques de Puerto Madero. Ideal parejas y familias. Incluye traslado.",
        "en": "Show moderno con vista panorámica a los diques de Puerto Madero. Ideal parejas y familias. Incluye traslado.",
        "pt": "Show moderno con vista panorámica a los diques de Puerto Madero. Ideal parejas y familias. Incluye traslado."
      }
    },
    {
      "id": "t2",
      "category": "tango",
      "name": "El Querandí",
      "neighborhood": "San Telmo",
      "address": "Perú 322, C1067AAH Cdad. Autónoma de Buenos Aires",
      "lat": -34.611595,
      "lng": -58.374607,
      "price": "$$",
      "tag": "Histórico e Íntimo",
      "image": "img/t2.jpg",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Una casona colonial de 1920 en San Telmo. Show tradicional e intimista que recorre la historia del tango década a década.",
        "en": "Una casona colonial de 1920 en San Telmo. Show tradicional e intimista que recorre la historia del tango década a década.",
        "pt": "Una casona colonial de 1920 en San Telmo. Show tradicional e intimista que recorre la historia del tango década a década."
      }
    },
    {
      "id": "s1",
      "category": "shopping",
      "name": "Galerías Pacífico",
      "neighborhood": "Microcentro / Florida",
      "address": "",
      "lat": -34.5997,
      "lng": -58.3748,
      "price": "$$",
      "tag": "Monumento Histórico",
      "image": "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Cúpula pintada por grandes artistas argentinos. Marcas internacionales y locales. Ojo con carteristas sobre calle Florida.",
        "en": "Stunning hand-painted ceiling dome. Top brands and leather shops. Keep an eye on personal belongings on Florida St.",
        "pt": "Cúpula espetacular pintada por mestres argentinos. Lojas de couro e marcas de ponta. Fique atento na rua Florida."
      }
    },
    {
      "id": "s2",
      "category": "shopping",
      "name": "Alto Palermo Shopping",
      "neighborhood": "Palermo",
      "address": "",
      "lat": -34.588,
      "lng": -58.4106,
      "price": "$",
      "tag": "Moda & Compras",
      "image": "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El shopping preferido de los locales para ropa y tecnología. Zona muy segura para caminar y tomar un café.",
        "en": "The locals' favorite mall for clothing and tech. Very safe area with plenty of outdoor cafes nearby.",
        "pt": "O shopping preferido dos locais para roupas e tecnologia. Bairro muito seguro para caminhar e tomar café."
      }
    },
    {
      "id": "s3",
      "category": "shopping",
      "name": "Unicenter Shopping",
      "neighborhood": "Zona Norte (Martínez)",
      "address": "",
      "lat": -34.5085,
      "lng": -58.5235,
      "price": "$",
      "tag": "El más grande de BsAs",
      "image": "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El centro comercial más grande de la provincia. Ideal si querés pasar un día entero de compras sin gente apretada.",
        "en": "The largest mall in greater Buenos Aires. Huge food court, hundreds of stores, perfect for a full shopping afternoon.",
        "pt": "O maior shopping da região metropolitana. Centenas de lojas, praça de alimentação gigante e muito espaço."
      }
    },
    {
      "id": "s4",
      "category": "shopping",
      "name": "Recoleta & Cementerio",
      "neighborhood": "Recoleta",
      "address": "",
      "lat": -34.5874,
      "lng": -58.3929,
      "price": "$",
      "tag": "Cultura & Arquitectura",
      "image": "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Paseo arquitectónico imperdible. Mausoleo de Eva Perón. Los fines de semana hay feria artesanal en Plaza Francia.",
        "en": "World-class cemetery and French architecture. Eva Peron's tomb. Great weekend artisan craft fair in Plaza Francia.",
        "pt": "Passeio imperdível de arquitetura estilo parisiense. Túmulo de Eva Perón e feira de artesanato na Plaza Francia aos fins de semana."
      }
    },
    {
      "id": "c1",
      "category": "cafes",
      "name": "Café Tortoni",
      "neighborhood": "Montserrat / Centro",
      "address": "",
      "lat": -34.6085,
      "lng": -58.3792,
      "price": "$",
      "tag": "Café Histórico 1858 (Bajo Techo)",
      "image": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El café más antiguo y legendario de Buenos Aires (fundado en 1858). Chocolate con churros caliente imperdible, ideal para un día de lluvia o tarde fresca.",
        "en": "El café más antiguo y legendario de Buenos Aires (fundado en 1858). Chocolate con churros caliente imperdible, ideal para un día de lluvia o tarde fresca.",
        "pt": "El café más antiguo y legendario de Buenos Aires (fundado en 1858). Chocolate con churros caliente imperdible, ideal para un día de lluvia o tarde fresca."
      }
    },
    {
      "id": "c2",
      "category": "culture",
      "name": "El Ateneo Grand Splendid",
      "neighborhood": "Recoleta",
      "address": "",
      "lat": -34.596,
      "lng": -58.3942,
      "price": "$",
      "tag": "Librería Teatro (Bajo Techo)",
      "image": "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Elegida entre las librerías más hermosas del mundo dentro de un teatro de 1919. El café está sobre el escenario original. Plan bajo techo perfecto.",
        "en": "Ranked among the world's most beautiful bookstores, set in a 1919 theater. Coffee on the stage. Perfect rainy day plan.",
        "pt": "Considerada uma das livrarias mais lindas do mundo em um antigo teatro. Café no palco principal. Plano perfeito para dia de chuva."
      }
    },
    {
      "id": "f1",
      "category": "shopping",
      "name": "Feria de San Telmo",
      "neighborhood": "San Telmo",
      "address": "",
      "lat": -34.618,
      "lng": -58.3715,
      "price": "$",
      "tag": "Feria Domingos (Al Aire Libre)",
      "image": "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Todos los domingos de 10 a 18 hs. 12 cuadras peatonales de antigüedades, orquestas de tango callejero y recuerdos.",
        "en": "Every Sunday from 10 AM to 6 PM. 12 pedestrian blocks with antiques, street tango dancers and artisans.",
        "pt": "Todos os domingos das 10h às 18h. 12 quadras de rua de pedestres com antiguidades, dançarinos de tango na rua e artesanato."
      }
    },
    {
      "id": "f2",
      "category": "food",
      "name": "Feria de Mataderos",
      "neighborhood": "Mataderos",
      "address": "",
      "lat": -34.6608,
      "lng": -58.5028,
      "price": "$",
      "tag": "Gauchos & Asado (Domingos)",
      "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Domingos de tradición criolla. Jineteadas, asado al asador, empanadas y peñas folclóricas. Experiencia 100% auténtica.",
        "en": "Sundays of Argentine gaucho tradition. Open-fire barbecue, folklore dances and crafts. 100% authentic cultural immersion.",
        "pt": "Domingos de tradição gaúcha argentina. Churrasco no fogo de chão, danças folclóricas e comida típica autêntica."
      }
    },
    {
      "id": "cult_planetario",
      "category": "culture",
      "name": "Planetario Galileo Galilei",
      "neighborhood": "Palermo (Bosques)",
      "address": "Av. Sarmiento y Belisario Roldán",
      "lat": -34.5697,
      "lng": -58.4116,
      "price": "$",
      "tag": "Imperdible / Show Domo",
      "image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Ícono arquitectónico en los Bosques de Palermo. De noche se ilumina con colores y los fines de semana hay shows astronómicos en su domo 360°.",
        "en": "Architectural icon in the Palermo Woods. Illuminated with vibrant lights at night, featuring immersive 360° dome astronomy shows on weekends.",
        "pt": "Ícone arquitetônico nos Bosques de Palermo. À noite se ilumina com cores e nos fins de semana oferece shows astronômicos em sua cúpula 360°."
      }
    },
    {
      "id": "cult_malba",
      "category": "culture",
      "name": "MALBA - Museo de Arte Latinoamericano",
      "neighborhood": "Palermo Chico",
      "address": "Av. Figueroa Alcorta 3415",
      "lat": -34.5771,
      "lng": -58.4032,
      "price": "$$",
      "tag": "Frida Kahlo & Arte Moderno",
      "image": "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El museo de arte contemporáneo más importante de la ciudad. Obras maestras de Frida Kahlo, Diego Rivera y Tarsila do Amaral. Miércoles entrada con 50% de descuento.",
        "en": "The most important contemporary art museum in the city. Masterpieces by Frida Kahlo, Diego Rivera, and Tarsila do Amaral. 50% off admission on Wednesdays.",
        "pt": "O museu de arte contemporânea mais importante da cidade. Obras-primas de Frida Kahlo, Diego Rivera e Tarsila do Amaral. Às quartas-feiras tem 50% de desconto."
      }
    },
    {
      "id": "cult_mnba",
      "category": "culture",
      "name": "Museo Nacional de Bellas Artes (MNBA)",
      "neighborhood": "Recoleta",
      "address": "Av. del Libertador 1473",
      "lat": -34.5839,
      "lng": -58.393,
      "price": "Gratis",
      "tag": "Entrada Libre / Clásico",
      "image": "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Una de las mayores colecciones de arte público de América Latina (Goya, Van Gogh, Monet, Rodin y maestros argentinos). Entrada libre y gratuita.",
        "en": "One of Latin America's largest public art collections (Goya, Van Gogh, Monet, Rodin, and Argentine masters). Free admission for all visitors.",
        "pt": "Uma das maiores coleções de arte pública da América Latina (Goya, Van Gogh, Monet, Rodin e mestres argentinos). Entrada livre e gratuita."
      }
    },
    {
      "id": "cult_teatro_colon",
      "category": "culture",
      "name": "Teatro Colón",
      "neighborhood": "San Nicolás / Centro",
      "address": "Cerrito 628",
      "lat": -34.6011,
      "lng": -58.3831,
      "price": "$$$",
      "tag": "Acústica Top Mundial",
      "image": "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Entre los 5 mejores teatros de ópera del mundo por su acústica perfecta. Hacé la visita guiada diaria para conocer la Sala Principal y el Salón Dorado.",
        "en": "Ranked among the world's top 5 opera houses for its acoustics. Take the daily guided tour to marvel at the Main Auditorium and the Golden Hall.",
        "pt": "Entre os 5 melhores teatros de ópera do mundo por sua acústica perfeita. Faça a visita guiada diária para conhecer a Sala Principal e o Salão Dourado."
      }
    },
    {
      "id": "pizz_el_cuartito",
      "category": "pizzeria",
      "name": "Pizzería El Cuartito",
      "neighborhood": "Tribunales / Centro",
      "address": "Talcahuano 937",
      "lat": -34.5997,
      "lng": -58.3872,
      "price": "$",
      "tag": "Fugazzeta Rellena Mítica",
      "image": "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Fundada en 1934, llena de camisetas de fútbol y fotos históricas autografiadas. Pedite una porción de fugazzeta rellena bien caliente.",
        "en": "Founded in 1934, covered with vintage football jerseys and boxing memorabilia. Their stuffed onion-cheese 'fugazzeta' is legendary.",
        "pt": "Fundada em 1934, repleta de camisas de futebol e fotos históricas autografadas. Peça a clássica fatia de 'fugazzeta rellena' bem quentinha."
      }
    },
    {
      "id": "post_cadore",
      "category": "dessert",
      "name": "Heladería Cadore",
      "neighborhood": "Calle Corrientes / Centro",
      "address": "Av. Corrientes 1612",
      "lat": -34.6046,
      "lng": -58.3897,
      "price": "$",
      "tag": "Top Mundial Dulce de Leche",
      "image": "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Elegida entre las 10 mejores heladerías del planeta por National Geographic. El helado de Dulce de Leche tradicional se elabora con cocción artesanal de 14 horas.",
        "en": "Ranked among the world's top 10 ice cream parlors by National Geographic. Their traditional Dulce de Leche takes 14 hours of slow artisanal cooking.",
        "pt": "Eleita entre as 10 melhores sorveterias do planeta pela National Geographic. O sorvete de Doce de Leite tradicional é cozido artesanalmente por 14 horas."
      }
    },
    {
      "id": "bar_floreria_atlantico",
      "category": "bars",
      "name": "Florería Atlántico",
      "neighborhood": "Retiro",
      "address": "Arroyo 872",
      "lat": -34.5913,
      "lng": -58.3792,
      "price": "$$$",
      "tag": "Speakeasy #1 Secreto",
      "image": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Entrás por una florería real sobre calle Arroyo y bajás por la puerta de una heladera industrial hacia un bar oculto subterráneo inspirado en los inmigrantes.",
        "en": "Enter through a real flower shop on Arroyo St, walk through a walk-in cooler door into an underground cocktail haven inspired by immigrant history.",
        "pt": "Você entra por uma floricultura real na rua Arroyo e desce pela porta de uma geladeira frigorífica até um bar secreto subterrâneo premiado mundialmente."
      }
    },
    {
      "id": "cafe_la_ideal",
      "category": "cafes",
      "name": "Confitería La Ideal",
      "neighborhood": "Microcentro",
      "address": "Suipacha 384",
      "lat": -34.6039,
      "lng": -58.3797,
      "price": "$$",
      "tag": "Patrimonio Restaurado 1912",
      "image": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Joya de la Belle Époque porteña inaugurada en 1912 y restaurada a nuevo con vitrales franceses, mármoles y una pastelería de primer nivel.",
        "en": "Belle Époque architectural masterpiece founded in 1912, newly restored with French stained glass, marble columns, and top-tier pastries.",
        "pt": "Obra-prima da Belle Époque portenha inaugurada em 1912 e restaurada com vitrais franceses, mármores e confeitaria de primeiro nível."
      }
    },
    {
      "id": "cult_caminito",
      "category": "culture",
      "name": "Caminito & La Boca",
      "neighborhood": "La Boca",
      "address": "Vallejo y Magallanes, La Boca",
      "lat": -34.6394,
      "lng": -58.3629,
      "price": "$",
      "tag": "Ícono Mundial / Tango & Colores",
      "image": "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "El rincón más colorido y fotografiado de Buenos Aires. Caminá por los adoquines, escuchá tango en vivo en la calle y visitá los conventillos históricos. Tip de mozo: visitarlo de día entre las 10 y 17 hs.",
        "en": "The most colourful and famous outdoor museum in Buenos Aires. Cobblestone walkways, open-air tango dancers and historic conventillos. Waiter tip: visit during daytime between 10 AM and 5 PM.",
        "pt": "O museu a céu aberto mais colorido e famoso de Buenos Aires. Dançarinos de tango nas calçadas e cortiços históricos. Dica do garçom: visite durante o dia entre 10h e 17h."
      }
    },
    {
      "id": "cult_jardin_japones",
      "category": "parks",
      "name": "Jardín Japonés",
      "neighborhood": "Palermo",
      "address": "Av. Casares 2966, Palermo",
      "lat": -34.5753,
      "lng": -58.4069,
      "price": "$",
      "tag": "Naturaleza & Relax",
      "image": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Un oasis de paz en medio de la ciudad con puentes rojos tradicionales, peces carpa koi, bonsáis y casa de té tradicional. Ideal para pasear una tarde soleada.",
        "en": "A peaceful oasis in the city with traditional red arched bridges, koi fish ponds, bonsai trees and authentic Japanese tea house.",
        "pt": "Um oásis de tranquilidade com pontes vermelhas tradicionais, lago com carpas koi, bonsais e casa de chá japonesa autêntica."
      }
    },
    {
      "id": "cult_plaza_de_mayo",
      "category": "culture",
      "name": "Plaza de Mayo & Casa Rosada",
      "neighborhood": "Montserrat / Centro",
      "address": "Balcarce 50, Plaza de Mayo",
      "lat": -34.6083,
      "lng": -58.3712,
      "price": "$",
      "tag": "Historia Nacional / Visita Obligada",
      "image": "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "El epicentro histórico de la República Argentina. Rodeada por la Casa de Gobierno (Casa Rosada), el Cabildo Histórico y la Catedral Metropolitana donde predicaba el Papa Francisco.",
        "en": "The political and historical heart of Argentina, surrounded by the Pink Presidential Palace (Casa Rosada), the historic Cabildo and the Metropolitan Cathedral where Pope Francis preached.",
        "pt": "O coração histórico e político da Argentina. Cercada pela Casa Rosada, o Cabildo Histórico e a Catedral Metropolitana onde o Papa Francisco pregava."
      }
    },
    {
      "id": "shop_puente_mujer",
      "category": "shopping",
      "name": "Puente de la Mujer",
      "neighborhood": "Puerto Madero",
      "address": "Dique 3, Puerto Madero",
      "lat": -34.6079,
      "lng": -58.3644,
      "price": "$",
      "tag": "Paseo Costero / Arquitectura",
      "image": "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Obra maestra del arquitecto Santiago Calatrava que representa una pareja bailando tango sobre el dique. Ideal para caminar al atardecer, cenar con vista al río y tomar fotos inolvidables.",
        "en": "Iconic footbridge by Santiago Calatrava depicting a couple dancing tango. Perfect for sunset strolls along the docks with fine dining restaurants.",
        "pt": "Famosa ponte giratória de Santiago Calatrava que representa um casal dançando tango. Perfeita para passear ao pôr do sol e jantar nos diques."
      }
    },
    {
      "id": "food_la_cabrera",
      "category": "food",
      "name": "Parrilla La Cabrera",
      "neighborhood": "Palermo Soho",
      "address": "José A. Cabrera 5099, Palermo Soho",
      "lat": -34.5898,
      "lng": -58.4284,
      "price": "$$$",
      "tag": "Cortes Premium & Cazuelitas",
      "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Famosa por sus carnes maduradas y la infinidad de cazuelitas gourmet de guarnición que acompañan cada plato. Tip de mozo: pedí el Ojo de Bife con loly pop de postre gratis.",
        "en": "Famous for dry-aged steaks and dozens of miniature side dishes that accompany every cut. Waiter tip: order the Ribeye (Ojo de Bife) and enjoy complimentary dessert.",
        "pt": "Famosa pelos bifes maturados e pelas dezenas de molhos e guarnições gourmet que acompanham cada prato. Dica: peça o Ojo de Bife."
      }
    },
    {
      "id": "cafe_las_violetas",
      "category": "cafes",
      "name": "Café Las Violetas",
      "neighborhood": "Almagro",
      "address": "Av. Rivadavia 3899 (esq. Medrano), Almagro",
      "lat": -34.6139,
      "lng": -58.4234,
      "price": "$$",
      "tag": "Café Notable 1884 / Vitrales",
      "image": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Monumento histórico fundado en 1884 con vitrales franceses imponentes y pisos de mármol italiano. Su merienda completa imperial de té con tortas y sándwiches es legendaria.",
        "en": "Historic monument founded in 1884 with stunning French stained glass and Italian marble. Legendary for its traditional imperial afternoon tea and artisan pastries.",
        "pt": "Monumento histórico de 1884 com vitrais franceses deslumbrantes e mármores italianos. O chá da tarde imperial com bolos e doces artesanais é lendário."
      }
    },
    {
      "id": "cult_rosedal",
      "category": "parks",
      "name": "Paseo El Rosedal",
      "neighborhood": "Palermo (Bosques)",
      "address": "Av. Infanta Isabel, Parque 3 de Febrero",
      "lat": -34.5714,
      "lng": -58.4181,
      "price": "$",
      "tag": "Jardín Histórico / Aire Libre",
      "image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Colección botánica con más de 18.000 rosales, un puente griego blanco, lago con botes a pedal y anfiteatro. Ideal para caminar, sacar fotos o hacer un picnic.",
        "en": "Magnificent botanical rose garden with over 18,000 rose bushes, a picturesque white Greek bridge, paddle boats on the lake and poets' garden.",
        "pt": "Jardim botânico histórico com mais de 18.000 roseiras, ponte branca estilo grego, lago com pedalinhos e anfiteatro ao ar livre."
      }
    },
    {
      "id": "dessert_rapanui",
      "category": "dessert",
      "name": "Rapanui - Chocolates & Helados",
      "neighborhood": "Recoleta",
      "address": "Uruguay 1205 (esq. Arenales), Recoleta",
      "lat": -34.5936,
      "lng": -58.3908,
      "price": "$$",
      "tag": "Franui Original & Chocolatería",
      "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "La cuna original del Franui (frambuesas frescas bañadas en doble chocolate con leche y blanco). Tienen helados artesanales de la Patagonia y chocolatería increíble.",
        "en": "The birthplace of Franui (fresh frozen Patagonian raspberries coated in double milk and white chocolate). Superb artisan ice cream and chocolate boutique.",
        "pt": "O berço original das Franui (framboesas frescas cobertas de chocolate ao leite e branco). Sorvetes artesanais patagônicos e cafeteria imperdível."
      }
    },
    {
      "id": "teatro_gran_rex",
      "category": "culture",
      "name": "Teatro Gran Rex",
      "neighborhood": "Calle Corrientes / Centro",
      "address": "Av. Corrientes 857",
      "lat": -34.6033,
      "lng": -58.3789,
      "price": "$$",
      "tag": "Teatro Emblemático / Conciertos",
      "image": "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El templo de los espectáculos más grandes de la mítica Calle Corrientes. Sala art déco monumental inaugurada en 1937, con acústica impecable y cartelera internacional.",
        "en": "Iconic Art Deco theater on Corrientes Avenue opened in 1937, hosting world-class concerts, Broadway musicals and major entertainment events.",
        "pt": "Templo dos grandes espetáculos na emblemática Avenida Corrientes. Sala art déco inaugurada em 1937 com acústica impecável e shows internacionais."
      }
    },
    {
      "id": "teatro_san_martin",
      "category": "culture",
      "name": "Teatro San Martín",
      "neighborhood": "Calle Corrientes / Tribunales",
      "address": "Av. Corrientes 1530",
      "lat": -34.6047,
      "lng": -58.3889,
      "price": "$",
      "tag": "Polo Cultural / Danza & Cine",
      "image": "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El mayor complejo teatral público de la ciudad. Cuenta con tres salas teatrales, cineclub de culto (Sala Lugones) y talleres de títeres y danza contemporánea a precios muy accesibles.",
        "en": "Buenos Aires' premier public theatre complex with 3 performing stages, renowned film archives, contemporary ballet and accessible ticket pricing.",
        "pt": "O maior complexo teatral público da cidade. Três grandes palcos, cinemateca cult, dança contemporânea e ingressos muito acessíveis."
      }
    },
    {
      "id": "food_cabana_las_lilas",
      "category": "food",
      "name": "Cabaña Las Lilas",
      "neighborhood": "Puerto Madero",
      "address": "Av. Alicia Moreau de Justo 516 (Dique 3)",
      "lat": -34.6046,
      "lng": -58.3653,
      "price": "$$$",
      "tag": "Parrilla de Lujo / Vista al Río",
      "image": "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "La parrilla más prestigiosa de Puerto Madero, con carnes de campo propio seleccionadas. Su mesa de panes caseros, quesos y copas de bienvenida es de nivel mundial.",
        "en": "Puerto Madero's most exclusive riverside steakhouse, serving prime Argentine Angus & Hereford beef with an extraordinary bread buffet and award-winning wine cellar.",
        "pt": "A churrascaria mais sofisticada de Puerto Madero, carnes nobres de fazenda própria com mesa de pães e queijos artesanais de cortesia."
      }
    },
    {
      "id": "cult_fragata_sarmiento",
      "category": "culture",
      "name": "Buque Museo Fragata Sarmiento",
      "neighborhood": "Puerto Madero",
      "address": "Dique 3, Puerto Madero",
      "lat": -34.6063,
      "lng": -58.3659,
      "price": "$",
      "tag": "Museo Flotante Histórico",
      "image": "https://images.unsplash.com/photo-1509233725247-49e657c54213?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Histórico buque escuela que dio la vuelta al mundo decenas de veces. Podés subir a bordo, recorrer la sala de máquinas, el timón original y camarotes del siglo XIX.",
        "en": "Historic 1897 naval training ship that circumnavigated the globe. Visitors can board and explore the engine rooms, original helm and authentic captain quarters.",
        "pt": "Navio-escola histórico de 1897 que deu a volta ao mundo dezenas de vezes. É possível subir a bordo e visitar os aposentos e salas de comando originais."
      }
    },
    {
      "id": "bar_crystal_madero",
      "category": "bars",
      "name": "Crystal Bar - Alvear Icon",
      "neighborhood": "Puerto Madero",
      "address": "Aimé Painé 1130 (Piso 32)",
      "lat": -34.6133,
      "lng": -58.3589,
      "price": "$$$",
      "tag": "Rooftop Piso 32 / Vista 360°",
      "image": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El bar más alto de Buenos Aires en el piso 32 del hotel Alvear Icon. Vista panorámica alucinante de los rascacielos y del Río de la Plata. Tip: llegar antes del atardecer.",
        "en": "The highest rooftop bar in Buenos Aires on the 32nd floor of Alvear Icon. Stunning 360-degree sunset views of the skyline and river. Signature cocktails.",
        "pt": "O bar mais alto da cidade no 32º andar do hotel Alvear Icon. Vista panorâmica espetacular de 360 graus do skyline e do Rio da Prata. Drinques autorais."
      }
    },
    {
      "id": "food_la_brigada",
      "category": "food",
      "name": "Parrilla La Brigada",
      "neighborhood": "San Telmo",
      "address": "Estados Unidos 465, San Telmo",
      "lat": -34.6186,
      "lng": -58.3718,
      "price": "$$$",
      "tag": "Carne que se corta con cuchara",
      "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Célebre por cortar el bife con cuchara frente a tu mesa para demostrar su terneza. Ambientada como museo del fútbol con camisetas firmadas por Messi, Maradona y Pelé.",
        "en": "Legendary San Telmo steakhouse where waiters cut your steak with a spoon to prove how tender it is. Packed with signed football memorabilia from Maradona and Messi.",
        "pt": "Famosa pelo garçom cortar a carne com uma colher para mostrar a maciez. Paredes repletas de camisas históricas autografadas por Messi e Maradona."
      }
    },
    {
      "id": "food_pobre_luis",
      "category": "food",
      "name": "Parrilla El Pobre Luis",
      "neighborhood": "Belgrano / Barrio Chino",
      "address": "Arribeños 2393, Belgrano",
      "lat": -34.5552,
      "lng": -58.4503,
      "price": "$$",
      "tag": "Pamplonas & Parrilla Auténtica",
      "image": "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El templo de las 'pamplonas' (rollos de lomo, cerdo o pollo rellenos de queso y pimientos a la parrilla). Ambiente futbolero clásico y de los mejores vacíos de la ciudad.",
        "en": "Famous for authentic 'pamplonas' (tender rolled meat filled with cheese, peppers and bacon grilled to perfection). A beloved local gem in Belgrano.",
        "pt": "Famosa pelas 'pamplonas' artesanais recheadas com queijo e bacon na brasa. Uma das churrasqueiras mais tradicionais e autênticas de Belgrano."
      }
    },
    {
      "id": "food_happening_costanera",
      "category": "food",
      "name": "Happening Costanera Norte",
      "neighborhood": "Costanera Norte",
      "address": "Av. Costanera Rafael Obligado 3100",
      "lat": -34.5519,
      "lng": -58.4283,
      "price": "$$$",
      "tag": "Parrilla Clásica Frente al Río",
      "image": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Un clásico indiscutido sobre la ribera del Río de la Plata desde 1965. Salón elegante, cortes de novillo premium, pescados frescos y postres como el panqueque de manzana flambeado.",
        "en": "Iconic riverfront dining since 1965 along the Costanera promenade. Premium beef, grilled river fish, extensive Argentine wines and panoramic water views.",
        "pt": "Clássico gastronômico à beira do Rio da Prata desde 1965. Salão elegante com carnes nobres, peixes grelhados e o famoso crepe de maçã flambado."
      }
    },
    {
      "id": "cult_parque_memoria",
      "category": "parks",
      "name": "Parque de la Memoria",
      "neighborhood": "Costanera Norte",
      "address": "Av. Costanera Rafael Obligado 6745",
      "lat": -34.5422,
      "lng": -58.4419,
      "price": "$",
      "tag": "Monumento & Arte Costero",
      "image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "Parque escultórico de 14 hectáreas junto al Río de la Plata. Impresionante monumento arquitectónico y obras de arte al aire libre con vista al horizonte y brisa de río.",
        "en": "14-hectare riverside sculpture park and historical monument right on the Rio de la Plata shoreline, combining powerful modern art with open coastal vistas.",
        "pt": "Parque de esculturas de 14 hectares à beira do Rio da Prata. Monumento arquitetônico com obras de arte contemporâneas e brisa do rio."
      }
    },
    {
      "id": "food_carritos_costanera",
      "category": "food",
      "name": "Carritos de Costanera Norte",
      "neighborhood": "Costanera Norte",
      "address": "Av. Costanera Rafael Obligado (frente a Aeroparque)",
      "lat": -34.5614,
      "lng": -58.4069,
      "price": "$",
      "tag": "Bondiola & Choripán al Paso",
      "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "La auténtica experiencia callejera porteña: pedir un sándwich caliente de bondiola completa o choripán con chimichurri y salsa criolla viendo aterrizar los aviones sobre el río.",
        "en": "True Buenos Aires street food culture: grab a grilled pork shoulder sandwich (bondiola) or choripan loaded with chimichurri while watching airplanes take off over the river.",
        "pt": "A autêntica comida de rua portenha: sanduíche de bondiola grelhada ou choripán com chimichurri artesanal vendo os aviões pousarem no Aeroparque."
      }
    },
    {
      "id": "cult_bombonera",
      "category": "culture",
      "name": "Estadio La Bombonera & Museo de Boca",
      "neighborhood": "La Boca",
      "address": "Brandsen 805, La Boca",
      "lat": -34.6356,
      "lng": -58.3648,
      "price": "$$",
      "tag": "Pasión del Fútbol / Visita Mundial",
      "image": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "El estadio de fútbol más mítico del mundo. Conocé el Museo de la Pasión Boquense, trofeos de Copa Libertadores, vestuarios y parate al borde del campo de juego.",
        "en": "One of football's greatest cathedrals. Tour the interactive club museum, trophy rooms, and stand pitchside in the stadium celebrated by Diego Maradona.",
        "pt": "O mítico estádio do Boca Juniors. Visite o Museu da Paixão Boquense, taças da Libertadores e sinta a energia do gramado onde brilhou Maradona."
      }
    },
    {
      "id": "cult_palacio_barolo",
      "category": "culture",
      "name": "Palacio Barolo",
      "neighborhood": "Montserrat / Av. de Mayo",
      "address": "Av. de Mayo 1370",
      "lat": -34.6094,
      "lng": -58.3853,
      "price": "$$",
      "tag": "Faro Panorámico & Divina Comedia",
      "image": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "Joya arquitectónica de 1923 inspirada en la Divina Comedia de Dante. Sus visitas nocturnas suben al faro giratorio en la cúpula con copa de vino y la vista más hermosa de la ciudad.",
        "en": "Stunning 1923 skyscraper inspired by Dante's Divine Comedy. Take the guided sunset or night tour up to the functioning lighthouse with 360-degree city views and wine.",
        "pt": "Edifício histórico de 1923 inspirado na Divina Comédia de Dante. As visitas guiadas levam até o farol no topo para admirar o pôr do sol com taça de vinho."
      }
    },
    {
      "id": "hosp_fernandez",
      "category": "hospital",
      "name": "Hospital Fernández (Guardia 24hs)",
      "neighborhood": "Palermo",
      "address": "Av. Cerviño 3356, Palermo",
      "lat": -34.5818,
      "lng": -58.4068,
      "price": "Gratis (Público)",
      "tag": "Guardia 24hs • Público",
      "image": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Hospital público de referencia en Palermo con guardia médica 24hs gratuita para turistas (llevar pasaporte o DNI). Emergencias / Ambulancia SAME: llamar gratis al 107.",
        "en": "🏥 Major public hospital in Palermo with free 24/7 ER care for tourists (bring passport/ID). Free city ambulance (SAME): dial 107.",
        "pt": "🏥 Hospital público de referência em Palermo com pronto-socorro 24h gratuito para turistas (levar passaporte/RG). Ambulância SAME: ligue 107."
      }
    },
    {
      "id": "hosp_aleman",
      "category": "hospital",
      "name": "Hospital Alemán (Guardia 24hs)",
      "neighborhood": "Recoleta",
      "address": "Av. Pueyrredón 1640, Recoleta",
      "lat": -34.592,
      "lng": -58.4023,
      "price": "Seguro / Privado",
      "tag": "Guardia 24hs • Bilingüe",
      "image": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Hospital privado de altísimo nivel en Recoleta. Guardia 24hs con atención rápida, personal bilingüe (español, inglés, alemán) y convenios con seguros de viaje internacionales.",
        "en": "🏥 Top-tier private hospital in Recoleta. Fast 24/7 ER with English/German/Spanish staff. Works with international travel insurance (bring policy + passport).",
        "pt": "🏥 Hospital privado de excelência em Recoleta. Pronto-socorro 24h ágil com atendimento bilíngue e convênios com seguros de viagem internacionais."
      }
    },
    {
      "id": "hosp_italiano",
      "category": "hospital",
      "name": "Hospital Italiano (Guardia 24hs)",
      "neighborhood": "Almagro",
      "address": "Tte. Gral. J. D. Perón 4190, Almagro",
      "lat": -34.6063,
      "lng": -58.4258,
      "price": "Seguro / Privado",
      "tag": "Guardia 24hs • Alta Complejidad",
      "image": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Uno de los hospitales privados de mayor prestigio de Latinoamérica. Guardia de adultos y pediatría 24hs. Acepta seguros de asistencia al viajero y tarjetas internacionales.",
        "en": "🏥 One of Latin America's highest-ranked private hospitals. 24/7 adult & pediatric ER. Accepts travel insurance and international credit cards.",
        "pt": "🏥 Um dos melhores hospitais privados da América Latina. Pronto-socorro adulto e pediátrico 24h. Aceita seguros de viagem e cartões internacionais."
      }
    },
    {
      "id": "hosp_britanico",
      "category": "hospital",
      "name": "Hospital Británico (Guardia 24hs)",
      "neighborhood": "Barracas / Constitución",
      "address": "Perdriel 74, Barracas",
      "lat": -34.6331,
      "lng": -58.3879,
      "price": "Seguro / Privado",
      "tag": "Guardia 24hs • Inglés/Español",
      "image": "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Hospital privado tradicional muy elegido por turistas extranjeros por su equipo médico bilingüe (inglés/español). Guardia 24hs completa. Conviene ir en Uber/DiDi directo a la puerta.",
        "en": "🏥 Historic private hospital popular with international visitors for its fluent English-speaking medical staff. Full 24/7 ER — take an Uber/DiDi right to the door.",
        "pt": "🏥 Hospital privado tradicional com equipe médica bilíngue e pronto-socorro completo 24h. Recomenda-se ir de Uber/DiDi direto à porta."
      }
    },
    {
      "id": "hosp_mater_dei",
      "category": "hospital",
      "name": "Sanatorio Mater Dei (Guardia 24hs)",
      "neighborhood": "Palermo Chico",
      "address": "San Martín de Tours 2952, Palermo",
      "lat": -34.5795,
      "lng": -58.4038,
      "price": "Seguro / Privado",
      "tag": "Guardia 24hs • Clínica Privada",
      "image": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Clínica privada de excelencia ubicada entre Palermo y Recoleta (zona súper segura). Guardia clínica, traumatológica y pediátrica 24hs.",
        "en": "🏥 Premier private clinic between Palermo and Recoleta in a very safe area. 24/7 general, trauma, and pediatric ER.",
        "pt": "🏥 Clínica privada de alto padrão entre Palermo e Recoleta (região muito segura). Pronto-socorro clínico, traumatológico e pediátrico 24h."
      }
    },
    {
      "id": "hosp_suizo",
      "category": "hospital",
      "name": "Clínica Suizo Argentina (Guardia 24hs)",
      "neighborhood": "Barrio Norte / Recoleta",
      "address": "Av. Pueyrredón 1461, Recoleta",
      "lat": -34.5936,
      "lng": -58.4031,
      "price": "Seguro / Privado",
      "tag": "Guardia 24hs • Swiss Medical",
      "image": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Guardia 24hs privada de Swiss Medical en plena Av. Pueyrredón. Muy usada por seguros de viaje (Assist Card, Universal Assistance, Pax). Llevar pasaporte y voucher del seguro.",
        "en": "🏥 Swiss Medical private 24/7 ER on Av. Pueyrredón. Frequently coordinated by travel insurers (Assist Card, Universal Assistance). Bring passport & policy voucher.",
        "pt": "🏥 Pronto-socorro privado 24h da Swiss Medical na Av. Pueyrredón. Muito utilizado por seguros de viagem (Assist Card, Universal). Levar passaporte e apólice."
      }
    },
    {
      "id": "hosp_clinicas",
      "category": "hospital",
      "name": "Hospital de Clínicas (Guardia 24hs)",
      "neighborhood": "Recoleta / Centro",
      "address": "Av. Córdoba 2351, Recoleta",
      "lat": -34.5994,
      "lng": -58.3999,
      "price": "Gratis (Público)",
      "tag": "Guardia 24hs • Público UBA",
      "image": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Hospital universitario público (UBA) ubicado muy cerca del Centro, Tribunales y Recoleta. Guardia 24hs por calle Paraguay / Av. Córdoba. Llevar documento o pasaporte.",
        "en": "🏥 Public university hospital (UBA) close to Downtown & Recoleta. 24/7 emergency entrance on Av. Córdoba / Paraguay. Bring ID or passport.",
        "pt": "🏥 Hospital universitário público (UBA) próximo ao Centro e Recoleta. Pronto-socorro 24h. Levar documento ou passaporte."
      }
    },
    {
      "id": "hosp_argerich",
      "category": "hospital",
      "name": "Hospital Argerich (Guardia 24hs)",
      "neighborhood": "La Boca / San Telmo",
      "address": "Pi y Margall 750, La Boca",
      "lat": -34.6285,
      "lng": -58.3666,
      "price": "Gratis (Público)",
      "tag": "Guardia 24hs • Cerca de Puerto Madero",
      "image": "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 1,
      "active": 1,
      "tips": {
        "es": "🏥 Hospital público con guardia 24hs de trauma y emergencias, el más cercano si estás en Puerto Madero, San Telmo o Caminito. Para urgencias en vía pública llamá gratis al 107 (SAME).",
        "en": "🏥 Public hospital with 24/7 trauma & emergency care — closest public ER to Puerto Madero, San Telmo, and La Boca. For street emergencies call 107 (SAME).",
        "pt": "🏥 Hospital público com pronto-socorro 24h, o mais próximo de Puerto Madero, San Telmo e La Boca. Para emergências na rua ligue grátis 107 (SAME)."
      }
    },
    {
      "id": "park_las_heras",
      "category": "parks",
      "name": "Parque Las Heras",
      "neighborhood": "Palermo",
      "address": "Av. Gral. Las Heras y Av. Coronel Díaz",
      "lat": -34.5837,
      "lng": -58.409,
      "price": "Gratis",
      "tag": "Parque Urbano • Ideal Mate",
      "image": "https://images.unsplash.com/photo-1585938389612-a552a28d6914?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🌳 Uno de los parques más lindos y seguros de Palermo. Ideal para sentarse en el pasto bajo las tipas, tomar mate al atardecer, hacer picnic y mirar la vida porteña. Hay cafés y heladerías a 1 cuadra.",
        "en": "🌳 One of Palermo's prettiest and safest parks. Perfect for relaxing on the grass under shady trees, enjoying a sunset picnic, and people-watching. Great cafés and gelato shops one block away.",
        "pt": "🌳 Um dos parques mais bonitos e seguros de Palermo. Perfeito para relaxar na grama, fazer piquenique no pôr do sol e curtir o clima portenho. Cafés e sorveterias a uma quadra."
      }
    },
    {
      "id": "park_ecoparque",
      "category": "parks",
      "name": "Ecoparque Buenos Aires",
      "neighborhood": "Palermo / Plaza Italia",
      "address": "Av. Sarmiento 2601, Palermo",
      "lat": -34.5789,
      "lng": -58.4201,
      "price": "Gratis",
      "tag": "Naturaleza & Arquitectura",
      "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b61?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🦚 Entrada gratuita (martes a domingos). Ex zoológico histórico transformado en paseo ecológico con pabellones antiguos de cuento, lagos y animales sueltos como pavos reales y maras. Imperdible con chicos o en pareja.",
        "en": "🦚 Free admission (Tue–Sun). Historic Victorian zoo transformed into an eco-park with storybook pavilions, ponds, and free-roaming peacocks and maras. Wonderful stroll for couples and families.",
        "pt": "🦚 Entrada gratuita (terça a domingo). Antigo zoológico histórico transformado em parque ecológico com pavilhões clássicos, lagos e pavões soltos. Passeio imperdível."
      }
    },
    {
      "id": "park_centenario",
      "category": "parks",
      "name": "Parque Centenario",
      "neighborhood": "Caballito",
      "address": "Av. Díaz Vélez y Av. Patricias Argentinas",
      "lat": -34.6065,
      "lng": -58.4355,
      "price": "Gratis",
      "tag": "Lago Central & Feria",
      "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🦆 El centro geográfico verde de Buenos Aires. Tiene un lago central precioso con patos y puente, anfiteatro, Museo de Ciencias Naturales al lado y una gran feria de libros y artesanías los fines de semana.",
        "en": "🦆 The geographic green heart of Buenos Aires. Features a charming central duck pond, amphitheater, the Natural Sciences Museum next door, and a lively weekend craft & book market.",
        "pt": "🦆 O coração verde de Buenos Aires. Tem um lindo lago central com patos, anfiteatro, o Museu de Ciências Naturais ao lado e uma feira animada de livros e artesanato nos fins de semana."
      }
    },
    {
      "id": "park_reserva_ecologica",
      "category": "parks",
      "name": "Reserva Ecológica Costanera Sur",
      "neighborhood": "Puerto Madero",
      "address": "Av. Tristán Achával Rodríguez 1550",
      "lat": -34.6075,
      "lng": -58.3526,
      "price": "Gratis",
      "tag": "Mirador al Río • 350 Hectáreas",
      "image": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🌅 Naturaleza virgen a pasos de Puerto Madero. Caminá por sus senderos hasta las playas del Río de la Plata y sacá la foto más increíble de los rascacielos de fondo. Al salir probá un choripán o bondiola en los carritos.",
        "en": "🌅 Wild nature right behind Puerto Madero. Walk the scenic trails to the Río de la Plata viewpoints for stunning skyline photos. Grab a classic choripán or bondiola sandwich at the entrance stands.",
        "pt": "🌅 Natureza preservada ao lado de Puerto Madero. Caminhe pelas trilhas até o Rio da Prata com vista incrível dos arranha-céus. Na saída, prove um choripán ou bondiola nos carrinhos."
      }
    },
    {
      "id": "park_plaza_francia",
      "category": "parks",
      "name": "Plaza Francia & Barrancas de Recoleta",
      "neighborhood": "Recoleta",
      "address": "Av. Pueyrredón y Av. del Libertador",
      "lat": -34.5844,
      "lng": -58.3932,
      "price": "Gratis",
      "tag": "Atardecer & Feria Artesanal",
      "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🎨 Colinas verdes con vista panorámica frente al Centro Cultural Recoleta. Sábados y domingos se llena de músicos callejeros y la feria de artesanos más famosa de la ciudad. Ideal para cerrar la tarde.",
        "en": "🎨 Rolling green hills facing Centro Cultural Recoleta. On weekends it comes alive with street musicians and the city's most famous artisan craft fair. Magical at golden hour.",
        "pt": "🎨 Colinas verdes em frente ao Centro Cultural Recoleta. Nos fins de semana ganha vida com músicos de rua e a feira de artesanato mais famosa da cidade. Perfeito no fim da tarde."
      }
    },
    {
      "id": "park_floralis",
      "category": "parks",
      "name": "Floralis Genérica & Plaza Naciones Unidas",
      "neighborhood": "Recoleta",
      "address": "Av. Pres. Figueroa Alcorta 2301",
      "lat": -34.5817,
      "lng": -58.3939,
      "price": "Gratis",
      "tag": "Postal Icónica • Foto Obligada",
      "image": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🌸 Escultura gigante de acero de 20 metros sobre un espejo de agua, rodeada de un parque tranquilo y súper fotogénico al lado de la Facultad de Derecho. Espectacular al atardecer con las luces encendidas.",
        "en": "🌸 Iconic 20-meter stainless steel flower hovering over a reflecting pool in a peaceful park next to the Law School. Stunning at sunset when its lights reflect on the water.",
        "pt": "🌸 Icônica flor gigante de aço de 20 metros sobre um espelho d'água, cercada por um parque tranquilo e super fotogênico. Deslumbrante ao entardecer iluminada."
      }
    },
    {
      "id": "park_barrancas_belgrano",
      "category": "parks",
      "name": "Barrancas de Belgrano",
      "neighborhood": "Belgrano",
      "address": "Juramento y Av. Virrey Vértiz",
      "lat": -34.5594,
      "lng": -58.4494,
      "price": "Gratis",
      "tag": "Glorieta de Tango • Carlos Thays",
      "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🎶 Diseñado por Carlos Thays a 2 cuadras del Barrio Chino. Al caer la tarde los fines de semana, en su glorieta histórica la gente baila tango al aire libre gratis. Un clima porteño único.",
        "en": "🎶 Designed by famed landscaper Carlos Thays, two blocks from Chinatown. On weekend evenings locals gather at the historic gazebo for free open-air tango dancing.",
        "pt": "🎶 Projetado por Carlos Thays, a 2 quadras do Bairro Chinês. Nos fins de tarde de fim de semana, portenhos dançam tango gratuitamente ao ar livre no coreto histórico."
      }
    },
    {
      "id": "park_lagos_palermo",
      "category": "parks",
      "name": "Lagos de Palermo (Parque 3 de Febrero)",
      "neighborhood": "Palermo",
      "address": "Av. Infanta Isabel y Av. Iraola",
      "lat": -34.5732,
      "lng": -58.4152,
      "price": "Gratis",
      "tag": "Botes a Pedal & Atardecer",
      "image": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop&q=80",
      "menu_url": "",
      "is_indoor": 0,
      "active": 1,
      "tips": {
        "es": "🚣 El gran pulmón verde de Buenos Aires. Podés alquilar botes a pedal o bicicletas, caminar por la arboleda frente a los lagos y disfrutar uno de los atardeceres más lindos de la ciudad.",
        "en": "🚣 Buenos Aires' grand green lung. Rent paddle boats or bikes, stroll along the tree-lined lakes, and catch one of the city's most scenic sunsets.",
        "pt": "🚣 O grande pulmão verde de Buenos Aires. Dá para alugar pedalinhos ou bicicletas, caminhar à beira dos lagos e ver um dos pores do sol mais bonitos da cidade."
      }
    }
  ],
  "guide": {
    "money": {
      "title": {
        "es": "💵 Dinero y Pagos",
        "en": "💵 Money & Currency",
        "pt": "💵 Dinheiro e Câmbio"
      },
      "text": {
        "es": "En Argentina podés pagar con tarjeta extranjera (Visa/Mastercard) y te aplican el tipo de cambio oficial turístico (similar al Dólar MEP), muy conveniente. Si traés dólares en efectivo, cambiá únicamente en casas de cambio oficiales o agencias autorizadas; nunca en la vereda con desconocidos.",
        "en": "Foreign credit cards (Visa/Mastercard) get the tourist MEP exchange rate, very close to the cash blue rate. If carrying cash USD, always use licensed exchange houses. Avoid street changers ('arbolitos') to avoid counterfeit bills.",
        "pt": "Cartões internacionais recebem a cotação favorável MEP Turismo. Se trouxer dólares em espécie, troque apenas em casas de câmbio oficiais autorizadas; evite trocar na rua com desconhecidos."
      }
    },
    "safety": {
      "title": {
        "es": "🛡️ Zonas Seguras y Consejos",
        "en": "🛡️ Safety & Neighborhoods",
        "pt": "🛡️ Segurança e Bairros"
      },
      "text": {
        "es": "🟢 Zonas muy tranquilas: Palermo, Recoleta, Puerto Madero y Belgrano.\n🟡 Zonas para ir atento de noche: San Telmo y Microcentro (guardar celular y bolso al caminar).\n🔴 Zonas para evitar de noche: Alrededores de las estaciones de trenes de Retiro y Constitución, y La Boca fuera del paseo turístico Caminito durante el día.",
        "en": "🟢 Very safe: Palermo, Recoleta, Puerto Madero, Belgrano.\n🟡 Stay alert at night: San Telmo & Downtown (keep phones inside pockets).\n🔴 Avoid at night: Areas surrounding Retiro and Constitución train stations, and La Boca outside Caminito's marked pedestrian area.",
        "pt": "🟢 Muito seguros: Palermo, Recoleta, Puerto Madero e Belgrano.\n🟡 Atenção redobrada à noite: San Telmo e Centro (celular sempre no bolso).\n🔴 Evitar à noite: Entorno das estações de trem Retiro e Constitución, e La Boca fora do circuito Caminito."
      }
    },
    "transport": {
      "title": {
        "es": "🚗 Transporte y Movilidad",
        "en": "🚗 Getting Around",
        "pt": "🚗 Transporte e Locomoção"
      },
      "text": {
        "es": "La forma más cómoda y transparente de viajar es con Uber o DiDi, sabiendo la tarifa de antemano. Para subte y colectivos se necesita la tarjeta SUBE física. Para traslados largos al aeropuerto de Ezeiza, siempre conviene reservar un remís o chofer verificado.",
        "en": "The safest way is using ride apps like Uber or DiDi so you know the upfront price. For subways and public buses you need a physical SUBE card. For airport trips to Ezeiza, always use verified private drivers or ride apps.",
        "pt": "O jeito mais seguro e prático é usar Uber ou DiDi com preço fixo no app. Para metrô e ônibus é necessário o cartão físico SUBE. Para transfers até o aeroporto de Ezeiza, reserve sempre remís ou motorista de confiança."
      }
    },
    "tipping": {
      "title": {
        "es": "🍽️ Propinas y Costumbres",
        "en": "🍽️ Tipping & Dining Times",
        "pt": "🍽️ Gorjetas e Horários"
      },
      "text": {
        "es": "La propina habitual en restaurantes es del 10% del total. Los locales suelen cenar tarde: los restaurantes empiezan a llenarse a partir de las 21:00 hs.",
        "en": "Standard tipping in restaurants is 10%. Argentines dine late: dinner service peaks between 9:00 PM and 11:30 PM.",
        "pt": "A gorjeta usual em restaurantes é de 10%. O jantar começa tarde: as mesas costumam encher a partir das 21h00."
      }
    }
  },
  "tangoConfig": {
    "title": "Cenas Show de Tango & Noche Porteña",
    "desc": "Los mejores espectáculos de tango tradicional y moderno seleccionados por los mozos. Reserva directa por WhatsApp con traslados y descuentos exclusivos."
  },
  "events": {
    "header": {
      "title": "¿Qué hacer en Buenos Aires hoy?",
      "subtitle": "Consultá en vivo las agendas oficiales del Gobierno de la Ciudad y las mejores ferias semanales recomendadas por los mozos."
    },
    "officialAgendas": [
      {
        "id": "agenda_disfrutemos",
        "icon": "🎭",
        "name": "Disfrutemos BA",
        "desc": "La cartelera cultural oficial más completa del Gobierno de la Ciudad: festivales, cine al aire libre, muestras de arte y recitales gratuitos.",
        "url": "https://turismo.buenosaires.gob.ar/es/article/que-hacer-esta-semana",
        "btnText": "Abrir Agenda Disfrutemos BA"
      },
      {
        "id": "agenda_turismo_ba",
        "icon": "🌆",
        "name": "Turismo BA Planner",
        "desc": "Planificador interactivo oficial de la Ciudad. Armá tu itinerario día por día, descubrí paseos y organizá tus actividades.",
        "url": "https://turismo.buenosaires.gob.ar/es",
        "btnText": "Abrir Planificador Turismo BA"
      },
      {
        "id": "agenda_teatro_corrientes",
        "icon": "🎬",
        "name": "Cartelera Calle Corrientes",
        "desc": "Buenos Aires es una de las capitales mundiales del teatro. Obras, comedias y shows musicales en cartelera sobre Av. Corrientes.",
        "url": "https://www.plateanet.com/",
        "btnText": "Ver Cartelera de Teatro"
      }
    ],
    "weeklyEvents": [
      {
        "id": "event_san_telmo",
        "title": "Feria de San Telmo (Calle Defensa)",
        "badge": "Todos los Domingos (10:00 a 18:00 hs)",
        "desc": "12 cuadras peatonales repletas de antigüedades, artistas callejeros, parejas bailando tango al aire libre y recuerdos.",
        "image": "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=600&auto=format&fit=crop&q=80",
        "place_id": "f1",
        "btnText": "Ver en el Mapa y Trazar Ruta"
      },
      {
        "id": "event_mataderos",
        "title": "Feria de las Tradiciones Criollas (Mataderos)",
        "badge": "Domingos y Feriados (11:00 a 19:00 hs)",
        "desc": "Tradición gauchesca pura: asado a la cruz, destrezas ecuestres, empanadas criollas, peñas folclóricas y artesanías de campo.",
        "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80",
        "place_id": "f2",
        "btnText": "Ver en el Mapa y Trazar Ruta"
      },
      {
        "id": "event_recoleta",
        "title": "Feria de Artesanos de Plaza Francia (Recoleta)",
        "badge": "Sábados, Domingos y Feriados (11:00 a 20:00 hs)",
        "desc": "Junto al Cementerio de Recoleta. Orfebrería en plata, cuero, mates artesanales, músicos en vivo y cafés al aire libre.",
        "image": "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=600&auto=format&fit=crop&q=80",
        "place_id": "s4",
        "btnText": "Ver en el Mapa y Trazar Ruta"
      },
      {
        "id": "event_museos",
        "title": "La Noche de los Museos & La Noche de las Librerías",
        "badge": "🏛️ Mega Noches Temáticas Anuales",
        "desc": "Más de 250 museos y centros culturales abren gratis hasta las 2:00 AM con transporte público gratuito. Además se realizan La Noche de las Pizzerías y de las Librerías.",
        "image": "",
        "url": "https://turismo.buenosaires.gob.ar/es/article/la-noche-de-los-museos",
        "btnText": "Ver Fechas Oficiales Noche de los Museos"
      }
    ]
  },
  "i18n": {
    "es": {
      "appTitle": "BsAs Local Guide",
      "subtitle": "Recomendaciones reales de mozos y anfitriones",
      "recommendedBy": "Atendido por",
      "tabMap": "Mapa en Vivo",
      "tabEvents": "Eventos & Agenda",
      "tabTango": "Tango & Shows",
      "tabGuide": "Tips & Seguridad",
      "btnCalc": "Propina & Divisas",
      "rainyFilter": "Día de Lluvia",
      "filterAll": "Todos",
      "filterFood": "🥩 Parrillas & Pastas",
      "filterTango": "💃 Tango",
      "filterShopping": "🛍️ Shoppings",
      "howToGetThere": "Cómo llegar a este lugar:",
      "btnRouteWalk": "Trazar camino a pie en el mapa",
      "btnRouteDrive": "Trazar camino en auto en el mapa",
      "btnUber": "Pedir con Uber",
      "btnDidi": "Pedir con DiDi",
      "btnGoogleMaps": "Abrir en Google Maps (Gratis)",
      "btnDriver": "Pedir Chofer / Remís Seguro",
      "bookTangoBtn": "Consultar Disponibilidad por WhatsApp",
      "tangoBadge": "Comisión Verificada",
      "yourLocation": "Estás acá",
      "closeBtn": "Cerrar",
      "searchPlaceholder": "Buscar parrilla, tango, shopping...",
      "safetyBtnOn": "Zonas Seguras: ON",
      "safetyBtnOff": "Zonas Seguras: OFF",
      "reviewsTitle": "📸 Experiencias & Fotos",
      "addReviewBtn": "Dejar opinión",
      "viewMenu": "📖 Ver Carta Digital / Menú Online",
      "waiterTipTitle": "💡 Tip Local de Mozo:",
      "waiterTipLocked": "💡 Tip Secreto del Mozo",
      "btnUnlockTip": "🔑 Ingresar PIN para desbloquear este tip",
      "translateTipGoogle": "🌐 Traducir tip con Google",
      "beFirstReview": "Sé el primero en opinar",
      "noReviewsYet": "Aún no hay opiniones de este lugar. ¡Sé el primero en compartir la tuya!",
      "reviewWord": "opinión",
      "reviewsWord": "opiniones",
      "formReviewTitle": "Compartí tu experiencia y foto",
      "formRatingLabel": "Puntuación:",
      "formNamePlaceholder": "Tu Nombre (ej. Sarah o Lucas)",
      "formCommentPlaceholder": "¿Qué tal la comida, el show o la atención? ¿Recomendás algún plato o tip?",
      "formPhotoPicker": "Sacar foto o subir desde la galería",
      "formSubmitBtn": "Publicar opinión",
      "formCancelBtn": "Cancelar",
      "calcModalTitle": "💵 Propina & Divisas",
      "calcBillLabel": "Monto total de tu cuenta en Pesos ($ ARS):",
      "calcTipChoiceLabel": "Propina recomendada para el Mozo:",
      "calcTip10Note": "(Habitual BsAs)",
      "calcTip15Note": "(Excelente Servicio)",
      "calcTip0Note": "(Sin propina)",
      "calcCulturalNote": "💡 En Buenos Aires la propina estándar en restaurantes es del 10% en efectivo o agregada a la cuenta.",
      "calcSubtotal": "Cuenta:",
      "calcTipLabel": "Propina",
      "calcTotal": "TOTAL A PAGAR:",
      "calcFxApprox": "Equivalente aproximado en tu moneda:",
      "routeToLabel": "Ruta hacia:",
      "routeCalculating": "Calculando la mejor ruta por calles...",
      "routeFromGps": "(desde tu GPS)",
      "routeFromObelisco": "(desde Obelisco)",
      "unlockTitle": "Desbloqueo VIP",
      "unlockHostedBy": "ATENDIDO POR TU MOZO:",
      "unlockPinQuestion": "¿Le pagaste a tu mozo en efectivo o propina?",
      "unlockNamePlaceholder": "Tu Nombre (ej. Sarah o John)",
      "unlockPinPlaceholder": "Ingresá el PIN de 4 dígitos",
      "unlockPinBtn": "🔓 Desbloquear con PIN",
      "unlockMpBtn": "💙 Pagar con Mercado Pago",
      "unlockTestBtn": "🧪 Modo Prueba (Activar gratis para testear)",
      "unlockCloseBtn": "Cerrar y seguir en modo básico"
    },
    "en": {
      "appTitle": "BsAs Local Guide",
      "subtitle": "Curated by local waiters and hosts",
      "recommendedBy": "Hosted by",
      "tabMap": "Live Map",
      "tabEvents": "Events & Agenda",
      "tabTango": "Tango & Shows",
      "tabGuide": "Tips & Safety",
      "btnCalc": "Tip & Currency",
      "rainyFilter": "Rainy Day Plan",
      "filterAll": "All",
      "filterFood": "🥩 Steakhouses",
      "filterTango": "💃 Tango",
      "filterShopping": "🛍️ Malls & Sights",
      "howToGetThere": "How to get there:",
      "btnRouteWalk": "Walking route on map",
      "btnRouteDrive": "Driving route on map",
      "btnUber": "Ride with Uber",
      "btnDidi": "Ride with DiDi",
      "btnGoogleMaps": "Open in Google Maps (Free)",
      "btnDriver": "Book Safe Private Driver",
      "bookTangoBtn": "Book / Inquire via WhatsApp",
      "tangoBadge": "Verified Partner",
      "yourLocation": "You are here",
      "closeBtn": "Close",
      "searchPlaceholder": "Search steakhouse, tango, malls...",
      "safetyBtnOn": "Safe Zones: ON",
      "safetyBtnOff": "Safe Zones: OFF",
      "reviewsTitle": "📸 Reviews & Photos",
      "addReviewBtn": "Leave a review",
      "viewMenu": "📖 View Digital Menu / Wine List",
      "waiterTipTitle": "💡 Local Waiter Tip:",
      "waiterTipLocked": "💡 Secret Waiter Tip",
      "btnUnlockTip": "🔑 Enter PIN to unlock this tip",
      "translateTipGoogle": "🌐 Translate tip with Google",
      "beFirstReview": "Be the first to review",
      "noReviewsYet": "No reviews for this place yet. Be the first to share yours!",
      "reviewWord": "review",
      "reviewsWord": "reviews",
      "formReviewTitle": "Share your experience and photo",
      "formRatingLabel": "Rating:",
      "formNamePlaceholder": "Your Name (e.g. Sarah or Lucas)",
      "formCommentPlaceholder": "How was the food, show or service? Any dish or tip to recommend?",
      "formPhotoPicker": "Take photo or upload from gallery",
      "formSubmitBtn": "Submit review",
      "formCancelBtn": "Cancel",
      "calcModalTitle": "💵 Tip & Currencies",
      "calcBillLabel": "Total bill amount in Pesos ($ ARS):",
      "calcTipChoiceLabel": "Recommended Tip for Waiter:",
      "calcTip10Note": "(Standard BA)",
      "calcTip15Note": "(Great Service)",
      "calcTip0Note": "(No tip)",
      "calcCulturalNote": "💡 In Buenos Aires, customary tip in restaurants is 10% in cash or added to the bill.",
      "calcSubtotal": "Bill:",
      "calcTipLabel": "Tip",
      "calcTotal": "TOTAL TO PAY:",
      "calcFxApprox": "Approximate in your currency:",
      "routeToLabel": "Route to:",
      "routeCalculating": "Calculating best route...",
      "routeFromGps": "(from your GPS)",
      "routeFromObelisco": "(from Obelisk)",
      "unlockTitle": "VIP Unlock",
      "unlockHostedBy": "HOSTED BY YOUR WAITER:",
      "unlockPinQuestion": "Did you pay or tip your waiter?",
      "unlockNamePlaceholder": "Your Name (e.g. Sarah or John)",
      "unlockPinPlaceholder": "Enter 4-digit PIN",
      "unlockPinBtn": "🔓 Unlock with PIN",
      "unlockMpBtn": "💙 Pay via Mercado Pago",
      "unlockTestBtn": "🧪 Test Mode (Activate free for testing)",
      "unlockCloseBtn": "Close and stay in basic mode"
    },
    "pt": {
      "appTitle": "BsAs Local Guide",
      "subtitle": "Dicas reais de garçons e anfitriões locais",
      "recommendedBy": "Atendido por",
      "tabMap": "Mapa ao Vivo",
      "tabEvents": "Eventos & Agenda",
      "tabTango": "Tango & Shows",
      "tabGuide": "Dicas & Segurança",
      "btnCalc": "Gorjeta & Câmbio",
      "rainyFilter": "Dia de Chuva",
      "filterAll": "Todos",
      "filterFood": "🥩 Carnes e Massas",
      "filterTango": "💃 Tango",
      "filterShopping": "🛍️ Shoppings",
      "howToGetThere": "Como chegar:",
      "btnRouteWalk": "Traçar rota a pé no mapa",
      "btnRouteDrive": "Traçar rota de carro no mapa",
      "btnUber": "Ir de Uber",
      "btnDidi": "Ir de DiDi",
      "btnGoogleMaps": "Abrir no Google Maps (Grátis)",
      "btnDriver": "Pedir Motorista Privado",
      "bookTangoBtn": "Consultar Vagas no WhatsApp",
      "tangoBadge": "Parceiro Verificado",
      "yourLocation": "Você está aqui",
      "closeBtn": "Fechar",
      "searchPlaceholder": "Buscar churrascaria, tango, compras...",
      "safetyBtnOn": "Zonas Seguras: ON",
      "safetyBtnOff": "Zonas Seguras: OFF",
      "reviewsTitle": "📸 Experiências & Fotos",
      "addReviewBtn": "Deixar avaliação",
      "viewMenu": "📖 Ver Cardápio Digital / Menu Online",
      "waiterTipTitle": "💡 Dica Local do Garçom:",
      "waiterTipLocked": "💡 Dica Secreta do Garçom",
      "btnUnlockTip": "🔑 Digite o PIN para desbloquear esta dica",
      "translateTipGoogle": "🌐 Traduzir dica com Google",
      "beFirstReview": "Seja o primeiro a avaliar",
      "noReviewsYet": "Ainda não há avaliações deste local. Seja o primeiro a compartilhar a sua!",
      "reviewWord": "avaliação",
      "reviewsWord": "avaliações",
      "formReviewTitle": "Compartilhe sua experiência e foto",
      "formRatingLabel": "Pontuação:",
      "formNamePlaceholder": "Seu Nome (ex: Sarah ou Lucas)",
      "formCommentPlaceholder": "O que achou da comida, do show ou do atendimento? Recomenda algum prato ou dica?",
      "formPhotoPicker": "Tirar foto ou carregar da galeria",
      "formSubmitBtn": "Publicar avaliação",
      "formCancelBtn": "Cancelar",
      "calcModalTitle": "💵 Gorjeta & Câmbio",
      "calcBillLabel": "Valor total da sua conta em Pesos ($ ARS):",
      "calcTipChoiceLabel": "Gorjeta recomendada para o Garçom:",
      "calcTip10Note": "(Habitual BsAs)",
      "calcTip15Note": "(Excelente Serviço)",
      "calcTip0Note": "(Sem gorjeta)",
      "calcCulturalNote": "💡 Em Buenos Aires a gorjeta padrão em restaurantes é de 10% em dinheiro ou na conta.",
      "calcSubtotal": "Conta:",
      "calcTipLabel": "Gorjeta",
      "calcTotal": "TOTAL A PAGAR:",
      "calcFxApprox": "Equivalente aproximado na sua moeda:",
      "routeToLabel": "Rota para:",
      "routeCalculating": "Calculando a melhor rota...",
      "routeFromGps": "(do seu GPS)",
      "routeFromObelisco": "(do Obelisco)",
      "unlockTitle": "Desbloqueio VIP",
      "unlockHostedBy": "ATENDIDO PELO SEU GARÇOM:",
      "unlockPinQuestion": "Você pagou seu garçom em dinheiro ou gorjeta?",
      "unlockNamePlaceholder": "Seu Nome (ex: Sarah ou John)",
      "unlockPinPlaceholder": "Digite o PIN de 4 dígitos",
      "unlockPinBtn": "🔓 Desbloquear com PIN",
      "unlockMpBtn": "💙 Pagar com Mercado Pago",
      "unlockTestBtn": "🧪 Modo Teste (Ativar grátis para testar)",
      "unlockCloseBtn": "Fechar e continuar no modo básico"
    }
  },
  "waiters": [
    {
      "id": "thomas",
      "name": "Thomas",
      "phone": "1136978109",
      "alias": "noahse.mp",
      "pin": "2109",
      "commission_usd": 3
    },
    {
      "id": "cholo",
      "name": "Cholo",
      "phone": "112314019",
      "alias": "10.cholo",
      "pin": "0119",
      "commission_usd": 3
    },
    {
      "id": "nicolas",
      "name": "Nicolas",
      "phone": "1160304380",
      "alias": "valerio.cafe",
      "pin": "4380",
      "commission_usd": 1.5
    }
  ],
  "categories": [
    {
      "id": "food",
      "name": "Parrillas & Carnes",
      "icon": "🥩",
      "color": "#ef4444"
    },
    {
      "id": "tango",
      "name": "Tango & Shows",
      "icon": "💃",
      "color": "#a855f7"
    },
    {
      "id": "shopping",
      "name": "Shoppings & Paseos",
      "icon": "🛍️",
      "color": "#06b6d4"
    },
    {
      "id": "bars",
      "name": "Bares & Coctelería",
      "icon": "🍸",
      "color": "#f59e0b"
    },
    {
      "id": "cafes",
      "name": "Cafés Notables",
      "icon": "☕",
      "color": "#d97706"
    },
    {
      "id": "culture",
      "name": "Museos & Cultura",
      "icon": "🏛️",
      "color": "#3b82f6"
    },
    {
      "id": "pizzeria",
      "name": "Pizzerías & Bodegones",
      "icon": "🍕",
      "color": "#f97316"
    },
    {
      "id": "dessert",
      "name": "Heladerías & Postres",
      "icon": "🍦",
      "color": "#ec4899"
    },
    {
      "id": "parks",
      "name": "Parques & Paisajes",
      "icon": "🌳",
      "color": "#16a34a"
    },
    {
      "id": "other",
      "name": "Otros Lugares",
      "icon": "⭐",
      "color": "#10b981"
    },
    {
      "id": "hospital",
      "name": "Guardias & Hospitales 24hs",
      "icon": "🏥",
      "color": "#dc2626"
    }
  ],
  "reviews": [
    {
      "id": "rev_1795289726893",
      "place_id": "place_mworkbsq",
      "place_name": "VALeRIO",
      "user_name": "Luna",
      "user_country": "🇺🇾 Uruguay",
      "rating": 5,
      "comment": "Siempore q vengo a Bs As voy a Valerio. Excelente lugar y la atencion es un 10 siempre.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1795289726893
    },
    {
      "id": "rev_1794934075059",
      "place_id": "place_mwkv5zyi",
      "user_name": "juan",
      "user_country": "🇦🇷 Argentina",
      "rating": 5,
      "comment": "muy rico",
      "photo_data": "data:image/jpeg;base64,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",
      "waiter_id": "isaias",
      "created_at": 1794934075059
    },
    {
      "id": "rev_1",
      "place_name": "Parrilla Don Julio",
      "user_name": "Sarah & David",
      "user_country": "🇺🇸 USA",
      "rating": 5,
      "comment": "Incredible steak! Mozo Isaias recommended arriving early and we got in without line.",
      "created_at": 1794843426404
    },
    {
      "id": "rev_valerio_marcos",
      "place_id": "place_mworkbsq",
      "place_name": "VALeRIO",
      "user_name": "marcos",
      "user_country": "🇦🇷 Argentina",
      "rating": 5,
      "comment": "muy buena atencion y abundante comimos muy bien",
      "photo_data": "data:image/jpeg;base64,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",
      "waiter_id": "nico",
      "created_at": 1763730000000,
      "updated_at": 1795660152593
    },
    {
      "id": "rev_valerio_1",
      "place_id": "place_mworkbsq",
      "place_name": "VALeRIO",
      "user_name": "Lucas & Micaela",
      "user_country": "🇦🇷 Argentina",
      "rating": 5,
      "comment": "Excelente café y medialunas en el microcentro. La atención es de primera y el ambiente clásico de 1976 es hermoso. ¡Muy recomendado!",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1763700000000
    },
    {
      "id": "rev_valerio_2",
      "place_id": "place_mworkbsq",
      "place_name": "VALeRIO",
      "user_name": "Alejandro",
      "user_country": "🇺🇾 Uruguay",
      "rating": 5,
      "comment": "Almorzamos acá siguiendo la recomendación del mozo y la pizza con fainá estuvo increíble. Porciones abundantes y muy buen precio.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1763690000000
    },
    {
      "id": "rev_tilo_1",
      "place_id": "place_mworlt8b",
      "place_name": "Tilo",
      "user_name": "Marcos & Julieta",
      "user_country": "🇦🇷 Argentina",
      "rating": 5,
      "comment": "Hermoso café en la esquina de Agüero. Muy rica la pastelería y la atención súper cálida. Ideal para merendar o trabajar tranquilo.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1763650000000
    },
    {
      "id": "rev_seed_1",
      "place_id": "p1",
      "place_name": "Parrilla Don Julio",
      "user_name": "Sarah & David",
      "user_country": "🇺🇸 USA",
      "rating": 5,
      "comment": "Incredible bife de chorizo! Waiter Isaias recommended arriving early at 11:30 AM and we got a table without the huge queue. Best steak in South America!",
      "photo_data": "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
      "waiter_id": "isaias",
      "created_at": 1763500000000
    },
    {
      "id": "rev_seed_2",
      "place_id": "p3",
      "place_name": "Pizzería Güerrin",
      "user_name": "Thiago & Luana",
      "user_country": "🇧🇷 Brasil",
      "rating": 5,
      "comment": "A melhor pizza de Buenos Aires! A dica do garçom para pedir a fugazzeta recheada e comer no balcão em pé foi perfeita. Experiência 100% autêntica e barata!",
      "photo_data": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80",
      "waiter_id": "isaias",
      "created_at": 1763400000000
    },
    {
      "id": "rev_seed_3",
      "place_id": "t1",
      "place_name": "Madero Tango",
      "user_name": "Gonzalo y Claudia",
      "user_country": "🇨🇱 Chile",
      "rating": 5,
      "comment": "El show de tango en Puerto Madero superó todas las expectativas. La vista a los diques de noche y los bailarines son de primer nivel. Excelente recomendación!",
      "photo_data": "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80",
      "waiter_id": "isaias",
      "created_at": 1763300000000
    },
    {
      "id": "rev_seed_4",
      "place_id": "place_mworlt8b",
      "place_name": "Planetario Galileo Galilei",
      "user_name": "Emma & Liam",
      "user_country": "🇬🇧 UK",
      "rating": 5,
      "comment": "The park around the Planetarium is gorgeous in the afternoon. Beautiful lights at night and great planetarium show! A must visit in Palermo.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1763200000000
    },
    {
      "id": "rev_seed_5",
      "place_id": "place_mworkbsq",
      "place_name": "MALBA - Museo de Arte Latinoamericano",
      "user_name": "Camila & Lucas",
      "user_country": "🇧🇷 Brasil",
      "rating": 5,
      "comment": "Imperdível! Ver o Abaporu de Tarsila do Amaral ao vivo e a arquitetura do museu foi o ponto alto da nossa visita por Palermo. O café também é uma delícia.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1763100000000
    },
    {
      "id": "rev_seed_6",
      "place_id": "place_mwmznh03",
      "place_name": "Teatro Colón",
      "user_name": "Alessandro & Giulia",
      "user_country": "🇮🇹 Italia",
      "rating": 5,
      "comment": "Un'acustica leggendaria e una bellezza che lascia senza fiato. Vale ogni singolo centesimo la visita guidata in inglese o spagnolo.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1763000000000
    },
    {
      "id": "rev_seed_7",
      "place_id": "c1",
      "place_name": "Café Tortoni",
      "user_name": "Jean-Pierre",
      "user_country": "🇫🇷 Francia",
      "rating": 5,
      "comment": "Ambiance historique magnifique avec churros et chocolat chaud parfaits. Arrivez tôt pour éviter la file d'attente sur l'Avenida de Mayo.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1762900000000
    },
    {
      "id": "rev_seed_8",
      "place_id": "d1",
      "place_name": "Heladería Cadore",
      "user_name": "Carlos & Sofia",
      "user_country": "🇪🇸 España",
      "rating": 5,
      "comment": "El helado de dulce de leche granizado más cremoso y espectacular que probamos en la vida. Vale totalmente la pena la parada.",
      "photo_data": "",
      "waiter_id": "isaias",
      "created_at": 1762800000000
    }
  ],
  "tourists": [
    {
      "id": "PASS-PIN-MX26FFKM",
      "device_token": "dev_heqrwppzql",
      "tourist_name": "Turista VIP",
      "tourist_contact": "Mesa / Local",
      "receipt_id": "Validado con PIN (Cholo)",
      "waiter_id": "cholo",
      "payment_method": "Validado por Mozo (Cholo)",
      "amount_paid_ars": 1000,
      "amount_paid_usd": 10,
      "status": "active",
      "created_at": 1795977157270,
      "activated_at": 1795977157270,
      "expires_at": 1797791557270,
      "is_active": 1
    },
    {
      "id": "PASS-PIN-MWZ83LSB",
      "device_token": "dev_wjqw8bw0x6",
      "tourist_name": "Turista VIP",
      "tourist_contact": "Mesa / Local",
      "receipt_id": "Validado con PIN (Cholo)",
      "waiter_id": "cholo",
      "payment_method": "Validado por Mozo (Cholo)",
      "amount_paid_ars": 1000,
      "amount_paid_usd": 10,
      "status": "active",
      "created_at": 1795798566155,
      "activated_at": 1795798566155,
      "expires_at": 1797612966155,
      "is_active": 1
    },
    {
      "id": "PASS-PIN-MWWW2SYH",
      "device_token": "dev_06o75s6b8z",
      "tourist_name": "luiz",
      "tourist_contact": "Mesa / Local",
      "receipt_id": "Validado con PIN (Cholo)",
      "waiter_id": "cholo",
      "payment_method": "Validado por Mozo (Cholo)",
      "amount_paid_ars": 1000,
      "amount_paid_usd": 10,
      "status": "active",
      "created_at": 1795657441049,
      "activated_at": 1795657441049,
      "expires_at": 1797471841049,
      "is_active": 1
    }
  ],
  "version": "20261124_1796521523415"
};
