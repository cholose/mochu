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
      "image": "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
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
      "photo_data": "img/rev_rev_1794934075059.jpg",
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
      "photo_data": "img/rev_rev_valerio_marcos.jpg",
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
  "version": "20261124_1796468188872"
};
