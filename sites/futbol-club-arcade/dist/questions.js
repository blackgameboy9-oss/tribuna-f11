// 250 preguntas renovadas: hechos desde 2000, 5 niveles y 40 preguntas de Olimpo.
// Fuente editable y años: sources/questions-2000.txt. Generar: python tools/build_questions.py
const RAW = [
  [
    [
      "¿Quién defendió el arco de River durante la conquista de la Sudamericana 2014?",
      "Marcelo Barovero",
      "Juan Pablo Carrizo",
      "Germán Lux",
      "Augusto Batalla",
      "Barovero fue el arquero titular del campeón de 2014.",
      "River"
    ],
    [
      "¿Qué defensor marcó el tercer gol de River en la vuelta de la final de la Libertadores 2015?",
      "Ramiro Funes Mori",
      "Gabriel Mercado",
      "Jonatan Maidana",
      "Leonel Vangioni",
      "Funes Mori cerró el 3-0 ante Tigres con un cabezazo.",
      "River"
    ],
    [
      "¿Quién dirigió a River en el título de la Liga Profesional 2023?",
      "Martín Demichelis",
      "Marcelo Gallardo",
      "Matías Almeyda",
      "Ramón Díaz",
      "Demichelis ganó la liga en su primer año al frente de River.",
      "River"
    ],
    [
      "¿Qué torneo local ganó River inmediatamente antes de disputar la Superfinal 2014?",
      "Torneo Final",
      "Torneo Inicial",
      "Copa Argentina",
      "Copa de la Liga",
      "El campeón del Torneo Final enfrentó a San Lorenzo en la Superfinal.",
      "River"
    ],
    [
      "¿A qué equipo derrotó River en la final de la Copa Argentina 2017?",
      "Atlético Tucumán",
      "Rosario Central",
      "Talleres",
      "Lanús",
      "River venció 2-1 al Decano.",
      "River"
    ],
    [
      "¿Contra qué club mexicano definió River la Libertadores 2015?",
      "Tigres",
      "Monterrey",
      "América",
      "Pachuca",
      "La final terminó 0-0 en México y 3-0 en el Monumental.",
      "River"
    ],
    [
      "¿Qué equipo eliminó a River por penales en la semifinal del Mundial de Clubes 2018?",
      "Al Ain",
      "Al Hilal",
      "Kashima Antlers",
      "Wydad Casablanca",
      "Al Ain avanzó a la final tras empatar 2-2 con River.",
      "River"
    ],
    [
      "¿Desde qué club español llegó Samuel Eto'o al Barcelona en 2004?",
      "Mallorca",
      "Valencia",
      "Sevilla",
      "Villarreal",
      "Eto'o venía de destacarse en Mallorca.",
      "Barcelona"
    ],
    [
      "¿En qué club jugaba Dani Alves antes de incorporarse al Barcelona en 2008?",
      "Sevilla",
      "Valencia",
      "Deportivo La Coruña",
      "Villarreal",
      "El lateral brasileño llegó procedente del Sevilla.",
      "Barcelona"
    ],
    [
      "¿Qué club inglés vendió a Thierry Henry al Barcelona en 2007?",
      "Arsenal",
      "Chelsea",
      "Liverpool",
      "Manchester United",
      "Henry dejó Arsenal después de ocho temporadas.",
      "Barcelona"
    ],
    [
      "¿De qué equipo llegó Luis Suárez al Barcelona en 2014?",
      "Liverpool",
      "Ajax",
      "Atlético de Madrid",
      "PSG",
      "Suárez había sido goleador de la Premier con Liverpool.",
      "Barcelona"
    ],
    [
      "¿Con qué equipo jugó Coutinho, cedido por el Barça, la Champions 2019/20?",
      "Bayern Múnich",
      "Inter",
      "Chelsea",
      "Borussia Dortmund",
      "Coutinho estaba cedido en el Bayern, que ganó esa edición.",
      "Barcelona"
    ],
    [
      "¿A qué entrenador destituido sucedió Xavi como técnico permanente del Barça en 2021?",
      "Ronald Koeman",
      "Ernesto Valverde",
      "Quique Setién",
      "Luis Enrique",
      "Sergi Barjuan fue interino entre Koeman y Xavi.",
      "Barcelona"
    ],
    [
      "¿Qué brasileño fue el máximo goleador del Barça en la Liga 2003/04?",
      "Ronaldinho",
      "Rivaldo",
      "Ronaldo",
      "Giovanni",
      "Ronaldinho hizo 15 goles ligueros en su primera temporada azulgrana.",
      "Barcelona"
    ],
    [
      "¿En qué año comenzó el tercer ciclo de Carlos Bianchi como técnico de Boca?",
      "2013",
      "2010",
      "2016",
      "2007",
      "Bianchi regresó al banco de Boca en 2013.",
      "Boca"
    ],
    [
      "¿Qué arquero de Boca fue decisivo en las tandas de penales de la Libertadores 2023?",
      "Sergio Romero",
      "Agustín Rossi",
      "Esteban Andrada",
      "Javier García",
      "Chiquito Romero atajó en las definiciones ante Nacional, Racing y Palmeiras.",
      "Boca"
    ],
    [
      "¿Quién venció a Boca en la final de la Libertadores 2023?",
      "Fluminense",
      "Flamengo",
      "Palmeiras",
      "Athletico Paranaense",
      "Fluminense ganó 2-1 en tiempo suplementario.",
      "Boca"
    ],
    [
      "¿Qué entrenador terminó al frente del Boca campeón de la Superliga 2019/20?",
      "Miguel Ángel Russo",
      "Gustavo Alfaro",
      "Guillermo Barros Schelotto",
      "Sebastián Battaglia",
      "Russo asumió durante esa temporada y Boca ganó la liga.",
      "Boca"
    ],
    [
      "¿Qué club ecuatoriano eliminó a Boca en la semifinal de la Libertadores 2016?",
      "Independiente del Valle",
      "Liga de Quito",
      "Barcelona de Guayaquil",
      "Emelec",
      "Independiente del Valle ganó los dos partidos de la serie.",
      "Boca"
    ],
    [
      "¿Qué arquero fue titular en el Boca campeón de la Liga Profesional 2022?",
      "Agustín Rossi",
      "Sergio Romero",
      "Esteban Andrada",
      "Roberto Abbondanzieri",
      "Rossi fue una pieza clave del campeón de 2022.",
      "Boca"
    ],
    [
      "¿A qué club italiano pasó Nahitan Nández desde Boca en 2019?",
      "Cagliari",
      "Torino",
      "Genoa",
      "Fiorentina",
      "El uruguayo continuó su carrera en Cagliari.",
      "Boca"
    ],
    [
      "¿Desde qué equipo de Londres llegó Declan Rice al Arsenal en 2023?",
      "West Ham",
      "Chelsea",
      "Tottenham",
      "Crystal Palace",
      "Rice llegó tras ganar la Conference League con West Ham.",
      "Arsenal"
    ],
    [
      "¿Qué club vendió a Gabriel Jesus al Arsenal en 2022?",
      "Manchester City",
      "Liverpool",
      "Chelsea",
      "Everton",
      "El brasileño pasó del City al equipo de Arteta.",
      "Arsenal"
    ],
    [
      "¿De qué equipo llegó Oleksandr Zinchenko al Arsenal en 2022?",
      "Manchester City",
      "Chelsea",
      "Leicester",
      "Wolverhampton",
      "Zinchenko volvió a trabajar con Arteta tras coincidir en Manchester.",
      "Arsenal"
    ],
    [
      "¿En qué club inglés jugaba Ben White antes de fichar por Arsenal en 2021?",
      "Brighton",
      "Southampton",
      "Brentford",
      "Burnley",
      "Arsenal lo compró al Brighton.",
      "Arsenal"
    ],
    [
      "¿Qué club francés vendió a Gabriel Magalhães al Arsenal en 2020?",
      "Lille",
      "Lyon",
      "Monaco",
      "Rennes",
      "Gabriel llegó desde el Lille.",
      "Arsenal"
    ],
    [
      "¿Quién fue elegido entrenador permanente del Arsenal después del interinato de Ljungberg en 2019?",
      "Mikel Arteta",
      "Unai Emery",
      "Patrick Vieira",
      "Thierry Henry",
      "Arteta asumió en diciembre de 2019.",
      "Arsenal"
    ],
    [
      "¿Qué equipo eliminó al Arsenal de la Europa League 2019/20 con un gol tardío en Londres?",
      "Olympiacos",
      "Benfica",
      "Sporting de Portugal",
      "Villarreal",
      "El Arabi marcó en el suplementario para Olympiacos.",
      "Arsenal"
    ],
    [
      "¿Hasta qué instancia llegó Olimpo en la Copa Argentina 2017, su mejor campaña en esa copa?",
      "Cuartos de final",
      "Octavos de final",
      "Semifinales",
      "Final",
      "Olimpo alcanzó los cuartos y cayó ante Deportivo Morón.",
      "Olimpo"
    ],
    [
      "¿Con qué marcador venció Olimpo a Racing en la Copa Argentina 2017 después de estar 0-2?",
      "4-2",
      "3-2",
      "4-3",
      "3-0",
      "El Aurinegro dio vuelta el partido y ganó 4-2.",
      "Olimpo"
    ],
    [
      "¿A qué categoría descendió Olimpo al finalizar la B Nacional 2018/19?",
      "Federal A",
      "Primera B Metropolitana",
      "Primera C",
      "Torneo Regional Amateur",
      "Tras ese descenso, Olimpo pasó a competir en el Federal A.",
      "Olimpo"
    ],
    [
      "¿En qué provincia enfrentó Olimpo a Boca por la Copa Argentina 2023?",
      "Chaco",
      "Formosa",
      "Santiago del Estero",
      "Salta",
      "Se jugó en el estadio Centenario de Resistencia, Chaco.",
      "Olimpo"
    ],
    [
      "¿En qué puesto terminó Olimpo el Clausura 2011?",
      "Cuarto",
      "Sexto",
      "Segundo",
      "Octavo",
      "Olimpo completó una gran campaña y terminó cuarto.",
      "Olimpo"
    ],
    [
      "¿A qué equipo goleó Olimpo 3-0 en la última fecha de 2017 para asegurar la permanencia?",
      "Aldosivi",
      "Quilmes",
      "Sarmiento",
      "Temperley",
      "El triunfo en Mar del Plata aseguró su continuidad en Primera.",
      "Olimpo"
    ],
    [
      "¿Qué equipo eliminó a Olimpo por penales en la Copa Argentina 2024?",
      "Platense",
      "Tigre",
      "Banfield",
      "Sarmiento",
      "Empataron 0-0 y Platense ganó la tanda 4-2.",
      "Olimpo"
    ],
    [
      "¿Quién hizo dos goles para Olimpo en el 3-0 a Boca de septiembre de 2013?",
      "Martín Pérez Guedes",
      "Ezequiel Cerutti",
      "Agustín Vuletich",
      "Damián Musto",
      "Pérez Guedes marcó un doblete y Vuletich completó la goleada.",
      "Olimpo"
    ],
    [
      "¿Qué selección empató 1-1 con Argentina y la dejó afuera del Mundial 2002?",
      "Suecia",
      "Dinamarca",
      "Inglaterra",
      "Nigeria",
      "El empate ante Suecia cerró la participación argentina.",
      "General"
    ],
    [
      "¿Qué selección eliminó a Brasil en los cuartos del Mundial 2006?",
      "Francia",
      "Portugal",
      "Alemania",
      "Italia",
      "Francia ganó 1-0 con gol de Thierry Henry.",
      "General"
    ],
    [
      "¿Quién marcó el único gol de la final del Mundial 2010?",
      "Andrés Iniesta",
      "David Villa",
      "Xavi Hernández",
      "Fernando Torres",
      "Iniesta anotó en el tiempo suplementario contra Países Bajos.",
      "General"
    ],
    [
      "¿Qué selección terminó primera en el grupo de Uruguay, Italia e Inglaterra en Brasil 2014?",
      "Costa Rica",
      "Uruguay",
      "Italia",
      "Inglaterra",
      "Costa Rica lideró el llamado grupo de la muerte.",
      "General"
    ],
    [
      "¿Quién derrotó 2-0 a Alemania y la dejó afuera del Mundial 2018?",
      "Corea del Sur",
      "Japón",
      "México",
      "Suecia",
      "Los dos goles coreanos llegaron en tiempo de descuento.",
      "General"
    ],
    [
      "¿Qué selección eliminó a Portugal en los cuartos del Mundial 2022?",
      "Marruecos",
      "Croacia",
      "Senegal",
      "Suiza",
      "Marruecos ganó 1-0 y llegó a semifinales.",
      "General"
    ],
    [
      "¿Qué selección ganó la Euro 2016 tras pasar de grupo como tercera?",
      "Portugal",
      "Francia",
      "Gales",
      "Bélgica",
      "Portugal avanzó con tres empates y terminó campeón.",
      "General"
    ],
    [
      "¿Qué club ganó invicto su primera Libertadores en 2012?",
      "Corinthians",
      "Fluminense",
      "Atlético Mineiro",
      "Athletico Paranaense",
      "Corinthians levantó el trofeo sin perder un partido.",
      "General"
    ],
    [
      "¿Qué club ganó su primera Copa Libertadores en 2014?",
      "San Lorenzo",
      "Huracán",
      "Lanús",
      "Vélez",
      "San Lorenzo venció a Nacional de Paraguay en la final.",
      "General"
    ],
    [
      "¿Quién ganó la Sudamericana 2020, cuya final se jugó en enero de 2021?",
      "Defensa y Justicia",
      "Lanús",
      "Independiente",
      "Colón",
      "Defensa derrotó 3-0 a Lanús en Córdoba.",
      "General"
    ],
    [
      "¿Qué club español ganó la Europa League 2020/21 frente al Manchester United?",
      "Villarreal",
      "Sevilla",
      "Valencia",
      "Athletic Club",
      "Villarreal se impuso en una extensa tanda de penales.",
      "General"
    ],
    [
      "¿Qué equipo italiano enfrentó al Manchester City en la final de la Champions 2023?",
      "Inter",
      "Milan",
      "Juventus",
      "Napoli",
      "Inter perdió 1-0 en Estambul.",
      "General"
    ],
    [
      "¿Qué club eliminó al Real Madrid y a Juventus antes de la semifinal de Champions 2019?",
      "Ajax",
      "Lyon",
      "Porto",
      "PSV",
      "Ajax eliminó a ambos y después cayó ante Tottenham.",
      "General"
    ],
    [
      "¿Qué club ganó la Bundesliga 2023/24 sin perder partidos?",
      "Bayer Leverkusen",
      "Bayern Múnich",
      "Borussia Dortmund",
      "RB Leipzig",
      "El equipo de Xabi Alonso terminó invicto en la liga.",
      "General"
    ]
  ],
  [
    [
      "¿Qué rival de River recibió los tres goles de Alario en la final de Copa Argentina 2016?",
      "Rosario Central",
      "Atlético Tucumán",
      "Huracán",
      "Gimnasia La Plata",
      "Alario hizo tres y Alonso uno en el 4-3 a Central.",
      "River"
    ],
    [
      "¿Quién marcó el gol de River ante Sanfrecce Hiroshima en el Mundial de Clubes 2015?",
      "Lucas Alario",
      "Carlos Sánchez",
      "Gonzalo Martínez",
      "Rodrigo Mora",
      "Su cabezazo le dio a River el pase a la final.",
      "River"
    ],
    [
      "¿Qué club del ascenso enfrentó River en la semifinal de Copa Argentina 2019?",
      "Estudiantes de Buenos Aires",
      "Estudiantes de Río Cuarto",
      "Almagro",
      "Deportivo Morón",
      "River venció 2-0 a Estudiantes de Buenos Aires.",
      "River"
    ],
    [
      "¿Qué equipo remontó un 0-2 ante River en la vuelta de la semifinal de Libertadores 2017?",
      "Lanús",
      "Independiente",
      "Grêmio",
      "San Lorenzo",
      "Lanús ganó 4-2 y avanzó por el global de 4-3.",
      "River"
    ],
    [
      "¿Contra qué equipo colombiano ganó River la Recopa Sudamericana 2016?",
      "Independiente Santa Fe",
      "Atlético Nacional",
      "Junior",
      "Deportivo Cali",
      "River empató en Bogotá y ganó 2-1 en Buenos Aires.",
      "River"
    ],
    [
      "¿Quién era el técnico de River en el Torneo Final 2014?",
      "Ramón Díaz",
      "Marcelo Gallardo",
      "Matías Almeyda",
      "Ángel Cappa",
      "Ramón Díaz cerró su ciclo con ese título y la Superfinal.",
      "River"
    ],
    [
      "¿Qué jugador de River convirtió en la final de la Libertadores 2019?",
      "Rafael Santos Borré",
      "Lucas Pratto",
      "Matías Suárez",
      "Ignacio Scocco",
      "Borré abrió el marcador contra Flamengo.",
      "River"
    ],
    [
      "¿Qué delantero sueco dio las asistencias de los dos goles del Barça en la final de Champions 2006?",
      "Henrik Larsson",
      "Zlatan Ibrahimović",
      "Marcus Allbäck",
      "Johan Elmander",
      "Larsson asistió a Eto'o y a Belletti contra Arsenal.",
      "Barcelona"
    ],
    [
      "¿Qué jugador marcó el gol del Barça en el suplementario de la final del Mundial de Clubes 2009?",
      "Lionel Messi",
      "Pedro",
      "Bojan Krkić",
      "Thierry Henry",
      "Messi definió con el pecho ante Estudiantes.",
      "Barcelona"
    ],
    [
      "¿Qué delantero español del Barça marcó el tercer gol en Wembley en la final de Champions 2011?",
      "David Villa",
      "Pedro",
      "Bojan Krkić",
      "Jeffrén",
      "Villa cerró el 3-1 con un remate al ángulo.",
      "Barcelona"
    ],
    [
      "¿Qué mediocampista marcó el primer gol del Barça en la final de Champions 2015?",
      "Ivan Rakitić",
      "Andrés Iniesta",
      "Sergio Busquets",
      "Xavi Hernández",
      "Rakitić abrió el 3-1 frente a Juventus.",
      "Barcelona"
    ],
    [
      "¿Qué futbolista anotó el sexto gol de la remontada 6-1 contra PSG en 2017?",
      "Sergi Roberto",
      "Neymar",
      "Luis Suárez",
      "Lionel Messi",
      "Sergi Roberto convirtió sobre el final tras un envío de Neymar.",
      "Barcelona"
    ],
    [
      "¿Qué arquero ganó el Zamora con el Barça en la Liga 2022/23?",
      "Marc-André ter Stegen",
      "Claudio Bravo",
      "Jasper Cillessen",
      "Iñaki Peña",
      "Ter Stegen fue el arquero menos goleado de esa liga.",
      "Barcelona"
    ],
    [
      "¿Qué club alemán vendió a Ter Stegen al Barça en 2014?",
      "Borussia Mönchengladbach",
      "Bayer Leverkusen",
      "Schalke 04",
      "Wolfsburgo",
      "Llegó desde el Mönchengladbach.",
      "Barcelona"
    ],
    [
      "¿De qué país era Cúcuta Deportivo, rival de Boca en la semifinal de Libertadores 2007?",
      "Colombia",
      "Ecuador",
      "Venezuela",
      "Perú",
      "Boca perdió 3-1 de visitante y ganó 3-0 en la Bombonera.",
      "Boca"
    ],
    [
      "¿Qué rival enfrentó Boca en la Supercopa Argentina que ganó 3-0 con tres goles de Benedetto en marzo de 2023?",
      "Patronato",
      "Tigre",
      "Talleres",
      "Argentinos Juniors",
      "Boca venció a Patronato en la Supercopa correspondiente a la temporada 2022.",
      "Boca"
    ],
    [
      "¿Quién anotó el gol de Boca en la ida de la final de Libertadores 2012?",
      "Facundo Roncaglia",
      "Santiago Silva",
      "Pablo Mouche",
      "Darío Cvitanich",
      "Roncaglia marcó en el empate 1-1 con Corinthians.",
      "Boca"
    ],
    [
      "¿Quién hizo el gol del 1-0 a Gimnasia que selló la Superliga 2019/20?",
      "Carlos Tevez",
      "Ramón Ábila",
      "Sebastián Villa",
      "Franco Soldano",
      "Tevez convirtió en la última fecha en la Bombonera.",
      "Boca"
    ],
    [
      "¿Qué rival le ganó 1-0 a Boca en el último partido del triangular del Apertura 2008?",
      "Tigre",
      "San Lorenzo",
      "Lanús",
      "Estudiantes",
      "Boca perdió con Tigre, pero ganó el triangular por diferencia de gol.",
      "Boca"
    ],
    [
      "¿A qué equipo le ganó Boca la final de la Copa de la Liga 2022?",
      "Tigre",
      "Argentinos Juniors",
      "Racing",
      "Banfield",
      "Boca ganó 3-0 en Córdoba.",
      "Boca"
    ],
    [
      "¿Qué equipo fue rival de Boca en la final de la Copa Argentina 2015?",
      "Rosario Central",
      "San Lorenzo",
      "Huracán",
      "River",
      "Boca venció 2-0 a Central.",
      "Boca"
    ],
    [
      "¿A qué rival venció Arsenal en la semifinal de la FA Cup 2020?",
      "Manchester City",
      "Manchester United",
      "Liverpool",
      "Tottenham",
      "Aubameyang hizo los dos goles del 2-0.",
      "Arsenal"
    ],
    [
      "¿Contra quién remontó Arsenal un 0-2 en la final de FA Cup 2014?",
      "Hull City",
      "Wigan",
      "Reading",
      "Stoke City",
      "Arsenal ganó 3-2 en tiempo suplementario.",
      "Arsenal"
    ],
    [
      "¿Qué equipo perdió la final de FA Cup 2017 ante Arsenal?",
      "Chelsea",
      "Manchester City",
      "Liverpool",
      "Leicester",
      "Arsenal ganó 2-1 con goles de Alexis Sánchez y Ramsey.",
      "Arsenal"
    ],
    [
      "¿Qué equipo eliminó Arsenal en la semifinal de Europa League 2019?",
      "Valencia",
      "Napoli",
      "Villarreal",
      "Sevilla",
      "Arsenal ganó en Londres y en Mestalla.",
      "Arsenal"
    ],
    [
      "¿Qué delantero llegó de Borussia Dortmund al Arsenal en enero de 2018?",
      "Pierre-Emerick Aubameyang",
      "Alexandre Lacazette",
      "Olivier Giroud",
      "Nicolas Pépé",
      "Aubameyang llegó desde Dortmund.",
      "Arsenal"
    ],
    [
      "¿Desde qué equipo fichó Arsenal a Mesut Özil en 2013?",
      "Real Madrid",
      "Werder Bremen",
      "Schalke 04",
      "Bayern Múnich",
      "Özil dejó el Real Madrid para jugar en Londres.",
      "Arsenal"
    ],
    [
      "¿Qué rival eliminó Arsenal por penales en octavos de Champions 2024?",
      "Porto",
      "Benfica",
      "Sporting de Portugal",
      "Braga",
      "David Raya fue decisivo en la tanda ante Porto.",
      "Arsenal"
    ],
    [
      "¿Quién convirtió el gol del triunfo de Olimpo sobre Ferro por Copa Argentina 2017?",
      "Fernando Coniglio",
      "Franco Troyansky",
      "Emiliano Tellechea",
      "David Vega",
      "Coniglio marcó el único tanto del encuentro.",
      "Olimpo"
    ],
    [
      "¿Quién dirigía a Olimpo en el 4-2 a Racing de la Copa Argentina 2017?",
      "Mario Sciacqua",
      "Rubén Forestello",
      "Walter Perazzo",
      "Diego Osella",
      "Sciacqua estaba al frente del equipo en esa remontada.",
      "Olimpo"
    ],
    [
      "¿Quién hizo un doblete en el 3-2 de Olimpo a Gimnasia de Mendoza por Copa Argentina 2017?",
      "Emiliano Tellechea",
      "Franco Troyansky",
      "Rodrigo Caballuci",
      "Fernando Coniglio",
      "Tellechea convirtió dos de los tres goles aurinegros.",
      "Olimpo"
    ],
    [
      "¿Quién eliminó a Olimpo en los cuartos de Copa Argentina 2017?",
      "Deportivo Morón",
      "Atlético Tucumán",
      "Rosario Central",
      "Talleres",
      "Morón ganó 1-0 y llegó a semifinales.",
      "Olimpo"
    ],
    [
      "¿Qué dupla marcó para Olimpo en el 2-0 a Boca en la Bombonera en 2011?",
      "Martín Rolle y Julio Furch",
      "Delorte y Bareiro",
      "Galván y Litre",
      "Salom y Franzoia",
      "Rolle abrió el marcador y Furch convirtió el segundo.",
      "Olimpo"
    ],
    [
      "¿Qué delantero hizo un doblete para Olimpo ante Lanús en el 3-2 de marzo de 2008?",
      "Leonardo Ulloa",
      "Josemir Lujambio",
      "Leandro González",
      "Alejandro Delorte",
      "Ulloa hizo dos goles de cabeza.",
      "Olimpo"
    ],
    [
      "¿Qué técnico dirigía a Olimpo en el 4-0 sobre River del Apertura 2007?",
      "Roberto Saporiti",
      "Leonardo Madelón",
      "Omar De Felippe",
      "Lalo Vega",
      "Saporiti era el entrenador aurinegro en esa goleada.",
      "Olimpo"
    ],
    [
      "¿Con cuántos puntos terminó Olimpo la B Nacional 2009/10 que ganó?",
      "71",
      "68",
      "74",
      "65",
      "El campeón sumó 71 puntos en 38 partidos.",
      "Olimpo"
    ],
    [
      "¿Qué selección ganó la Euro 2004 derrotando dos veces a Portugal, incluida la final?",
      "Grecia",
      "República Checa",
      "Dinamarca",
      "Suecia",
      "Grecia ganó el partido inaugural y la final ante Portugal.",
      "General"
    ],
    [
      "¿Qué jugador italiano marcó el empate en la final del Mundial 2006?",
      "Marco Materazzi",
      "Fabio Cannavaro",
      "Luca Toni",
      "Alessandro Del Piero",
      "Materazzi empató de cabeza después del penal de Zidane.",
      "General"
    ],
    [
      "¿Qué arquero detuvo el penal de Cardozo en España-Paraguay del Mundial 2010?",
      "Iker Casillas",
      "Pepe Reina",
      "Víctor Valdés",
      "David de Gea",
      "Casillas mantuvo el 0-0 en los cuartos de final.",
      "General"
    ],
    [
      "¿Qué selección eliminó a Chile por penales en los octavos de Brasil 2014?",
      "Brasil",
      "Países Bajos",
      "Colombia",
      "Alemania",
      "Brasil pasó tras el empate 1-1.",
      "General"
    ],
    [
      "¿Qué selección venció a España por penales en Rusia 2018?",
      "Rusia",
      "Croacia",
      "Suecia",
      "Dinamarca",
      "El anfitrión avanzó a cuartos tras empatar 1-1.",
      "General"
    ],
    [
      "¿Quién marcó el gol de Marruecos para eliminar a Portugal en Qatar 2022?",
      "Youssef En-Nesyri",
      "Hakim Ziyech",
      "Achraf Hakimi",
      "Sofiane Boufal",
      "En-Nesyri convirtió de cabeza el único gol.",
      "General"
    ],
    [
      "¿Qué equipo argentino ganó la Sudamericana 2007?",
      "Arsenal de Sarandí",
      "Lanús",
      "Estudiantes",
      "Vélez",
      "Arsenal superó al América de México en la final.",
      "General"
    ],
    [
      "¿Quién ganó la Libertadores 2010 frente a Chivas?",
      "Internacional",
      "Cruzeiro",
      "Grêmio",
      "São Paulo",
      "El club de Porto Alegre ganó su segunda Libertadores.",
      "General"
    ],
    [
      "¿Qué club colombiano ganó la Libertadores 2016?",
      "Atlético Nacional",
      "Independiente Santa Fe",
      "Deportivo Cali",
      "Once Caldas",
      "Atlético Nacional venció a Independiente del Valle.",
      "General"
    ],
    [
      "¿Qué equipo ganó la primera Copa de la Liga Profesional, en 2021?",
      "Colón",
      "Racing",
      "Banfield",
      "Tigre",
      "Colón goleó 3-0 a Racing en la final.",
      "General"
    ],
    [
      "¿Qué equipo italiano ganó la Serie A 2022/23 con Luciano Spalletti?",
      "Napoli",
      "Inter",
      "Milan",
      "Roma",
      "Napoli se consagró después de 33 años.",
      "General"
    ],
    [
      "¿Qué selección eliminó a Francia por penales en la Euro jugada en 2021?",
      "Suiza",
      "Bélgica",
      "España",
      "Croacia",
      "Suiza remontó un 1-3 y ganó la tanda.",
      "General"
    ],
    [
      "¿Quién abrió el marcador de Argentina ante Chile por el tercer puesto de Copa América 2019?",
      "Sergio Agüero",
      "Paulo Dybala",
      "Lionel Messi",
      "Giovani Lo Celso",
      "Agüero marcó tras un tiro libre rápido de Messi.",
      "General"
    ],
    [
      "¿Qué selección fue subcampeona de la Copa América 2024?",
      "Colombia",
      "Uruguay",
      "Brasil",
      "Canadá",
      "Colombia perdió la final 1-0 en tiempo suplementario.",
      "General"
    ]
  ],
  [
    [
      "¿En qué estadio remontó River la serie ante Cruzeiro con un 3-0 por Libertadores?",
      "Mineirão",
      "Independência",
      "Maracaná",
      "Morumbi",
      "River revirtió en Belo Horizonte el 0-1 de la ida.",
      "River"
    ],
    [
      "¿Quién empató para River en la ida de la final Sudamericana 2014 ante Atlético Nacional?",
      "Leonardo Pisculichi",
      "Rodrigo Mora",
      "Carlos Sánchez",
      "Leonel Vangioni",
      "Pisculichi convirtió de zurda desde fuera del área.",
      "River"
    ],
    [
      "¿Qué jugador de River hizo cinco goles ante Jorge Wilstermann en la Libertadores 2017?",
      "Ignacio Scocco",
      "Lucas Alario",
      "Sebastián Driussi",
      "Rodrigo Mora",
      "Scocco marcó cinco tantos en el 8-0 del Monumental.",
      "River"
    ],
    [
      "¿Qué equipo eliminó a River en octavos de la Copa de la Superliga 2019?",
      "Atlético Tucumán",
      "Tigre",
      "Colón",
      "Defensa y Justicia",
      "El Decano pasó tras ganar 3-0 y perder 4-1.",
      "River"
    ],
    [
      "¿Qué delantero de River hizo cuatro goles a Patronato en la Liga Profesional 2021?",
      "Julián Álvarez",
      "Rafael Borré",
      "Federico Girotti",
      "Matías Suárez",
      "Álvarez marcó cuatro en el 5-0 del Monumental.",
      "River"
    ],
    [
      "¿Qué rival impidió que River llegara a cuartos de la Libertadores 2022?",
      "Vélez",
      "Talleres",
      "Colón",
      "Argentinos Juniors",
      "Vélez ganó 1-0 en Liniers y empató en el Monumental.",
      "River"
    ],
    [
      "¿Qué club brasileño cedió a D’Alessandro a River en 2016?",
      "Internacional",
      "Grêmio",
      "São Paulo",
      "Palmeiras",
      "D’Alessandro volvió a River a préstamo desde Internacional.",
      "River"
    ],
    [
      "¿Qué entrenador dirigía al Barça cuando perdió la final de Copa del Rey 2014 ante Real Madrid?",
      "Gerardo Martino",
      "Tito Vilanova",
      "Luis Enrique",
      "Pep Guardiola",
      "El Tata Martino dirigió al Barça en la temporada 2013/14.",
      "Barcelona"
    ],
    [
      "¿Quién puso el 2-0 parcial del Barça ante Chelsea en la semifinal de Champions 2012 en el Camp Nou?",
      "Andrés Iniesta",
      "Lionel Messi",
      "Alexis Sánchez",
      "Cesc Fàbregas",
      "Iniesta convirtió antes del descuento de Ramires.",
      "Barcelona"
    ],
    [
      "¿Qué jugador puso el 2-1 del Barça ante Juventus en la final de Champions 2015?",
      "Luis Suárez",
      "Neymar",
      "Lionel Messi",
      "Ivan Rakitić",
      "Suárez aprovechó el rebote de Buffon y adelantó otra vez al Barça.",
      "Barcelona"
    ],
    [
      "¿Qué club ruso ganó 2-1 en el Camp Nou durante la Champions 2009/10?",
      "Rubin Kazán",
      "CSKA Moscú",
      "Zenit",
      "Spartak Moscú",
      "Rubin sorprendió al Barça en la fase de grupos de octubre de 2009.",
      "Barcelona"
    ],
    [
      "¿Qué jugador empató para el Barça antes del suplementario contra Estudiantes en el Mundial de Clubes 2009?",
      "Pedro",
      "Lionel Messi",
      "Thierry Henry",
      "Seydou Keita",
      "Pedro marcó de cabeza sobre el final del tiempo reglamentario.",
      "Barcelona"
    ],
    [
      "¿Qué rival derrotó al Barça en la final de la Supercopa de España disputada en enero de 2021?",
      "Athletic Club",
      "Real Sociedad",
      "Atlético de Madrid",
      "Valencia",
      "Athletic ganó 3-2 en tiempo suplementario.",
      "Barcelona"
    ],
    [
      "¿Quién fue el máximo goleador de la Liga española 2015/16?",
      "Luis Suárez",
      "Lionel Messi",
      "Cristiano Ronaldo",
      "Neymar",
      "Suárez ganó el Pichichi con 40 goles.",
      "Barcelona"
    ],
    [
      "¿Qué arquero colombiano fue figura ante Boca en la final de Libertadores 2004?",
      "Juan Carlos Henao",
      "Óscar Córdoba",
      "Miguel Calero",
      "Faryd Mondragón",
      "Henao defendía el arco de Once Caldas.",
      "Boca"
    ],
    [
      "¿En qué estadio mexicano jugó Boca la ida de la final Sudamericana 2005 ante Pumas?",
      "Olímpico Universitario",
      "Azteca",
      "Jalisco",
      "Nemesio Díez",
      "La ida se jugó en la cancha de Pumas y terminó 1-1.",
      "Boca"
    ],
    [
      "¿Quién convirtió el primer gol de Boca en la ida de la final de Libertadores 2007?",
      "Rodrigo Palacio",
      "Juan Román Riquelme",
      "Martín Palermo",
      "Pablo Ledesma",
      "Palacio abrió el 3-0 frente a Grêmio.",
      "Boca"
    ],
    [
      "¿Qué dupla marcó para Boca en el 2-2 de la vuelta de semifinales de Libertadores ante Palmeiras?",
      "Ábila y Benedetto",
      "Benedetto y Pavón",
      "Ábila y Tevez",
      "Zárate y Pavón",
      "Ábila abrió el marcador y Benedetto convirtió el empate definitivo.",
      "Boca"
    ],
    [
      "¿Qué arquero de Boca fue titular en las semifinales de Libertadores 2019 ante River?",
      "Esteban Andrada",
      "Agustín Rossi",
      "Sergio Romero",
      "Guillermo Sara",
      "Andrada defendió el arco en ambos partidos.",
      "Boca"
    ],
    [
      "¿Qué club eliminó a Boca por penales en la Libertadores 2021?",
      "Atlético Mineiro",
      "Corinthians",
      "Internacional",
      "Santos",
      "La serie terminó sin goles y Mineiro ganó la tanda.",
      "Boca"
    ],
    [
      "¿Qué club uruguayo enfrentó Boca en los octavos de Libertadores 2023?",
      "Nacional",
      "Peñarol",
      "Liverpool",
      "Defensor Sporting",
      "Boca eliminó a Nacional por penales en la Bombonera.",
      "Boca"
    ],
    [
      "¿Qué rival de Arsenal tuvo un penal atajado por Lehmann en la semifinal de Champions 2006?",
      "Villarreal",
      "Real Madrid",
      "Juventus",
      "Benfica",
      "Lehmann le detuvo el penal a Riquelme en la vuelta.",
      "Arsenal"
    ],
    [
      "¿Quién hizo el gol del título del Arsenal en el suplementario de la final de FA Cup 2014?",
      "Aaron Ramsey",
      "Santi Cazorla",
      "Laurent Koscielny",
      "Olivier Giroud",
      "Ramsey convirtió el 3-2 definitivo contra Hull City.",
      "Arsenal"
    ],
    [
      "¿Qué delantero marcó el primer gol de Arsenal en la final de FA Cup 2015?",
      "Theo Walcott",
      "Olivier Giroud",
      "Alexis Sánchez",
      "Danny Welbeck",
      "Walcott abrió el 4-0 contra Aston Villa.",
      "Arsenal"
    ],
    [
      "¿Qué entrenador dirigía al Arsenal cuando Alexis Sánchez y Ramsey marcaron en la final de FA Cup 2017?",
      "Arsène Wenger",
      "Unai Emery",
      "Mikel Arteta",
      "Freddie Ljungberg",
      "Wenger conquistó su séptima FA Cup como técnico.",
      "Arsenal"
    ],
    [
      "¿Qué equipo eliminó al Arsenal en las semifinales de Europa League 2021?",
      "Villarreal",
      "Roma",
      "Manchester United",
      "Granada",
      "El Villarreal de Unai Emery avanzó por un global de 2-1.",
      "Arsenal"
    ],
    [
      "¿Quién fue el máximo goleador del Arsenal en la Premier 2018/19?",
      "Pierre-Emerick Aubameyang",
      "Alexandre Lacazette",
      "Nicolas Pépé",
      "Aaron Ramsey",
      "Aubameyang hizo 22 y compartió la Bota de Oro de la Premier.",
      "Arsenal"
    ],
    [
      "¿Qué rival eliminó al Arsenal en cuartos de Champions 2024?",
      "Bayern Múnich",
      "Real Madrid",
      "PSG",
      "Borussia Dortmund",
      "Bayern pasó por un global de 3-2.",
      "Arsenal"
    ],
    [
      "¿Quién empató para Olimpo ante Aldosivi antes de ganar por penales en Copa Argentina 2018?",
      "Martín Ferreyra",
      "Franco Troyansky",
      "Emiliano Tellechea",
      "Leandro Lacunza",
      "Ferreyra convirtió de cabeza el 1-1.",
      "Olimpo"
    ],
    [
      "¿Qué jugador convirtió el penal decisivo de Olimpo ante Aldosivi en Copa Argentina 2018?",
      "Leandro Lacunza",
      "David Vega",
      "Martín Ferreyra",
      "Franco Troyansky",
      "Lacunza cerró la tanda que clasificó a Olimpo.",
      "Olimpo"
    ],
    [
      "¿En qué estadio ganó Olimpo 4-2 a Racing por Copa Argentina 2017?",
      "Florencio Sola",
      "Ciudad de Lanús",
      "Julio Humberto Grondona",
      "José María Minella",
      "La remontada se jugó en la cancha de Banfield.",
      "Olimpo"
    ],
    [
      "¿Qué delantero hizo los dos goles de Argentinos Juniors ante Olimpo en Copa Argentina 2022?",
      "Gabriel Ávalos",
      "Gabriel Hauche",
      "Nicolás Reniero",
      "Gabriel Carabajal",
      "Ávalos convirtió el doblete del 2-0.",
      "Olimpo"
    ],
    [
      "¿Qué club eliminó por penales a Olimpo en el reducido del Federal A 2021?",
      "Central Norte",
      "Gimnasia y Tiro",
      "Chaco For Ever",
      "Racing de Córdoba",
      "Central Norte avanzó en la definición desde los doce pasos.",
      "Olimpo"
    ],
    [
      "¿Qué empate ajeno aseguró matemáticamente el ascenso de Olimpo a Primera en 2013?",
      "Sarmiento-Gimnasia de Jujuy",
      "Banfield-Huracán",
      "Defensa y Justicia-Ferro",
      "Instituto-Patronato",
      "El 0-0 entre Sarmiento y Gimnasia de Jujuy selló el ascenso.",
      "Olimpo"
    ],
    [
      "¿Quién marcó el gol del 1-0 de Olimpo ante Quilmes que aseguró la permanencia en 2011?",
      "Martín Rolle",
      "Julio Furch",
      "Néstor Bareiro",
      "Diego Galván",
      "Rolle convirtió en la última fecha del Clausura.",
      "Olimpo"
    ],
    [
      "¿Quién hizo dos de los tres goles de Olimpo ante Aldosivi para salvarse en 2017?",
      "Fernando Coniglio",
      "Rodrigo Caballuci",
      "Franco Troyansky",
      "Jonathan Blanco",
      "Coniglio marcó dos y Caballuci completó el 3-0.",
      "Olimpo"
    ],
    [
      "¿Qué selección eliminó a Italia con un gol de oro en el Mundial 2002?",
      "Corea del Sur",
      "Japón",
      "Senegal",
      "Turquía",
      "Ahn Jung-hwan marcó el gol de oro en octavos.",
      "General"
    ],
    [
      "¿Con cuántos goles ganó Klose la Bota de Oro del Mundial 2006?",
      "5",
      "6",
      "4",
      "7",
      "El alemán terminó como goleador con cinco tantos.",
      "General"
    ],
    [
      "¿Qué selección eliminó a Brasil en los cuartos del Mundial 2010?",
      "Países Bajos",
      "Uruguay",
      "Alemania",
      "España",
      "Países Bajos remontó y ganó 2-1.",
      "General"
    ],
    [
      "¿Quién marcó el gol de Alemania para eliminar a Francia en Brasil 2014?",
      "Mats Hummels",
      "Thomas Müller",
      "Miroslav Klose",
      "André Schürrle",
      "Hummels hizo de cabeza el único gol de los cuartos.",
      "General"
    ],
    [
      "¿Qué arquero croata atajó tres penales en la tanda ante Dinamarca en Rusia 2018?",
      "Danijel Subašić",
      "Dominik Livaković",
      "Lovre Kalinić",
      "Stipe Pletikosa",
      "Subašić fue decisivo para el pase de Croacia a cuartos.",
      "General"
    ],
    [
      "¿Quién dio el pase del segundo gol de Argentina ante México en Qatar 2022?",
      "Lionel Messi",
      "Ángel Di María",
      "Julián Álvarez",
      "Rodrigo De Paul",
      "Messi asistió a Enzo Fernández.",
      "General"
    ],
    [
      "¿Qué club ganó la Sudamericana 2008 superando a Estudiantes en la final?",
      "Internacional",
      "São Paulo",
      "Flamengo",
      "Botafogo",
      "Internacional ganó 1-0 de visitante y empató 1-1 de local.",
      "General"
    ],
    [
      "¿Qué equipo paraguayo perdió por penales la final de Libertadores 2013?",
      "Olimpia",
      "Nacional",
      "Libertad",
      "Cerro Porteño",
      "Olimpia cayó ante Atlético Mineiro.",
      "General"
    ],
    [
      "¿Qué técnico condujo a Bayern Múnich al título de Champions 2020?",
      "Hansi Flick",
      "Niko Kovač",
      "Julian Nagelsmann",
      "Jupp Heynckes",
      "Flick ganó la final ante PSG en Lisboa.",
      "General"
    ],
    [
      "¿Qué equipo ganó la primera edición de la Conference League?",
      "Roma",
      "Feyenoord",
      "West Ham",
      "Fiorentina",
      "Roma ganó 1-0 la final de 2022 frente a Feyenoord.",
      "General"
    ],
    [
      "¿Qué delantero fue el máximo goleador de la Euro 2016?",
      "Antoine Griezmann",
      "Cristiano Ronaldo",
      "Olivier Giroud",
      "Gareth Bale",
      "Griezmann terminó con seis goles.",
      "General"
    ],
    [
      "¿Qué arquero fue titular de Italia en la final de la Euro jugada en 2021?",
      "Gianluigi Donnarumma",
      "Gianluigi Buffon",
      "Salvatore Sirigu",
      "Alex Meret",
      "Donnarumma fue decisivo en los penales ante Inglaterra.",
      "General"
    ],
    [
      "¿Qué equipo argentino perdió la final de la Sudamericana 2015?",
      "Huracán",
      "Lanús",
      "San Lorenzo",
      "Independiente",
      "Huracán cayó por penales contra Independiente Santa Fe.",
      "General"
    ],
    [
      "¿Qué selección fue subcampeona de la Copa América 2019?",
      "Perú",
      "Argentina",
      "Chile",
      "Colombia",
      "Perú perdió la final 3-1 con Brasil.",
      "General"
    ]
  ],
  [
    [
      "¿Qué jugador asistió a Alario con un pase largo en la semifinal de vuelta de Libertadores 2015 ante Guaraní?",
      "Tabaré Viudez",
      "Leonardo Pisculichi",
      "Carlos Sánchez",
      "Gonzalo Martínez",
      "Viudez habilitó a Alario en el empate de Asunción.",
      "River"
    ],
    [
      "¿Qué jugador de River hizo de cabeza el primer gol en la vuelta de la final Sudamericana 2014?",
      "Gabriel Mercado",
      "Germán Pezzella",
      "Ramiro Funes Mori",
      "Jonatan Maidana",
      "Mercado abrió el marcador y Pezzella hizo el segundo.",
      "River"
    ],
    [
      "¿Quién hizo el único gol de River en la vuelta de octavos de Libertadores ante Independiente del Valle?",
      "Lucas Alario",
      "Rodrigo Mora",
      "Iván Alonso",
      "Sebastián Driussi",
      "Alario marcó en el 1-0 que no alcanzó para revertir el 0-2 de la ida.",
      "River"
    ],
    [
      "¿Quién convirtió los primeros dos goles de River en la vuelta de la Recopa ante Athletico Paranaense?",
      "Ignacio Fernández y Lucas Pratto",
      "Rafael Borré y Matías Suárez",
      "Nicolás De La Cruz y Scocco",
      "Gonzalo Martínez y Quintero",
      "Fernández abrió el marcador y Pratto hizo el segundo en el 3-0.",
      "River"
    ],
    [
      "¿Qué club eliminó a River en las semifinales de la Libertadores 2020, jugadas en enero de 2021?",
      "Palmeiras",
      "Santos",
      "Boca",
      "Grêmio",
      "River perdió 3-0 de local y ganó 2-0 en Brasil.",
      "River"
    ],
    [
      "¿Contra qué equipo quedó Enzo Pérez como arquero de River en la Libertadores 2021?",
      "Independiente Santa Fe",
      "Junior",
      "Fluminense",
      "Atlético Nacional",
      "River ganó 2-1 pese a jugar sin un arquero profesional disponible.",
      "River"
    ],
    [
      "¿Qué equipo eliminó a River por penales en los cuartos de Copa Argentina 2022?",
      "Patronato",
      "Talleres",
      "Banfield",
      "Godoy Cruz",
      "Patronato avanzó tras empatar 2-2 y luego ganó el torneo.",
      "River"
    ],
    [
      "¿Quién marcó para el Barça en el 1-1 de Stamford Bridge que lo clasificó a la final de Champions 2009?",
      "Andrés Iniesta",
      "Xavi Hernández",
      "Lionel Messi",
      "Samuel Eto'o",
      "Iniesta empató en el descuento de la semifinal.",
      "Barcelona"
    ],
    [
      "¿Qué jugador abrió el 5-0 del Barça a Real Madrid en noviembre de 2010?",
      "Xavi Hernández",
      "Pedro",
      "David Villa",
      "Lionel Messi",
      "Xavi hizo el primero en el Clásico del Camp Nou.",
      "Barcelona"
    ],
    [
      "¿Qué lateral marcó el cuarto gol del Barça en el 4-0 a Milan de la Champions 2013?",
      "Jordi Alba",
      "Dani Alves",
      "Adriano",
      "Martín Montoya",
      "Jordi Alba cerró la remontada después de dos goles de Messi y uno de Villa.",
      "Barcelona"
    ],
    [
      "¿Quién marcó de tiro libre el primer gol del Barça en la Supercopa de Europa 2015 ante Sevilla?",
      "Lionel Messi",
      "Neymar",
      "Ivan Rakitić",
      "Andrés Iniesta",
      "Messi anotó dos tiros libres en esa final.",
      "Barcelona"
    ],
    [
      "¿Qué defensor de Roma hizo el gol que eliminó al Barça en Champions 2018?",
      "Kostas Manolas",
      "Federico Fazio",
      "Aleksandar Kolarov",
      "Alessandro Florenzi",
      "Manolas cabeceó para el 3-0 que clasificó a Roma.",
      "Barcelona"
    ],
    [
      "¿Qué club eliminó al Barça en cuartos de la Europa League 2022?",
      "Eintracht Frankfurt",
      "West Ham",
      "Rangers",
      "RB Leipzig",
      "Frankfurt ganó 3-2 en el Camp Nou y pasó de ronda.",
      "Barcelona"
    ],
    [
      "¿Qué equipo venció al Barça en la final de Copa del Rey 2019?",
      "Valencia",
      "Sevilla",
      "Athletic Club",
      "Real Betis",
      "Valencia ganó 2-1 con goles de Gameiro y Rodrigo.",
      "Barcelona"
    ],
    [
      "¿Qué defensor de Boca marcó de cabeza en la vuelta de la final de Libertadores 2003?",
      "Rolando Schiavi",
      "Nicolás Burdisso",
      "Clemente Rodríguez",
      "Hugo Ibarra",
      "Schiavi convirtió en el 3-1 a Santos.",
      "Boca"
    ],
    [
      "¿Qué arquero pateó el penal decisivo de Boca en la final Sudamericana 2005?",
      "Roberto Abbondanzieri",
      "Ezequiel Medrán",
      "Javier García",
      "Wilfredo Caballero",
      "Abbondanzieri ejecutó el penal que cerró la tanda ante Pumas.",
      "Boca"
    ],
    [
      "¿Qué delantero de Boca empató transitoriamente la final del Mundial de Clubes ante Milan?",
      "Rodrigo Palacio",
      "Martín Palermo",
      "Neri Cardozo",
      "Mauro Boselli",
      "Palacio marcó de cabeza; Milan terminó ganando 4-2.",
      "Boca"
    ],
    [
      "¿Qué lateral de Boca marcó junto a Santiago Silva en el 2-0 a Universidad de Chile por Libertadores?",
      "Juan Sánchez Miño",
      "Facundo Roncaglia",
      "Clemente Rodríguez",
      "Franco Sosa",
      "Sánchez Miño convirtió el segundo gol de la ida de semifinales.",
      "Boca"
    ],
    [
      "¿Quién dirigía a Boca cuando ganó el Superclásico 4-2 en el Monumental en diciembre de 2016?",
      "Guillermo Barros Schelotto",
      "Rodolfo Arruabarrena",
      "Miguel Ángel Russo",
      "Gustavo Alfaro",
      "El equipo de Guillermo ganó con un doblete de Tevez.",
      "Boca"
    ],
    [
      "¿Quién hizo el gol de Boca en la vuelta de semifinales de Libertadores 2023 ante Palmeiras?",
      "Edinson Cavani",
      "Darío Benedetto",
      "Miguel Merentiel",
      "Luis Advíncula",
      "Cavani abrió el marcador en São Paulo.",
      "Boca"
    ],
    [
      "¿Qué equipo fue rival de Boca en la final de Copa Argentina 2021?",
      "Talleres",
      "Godoy Cruz",
      "Argentinos Juniors",
      "Patronato",
      "Boca ganó por penales tras empatar 0-0.",
      "Boca"
    ],
    [
      "¿Qué rival enfrentó Arsenal en la última fecha de su Premier invicta 2003/04?",
      "Leicester City",
      "Everton",
      "Portsmouth",
      "Middlesbrough",
      "Arsenal cerró la liga ganando 2-1 a Leicester.",
      "Arsenal"
    ],
    [
      "¿Qué defensor hizo el gol del Arsenal en la final de Champions 2006?",
      "Sol Campbell",
      "Kolo Touré",
      "Ashley Cole",
      "Emmanuel Eboué",
      "Campbell abrió el marcador de cabeza ante Barcelona.",
      "Arsenal"
    ],
    [
      "¿Qué mediocampista abrió el marcador para Arsenal en San Siro en los octavos de Champions 2008?",
      "Cesc Fàbregas",
      "Alexander Hleb",
      "Mathieu Flamini",
      "Abou Diaby",
      "Fàbregas y Adebayor marcaron en el 2-0 a Milan.",
      "Arsenal"
    ],
    [
      "¿Quién convirtió el primer gol del Arsenal en el 2-2 ante Barça en Londres por Champions 2010?",
      "Theo Walcott",
      "Cesc Fàbregas",
      "Nicklas Bendtner",
      "Samir Nasri",
      "Walcott descontó antes del empate de penal de Fàbregas.",
      "Arsenal"
    ],
    [
      "¿Qué atacante chileno marcó de larga distancia en la final de FA Cup 2015?",
      "Alexis Sánchez",
      "Eduardo Vargas",
      "Humberto Suazo",
      "Fabián Orellana",
      "Alexis hizo el segundo tanto del 4-0 a Aston Villa.",
      "Arsenal"
    ],
    [
      "¿Qué exjugador del Arsenal marcó para Chelsea en la final de Europa League 2019?",
      "Olivier Giroud",
      "Cesc Fàbregas",
      "Ashley Cole",
      "Nicolas Anelka",
      "Giroud abrió el 4-1 de Chelsea en Bakú.",
      "Arsenal"
    ],
    [
      "¿Quién anotó el empate del Arsenal en la Community Shield 2023 antes de los penales?",
      "Leandro Trossard",
      "Bukayo Saka",
      "Gabriel Martinelli",
      "Eddie Nketiah",
      "Trossard empató en el descuento ante Manchester City.",
      "Arsenal"
    ],
    [
      "¿Qué arquero de Boca recibió los tres goles de Olimpo en septiembre de 2013?",
      "Emanuel Trípodi",
      "Agustín Orion",
      "Óscar Ustari",
      "Guillermo Sara",
      "Trípodi fue titular de Boca en la derrota 3-0.",
      "Olimpo"
    ],
    [
      "¿Quién asistió a Tellechea en sus dos goles ante Gimnasia de Mendoza por Copa Argentina 2017?",
      "Maximiliano Fornari",
      "Franco Troyansky",
      "Rodrigo Caballuci",
      "David Vega",
      "Fornari participó con las asistencias en ambos tantos de Tellechea.",
      "Olimpo"
    ],
    [
      "¿Qué defensor de Gimnasia de Mendoza convirtió en contra ante Olimpo en Copa Argentina 2017?",
      "Diego Mondino",
      "Lucas Hoyos",
      "Pablo Cortizo",
      "Mateo Ramírez",
      "El gol en contra de Mondino abrió el marcador.",
      "Olimpo"
    ],
    [
      "¿En qué minuto marcó Coniglio el gol de Olimpo ante Ferro por Copa Argentina 2017?",
      "A los 3 minutos",
      "A los 23 minutos",
      "A los 63 minutos",
      "A los 83 minutos",
      "Olimpo se adelantó muy temprano y sostuvo el 1-0.",
      "Olimpo"
    ],
    [
      "¿Quién abrió el marcador para Olimpo en el 2-0 a Tiro Federal de abril de 2010?",
      "Martín Cabrera",
      "Víctor Hugo Gómez",
      "Alejandro Delorte",
      "Marcelo Mosset",
      "Cabrera hizo el primero y Gómez amplió la diferencia.",
      "Olimpo"
    ],
    [
      "¿Qué particularidad tuvieron los cinco goles del Olimpo-Lanús 3-2 de marzo de 2008?",
      "Todos fueron de cabeza",
      "Todos fueron de penal",
      "Todos fueron desde fuera del área",
      "Todos fueron en el segundo tiempo",
      "Ulloa, Pinto y Diego González marcaron de cabeza.",
      "Olimpo"
    ],
    [
      "¿Quién reemplazó al lesionado Tombolini en el arco de Olimpo ante Quilmes en junio de 2011?",
      "Matías Ibáñez",
      "Nereo Champagne",
      "Laureano Tombolini no salió",
      "Darío Capogrosso",
      "Ibáñez ingresó y fue clave en el 1-0 que aseguró la permanencia.",
      "Olimpo"
    ],
    [
      "¿Cómo terminó la tanda que perdió Olimpo ante Boca en la Copa Argentina 2011/12?",
      "11-10 para Boca",
      "8-7 para Boca",
      "6-5 para Boca",
      "10-9 para Boca",
      "Después del 1-1 hubo una extensa tanda que ganó Boca.",
      "Olimpo"
    ],
    [
      "¿Qué selección eliminó a Senegal con un gol de oro en los cuartos del Mundial 2002?",
      "Turquía",
      "Corea del Sur",
      "España",
      "Alemania",
      "İlhan Mansız hizo el gol de oro turco.",
      "General"
    ],
    [
      "¿Quién convirtió el gol de Francia ante Brasil en los cuartos del Mundial 2006?",
      "Thierry Henry",
      "Zinedine Zidane",
      "Franck Ribéry",
      "David Trezeguet",
      "Henry definió tras un tiro libre de Zidane.",
      "General"
    ],
    [
      "¿Quién marcó el gol de la victoria de España sobre Alemania en la semifinal de Sudáfrica 2010?",
      "Carles Puyol",
      "David Villa",
      "Pedro",
      "Xabi Alonso",
      "Puyol convirtió de cabeza tras un córner.",
      "General"
    ],
    [
      "¿Qué futbolista hizo dos goles para Alemania en la semifinal 7-1 ante Brasil?",
      "Toni Kroos",
      "Thomas Müller",
      "Miroslav Klose",
      "Mesut Özil",
      "Kroos hizo dos; Schürrle también marcó un doblete.",
      "General"
    ],
    [
      "¿Qué jugador de Bélgica hizo el tercer gol del 3-2 a Japón en Rusia 2018?",
      "Nacer Chadli",
      "Marouane Fellaini",
      "Eden Hazard",
      "Romelu Lukaku",
      "Chadli cerró el contraataque decisivo en el descuento.",
      "General"
    ],
    [
      "¿Quién marcó los dos primeros penales de Argentina en la tanda contra Francia en Qatar 2022?",
      "Messi y Dybala",
      "Messi y Paredes",
      "Dybala y Montiel",
      "Paredes y Montiel",
      "Messi pateó primero y Dybala segundo.",
      "General"
    ],
    [
      "¿Qué jugador hizo dos goles para Uruguay en la final de Copa América 2011?",
      "Diego Forlán",
      "Luis Suárez",
      "Edinson Cavani",
      "Sebastián Abreu",
      "Suárez hizo el primero y Forlán los dos siguientes.",
      "General"
    ],
    [
      "¿Qué equipo eliminó a São Paulo en la semifinal de Libertadores 2004?",
      "Once Caldas",
      "Boca",
      "Deportivo Táchira",
      "Santos",
      "Once Caldas avanzó antes de ganar la final contra Boca.",
      "General"
    ],
    [
      "¿Qué equipo ganó la Sudamericana 2009 pese a perder la vuelta de la final 3-0?",
      "Liga de Quito",
      "Fluminense",
      "Universidad de Chile",
      "Internacional",
      "Liga había ganado 5-1 en la ida frente a Fluminense.",
      "General"
    ],
    [
      "¿Quién convirtió el gol del Bayern en los últimos minutos de la final de Champions 2013?",
      "Arjen Robben",
      "Franck Ribéry",
      "Thomas Müller",
      "Mario Mandžukić",
      "Robben marcó el 2-1 definitivo contra Dortmund.",
      "General"
    ],
    [
      "¿Qué selección eliminó a Inglaterra de la Euro 2016?",
      "Islandia",
      "Gales",
      "Irlanda del Norte",
      "Polonia",
      "Islandia remontó y ganó 2-1 en octavos.",
      "General"
    ],
    [
      "¿Qué equipo eliminó a Manchester City de la FA Cup 2021 en semifinales?",
      "Chelsea",
      "Leicester City",
      "Southampton",
      "Manchester United",
      "Chelsea ganó 1-0 con gol de Hakim Ziyech.",
      "General"
    ],
    [
      "¿Qué club ganó la Sudamericana 2023 frente a Fortaleza?",
      "Liga de Quito",
      "Independiente del Valle",
      "São Paulo",
      "Defensa y Justicia",
      "Liga ganó por penales la final de Maldonado.",
      "General"
    ],
    [
      "¿Quién era el técnico del Lanús finalista de la Libertadores 2017?",
      "Jorge Almirón",
      "Guillermo Barros Schelotto",
      "Luis Zubeldía",
      "Ramón Cabrero",
      "Almirón llevó a Lanús a su primera final de Libertadores.",
      "General"
    ]
  ],
  [
    [
      "¿Qué defensor hizo el segundo gol de River en el 2-1 a Boca del Torneo Final en la Bombonera?",
      "Ramiro Funes Mori",
      "Gabriel Mercado",
      "Jonatan Maidana",
      "Eder Álvarez Balanta",
      "Funes Mori convirtió de cabeza el gol del triunfo.",
      "River"
    ],
    [
      "¿Qué defensor hizo el segundo gol de River en el 3-0 a Cruzeiro en Belo Horizonte?",
      "Jonatan Maidana",
      "Ramiro Funes Mori",
      "Gabriel Mercado",
      "Leonel Vangioni",
      "Maidana anotó entre los goles de Carlos Sánchez y Teófilo Gutiérrez.",
      "River"
    ],
    [
      "¿Qué futbolista de River abrió el marcador de la final de Copa Argentina 2017?",
      "Ignacio Scocco",
      "Ignacio Fernández",
      "Gonzalo Martínez",
      "Lucas Alario",
      "Scocco marcó el primero; Fernández anotó el gol del título.",
      "River"
    ],
    [
      "¿Quién marcó el tercer gol de River en la vuelta de la Recopa 2019 ante Athletico Paranaense?",
      "Matías Suárez",
      "Lucas Pratto",
      "Ignacio Fernández",
      "Rafael Borré",
      "Suárez cerró el 3-0 en el Monumental.",
      "River"
    ],
    [
      "¿En qué ciudad ganó River la Superfinal 2014 ante San Lorenzo?",
      "La Punta, San Luis",
      "San Juan",
      "Mendoza",
      "Córdoba",
      "El partido se disputó en el estadio Juan Gilberto Funes, en La Punta.",
      "River"
    ],
    [
      "¿Qué arquero de Juan Aurich enfrentó a River en los dos empates de la fase de grupos de Libertadores 2015?",
      "Pedro Gallese",
      "Salomón Libman",
      "Leao Butrón",
      "Raúl Fernández",
      "Gallese fue el arquero del conjunto peruano.",
      "River"
    ],
    [
      "¿Qué jugador de River marcó en el 1-0 a Independiente Santa Fe en Bogotá por Libertadores 2018?",
      "Lucas Pratto",
      "Rodrigo Mora",
      "Gonzalo Martínez",
      "Rafael Borré",
      "Pratto anotó el único gol de ese partido de fase de grupos.",
      "River"
    ],
    [
      "¿Qué mediocampista llegó cedido desde Juventus al Barça en enero de 2004?",
      "Edgar Davids",
      "Mark van Bommel",
      "Giovanni van Bronckhorst",
      "Phillip Cocu",
      "Davids reforzó al equipo de Rijkaard en la segunda mitad de esa temporada.",
      "Barcelona"
    ],
    [
      "¿Qué club portugués eliminó el Barça en cuartos de la Champions 2006?",
      "Benfica",
      "Porto",
      "Sporting de Portugal",
      "Braga",
      "Empataron en Lisboa y el Barça ganó 2-0 en el Camp Nou.",
      "Barcelona"
    ],
    [
      "¿Quién marcó el gol del título del Barça en la Supercopa de Europa 2009?",
      "Pedro",
      "Bojan Krkić",
      "Lionel Messi",
      "Xavi Hernández",
      "Pedro anotó en el suplementario contra Shakhtar Donetsk.",
      "Barcelona"
    ],
    [
      "¿Qué futbolista marcó el primer gol del Barça en el 5-1 a Shakhtar por Champions 2011?",
      "Andrés Iniesta",
      "Dani Alves",
      "Gerard Piqué",
      "Seydou Keita",
      "Iniesta abrió la goleada de la ida de cuartos.",
      "Barcelona"
    ],
    [
      "¿Qué jugador del Barça hizo el gol decisivo del 5-4 a Sevilla en la Supercopa de Europa 2015?",
      "Pedro",
      "Luis Suárez",
      "Jordi Alba",
      "Sergi Roberto",
      "Pedro convirtió en el tiempo suplementario.",
      "Barcelona"
    ],
    [
      "¿Qué jugador convirtió el gol del triunfo del Barça ante Atlético de Madrid en marzo de 2018?",
      "Lionel Messi",
      "Luis Suárez",
      "Philippe Coutinho",
      "Ousmane Dembélé",
      "Messi marcó de tiro libre el único gol del encuentro.",
      "Barcelona"
    ],
    [
      "¿Qué futbolista hizo dos goles en el 4-2 a Espanyol que aseguró la Liga 2022/23 al Barça?",
      "Robert Lewandowski",
      "Raphinha",
      "Ferran Torres",
      "Ansu Fati",
      "Lewandowski hizo un doblete; Balde y Koundé completaron el marcador.",
      "Barcelona"
    ],
    [
      "¿Quién hizo el gol de Boca en la ida de la final de Libertadores 2001 en México?",
      "Marcelo Delgado",
      "Guillermo Barros Schelotto",
      "Antonio Barijho",
      "Juan Román Riquelme",
      "Delgado convirtió el único gol ante Cruz Azul en el Azteca.",
      "Boca"
    ],
    [
      "¿Qué jugador de Boca hizo dos goles en la ida de la final de Libertadores 2003?",
      "Marcelo Delgado",
      "Carlos Tevez",
      "Guillermo Barros Schelotto",
      "Diego Cagna",
      "Delgado marcó los dos del 2-0 a Santos en la Bombonera.",
      "Boca"
    ],
    [
      "¿Qué delantero de Boca hizo el gol ante River en la vuelta de semifinales de Libertadores 2004?",
      "Carlos Tevez",
      "Guillermo Barros Schelotto",
      "Antonio Barijho",
      "Marcelo Delgado",
      "Tevez marcó el empate transitorio antes del gol de Nasuti y los penales.",
      "Boca"
    ],
    [
      "¿Quién marcó para Boca en el 1-1 de la vuelta de la final Sudamericana 2005 ante Pumas?",
      "Martín Palermo",
      "Rodrigo Palacio",
      "Daniel Bilos",
      "Federico Insúa",
      "Palermo convirtió en la Bombonera antes de la definición por penales.",
      "Boca"
    ],
    [
      "¿Quién marcó de tiro libre el segundo gol de Boca en la ida de la final Libertadores 2007?",
      "Juan Román Riquelme",
      "Martín Palermo",
      "Neri Cardozo",
      "Pablo Ledesma",
      "Riquelme convirtió de tiro libre en el 3-0 a Grêmio.",
      "Boca"
    ],
    [
      "¿Qué mediocampista hizo dos goles para Boca en el 6-0 a Alvarado por Copa Argentina?",
      "Pablo Pérez",
      "Fernando Gago",
      "Wilmar Barrios",
      "Nahitan Nández",
      "Pérez hizo un doblete; Magallán, Ábila, Goltz y Tevez completaron el 6-0.",
      "Boca"
    ],
    [
      "¿Qué futbolista de Boca fue expulsado en el suplementario de la final de Libertadores?",
      "Frank Fabra",
      "Luis Advíncula",
      "Jorge Figal",
      "Cristian Medina",
      "Fabra recibió la roja durante el alargue ante Fluminense.",
      "Boca"
    ],
    [
      "¿Quién marcó en Old Trafford el gol que aseguró la Premier 2001/02 al Arsenal?",
      "Sylvain Wiltord",
      "Thierry Henry",
      "Dennis Bergkamp",
      "Freddie Ljungberg",
      "Wiltord convirtió el único gol en Manchester.",
      "Arsenal"
    ],
    [
      "¿Qué rival derrotó Arsenal en la final de FA Cup 2003?",
      "Southampton",
      "Chelsea",
      "Millwall",
      "West Ham",
      "Arsenal ganó 1-0 con un gol de Robert Pirès.",
      "Arsenal"
    ],
    [
      "¿Qué lateral izquierdo fue titular para Arsenal en la final de Champions ante Barcelona?",
      "Ashley Cole",
      "Gaël Clichy",
      "Kieran Gibbs",
      "Nacho Monreal",
      "Cole integró la defensa junto a Eboué, Touré y Campbell.",
      "Arsenal"
    ],
    [
      "¿Qué delantero cerró el 2-0 del Arsenal a Milan en San Siro por Champions 2008?",
      "Emmanuel Adebayor",
      "Robin van Persie",
      "Eduardo da Silva",
      "Nicklas Bendtner",
      "Adebayor marcó después del gol de Fàbregas.",
      "Arsenal"
    ],
    [
      "¿Qué defensor convirtió para Arsenal en el 2-0 a Bayern en Múnich por Champions 2013?",
      "Laurent Koscielny",
      "Per Mertesacker",
      "Thomas Vermaelen",
      "Bacary Sagna",
      "Koscielny hizo el segundo; Giroud había abierto el marcador.",
      "Arsenal"
    ],
    [
      "¿Quién marcó el gol decisivo del 2-1 de Arsenal a Manchester City en la semifinal de FA Cup 2017?",
      "Alexis Sánchez",
      "Aaron Ramsey",
      "Mesut Özil",
      "Danny Welbeck",
      "Alexis convirtió en tiempo suplementario.",
      "Arsenal"
    ],
    [
      "¿Qué mediocampista remató al travesaño antes del gol en contra de Dibu Martínez en el Arsenal-Aston Villa 4-2?",
      "Jorginho",
      "Granit Xhaka",
      "Martin Ødegaard",
      "Thomas Partey",
      "El remate de Jorginho rebotó en Martínez y fue registrado como gol en contra.",
      "Arsenal"
    ],
    [
      "¿Cuántas ejecuciones tuvo la tanda de penales entre Olimpo y Boca en Copa Argentina 2011/12?",
      "26",
      "22",
      "24",
      "28",
      "Hubo 26 remates en la tanda que ganó Boca 11-10.",
      "Olimpo"
    ],
    [
      "¿Qué club eliminó a Olimpo por 3-2 en la Copa Argentina 2012/13?",
      "Godoy Cruz",
      "Vélez",
      "Guillermo Brown",
      "San Martín de San Juan",
      "Godoy Cruz cortó la participación aurinegra en esa edición.",
      "Olimpo"
    ],
    [
      "¿Qué club eliminó a Olimpo por penales en Copa Argentina 2013/14?",
      "Atlético de Rafaela",
      "Atlético Tucumán",
      "Gimnasia de Jujuy",
      "Independiente Rivadavia",
      "Olimpo cayó ante Atlético de Rafaela desde los doce pasos.",
      "Olimpo"
    ],
    [
      "¿Contra qué club perdió Olimpo por penales en la Copa Argentina 2014/15?",
      "Atlanta",
      "Almagro",
      "Ferro",
      "Chacarita",
      "Atlanta fue el rival que avanzó en esa tanda.",
      "Olimpo"
    ],
    [
      "¿Quién dirigía a Olimpo cuando enfrentó a Deportivo Morón en los cuartos de Copa Argentina 2017?",
      "Rubén Forestello",
      "Mario Sciacqua",
      "Walter Perazzo",
      "Diego Osella",
      "Forestello había reemplazado a Sciacqua antes de ese cruce.",
      "Olimpo"
    ],
    [
      "¿En qué ciudad enfrentó Olimpo a Gimnasia La Plata en la Copa Argentina 2018?",
      "Cutral Có",
      "Neuquén capital",
      "General Roca",
      "Cipolletti",
      "El encuentro se disputó en Cutral Có.",
      "Olimpo"
    ],
    [
      "¿Quién fue el arquero de Olimpo en el empate y posterior tanda ante Platense de Copa Argentina 2024?",
      "Martín García",
      "Nereo Champagne",
      "Guido Villar",
      "Laureano Tombolini",
      "Martín García defendió el arco aurinegro.",
      "Olimpo"
    ],
    [
      "¿Qué entrenador dirigió a Olimpo en el Federal A 2021?",
      "Carlos Mayor",
      "Arnaldo Sialle",
      "Pedro Dechat",
      "Sergio Lippi",
      "Mayor condujo al equipo en esa temporada.",
      "Olimpo"
    ],
    [
      "¿Quién marcó para Senegal el gol del triunfo ante Francia en el debut del Mundial 2002?",
      "Papa Bouba Diop",
      "El Hadji Diouf",
      "Khalilou Fadiga",
      "Henri Camara",
      "Diop hizo el único tanto del partido inaugural.",
      "General"
    ],
    [
      "¿Qué jugador de Portugal convirtió el penal decisivo de la tanda contra Inglaterra en Alemania 2006?",
      "Cristiano Ronaldo",
      "Deco",
      "Maniche",
      "Simão",
      "Cristiano cerró la definición de cuartos de final.",
      "General"
    ],
    [
      "¿Qué selección eliminó a Eslovaquia en octavos del Mundial 2010?",
      "Países Bajos",
      "Brasil",
      "Uruguay",
      "Alemania",
      "Países Bajos ganó 2-1 y luego llegó a la final.",
      "General"
    ],
    [
      "¿Qué jugador de Costa Rica convirtió el penal decisivo contra Grecia en Brasil 2014?",
      "Michael Umaña",
      "Bryan Ruiz",
      "Joel Campbell",
      "Celso Borges",
      "Umaña selló el pase a cuartos de final.",
      "General"
    ],
    [
      "¿Quién hizo el gol del triunfo de Francia sobre Perú en Rusia 2018?",
      "Kylian Mbappé",
      "Antoine Griezmann",
      "Paul Pogba",
      "Olivier Giroud",
      "Mbappé convirtió el único gol del partido de grupos.",
      "General"
    ],
    [
      "¿Quién marcó el segundo gol de Croacia ante Canadá en Qatar 2022?",
      "Marko Livaja",
      "Andrej Kramarić",
      "Lovro Majer",
      "Ivan Perišić",
      "Livaja puso el 2-1; Croacia terminó ganando 4-1.",
      "General"
    ],
    [
      "¿Quién hizo el gol de Grecia en la final de la Euro 2004?",
      "Angelos Charisteas",
      "Theodoros Zagorakis",
      "Giorgos Karagounis",
      "Angelos Basinas",
      "Charisteas convirtió de cabeza contra Portugal.",
      "General"
    ],
    [
      "¿Quién marcó el gol de España en la final de la Euro 2008?",
      "Fernando Torres",
      "David Villa",
      "Xavi Hernández",
      "Cesc Fàbregas",
      "Torres definió para el 1-0 ante Alemania.",
      "General"
    ],
    [
      "¿Quién convirtió el único gol de la final de Europa League entre Porto y Braga?",
      "Radamel Falcao",
      "Hulk",
      "James Rodríguez",
      "Silvestre Varela",
      "Falcao marcó de cabeza para el 1-0 del Porto.",
      "General"
    ],
    [
      "¿Qué arquero de Sevilla fue decisivo en los penales de la final de Europa League ante Benfica?",
      "Beto",
      "Sergio Rico",
      "Javi Varas",
      "Andrés Palop",
      "Beto defendió el arco del campeón en Turín.",
      "General"
    ],
    [
      "¿Quién marcó para Atlético de Madrid en la final de Champions 2016?",
      "Yannick Carrasco",
      "Antoine Griezmann",
      "Fernando Torres",
      "Saúl Ñíguez",
      "Carrasco empató en Milán antes del triunfo de Real Madrid por penales.",
      "General"
    ],
    [
      "¿Qué jugador marcó el segundo gol del Manchester United en la final de Europa League ante Ajax?",
      "Henrikh Mkhitaryan",
      "Juan Mata",
      "Marcus Rashford",
      "Anthony Martial",
      "Mkhitaryan convirtió después del gol de Pogba.",
      "General"
    ],
    [
      "¿Quién hizo el gol del Bayern en la final de Champions 2020?",
      "Kingsley Coman",
      "Serge Gnabry",
      "Robert Lewandowski",
      "Thomas Müller",
      "Coman convirtió de cabeza ante PSG.",
      "General"
    ],
    [
      "¿Quién marcó para Eintracht Frankfurt en la final de Europa League 2022?",
      "Rafael Santos Borré",
      "Daichi Kamada",
      "Filip Kostić",
      "Jesper Lindstrøm",
      "Borré empató ante Rangers y también convirtió en la tanda.",
      "General"
    ]
  ]
];
