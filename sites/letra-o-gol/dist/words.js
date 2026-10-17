const WORDS = [
  {
    "id": 1,
    "answer": "PRATTO",
    "topic": "River",
    "clue": "Delantero que convirtió en las dos finales de la Libertadores 2018.",
    "extra": "Le dicen el Oso y su nombre es Lucas.",
    "level": 0
  },
  {
    "id": 2,
    "answer": "ARMANI",
    "topic": "River",
    "clue": "Arquero que llegó desde Atlético Nacional en 2018.",
    "extra": "Su nombre es Franco.",
    "level": 0
  },
  {
    "id": 3,
    "answer": "SCOCCO",
    "topic": "River",
    "clue": "Delantero que hizo cinco goles a Wilstermann en 2017.",
    "extra": "Su nombre es Ignacio y llegó desde Newell’s.",
    "level": 0
  },
  {
    "id": 4,
    "answer": "GALLARDO",
    "topic": "River",
    "clue": "DT de River en las Libertadores 2015 y 2018.",
    "extra": "Lo conocen como el Muñeco.",
    "level": 0
  },
  {
    "id": 5,
    "answer": "SAVIOLA",
    "topic": "River",
    "clue": "Delantero que pasó de River al Barça en 2001.",
    "extra": "Le dicen el Conejito.",
    "level": 0
  },
  {
    "id": 6,
    "answer": "ALARIO",
    "topic": "River",
    "clue": "Delantero que llegó de Colón en 2015.",
    "extra": "Su apodo es el Pipa y marcó en la final de la Libertadores de ese año.",
    "level": 0
  },
  {
    "id": 7,
    "answer": "CAVENAGHI",
    "topic": "River",
    "clue": "Goleador que volvió a River para jugar la B Nacional.",
    "extra": "El Torito fue compañero del Chori Domínguez.",
    "level": 0
  },
  {
    "id": 8,
    "answer": "MONUMENTAL",
    "topic": "River",
    "clue": "Nombre popular del estadio de River.",
    "extra": "Está en Núñez y también se llama Antonio Vespucio Liberti.",
    "level": 0
  },
  {
    "id": 9,
    "answer": "TER STEGEN",
    "topic": "Barcelona",
    "clue": "Arquero alemán que llegó al Barça desde Mönchengladbach.",
    "extra": "Su nombre es Marc-André.",
    "level": 0
  },
  {
    "id": 10,
    "answer": "RAKITIC",
    "topic": "Barcelona",
    "clue": "Volante croata que llegó del Sevilla en 2014.",
    "extra": "Su nombre es Ivan y marcó en la final de Champions 2015.",
    "level": 0
  },
  {
    "id": 11,
    "answer": "SUAREZ",
    "topic": "Barcelona",
    "clue": "Delantero uruguayo que formó el tridente MSN.",
    "extra": "Su nombre es Luis y su apodo es el Pistolero.",
    "level": 0
  },
  {
    "id": 12,
    "answer": "INIESTA",
    "topic": "Barcelona",
    "clue": "Mediocampista del Barça que marcó en Stamford Bridge en 2009.",
    "extra": "Su nombre es Andrés.",
    "level": 0
  },
  {
    "id": 13,
    "answer": "KOEMAN",
    "topic": "Barcelona",
    "clue": "Autor del gol de tiro libre que dio la Copa de Europa 1992 al Barça.",
    "extra": "Defensor neerlandés que también fue DT del club.",
    "level": 0
  },
  {
    "id": 14,
    "answer": "LA MASIA",
    "topic": "Barcelona",
    "clue": "Nombre asociado a la cantera del FC Barcelona.",
    "extra": "Allí se formaron Messi, Xavi e Iniesta.",
    "level": 0
  },
  {
    "id": 15,
    "answer": "PEDRO",
    "topic": "Barcelona",
    "clue": "Abrió el marcador de la final de Champions 2011.",
    "extra": "Su apellido es Rodríguez.",
    "level": 0
  },
  {
    "id": 16,
    "answer": "LEWANDOWSKI",
    "topic": "Barcelona",
    "clue": "Delantero polaco que pasó del Bayern al Barça en 2022.",
    "extra": "Su nombre es Robert.",
    "level": 0
  },
  {
    "id": 17,
    "answer": "PALERMO",
    "topic": "Boca",
    "clue": "Goleador que hizo los dos tantos ante Real Madrid en Tokio 2000.",
    "extra": "Su nombre es Martín y le dicen el Titán.",
    "level": 0
  },
  {
    "id": 18,
    "answer": "RIQUELME",
    "topic": "Boca",
    "clue": "Enganche que hizo un doblete en Porto Alegre en la final de 2007.",
    "extra": "Lo conocen como Román.",
    "level": 0
  },
  {
    "id": 19,
    "answer": "TEVEZ",
    "topic": "Boca",
    "clue": "Delantero que salió de Boca al Corinthians en 2005.",
    "extra": "El Apache también jugó en los dos clubes de Manchester.",
    "level": 0
  },
  {
    "id": 20,
    "answer": "BENEDETTO",
    "topic": "Boca",
    "clue": "Delantero que marcó para Boca en las dos finales de la Libertadores 2018.",
    "extra": "Su nombre es Darío y le dicen el Pipa.",
    "level": 0
  },
  {
    "id": 21,
    "answer": "CAVANI",
    "topic": "Boca",
    "clue": "Delantero uruguayo que llegó a Boca desde Valencia en 2023.",
    "extra": "Su nombre es Edinson y lo apodan el Matador.",
    "level": 0
  },
  {
    "id": 22,
    "answer": "BOMBONERA",
    "topic": "Boca",
    "clue": "Nombre popular del estadio de Boca.",
    "extra": "Su nombre oficial es Alberto J. Armando.",
    "level": 0
  },
  {
    "id": 23,
    "answer": "BATTAGLIA",
    "topic": "Boca",
    "clue": "Mediocampista que pasó por Villarreal y luego fue DT de Boca.",
    "extra": "Su nombre es Sebastián.",
    "level": 0
  },
  {
    "id": 24,
    "answer": "GAGO",
    "topic": "Boca",
    "clue": "Volante que pasó de Boca al Real Madrid a comienzos de 2007.",
    "extra": "Su nombre es Fernando y le dicen Pintita.",
    "level": 0
  },
  {
    "id": 25,
    "answer": "ARTETA",
    "topic": "Arsenal",
    "clue": "Fue volante del Arsenal y volvió como entrenador en 2019.",
    "extra": "Se llama Mikel.",
    "level": 0
  },
  {
    "id": 26,
    "answer": "ODEGAARD",
    "topic": "Arsenal",
    "clue": "Mediocampista noruego que llegó desde Real Madrid.",
    "extra": "Su nombre es Martin.",
    "level": 0
  },
  {
    "id": 27,
    "answer": "BERGKAMP",
    "topic": "Arsenal",
    "clue": "Delantero neerlandés que llegó a Arsenal desde Inter en 1995.",
    "extra": "Su nombre es Dennis y usaba la 10.",
    "level": 0
  },
  {
    "id": 28,
    "answer": "VIEIRA",
    "topic": "Arsenal",
    "clue": "Capitán del Arsenal de los Invencibles.",
    "extra": "Su nombre es Patrick.",
    "level": 0
  },
  {
    "id": 29,
    "answer": "SAKA",
    "topic": "Arsenal",
    "clue": "Extremo inglés formado en Hale End.",
    "extra": "Su nombre es Bukayo.",
    "level": 0
  },
  {
    "id": 30,
    "answer": "HIGHBURY",
    "topic": "Arsenal",
    "clue": "Estadio que fue la casa de Arsenal hasta 2006.",
    "extra": "Lo reemplazó el Emirates.",
    "level": 0
  },
  {
    "id": 31,
    "answer": "WENGER",
    "topic": "Arsenal",
    "clue": "Entrenador francés de Arsenal entre 1996 y 2018.",
    "extra": "Su nombre es Arsène.",
    "level": 0
  },
  {
    "id": 32,
    "answer": "FABREGAS",
    "topic": "Arsenal",
    "clue": "Volante que llegó de La Masia a Arsenal en 2003.",
    "extra": "Su nombre es Cesc.",
    "level": 0
  },
  {
    "id": 33,
    "answer": "DELORTE",
    "topic": "Olimpo",
    "clue": "Delantero histórico de Olimpo conocido como el Flaco.",
    "extra": "Su nombre es Alejandro.",
    "level": 0
  },
  {
    "id": 34,
    "answer": "CHAMPAGNE",
    "topic": "Olimpo",
    "clue": "Arquero del plantel aurinegro que ascendió en 2013.",
    "extra": "Su nombre es Nereo.",
    "level": 0
  },
  {
    "id": 35,
    "answer": "CARMINATTI",
    "topic": "Olimpo",
    "clue": "Apellido que da nombre al estadio de Olimpo.",
    "extra": "El estadio está en Bahía Blanca.",
    "level": 0
  },
  {
    "id": 36,
    "answer": "PERAZZO",
    "topic": "Olimpo",
    "clue": "Entrenador que llevó a Olimpo al ascenso de 2013.",
    "extra": "Su nombre es Walter.",
    "level": 0
  },
  {
    "id": 37,
    "answer": "LUSAIL",
    "topic": "Mundiales",
    "clue": "Estadio de la final Argentina-Francia de Qatar 2022.",
    "extra": "Tiene seis letras y está en Qatar.",
    "level": 0
  },
  {
    "id": 38,
    "answer": "FINALISSIMA",
    "topic": "Selección",
    "clue": "Trofeo que Argentina ganó ante Italia en Wembley en 2022.",
    "extra": "Enfrenta al campeón sudamericano con el campeón europeo.",
    "level": 0
  },
  {
    "id": 39,
    "answer": "HAALAND",
    "topic": "Jugadores",
    "clue": "Goleador noruego que pasó de Dortmund al City en 2022.",
    "extra": "Su nombre es Erling.",
    "level": 0
  },
  {
    "id": 40,
    "answer": "MODRIC",
    "topic": "Jugadores",
    "clue": "Volante croata que ganó el Balón de Oro 2018.",
    "extra": "Su nombre es Luka.",
    "level": 0
  },
  {
    "id": 41,
    "answer": "LAUTARO",
    "topic": "Selección",
    "clue": "Nombre del delantero Martínez, goleador de la Copa América 2024.",
    "extra": "Su apodo es el Toro.",
    "level": 0
  },
  {
    "id": 42,
    "answer": "DIBU",
    "topic": "Selección",
    "clue": "Apodo del arquero argentino premiado con el Guante de Oro en Qatar.",
    "extra": "Su nombre es Emiliano Martínez.",
    "level": 0
  },
  {
    "id": 43,
    "answer": "MARACANA",
    "topic": "Estadios",
    "clue": "Estadio donde Argentina ganó la Copa América 2021.",
    "extra": "Está en Río de Janeiro.",
    "level": 0
  },
  {
    "id": 44,
    "answer": "WEMBLEY",
    "topic": "Estadios",
    "clue": "Estadio londinense que recibió la Finalissima de 2022.",
    "extra": "Es la casa de la selección inglesa.",
    "level": 0
  },
  {
    "id": 45,
    "answer": "VAR",
    "topic": "De cancha",
    "clue": "Sistema de asistencia arbitral por video.",
    "extra": "Son tres letras y suele revisar goles y penales.",
    "level": 0
  },
  {
    "id": 46,
    "answer": "OFFSIDE",
    "topic": "De cancha",
    "clue": "Anglicismo para la posición adelantada.",
    "extra": "El asistente suele señalarlo levantando la bandera.",
    "level": 0
  },
  {
    "id": 47,
    "answer": "GAMBETA",
    "topic": "De cancha",
    "clue": "Recurso para dejar atrás a un rival con la pelota.",
    "extra": "Maradona y Messi hicieron de esto un arte.",
    "level": 0
  },
  {
    "id": 48,
    "answer": "CABEZAZO",
    "topic": "De cancha",
    "clue": "Remate que se hace con la frente.",
    "extra": "Es frecuente tras un centro desde la banda.",
    "level": 0
  },
  {
    "id": 49,
    "answer": "CHILENA",
    "topic": "De cancha",
    "clue": "Remate acrobático de espaldas al arco y con los pies en el aire.",
    "extra": "Bale hizo una en la final de Champions 2018.",
    "level": 0
  },
  {
    "id": 50,
    "answer": "LIVERPOOL",
    "topic": "Clubes",
    "clue": "Club inglés que juega en Anfield.",
    "extra": "Su hinchada canta You'll Never Walk Alone.",
    "level": 0
  },
  {
    "id": 51,
    "answer": "FRANCESCOLI",
    "topic": "River",
    "clue": "Ídolo uruguayo de River campeón de la Libertadores 1996.",
    "extra": "Le dicen el Príncipe y su nombre es Enzo.",
    "level": 1
  },
  {
    "id": 52,
    "answer": "PONZIO",
    "topic": "River",
    "clue": "Mediocampista que regresó de Zaragoza a River en 2012.",
    "extra": "Su nombre es Leonardo y usaba la 23.",
    "level": 1
  },
  {
    "id": 53,
    "answer": "PISCULICHI",
    "topic": "River",
    "clue": "Enganche decisivo para River en la Sudamericana 2014.",
    "extra": "Su nombre es Leonardo y llegó desde Argentinos Juniors.",
    "level": 1
  },
  {
    "id": 54,
    "answer": "QUINTERO",
    "topic": "River",
    "clue": "Zurdo colombiano que puso el 2-1 de River en Madrid en 2018.",
    "extra": "Su nombre es Juan Fernando.",
    "level": 1
  },
  {
    "id": 55,
    "answer": "ALMEYDA",
    "topic": "River",
    "clue": "Entrenador de River durante la B Nacional 2011/12.",
    "extra": "Como jugador lo apodaban el Pelado.",
    "level": 1
  },
  {
    "id": 56,
    "answer": "TREZEGUET",
    "topic": "River",
    "clue": "Hizo los dos goles ante Almirante Brown en el ascenso de 2012.",
    "extra": "Campeón del mundo con Francia en 1998.",
    "level": 1
  },
  {
    "id": 57,
    "answer": "BORRE",
    "topic": "River",
    "clue": "Colombiano que abrió de penal la semifinal de ida ante Boca en 2019.",
    "extra": "Sus nombres son Rafael Santos.",
    "level": 1
  },
  {
    "id": 58,
    "answer": "ORTEGA",
    "topic": "River",
    "clue": "Su primer club europeo, tras River, fue Valencia en 1997.",
    "extra": "Es el Burrito de Ledesma.",
    "level": 1
  },
  {
    "id": 59,
    "answer": "ABIDAL",
    "topic": "Barcelona",
    "clue": "Puyol le cedió levantar la Champions 2011.",
    "extra": "Defensor francés cuyo nombre es Éric.",
    "level": 1
  },
  {
    "id": 60,
    "answer": "BUSQUETS",
    "topic": "Barcelona",
    "clue": "Mediocentro del Barça en los equipos de Guardiola y Luis Enrique.",
    "extra": "Su nombre es Sergio.",
    "level": 1
  },
  {
    "id": 61,
    "answer": "DECO",
    "topic": "Barcelona",
    "clue": "Mediocampista que llegó del Porto campeón de Europa en 2004.",
    "extra": "Jugó para Portugal y su apodo tiene cuatro letras.",
    "level": 1
  },
  {
    "id": 62,
    "answer": "PUYOL",
    "topic": "Barcelona",
    "clue": "Capitán del Barça de larga melena y referente de la defensa.",
    "extra": "Su nombre es Carles.",
    "level": 1
  },
  {
    "id": 63,
    "answer": "GUARDIOLA",
    "topic": "Barcelona",
    "clue": "Entrenador del Barça durante el sextete de 2009.",
    "extra": "Su nombre es Josep y lo llaman Pep.",
    "level": 1
  },
  {
    "id": 64,
    "answer": "SERGI ROBERTO",
    "topic": "Barcelona",
    "clue": "Autor del sexto gol de la remontada 6-1 al PSG.",
    "extra": "Su nombre y apellido suman doce letras.",
    "level": 1
  },
  {
    "id": 65,
    "answer": "STOICHKOV",
    "topic": "Barcelona",
    "clue": "Delantero búlgaro del Dream Team de Cruyff.",
    "extra": "Su nombre es Hristo y ganó el Balón de Oro 1994.",
    "level": 1
  },
  {
    "id": 66,
    "answer": "YAYA TOURE",
    "topic": "Barcelona",
    "clue": "Volante marfileño que pasó del Barça al Manchester City.",
    "extra": "Llegó a Barcelona desde Monaco.",
    "level": 1
  },
  {
    "id": 67,
    "answer": "ABBONDANZIERI",
    "topic": "Boca",
    "clue": "Arquero que atajó para Boca en las copas de principios de los 2000.",
    "extra": "Su apodo es el Pato.",
    "level": 1
  },
  {
    "id": 68,
    "answer": "BERMUDEZ",
    "topic": "Boca",
    "clue": "Defensor colombiano que convirtió el último penal de la final de 2000.",
    "extra": "Lo apodan el Patrón.",
    "level": 1
  },
  {
    "id": 69,
    "answer": "CASCINI",
    "topic": "Boca",
    "clue": "Volante que cerró la tanda ante Milan en la Intercontinental 2003.",
    "extra": "Su nombre es Raúl.",
    "level": 1
  },
  {
    "id": 70,
    "answer": "DELGADO",
    "topic": "Boca",
    "clue": "Delantero que marcó en la ida de la final de la Libertadores 2001.",
    "extra": "Es el Chelo y su nombre es Marcelo.",
    "level": 1
  },
  {
    "id": 71,
    "answer": "PALACIO",
    "topic": "Boca",
    "clue": "Delantero de trencita que formó ataque con Palermo y Riquelme.",
    "extra": "Su nombre es Rodrigo.",
    "level": 1
  },
  {
    "id": 72,
    "answer": "FALCIONI",
    "topic": "Boca",
    "clue": "Entrenador del campeón invicto del Apertura 2011.",
    "extra": "Fue arquero y lo apodan el Emperador.",
    "level": 1
  },
  {
    "id": 73,
    "answer": "SCHIAVI",
    "topic": "Boca",
    "clue": "Defensor central conocido como el Flaco, campeón con Boca en 2003.",
    "extra": "Su nombre es Rolando.",
    "level": 1
  },
  {
    "id": 74,
    "answer": "BANEGA",
    "topic": "Boca",
    "clue": "Volante que pasó de Boca a Valencia en 2008.",
    "extra": "Su nombre es Éver.",
    "level": 1
  },
  {
    "id": 75,
    "answer": "LJUNGBERG",
    "topic": "Arsenal",
    "clue": "Volante sueco campeón con los Invencibles.",
    "extra": "Su nombre es Freddie y usó la 8.",
    "level": 1
  },
  {
    "id": 76,
    "answer": "RAMSEY",
    "topic": "Arsenal",
    "clue": "Autor del gol del triunfo en la final de FA Cup 2014.",
    "extra": "Es galés y se llama Aaron.",
    "level": 1
  },
  {
    "id": 77,
    "answer": "AUBAMEYANG",
    "topic": "Arsenal",
    "clue": "Hizo los dos goles de Arsenal en la final de FA Cup 2020.",
    "extra": "Su nombre es Pierre-Emerick.",
    "level": 1
  },
  {
    "id": 78,
    "answer": "CAZORLA",
    "topic": "Arsenal",
    "clue": "Mediocampista español ambidiestro que llegó de Málaga.",
    "extra": "Lo conocen como Santi.",
    "level": 1
  },
  {
    "id": 79,
    "answer": "LEHMANN",
    "topic": "Arsenal",
    "clue": "Arquero alemán del Arsenal de los Invencibles.",
    "extra": "Su nombre es Jens.",
    "level": 1
  },
  {
    "id": 80,
    "answer": "WILTORD",
    "topic": "Arsenal",
    "clue": "Marcó en Old Trafford el gol que aseguró la liga de 2002.",
    "extra": "Su nombre es Sylvain y era delantero francés.",
    "level": 1
  },
  {
    "id": 81,
    "answer": "OVERMARS",
    "topic": "Arsenal",
    "clue": "Extremo neerlandés que jugó en Arsenal y después en Barcelona.",
    "extra": "Su nombre es Marc y llegó al Arsenal desde Ajax.",
    "level": 1
  },
  {
    "id": 82,
    "answer": "CAMPBELL",
    "topic": "Arsenal",
    "clue": "Defensor que convirtió en la final de Champions 2006.",
    "extra": "Su nombre es Sol.",
    "level": 1
  },
  {
    "id": 83,
    "answer": "ALFARO",
    "topic": "Olimpo",
    "clue": "DT del ascenso aurinegro de diciembre de 2001.",
    "extra": "Su nombre es Gustavo.",
    "level": 1
  },
  {
    "id": 84,
    "answer": "MADELON",
    "topic": "Olimpo",
    "clue": "DT que ganó Apertura y Clausura de la B Nacional 2006/07 con Olimpo.",
    "extra": "Su nombre es Leonardo.",
    "level": 1
  },
  {
    "id": 85,
    "answer": "LASPADA",
    "topic": "Olimpo",
    "clue": "Defensor que marcó de tiro libre en el ascenso de 2001.",
    "extra": "Su nombre es Mauro.",
    "level": 1
  },
  {
    "id": 86,
    "answer": "ISMAEL BLANCO",
    "topic": "Olimpo",
    "clue": "Delantero que hizo 30 goles en la B Nacional 2006/07.",
    "extra": "Su apodo es Zungui.",
    "level": 1
  },
  {
    "id": 87,
    "answer": "FORLAN",
    "topic": "Mundiales",
    "clue": "Uruguayo que ganó el Balón de Oro de Sudáfrica 2010.",
    "extra": "Su nombre es Diego y lo apodan Cachavacha.",
    "level": 1
  },
  {
    "id": 88,
    "answer": "GRIEZMANN",
    "topic": "Selecciones",
    "clue": "Francés goleador de la Eurocopa 2016.",
    "extra": "Su nombre es Antoine.",
    "level": 1
  },
  {
    "id": 89,
    "answer": "KLOSE",
    "topic": "Mundiales",
    "clue": "Delantero alemán goleador del Mundial 2006.",
    "extra": "Su nombre es Miroslav.",
    "level": 1
  },
  {
    "id": 90,
    "answer": "BIELSA",
    "topic": "Entrenadores",
    "clue": "DT argentino del oro olímpico de Atenas 2004.",
    "extra": "Lo apodan el Loco y se llama Marcelo.",
    "level": 1
  },
  {
    "id": 91,
    "answer": "ROMARIO",
    "topic": "Mundiales",
    "clue": "Delantero brasileño elegido mejor jugador de USA 1994.",
    "extra": "También brilló en el Barça de Cruyff.",
    "level": 1
  },
  {
    "id": 92,
    "answer": "ZAGALLO",
    "topic": "Entrenadores",
    "clue": "DT de Brasil en el Mundial 1970.",
    "extra": "Había sido campeón como jugador en 1958 y 1962.",
    "level": 1
  },
  {
    "id": 93,
    "answer": "GABIGOL",
    "topic": "Libertadores",
    "clue": "Apodo del autor del doblete de Flamengo en la final de 2019.",
    "extra": "Su nombre es Gabriel Barbosa.",
    "level": 1
  },
  {
    "id": 94,
    "answer": "RABONA",
    "topic": "De cancha",
    "clue": "Gesto técnico en el que una pierna golpea la pelota por detrás de la otra.",
    "extra": "Erik Lamela convirtió goles famosos con este recurso.",
    "level": 1
  },
  {
    "id": 95,
    "answer": "PANENKA",
    "topic": "De cancha",
    "clue": "Apellido que da nombre al penal picado al centro.",
    "extra": "El gesto se hizo famoso en la final de la Eurocopa 1976.",
    "level": 1
  },
  {
    "id": 96,
    "answer": "TRIVELA",
    "topic": "De cancha",
    "clue": "Nombre usado para un remate o pase con el borde externo del pie.",
    "extra": "Ricardo Quaresma hizo famoso este recurso.",
    "level": 1
  },
  {
    "id": 97,
    "answer": "LIBERO",
    "topic": "De cancha",
    "clue": "Defensor que juega libre por detrás de los marcadores.",
    "extra": "Franz Beckenbauer fue un referente del puesto.",
    "level": 1
  },
  {
    "id": 98,
    "answer": "CARRILERO",
    "topic": "De cancha",
    "clue": "Jugador que recorre una banda en un esquema con tres centrales.",
    "extra": "Debe dar amplitud y colaborar en defensa.",
    "level": 1
  },
  {
    "id": 99,
    "answer": "ENGANCHE",
    "topic": "De cancha",
    "clue": "Nombre argentino del creador de juego que se ubica detrás de los delanteros.",
    "extra": "Riquelme fue un referente de esta posición.",
    "level": 1
  },
  {
    "id": 100,
    "answer": "PIVOTE",
    "topic": "De cancha",
    "clue": "Mediocampista que se ubica por delante de la defensa.",
    "extra": "Puede organizar la salida y equilibrar al equipo.",
    "level": 1
  },
  {
    "id": 101,
    "answer": "PEDERNERA",
    "topic": "River",
    "clue": "Centrodelantero de la formación clásica de La Máquina.",
    "extra": "Su nombre es Adolfo.",
    "level": 2
  },
  {
    "id": 102,
    "answer": "LABRUNA",
    "topic": "River",
    "clue": "Delantero de La Máquina y DT de River en el fin de la sequía de 1975.",
    "extra": "Su nombre es Ángel.",
    "level": 2
  },
  {
    "id": 103,
    "answer": "MUÑOZ",
    "topic": "River",
    "clue": "Puntero derecho de la delantera clásica de La Máquina.",
    "extra": "Su nombre es Juan Carlos; el apellido lleva Ñ.",
    "level": 2
  },
  {
    "id": 104,
    "answer": "LOUSTAU",
    "topic": "River",
    "clue": "Puntero izquierdo de La Máquina de River.",
    "extra": "Su nombre es Félix y lo apodaban Chaplin.",
    "level": 2
  },
  {
    "id": 105,
    "answer": "ASTRADA",
    "topic": "River",
    "clue": "Volante apodado el Negro y campeón de la Libertadores 1996.",
    "extra": "Su nombre es Leonardo y también fue DT de River.",
    "level": 2
  },
  {
    "id": 106,
    "answer": "PELLEGRINI",
    "topic": "River",
    "clue": "Entrenador de River campeón del Clausura 2003.",
    "extra": "Es chileno y lo apodan el Ingeniero.",
    "level": 2
  },
  {
    "id": 107,
    "answer": "SALAS",
    "topic": "River",
    "clue": "Hizo los dos goles ante São Paulo en la final de la Supercopa 1997.",
    "extra": "Su nombre es Marcelo y es chileno.",
    "level": 2
  },
  {
    "id": 108,
    "answer": "PEZZELLA",
    "topic": "River",
    "clue": "Defensor que hizo el gol de la Superfinal 2014 ante San Lorenzo.",
    "extra": "Su nombre es Germán.",
    "level": 2
  },
  {
    "id": 109,
    "answer": "GAMPER",
    "topic": "Barcelona",
    "clue": "Suizo que impulsó la fundación del FC Barcelona.",
    "extra": "Su nombre se recuerda en el trofeo amistoso que organiza el club.",
    "level": 2
  },
  {
    "id": 110,
    "answer": "SALINAS",
    "topic": "Barcelona",
    "clue": "Delantero que abrió el marcador de la final de la Recopa 1989.",
    "extra": "Su nombre es Julio.",
    "level": 2
  },
  {
    "id": 111,
    "answer": "LOPEZ REKARTE",
    "topic": "Barcelona",
    "clue": "Defensor que marcó el segundo gol en la final de la Recopa 1989.",
    "extra": "Su nombre es Luis María y compartió plantel con Salinas.",
    "level": 2
  },
  {
    "id": 112,
    "answer": "BAKERO",
    "topic": "Barcelona",
    "clue": "Mediocampista del Dream Team que llevaba el dorsal 6.",
    "extra": "Sus nombres son José Mari.",
    "level": 2
  },
  {
    "id": 113,
    "answer": "BEGIRISTAIN",
    "topic": "Barcelona",
    "clue": "Extremo del Dream Team, después director deportivo.",
    "extra": "Lo conocen como Txiki.",
    "level": 2
  },
  {
    "id": 114,
    "answer": "LAUDRUP",
    "topic": "Barcelona",
    "clue": "Danés del Dream Team que luego pasó al Real Madrid.",
    "extra": "Su nombre es Michael.",
    "level": 2
  },
  {
    "id": 115,
    "answer": "ZUBIZARRETA",
    "topic": "Barcelona",
    "clue": "Arquero del Barça en la primera Copa de Europa de 1992.",
    "extra": "Su nombre es Andoni.",
    "level": 2
  },
  {
    "id": 116,
    "answer": "ROBSON",
    "topic": "Barcelona",
    "clue": "Entrenador inglés del Barça de Ronaldo en 1996/97.",
    "extra": "Su nombre es Bobby.",
    "level": 2
  },
  {
    "id": 117,
    "answer": "ROJITAS",
    "topic": "Boca",
    "clue": "Apodo del habilidoso delantero Ángel Clemente Rojas.",
    "extra": "Ídolo de Boca de la década de 1960.",
    "level": 2
  },
  {
    "id": 118,
    "answer": "MARZOLINI",
    "topic": "Boca",
    "clue": "Lateral izquierdo histórico de Boca y de la selección argentina.",
    "extra": "Su nombre es Silvio.",
    "level": 2
  },
  {
    "id": 119,
    "answer": "MOUZO",
    "topic": "Boca",
    "clue": "Defensor que disputó 426 partidos oficiales con Boca.",
    "extra": "Su nombre es Roberto.",
    "level": 2
  },
  {
    "id": 120,
    "answer": "SUÑE",
    "topic": "Boca",
    "clue": "Capitán histórico apodado el Chapa.",
    "extra": "Su nombre es Rubén y su apellido lleva Ñ.",
    "level": 2
  },
  {
    "id": 121,
    "answer": "SERNA",
    "topic": "Boca",
    "clue": "Volante colombiano del Boca de Bianchi, conocido como Chicho.",
    "extra": "Su nombre es Mauricio.",
    "level": 2
  },
  {
    "id": 122,
    "answer": "BASUALDO",
    "topic": "Boca",
    "clue": "Mediocampista campeón de la Libertadores 2000, apodado Pepe.",
    "extra": "Su nombre es José y también fue campeón con Vélez en 1994.",
    "level": 2
  },
  {
    "id": 123,
    "answer": "ARRUABARRENA",
    "topic": "Boca",
    "clue": "Lateral apodado el Vasco que marcó dos veces en la ida de la final de 2000.",
    "extra": "Su nombre es Rodolfo y después fue DT de Boca.",
    "level": 2
  },
  {
    "id": 124,
    "answer": "GIUNTA",
    "topic": "Boca",
    "clue": "Volante de Boca de los años 90 famoso por su entrega.",
    "extra": "Su nombre es Blas.",
    "level": 2
  },
  {
    "id": 125,
    "answer": "CHAPMAN",
    "topic": "Arsenal",
    "clue": "Entrenador de la primera liga de Arsenal en 1930/31.",
    "extra": "Su nombre es Herbert.",
    "level": 2
  },
  {
    "id": 126,
    "answer": "SUNDERLAND",
    "topic": "Arsenal",
    "clue": "Apellido del autor del gol decisivo de la FA Cup 1979.",
    "extra": "Su nombre es Alan y marcó el 3-2 ante Manchester United.",
    "level": 2
  },
  {
    "id": 127,
    "answer": "THOMAS",
    "topic": "Arsenal",
    "clue": "Autor del gol que definió la liga de 1989 en Anfield.",
    "extra": "Su nombre es Michael.",
    "level": 2
  },
  {
    "id": 128,
    "answer": "PARLOUR",
    "topic": "Arsenal",
    "clue": "Autor del primer gol de la final de FA Cup 2002.",
    "extra": "Su nombre es Ray y lo apodaban el Pelé de Romford.",
    "level": 2
  },
  {
    "id": 129,
    "answer": "OLEARY",
    "topic": "Arsenal",
    "clue": "Apellido, sin apóstrofo, del defensor que jugó 722 partidos con Arsenal.",
    "extra": "Su nombre es David y es irlandés.",
    "level": 2
  },
  {
    "id": 130,
    "answer": "WINTERBURN",
    "topic": "Arsenal",
    "clue": "Lateral izquierdo del Arsenal de George Graham y del primer Wenger.",
    "extra": "Su nombre es Nigel.",
    "level": 2
  },
  {
    "id": 131,
    "answer": "GILBERTO SILVA",
    "topic": "Arsenal",
    "clue": "Volante brasileño del equipo de los Invencibles.",
    "extra": "Campeón del mundo con Brasil en 2002.",
    "level": 2
  },
  {
    "id": 132,
    "answer": "ROSICKY",
    "topic": "Arsenal",
    "clue": "Mediocampista checo que llegó del Dortmund en 2006.",
    "extra": "Su nombre es Tomáš y le decían el Pequeño Mozart.",
    "level": 2
  },
  {
    "id": 133,
    "answer": "CEFERINO DIAZ",
    "topic": "Olimpo",
    "clue": "Capitán que hizo dos goles ante Instituto en el ascenso de 2001.",
    "extra": "Su nombre empieza con C y su apellido tiene cuatro letras.",
    "level": 2
  },
  {
    "id": 134,
    "answer": "GAONA",
    "topic": "Olimpo",
    "clue": "Arquero titular del ascenso de 2001 con Alfaro.",
    "extra": "Sus nombres son Julio César.",
    "level": 2
  },
  {
    "id": 135,
    "answer": "TOMBOLINI",
    "topic": "Olimpo",
    "clue": "Arquero del equipo que ascendió con De Felippe en 2010.",
    "extra": "Su nombre es Laureano.",
    "level": 2
  },
  {
    "id": 136,
    "answer": "DE FELIPPE",
    "topic": "Olimpo",
    "clue": "Entrenador del ascenso aurinegro de 2010.",
    "extra": "Su nombre es Omar.",
    "level": 2
  },
  {
    "id": 137,
    "answer": "MADJER",
    "topic": "Copas europeas",
    "clue": "Argelino que marcó de taco para Porto en la final europea de 1987.",
    "extra": "Su nombre es Rabah.",
    "level": 2
  },
  {
    "id": 138,
    "answer": "RAHN",
    "topic": "Mundiales",
    "clue": "Autor del gol del triunfo alemán en la final de 1954.",
    "extra": "Su nombre es Helmut.",
    "level": 2
  },
  {
    "id": 139,
    "answer": "THURAM",
    "topic": "Mundiales",
    "clue": "Defensor francés que hizo los dos goles de la semifinal de 1998.",
    "extra": "Su nombre es Lilian.",
    "level": 2
  },
  {
    "id": 140,
    "answer": "BIERHOFF",
    "topic": "Selecciones",
    "clue": "Autor del gol de oro en la final de la Eurocopa 1996.",
    "extra": "Su nombre es Oliver.",
    "level": 2
  },
  {
    "id": 141,
    "answer": "CHARISTEAS",
    "topic": "Selecciones",
    "clue": "Autor del gol de Grecia en la final de la Eurocopa 2004.",
    "extra": "Su nombre es Angelos.",
    "level": 2
  },
  {
    "id": 142,
    "answer": "STINDL",
    "topic": "Selecciones",
    "clue": "Autor del gol de Alemania en la final de Confederaciones 2017.",
    "extra": "Su nombre es Lars.",
    "level": 2
  },
  {
    "id": 143,
    "answer": "SEEDORF",
    "topic": "Copas europeas",
    "clue": "Neerlandés campeón de Champions con Ajax, Real Madrid y Milan.",
    "extra": "Su nombre es Clarence.",
    "level": 2
  },
  {
    "id": 144,
    "answer": "MAKELELE",
    "topic": "De cancha",
    "clue": "Volante francés cuyo apellido se asocia al mediocentro defensivo.",
    "extra": "Su nombre es Claude y jugó en Real Madrid y Chelsea.",
    "level": 2
  },
  {
    "id": 145,
    "answer": "REDONDO",
    "topic": "De cancha",
    "clue": "Volante argentino zurdo que brilló en Real Madrid en los años 90.",
    "extra": "Su nombre es Fernando y es recordado por un taco en Old Trafford.",
    "level": 2
  },
  {
    "id": 146,
    "answer": "DESDOBLAMIENTO",
    "topic": "De cancha",
    "clue": "Movimiento en que un compañero pasa por afuera del poseedor de la pelota.",
    "extra": "Es común cuando el lateral supera al extremo por la banda.",
    "level": 2
  },
  {
    "id": 147,
    "answer": "COBERTURA",
    "topic": "De cancha",
    "clue": "Acción de un defensor que respalda al compañero que sale a marcar.",
    "extra": "Permite cerrar el espacio si el primer marcador es superado.",
    "level": 2
  },
  {
    "id": 148,
    "answer": "BASCULACION",
    "topic": "De cancha",
    "clue": "Desplazamiento del bloque hacia el sector donde está la pelota.",
    "extra": "Los jugadores se mueven juntos para achicar espacios.",
    "level": 2
  },
  {
    "id": 149,
    "answer": "ENTRELINEAS",
    "topic": "De cancha",
    "clue": "Recibir entre dos líneas del rival es jugar…",
    "extra": "Un enganche busca recibir allí, entre el medio y la defensa.",
    "level": 2
  },
  {
    "id": 150,
    "answer": "CONTRAPRESION",
    "topic": "De cancha",
    "clue": "Presión inmediata después de perder la pelota.",
    "extra": "El objetivo es recuperarla antes de que el rival pueda salir.",
    "level": 2
  }
];
if(typeof module!=="undefined")module.exports=WORDS;
