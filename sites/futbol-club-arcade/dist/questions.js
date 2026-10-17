// Banco renovado: 250 preguntas, cinco niveles y 180 sobre los clubes y el fútbol general.
// Formato: pregunta, correcta, tres distractores, explicación y tema. Las opciones se mezclan al jugar.
const RAW = [
  [
    [
      "¿Qué delantero de River convirtió tanto en la ida como en la vuelta de la final de la Libertadores 2018?",
      "Lucas Pratto",
      "Rafael Borré",
      "Ignacio Scocco",
      "Julián Álvarez",
      "Pratto marcó en el 2-2 de la Bombonera y en el 3-1 de Madrid.",
      "River"
    ],
    [
      "¿En qué estadio se jugó la vuelta de la final River-Boca de la Libertadores 2018?",
      "Santiago Bernabéu",
      "Camp Nou",
      "Wanda Metropolitano",
      "Mestalla",
      "La definición se trasladó al estadio del Real Madrid.",
      "River"
    ],
    [
      "¿De qué club llegó Franco Armani a River en 2018?",
      "Atlético Nacional",
      "Deportivo Cali",
      "Independiente Medellín",
      "América de Cali",
      "Armani llegó después de su etapa en Atlético Nacional de Medellín.",
      "River"
    ],
    [
      "¿Cuál fue el primer club europeo de Enzo Fernández tras dejar River en 2022?",
      "Benfica",
      "Chelsea",
      "Porto",
      "Sporting de Lisboa",
      "Primero pasó al Benfica; después llegó al Chelsea.",
      "River"
    ],
    [
      "¿De qué equipo llegó Ignacio Scocco a River en 2017?",
      "Newell’s",
      "Lanús",
      "Vélez",
      "Estudiantes",
      "Nacho Scocco llegó desde Newell’s Old Boys.",
      "River"
    ],
    [
      "¿En qué club jugaba Nacho Fernández antes de llegar a River en 2016?",
      "Gimnasia La Plata",
      "Huracán",
      "Argentinos Juniors",
      "Banfield",
      "Nacho llegó desde Gimnasia, donde se había destacado como volante.",
      "River"
    ],
    [
      "¿Quién dirigía a River cuando ganó la Liga Profesional 2021?",
      "Marcelo Gallardo",
      "Ramón Díaz",
      "Martín Demichelis",
      "Matías Almeyda",
      "Fue el primer campeonato de liga de River con Gallardo como DT.",
      "River"
    ],
    [
      "¿A qué equipo derrotó River en la final de la Copa Argentina 2019?",
      "Central Córdoba de Santiago",
      "Rosario Central",
      "Talleres",
      "Defensa y Justicia",
      "River ganó 3-0 ante Central Córdoba de Santiago del Estero.",
      "River"
    ],
    [
      "¿Quién convirtió el tiro libre que le dio al Barça su primera Copa de Europa en 1992?",
      "Ronald Koeman",
      "Hristo Stoichkov",
      "Michael Laudrup",
      "José Mari Bakero",
      "Koeman marcó en el alargue de la final de Wembley.",
      "Barcelona"
    ],
    [
      "¿Cómo se conoce a la cantera del FC Barcelona?",
      "La Masia",
      "La Fábrica",
      "Hale End",
      "Lezama",
      "La Masia es el nombre asociado a la formación de futbolistas del Barça.",
      "Barcelona"
    ],
    [
      "¿Qué organización apareció en la camiseta del Barça en 2006 mediante un acuerdo solidario?",
      "UNICEF",
      "UNESCO",
      "Cruz Roja",
      "Amnistía Internacional",
      "El Barça incorporó UNICEF al frente de su camiseta en 2006.",
      "Barcelona"
    ],
    [
      "¿De qué equipo llegó David Villa al Barça en 2010?",
      "Valencia",
      "Atlético de Madrid",
      "Zaragoza",
      "Villarreal",
      "Villa pasó del Valencia al Barcelona antes del Mundial 2010.",
      "Barcelona"
    ],
    [
      "¿De qué club llegó Ivan Rakitić al Barcelona en 2014?",
      "Sevilla",
      "Schalke 04",
      "Basilea",
      "Valencia",
      "Rakitić llegó tras ser capitán del Sevilla campeón de la Europa League.",
      "Barcelona"
    ],
    [
      "¿De qué club llegó Robert Lewandowski al Barça en 2022?",
      "Bayern Múnich",
      "Borussia Dortmund",
      "RB Leipzig",
      "Bayer Leverkusen",
      "El delantero polaco dejó el Bayern para jugar en Barcelona.",
      "Barcelona"
    ],
    [
      "¿De qué equipo alemán llegó Ter Stegen al Barça?",
      "Borussia Mönchengladbach",
      "Borussia Dortmund",
      "Wolfsburgo",
      "Schalke 04",
      "Ter Stegen se incorporó desde el Borussia Mönchengladbach en 2014.",
      "Barcelona"
    ],
    [
      "¿En qué posición se destacó Guardiola como jugador del Barça?",
      "Mediocentro",
      "Delantero centro",
      "Lateral derecho",
      "Arquero",
      "Guardiola organizaba el juego desde el mediocampo.",
      "Barcelona"
    ],
    [
      "¿Contra qué equipo jugó Boca la final de la Libertadores 2007?",
      "Grêmio",
      "Santos",
      "Palmeiras",
      "São Paulo",
      "Boca ganó 3-0 en la ida y 2-0 en la vuelta frente a Grêmio.",
      "Boca"
    ],
    [
      "¿A qué rival venció Boca por penales en la final de la Libertadores 2000?",
      "Palmeiras",
      "Corinthians",
      "Cruzeiro",
      "Vasco da Gama",
      "Boca se consagró en el Morumbí después de dos empates ante Palmeiras.",
      "Boca"
    ],
    [
      "¿A qué club europeo pasó Martín Palermo en 2001 tras su primera etapa en Boca?",
      "Villarreal",
      "Betis",
      "Sevilla",
      "Valencia",
      "El primer equipo europeo de Palermo fue el Villarreal.",
      "Boca"
    ],
    [
      "¿Qué equipo brasileño fue el primer destino de Carlos Tevez al salir de Boca en 2005?",
      "Corinthians",
      "Flamengo",
      "Santos",
      "Palmeiras",
      "Tevez pasó al Corinthians antes de continuar su carrera en Inglaterra.",
      "Boca"
    ],
    [
      "¿Qué club italiano dejó Daniele De Rossi antes de jugar en Boca?",
      "Roma",
      "Lazio",
      "Milan",
      "Fiorentina",
      "De Rossi llegó a Boca en 2019 tras su extensa trayectoria en Roma.",
      "Boca"
    ],
    [
      "¿De qué equipo llegó Edinson Cavani a Boca en 2023?",
      "Valencia",
      "Manchester United",
      "PSG",
      "Napoli",
      "Cavani jugó en Valencia inmediatamente antes de incorporarse a Boca.",
      "Boca"
    ],
    [
      "¿Quién fue el rival de Boca en la final de la Copa Sudamericana 2004?",
      "Bolívar",
      "Cienciano",
      "Atlético Nacional",
      "Liga de Quito",
      "Boca revirtió en la Bombonera la derrota sufrida en La Paz.",
      "Boca"
    ],
    [
      "¿Qué trofeo ganó Boca al vencer al Real Madrid en Tokio en 2000?",
      "Copa Intercontinental",
      "Mundial de Clubes de la FIFA",
      "Supercopa Sudamericana",
      "Recopa Sudamericana",
      "Fue la Copa Intercontinental, disputada entre los campeones de Europa y Sudamérica.",
      "Boca"
    ],
    [
      "¿En qué estadio jugaba Arsenal antes de mudarse al Emirates?",
      "Highbury",
      "White Hart Lane",
      "Craven Cottage",
      "Stamford Bridge",
      "Highbury fue su casa hasta el cierre de la temporada 2005/06.",
      "Arsenal"
    ],
    [
      "¿Quién era el capitán del Arsenal de los Invencibles en 2003/04?",
      "Patrick Vieira",
      "Thierry Henry",
      "Dennis Bergkamp",
      "Robert Pirès",
      "Vieira capitaneó al equipo que terminó la Premier sin derrotas.",
      "Arsenal"
    ],
    [
      "¿A qué selección representaba Dennis Bergkamp?",
      "Países Bajos",
      "Dinamarca",
      "Bélgica",
      "Alemania",
      "Bergkamp fue una figura de la selección neerlandesa.",
      "Arsenal"
    ],
    [
      "¿Con qué nombre se conoce la academia juvenil de Arsenal donde se formó Saka?",
      "Hale End",
      "La Masia",
      "Cobham",
      "Carrington",
      "Bukayo Saka se formó en Hale End antes de llegar al primer equipo.",
      "Arsenal"
    ],
    [
      "¿Desde qué club llegó Mikel Arteta a Arsenal como jugador en 2011?",
      "Everton",
      "Rangers",
      "Real Sociedad",
      "Valencia",
      "Arteta pasó del Everton al Arsenal en 2011.",
      "Arsenal"
    ],
    [
      "¿Qué club transfirió definitivamente a Martin Ødegaard a Arsenal en 2021?",
      "Real Madrid",
      "Real Sociedad",
      "Ajax",
      "Borussia Dortmund",
      "Tras una cesión, Arsenal acordó el traspaso con el Real Madrid.",
      "Arsenal"
    ],
    [
      "¿Desde qué equipo llegó Mesut Özil a Arsenal en 2013?",
      "Real Madrid",
      "Werder Bremen",
      "Schalke 04",
      "Bayern Múnich",
      "Özil llegó al Arsenal después de tres temporadas en Madrid.",
      "Arsenal"
    ],
    [
      "¿Qué club dejó Alexis Sánchez para sumarse a Arsenal en 2014?",
      "Barcelona",
      "Udinese",
      "Manchester United",
      "Inter",
      "Alexis pasó del Barça al Arsenal tras el Mundial de Brasil.",
      "Arsenal"
    ],
    [
      "¿En qué liga regional compite históricamente Olimpo de Bahía Blanca?",
      "Liga del Sur",
      "Liga del Valle",
      "Liga del Oeste",
      "Liga Marplatense",
      "La Liga del Sur reúne a clubes de Bahía Blanca y su zona.",
      "Olimpo"
    ],
    [
      "¿Qué arquero integró el Olimpo que ascendió a Primera en 2013?",
      "Nereo Champagne",
      "Laureano Tombolini",
      "Jorge Vivaldo",
      "Carlos Bossio",
      "Champagne formó parte del plantel del ascenso de 2013.",
      "Olimpo"
    ],
    [
      "¿Quién dirigía a Olimpo en el ascenso de 2013?",
      "Walter Perazzo",
      "Omar De Felippe",
      "Leonardo Madelón",
      "Gustavo Alfaro",
      "El equipo de Walter Perazzo terminó tercero en la B Nacional 2012/13.",
      "Olimpo"
    ],
    [
      "¿A qué delantero identificado con Olimpo se lo conoce como el Flaco?",
      "Alejandro Delorte",
      "Ismael Blanco",
      "José Zelaya",
      "Mauro Olivi",
      "El Flaco Delorte es uno de los delanteros más recordados del Aurinegro.",
      "Olimpo"
    ],
    [
      "¿A qué selección venció Argentina en la Finalissima 2022?",
      "Italia",
      "Inglaterra",
      "España",
      "Portugal",
      "Argentina ganó 3-0 en Wembley ante Italia.",
      "General"
    ],
    [
      "¿En qué estadio se disputó la final del Mundial de Qatar 2022?",
      "Lusail",
      "Al Bayt",
      "Khalifa Internacional",
      "Al Janoub",
      "Lusail albergó el Argentina-Francia que definió el Mundial.",
      "General"
    ],
    [
      "¿Qué club dejó Haaland para incorporarse al Manchester City en 2022?",
      "Borussia Dortmund",
      "RB Salzburgo",
      "Bayern Múnich",
      "RB Leipzig",
      "Haaland llegó a Manchester desde el Borussia Dortmund.",
      "General"
    ],
    [
      "¿En qué club jugaba Mbappé antes de llegar al PSG en 2017?",
      "Monaco",
      "Lille",
      "Lyon",
      "Marsella",
      "Mbappé se destacó en el Monaco antes de pasar al PSG.",
      "General"
    ],
    [
      "¿De qué equipo llegó Bellingham al Real Madrid en 2023?",
      "Borussia Dortmund",
      "Birmingham City",
      "Liverpool",
      "Bayern Múnich",
      "Bellingham pasó del Dortmund al Real Madrid en 2023.",
      "General"
    ],
    [
      "¿De qué club argentino llegó Lautaro Martínez al Inter en 2018?",
      "Racing",
      "Lanús",
      "Vélez",
      "Estudiantes",
      "Lautaro se formó y debutó en Primera en Racing.",
      "General"
    ],
    [
      "¿De qué club llegó Rodrigo De Paul al Atlético de Madrid en 2021?",
      "Udinese",
      "Valencia",
      "Fiorentina",
      "Atalanta",
      "De Paul pasó del Udinese al Atlético después de la Copa América 2021.",
      "General"
    ],
    [
      "¿Quién recibió el Guante de Oro del Mundial 2022?",
      "Emiliano Martínez",
      "Hugo Lloris",
      "Yassine Bounou",
      "Dominik Livaković",
      "Dibu Martínez fue premiado como el mejor arquero del torneo.",
      "General"
    ],
    [
      "¿Desde qué club llegó Luka Modrić al Real Madrid en 2012?",
      "Tottenham",
      "Dinamo Zagreb",
      "Chelsea",
      "Inter",
      "Modrić llegó a Madrid tras su etapa en Tottenham.",
      "General"
    ],
    [
      "¿Qué equipo vendió a Toni Kroos al Real Madrid en 2014?",
      "Bayern Múnich",
      "Bayer Leverkusen",
      "Borussia Dortmund",
      "Hamburgo",
      "El Real Madrid fichó a Kroos desde el Bayern después del Mundial 2014.",
      "General"
    ],
    [
      "¿En qué país se jugó la Copa América 2021 que ganó Argentina?",
      "Brasil",
      "Argentina",
      "Colombia",
      "Estados Unidos",
      "La final se disputó en el Maracaná, en Brasil.",
      "General"
    ],
    [
      "¿Quién marcó los dos goles de Flamengo en la final de la Libertadores 2019?",
      "Gabriel Barbosa",
      "Bruno Henrique",
      "Éverton Ribeiro",
      "Giorgian de Arrascaeta",
      "Gabigol convirtió el empate y el gol del triunfo ante River.",
      "General"
    ],
    [
      "¿A qué equipo venció Chelsea en la final de la Champions 2021?",
      "Manchester City",
      "PSG",
      "Liverpool",
      "Real Madrid",
      "Chelsea ganó 1-0 en Oporto con gol de Kai Havertz.",
      "General"
    ],
    [
      "¿En qué país disputó Maradona su primer Mundial de mayores, en 1982?",
      "España",
      "México",
      "Italia",
      "Argentina",
      "Su debut mundialista fue en España 1982.",
      "General"
    ]
  ],
  [
    [
      "¿Contra qué club disputó River la final de su primera Libertadores, en 1986?",
      "América de Cali",
      "Deportivo Cali",
      "Atlético Nacional",
      "Peñarol",
      "River ganó ambos partidos de aquella final frente a América de Cali.",
      "River"
    ],
    [
      "¿De qué club llegó Lucas Alario a River en 2015?",
      "Colón",
      "Unión",
      "Atlético de Rafaela",
      "Patronato",
      "Alario llegó desde Colón y fue importante en la Libertadores 2015.",
      "River"
    ],
    [
      "¿Cuál fue el primer equipo europeo de Fernando Cavenaghi?",
      "Spartak de Moscú",
      "Bordeaux",
      "Mallorca",
      "Villarreal",
      "Cavenaghi pasó de River al Spartak en 2004; Bordeaux llegó después.",
      "River"
    ],
    [
      "¿Cuál fue el primer club europeo de Ariel Ortega tras su salida de River en 1997?",
      "Valencia",
      "Sampdoria",
      "Parma",
      "Fenerbahçe",
      "El Burrito pasó primero al Valencia y luego al fútbol italiano.",
      "River"
    ],
    [
      "¿A qué equipo europeo vendió River a Pablo Aimar en 2001?",
      "Valencia",
      "Benfica",
      "Zaragoza",
      "Barcelona",
      "Aimar se incorporó al Valencia durante la temporada 2000/01.",
      "River"
    ],
    [
      "¿Qué club europeo contrató a Javier Saviola desde River en 2001?",
      "Barcelona",
      "Real Madrid",
      "Sevilla",
      "Monaco",
      "El Conejito llegó al Barça en 2001; sus otras etapas europeas fueron posteriores.",
      "River"
    ],
    [
      "¿Con qué selección disputó Enzo Francescoli tres Copas América que terminó ganando?",
      "Uruguay",
      "Argentina",
      "Paraguay",
      "Chile",
      "Francescoli fue campeón con Uruguay en 1983, 1987 y 1995.",
      "River"
    ],
    [
      "¿Quién convirtió el segundo gol de River en la Supercopa Argentina ante Boca de marzo de 2018?",
      "Ignacio Scocco",
      "Gonzalo Martínez",
      "Lucas Pratto",
      "Rodrigo Mora",
      "El Pity abrió de penal y Scocco puso el 2-0 en Mendoza.",
      "River"
    ],
    [
      "¿Contra qué equipo debutó Messi oficialmente en el primer equipo del Barça en 2004?",
      "Espanyol",
      "Albacete",
      "Getafe",
      "Sevilla",
      "Su debut oficial fue en un derbi de liga ante Espanyol.",
      "Barcelona"
    ],
    [
      "¿Contra qué rival marcó Messi su primer gol oficial con el Barça, en 2005?",
      "Albacete",
      "Espanyol",
      "Mallorca",
      "Osasuna",
      "Messi convirtió ante Albacete en el Camp Nou el 1 de mayo de 2005.",
      "Barcelona"
    ],
    [
      "¿Quién asistió a Messi en su primer gol oficial con el Barcelona?",
      "Ronaldinho",
      "Deco",
      "Xavi",
      "Samuel Eto’o",
      "Ronaldinho picó la pelota para la definición de Messi sobre el arquero.",
      "Barcelona"
    ],
    [
      "¿Quién llevaba la camiseta 10 del Barça inmediatamente antes que Messi?",
      "Ronaldinho",
      "Rivaldo",
      "Deco",
      "Riquelme",
      "Messi heredó la 10 después de la salida de Ronaldinho en 2008.",
      "Barcelona"
    ],
    [
      "¿Contra qué club ganó Barcelona la final de la Champions 2015?",
      "Juventus",
      "Bayern Múnich",
      "Manchester United",
      "Inter",
      "El Barça venció 3-1 a Juventus en Berlín.",
      "Barcelona"
    ],
    [
      "¿Quién dirigía al Barça que ganó el triplete en 2015?",
      "Luis Enrique",
      "Pep Guardiola",
      "Tito Vilanova",
      "Frank Rijkaard",
      "El equipo de Luis Enrique ganó Liga, Copa del Rey y Champions.",
      "Barcelona"
    ],
    [
      "¿En qué año se inauguró el Camp Nou?",
      "1957",
      "1947",
      "1967",
      "1977",
      "El Camp Nou abrió sus puertas en septiembre de 1957.",
      "Barcelona"
    ],
    [
      "¿A qué jugador cedió Puyol el honor de levantar la Champions 2011?",
      "Éric Abidal",
      "Xavi",
      "Andrés Iniesta",
      "Dani Alves",
      "Abidal levantó la copa tras regresar de una operación de hígado.",
      "Barcelona"
    ],
    [
      "¿A qué equipo venció Boca en la final de la Libertadores 2003?",
      "Santos",
      "São Paulo",
      "Grêmio",
      "Palmeiras",
      "Boca ganó 2-0 en Buenos Aires y 3-1 en Brasil ante Santos.",
      "Boca"
    ],
    [
      "¿Qué club mexicano disputó la final de la Libertadores 2001 contra Boca?",
      "Cruz Azul",
      "América",
      "Chivas",
      "Pumas",
      "Boca y Cruz Azul ganaron sus respectivos partidos de visitante y definieron por penales.",
      "Boca"
    ],
    [
      "¿Quién fue el rival de Boca en la final de la Libertadores 2012?",
      "Corinthians",
      "Santos",
      "Fluminense",
      "Internacional",
      "Corinthians se quedó con aquella final tras el empate en Buenos Aires.",
      "Boca"
    ],
    [
      "¿Qué equipo español contrató a Sebastián Battaglia desde Boca en 2004?",
      "Villarreal",
      "Valencia",
      "Betis",
      "Deportivo La Coruña",
      "Battaglia jugó en Villarreal antes de volver a Boca.",
      "Boca"
    ],
    [
      "¿Qué equipo fichó a Fernando Gago desde Boca a fines de 2006?",
      "Real Madrid",
      "Valencia",
      "Roma",
      "Atlético de Madrid",
      "Gago llegó al Real Madrid en el mercado de invierno europeo de 2007.",
      "Boca"
    ],
    [
      "¿Cuál fue el primer equipo europeo de Éver Banega tras dejar Boca?",
      "Valencia",
      "Sevilla",
      "Inter",
      "Atlético de Madrid",
      "Banega pasó al Valencia a comienzos de 2008.",
      "Boca"
    ],
    [
      "¿En qué equipo de la MLS jugó Guillermo Barros Schelotto después de Boca?",
      "Columbus Crew",
      "LA Galaxy",
      "DC United",
      "Chicago Fire",
      "El Mellizo llegó a Columbus Crew en 2007 y ganó la MLS en 2008.",
      "Boca"
    ],
    [
      "¿Cuál fue el primer club europeo de Roberto Abbondanzieri?",
      "Getafe",
      "Villarreal",
      "Mallorca",
      "Zaragoza",
      "El Pato llegó al Getafe en 2006, después del Mundial.",
      "Boca"
    ],
    [
      "¿De qué club llegó Thierry Henry a Arsenal en 1999?",
      "Juventus",
      "Monaco",
      "Barcelona",
      "Marsella",
      "Henry llegó desde Juventus; su etapa anterior había sido en Monaco.",
      "Arsenal"
    ],
    [
      "¿Desde qué equipo llegó Dennis Bergkamp a Arsenal en 1995?",
      "Inter",
      "Ajax",
      "Milan",
      "PSV",
      "Bergkamp pasó del Inter a Arsenal y se convirtió en una figura del club.",
      "Arsenal"
    ],
    [
      "¿De qué nacionalidad es Arsène Wenger?",
      "Francesa",
      "Alemana",
      "Suiza",
      "Belga",
      "Wenger nació en Estrasburgo, Francia.",
      "Arsenal"
    ],
    [
      "¿Cuántos partidos de liga consecutivos estuvo invicto Arsenal entre 2003 y 2004?",
      "49",
      "38",
      "42",
      "54",
      "La racha abarcó más de una temporada y terminó en octubre de 2004.",
      "Arsenal"
    ],
    [
      "¿En qué año comenzó Arsenal a jugar en el Emirates Stadium?",
      "2006",
      "2004",
      "2008",
      "2010",
      "El traslado desde Highbury se produjo para la temporada 2006/07.",
      "Arsenal"
    ],
    [
      "¿En qué temporada ganó Wenger su primera Premier con Arsenal?",
      "1997/98",
      "1996/97",
      "1999/00",
      "2001/02",
      "En 1997/98 Arsenal ganó tanto la Premier como la FA Cup.",
      "Arsenal"
    ],
    [
      "¿Desde qué club llegó Aubameyang a Arsenal en enero de 2018?",
      "Borussia Dortmund",
      "Saint-Étienne",
      "Milan",
      "Monaco",
      "Aubameyang pasó del Borussia Dortmund al equipo londinense.",
      "Arsenal"
    ],
    [
      "¿En qué cantera se formó Cesc Fàbregas antes de sumarse a Arsenal?",
      "La Masia",
      "Lezama",
      "La Fábrica",
      "Mestalla",
      "Fàbregas llegó a Arsenal desde las inferiores del Barcelona en 2003.",
      "Arsenal"
    ],
    [
      "¿En qué año se fundó Olimpo de Bahía Blanca?",
      "1910",
      "1905",
      "1915",
      "1920",
      "El club fue fundado el 15 de octubre de 1910.",
      "Olimpo"
    ],
    [
      "¿Qué entrenador logró el ascenso de Olimpo de diciembre de 2001?",
      "Gustavo Alfaro",
      "Ricardo Caruso Lombardi",
      "Omar De Felippe",
      "Leonardo Madelón",
      "Alfaro dirigió al campeón del Apertura de la B Nacional 2001.",
      "Olimpo"
    ],
    [
      "¿Quién dirigió a Olimpo en la campaña del ascenso de 2007?",
      "Leonardo Madelón",
      "Walter Perazzo",
      "Gustavo Alfaro",
      "Roberto Saporiti",
      "El equipo de Madelón ganó el Apertura 2006 y el Clausura 2007.",
      "Olimpo"
    ],
    [
      "¿Qué DT condujo a Olimpo al ascenso de 2010?",
      "Omar De Felippe",
      "Walter Perazzo",
      "Gustavo Alfaro",
      "Leonardo Madelón",
      "De Felippe logró el regreso a Primera en la B Nacional 2009/10.",
      "Olimpo"
    ],
    [
      "¿Quién dirigió a Argentina en la Finalissima 2022?",
      "Lionel Scaloni",
      "Alejandro Sabella",
      "Gerardo Martino",
      "Jorge Sampaoli",
      "Scaloni dirigió el 3-0 frente a Italia en Wembley.",
      "General"
    ],
    [
      "¿Qué dos argentinos marcaron contra Polonia en la fase de grupos de Qatar 2022?",
      "Mac Allister y Julián Álvarez",
      "Messi y Di María",
      "Lautaro y Enzo Fernández",
      "Molina y De Paul",
      "Mac Allister abrió el marcador y Julián cerró el 2-0.",
      "General"
    ],
    [
      "¿Qué argentino marcó dos goles contra Croacia en la semifinal de Qatar 2022?",
      "Julián Álvarez",
      "Lionel Messi",
      "Ángel Di María",
      "Lautaro Martínez",
      "Julián hizo el segundo y el tercer gol del 3-0.",
      "General"
    ],
    [
      "¿Quién dirigía a Arabia Saudita en su triunfo ante Argentina en Qatar 2022?",
      "Hervé Renard",
      "Vahid Halilhodžić",
      "Carlos Queiroz",
      "Bert van Marwijk",
      "El francés Hervé Renard era el entrenador saudí.",
      "General"
    ],
    [
      "¿Quién dirigió a Croacia en la final del Mundial 2018?",
      "Zlatko Dalić",
      "Slaven Bilić",
      "Niko Kovač",
      "Robert Prosinečki",
      "Dalić llevó a Croacia a su primera final mundialista.",
      "General"
    ],
    [
      "¿Qué uruguayo ganó el Balón de Oro del Mundial 2010?",
      "Diego Forlán",
      "Luis Suárez",
      "Edinson Cavani",
      "Diego Lugano",
      "Forlán recibió el premio al mejor jugador del torneo.",
      "General"
    ],
    [
      "¿Quién dirigió a España cuando ganó el Mundial 2010?",
      "Vicente del Bosque",
      "Luis Aragonés",
      "Rafael Benítez",
      "Luis Enrique",
      "Del Bosque condujo a España a su primer título mundial.",
      "General"
    ],
    [
      "¿En qué país se disputó la Copa América Centenario 2016?",
      "Estados Unidos",
      "Chile",
      "México",
      "Brasil",
      "La edición del centenario se jugó en Estados Unidos.",
      "General"
    ],
    [
      "¿Quién recibió el Balón de Oro del Mundial 2006?",
      "Zinedine Zidane",
      "Fabio Cannavaro",
      "Andrea Pirlo",
      "Miroslav Klose",
      "Zidane ganó el premio al mejor jugador, aunque Francia perdió la final.",
      "General"
    ],
    [
      "¿En qué ciudad se jugó la final de la Champions 2015?",
      "Berlín",
      "Londres",
      "Lisboa",
      "Milán",
      "Barcelona y Juventus se enfrentaron en el Estadio Olímpico de Berlín.",
      "General"
    ],
    [
      "¿Qué jugador hizo un gol de chilena en la final de la Champions 2018?",
      "Gareth Bale",
      "Cristiano Ronaldo",
      "Karim Benzema",
      "Sadio Mané",
      "Bale marcó de chilena para el Real Madrid ante Liverpool.",
      "General"
    ],
    [
      "¿Cómo terminó la final de la Champions 2017 entre Real Madrid y Juventus?",
      "4-1 para Real Madrid",
      "3-1 para Real Madrid",
      "2-0 para Real Madrid",
      "2-1 para Juventus",
      "El Real Madrid ganó 4-1 en Cardiff.",
      "General"
    ],
    [
      "¿Qué arquero atajó el penal de Anelka que cerró la final de la Champions 2008?",
      "Edwin van der Sar",
      "Petr Čech",
      "Jens Lehmann",
      "Pepe Reina",
      "Van der Sar selló el triunfo de Manchester United ante Chelsea.",
      "General"
    ],
    [
      "¿Cuál fue el resultado de Brasil-Alemania en la semifinal del Mundial 2014?",
      "1-7",
      "0-5",
      "2-6",
      "1-5",
      "Alemania ganó 7-1 en Belo Horizonte.",
      "General"
    ]
  ],
  [
    [
      "¿Qué jugador de River marcó cinco goles en el 8-0 a Jorge Wilstermann de 2017?",
      "Ignacio Scocco",
      "Lucas Alario",
      "Sebastián Driussi",
      "Rafael Borré",
      "Scocco hizo cinco goles en la vuelta de cuartos de la Libertadores 2017.",
      "River"
    ],
    [
      "¿Qué jugador hizo seis goles en el 8-1 de River a Alianza Lima en 2022?",
      "Julián Álvarez",
      "Miguel Borja",
      "Rafael Borré",
      "Matías Suárez",
      "Julián convirtió seis tantos en aquel partido de fase de grupos.",
      "River"
    ],
    [
      "¿En qué club debutó Marcelo Gallardo como entrenador antes de dirigir a River?",
      "Nacional de Montevideo",
      "Peñarol",
      "Danubio",
      "Defensor Sporting",
      "Gallardo inició su carrera de DT en Nacional y fue campeón uruguayo.",
      "River"
    ],
    [
      "¿Quién dirigía a River cuando consiguió el regreso a Primera en 2012?",
      "Matías Almeyda",
      "Ramón Díaz",
      "Ángel Cappa",
      "Juan José López",
      "Almeyda fue el entrenador de River en la B Nacional 2011/12.",
      "River"
    ],
    [
      "¿Qué delantero convirtió los dos goles ante Almirante Brown en el partido del ascenso de River de 2012?",
      "David Trezeguet",
      "Fernando Cavenaghi",
      "Alejandro Domínguez",
      "Rogelio Funes Mori",
      "Trezeguet anotó el doblete del 2-0 en el Monumental.",
      "River"
    ],
    [
      "¿A qué club francés fue Enzo Francescoli después de su primera etapa en River, en 1986?",
      "Racing de París",
      "Olympique de Marsella",
      "Monaco",
      "PSG",
      "Francescoli pasó primero al Racing de París; luego jugó en Marsella.",
      "River"
    ],
    [
      "¿Contra qué equipo se inauguró el Monumental de River en 1938?",
      "Peñarol",
      "Nacional",
      "Racing",
      "San Lorenzo",
      "River venció 3-1 a Peñarol en el partido inaugural.",
      "River"
    ],
    [
      "¿Qué club italiano contrató a Hernán Crespo desde River en 1996?",
      "Parma",
      "Lazio",
      "Inter",
      "Milan",
      "Crespo pasó al Parma tras ganar la Libertadores con River.",
      "River"
    ],
    [
      "¿Quién abrió el marcador para el Barça en la final de la Champions 2011?",
      "Pedro Rodríguez",
      "Lionel Messi",
      "David Villa",
      "Andrés Iniesta",
      "Pedro marcó el primero; Messi y Villa completaron el 3-1 a Manchester United.",
      "Barcelona"
    ],
    [
      "¿Quién dirigía al Dream Team del Barcelona de comienzos de los años 90?",
      "Johan Cruyff",
      "Louis van Gaal",
      "Bobby Robson",
      "Terry Venables",
      "Cruyff condujo al equipo que ganó cuatro ligas seguidas y la Copa de Europa 1992.",
      "Barcelona"
    ],
    [
      "¿Qué club argentino enfrentó al Barça en la final del Mundial de Clubes 2009?",
      "Estudiantes",
      "River",
      "Boca",
      "San Lorenzo",
      "El Barça empató sobre el final y venció a Estudiantes en el alargue.",
      "Barcelona"
    ],
    [
      "¿A qué equipo derrotó el Barça en la final del Mundial de Clubes 2011?",
      "Santos",
      "Corinthians",
      "Internacional",
      "São Paulo",
      "El equipo de Guardiola venció 4-0 al Santos de Neymar.",
      "Barcelona"
    ],
    [
      "¿Quién convirtió el segundo gol del Barcelona en la final de la Champions 2015?",
      "Luis Suárez",
      "Lionel Messi",
      "Neymar",
      "Ivan Rakitić",
      "Suárez puso el 2-1 después de un remate de Messi que rechazó Buffon.",
      "Barcelona"
    ],
    [
      "¿En qué estadio hizo Iniesta su recordado gol de semifinales de Champions de 2009?",
      "Stamford Bridge",
      "Old Trafford",
      "Anfield",
      "Emirates Stadium",
      "El gol ante Chelsea en Londres clasificó al Barça a la final.",
      "Barcelona"
    ],
    [
      "¿Quién hizo el sexto gol del 6-1 del Barça al PSG en 2017?",
      "Sergi Roberto",
      "Neymar",
      "Luis Suárez",
      "Lionel Messi",
      "Sergi Roberto convirtió en el descuento tras un pase de Neymar.",
      "Barcelona"
    ],
    [
      "¿Quién era el presidente del Barça durante el sextete de 2009?",
      "Joan Laporta",
      "Sandro Rosell",
      "Josep Maria Bartomeu",
      "Joan Gaspart",
      "Laporta presidía el club durante la primera etapa de Guardiola como DT.",
      "Barcelona"
    ],
    [
      "¿Quién convirtió el último penal de Boca en la definición ante Milan de la Intercontinental 2003?",
      "Raúl Cascini",
      "Carlos Tevez",
      "Rolando Schiavi",
      "Sebastián Battaglia",
      "Cascini marcó y selló el 3-1 de la tanda en Yokohama.",
      "Boca"
    ],
    [
      "¿Qué defensor convirtió el penal que cerró la final de la Libertadores 2000 ante Palmeiras?",
      "Jorge Bermúdez",
      "Hugo Ibarra",
      "Walter Samuel",
      "Aníbal Matellán",
      "El Patrón Bermúdez anotó el penal decisivo en el Morumbí.",
      "Boca"
    ],
    [
      "¿Qué delantero convirtió el tercer penal de Boca ante Cruz Azul en la final de 2001?",
      "Marcelo Delgado",
      "Antonio Barijho",
      "Guillermo Barros Schelotto",
      "Walter Gaitán",
      "El Chelo marcó el 3-1 de la tanda; después hubo un remate fallado por cada equipo.",
      "Boca"
    ],
    [
      "¿Qué dos delanteros marcaron para Boca en el 2-2 de la ida de la final de la Libertadores 2018?",
      "Ábila y Benedetto",
      "Tevez y Pavón",
      "Zárate y Ábila",
      "Benedetto y Tevez",
      "Wanchope abrió el marcador y Benedetto hizo el segundo gol de Boca.",
      "Boca"
    ],
    [
      "¿Quién hizo los dos goles de Boca en la vuelta de la final de la Libertadores 2007?",
      "Juan Román Riquelme",
      "Martín Palermo",
      "Rodrigo Palacio",
      "Neri Cardozo",
      "Riquelme convirtió el doblete del 2-0 ante Grêmio en Porto Alegre.",
      "Boca"
    ],
    [
      "¿Quiénes marcaron los goles de Boca en la final de la Copa Argentina 2012?",
      "Santiago Silva y Lucas Viatri",
      "Darío Cvitanich y Pablo Mouche",
      "Juan Sánchez Miño y Riquelme",
      "Nicolás Blandi y Clemente Rodríguez",
      "Silva y Viatri marcaron en el 2-1 sobre Racing en San Juan.",
      "Boca"
    ],
    [
      "¿Qué equipo mexicano enfrentó a Boca en la final de la Sudamericana 2005?",
      "Pumas UNAM",
      "Cruz Azul",
      "América",
      "Toluca",
      "Boca y Pumas empataron las dos finales; Boca ganó por penales.",
      "Boca"
    ],
    [
      "¿Quién dirigió al Boca campeón invicto del Apertura 2011?",
      "Julio César Falcioni",
      "Carlos Ischia",
      "Claudio Borghi",
      "Alfio Basile",
      "El equipo de Falcioni terminó el torneo sin derrotas.",
      "Boca"
    ],
    [
      "¿Quién convirtió el gol del triunfo de Arsenal en la final de la FA Cup 2014 ante Hull?",
      "Aaron Ramsey",
      "Santi Cazorla",
      "Olivier Giroud",
      "Jack Wilshere",
      "Ramsey marcó en el alargue para completar la remontada del 0-2 al 3-2.",
      "Arsenal"
    ],
    [
      "¿Quién hizo los dos goles de Arsenal en la final de la FA Cup 2020 ante Chelsea?",
      "Pierre-Emerick Aubameyang",
      "Alexandre Lacazette",
      "Nicolas Pépé",
      "Bukayo Saka",
      "Aubameyang convirtió ambos tantos del 2-1 en Wembley.",
      "Arsenal"
    ],
    [
      "¿Qué entrenador ganó el doblete de liga y FA Cup con Arsenal en 1971?",
      "Bertie Mee",
      "Herbert Chapman",
      "George Graham",
      "Terry Neill",
      "Bertie Mee dirigió al Arsenal campeón de ambos torneos en 1970/71.",
      "Arsenal"
    ],
    [
      "¿Quién marcó el gol de Arsenal en el descuento de Anfield que definió la liga de 1989?",
      "Michael Thomas",
      "Alan Smith",
      "Paul Merson",
      "David Rocastle",
      "Thomas puso el 2-0 ante Liverpool que Arsenal necesitaba para ser campeón.",
      "Arsenal"
    ],
    [
      "¿Quién hizo el gol de Arsenal en la final de la Recopa 1994 contra Parma?",
      "Alan Smith",
      "Ian Wright",
      "Paul Merson",
      "Kevin Campbell",
      "Smith convirtió el único gol del partido en Copenhague.",
      "Arsenal"
    ],
    [
      "¿Contra qué equipo hizo Henry un hat-trick en el último partido de Arsenal en Highbury?",
      "Wigan Athletic",
      "Tottenham",
      "Everton",
      "Aston Villa",
      "Arsenal cerró Highbury con un 4-2 ante Wigan en mayo de 2006.",
      "Arsenal"
    ],
    [
      "¿Cuántos empates tuvo Arsenal en su Premier invicta de 2003/04?",
      "12",
      "10",
      "14",
      "8",
      "Los Invencibles sumaron 26 triunfos y 12 empates en 38 partidos.",
      "Arsenal"
    ],
    [
      "¿Quién convirtió el gol de Arsenal en la final de la Champions 2006?",
      "Sol Campbell",
      "Thierry Henry",
      "Freddie Ljungberg",
      "Gilberto Silva",
      "Campbell abrió de cabeza, aunque el Barça terminó ganando 2-1.",
      "Arsenal"
    ],
    [
      "¿A qué equipo goleó Olimpo 4-0 en el partido que selló su ascenso de diciembre de 2001?",
      "Instituto",
      "Talleres",
      "Belgrano",
      "Racing de Córdoba",
      "Olimpo venció a Instituto en el Carminatti el 27 de diciembre de 2001.",
      "Olimpo"
    ],
    [
      "¿Qué combinación de títulos le dio a Olimpo el ascenso directo en 2007?",
      "Apertura 2006 y Clausura 2007",
      "Clausura 2006 y Apertura 2007",
      "Apertura 2005 y Clausura 2006",
      "Apertura 2007 y Clausura 2008",
      "Al ganar los dos torneos de la temporada 2006/07 evitó disputar una final por el ascenso.",
      "Olimpo"
    ],
    [
      "¿En qué año debutó Olimpo en la Primera División tras su ascenso de diciembre de 2001?",
      "2002",
      "2001",
      "2003",
      "2000",
      "El ascenso fue en 2001 y su debut en Primera llegó en el Apertura 2002.",
      "Olimpo"
    ],
    [
      "¿Detrás de qué dos equipos terminó Olimpo al ascender tercero en la B Nacional 2012/13?",
      "Rosario Central y Gimnasia La Plata",
      "Banfield y Defensa y Justicia",
      "River e Instituto",
      "Unión y Atlético Tucumán",
      "Central, Gimnasia y Olimpo ocuparon los tres puestos de ascenso.",
      "Olimpo"
    ],
    [
      "¿Quién fue el máximo goleador del Mundial 2006?",
      "Miroslav Klose",
      "Lukas Podolski",
      "Thierry Henry",
      "Hernán Crespo",
      "Klose terminó el torneo con cinco goles.",
      "General"
    ],
    [
      "¿Quién recibió la Bota de Oro del Mundial 2010?",
      "Thomas Müller",
      "David Villa",
      "Wesley Sneijder",
      "Diego Forlán",
      "Todos hicieron cinco goles, pero Müller ganó el desempate por asistencias.",
      "General"
    ],
    [
      "¿Quién ganó el Balón de Oro del Mundial 2014?",
      "Lionel Messi",
      "James Rodríguez",
      "Arjen Robben",
      "Thomas Müller",
      "Messi fue elegido mejor jugador del torneo de Brasil.",
      "General"
    ],
    [
      "¿Quién recibió el Balón de Oro del Mundial 1994?",
      "Romário",
      "Roberto Baggio",
      "Hristo Stoichkov",
      "Bebeto",
      "Romário fue premiado como el mejor jugador del Brasil campeón.",
      "General"
    ],
    [
      "¿A qué selección venció Turquía en el partido por el tercer puesto de 2002?",
      "Corea del Sur",
      "Japón",
      "Senegal",
      "Estados Unidos",
      "Turquía ganó 3-2 ante Corea del Sur y terminó tercera.",
      "General"
    ],
    [
      "¿Contra qué selección perdió Uruguay el partido por el tercer puesto del Mundial 2010?",
      "Alemania",
      "Países Bajos",
      "España",
      "Portugal",
      "Alemania ganó 3-2 en Puerto Elizabeth.",
      "General"
    ],
    [
      "¿Quién marcó el gol de Argentina en la final olímpica de Beijing 2008?",
      "Ángel Di María",
      "Lionel Messi",
      "Sergio Agüero",
      "Juan Román Riquelme",
      "Di María definió por arriba del arquero para el 1-0 ante Nigeria.",
      "General"
    ],
    [
      "¿Qué selección enfrentó Argentina en la final olímpica de Atenas 2004?",
      "Paraguay",
      "Brasil",
      "Italia",
      "Nigeria",
      "Argentina venció 1-0 a Paraguay con gol de Carlos Tevez.",
      "General"
    ],
    [
      "¿Quién fue el goleador de la Eurocopa 2016?",
      "Antoine Griezmann",
      "Cristiano Ronaldo",
      "Olivier Giroud",
      "Gareth Bale",
      "Griezmann terminó la competición con seis goles.",
      "General"
    ],
    [
      "¿Cómo terminó la final de la Eurocopa 2012 entre España e Italia?",
      "4-0 para España",
      "2-0 para España",
      "3-1 para España",
      "2-1 para Italia",
      "España ganó 4-0 en Kiev.",
      "General"
    ],
    [
      "¿Quién hizo la famosa volea de Países Bajos en la final de la Eurocopa 1988?",
      "Marco van Basten",
      "Ruud Gullit",
      "Frank Rijkaard",
      "Ronald Koeman",
      "Van Basten marcó desde un ángulo muy cerrado ante la Unión Soviética.",
      "General"
    ],
    [
      "¿En qué estadio se disputó la final del Mundial 1994?",
      "Rose Bowl",
      "Maracaná",
      "Azteca",
      "Wembley",
      "Brasil e Italia definieron por penales en el Rose Bowl de Pasadena.",
      "General"
    ],
    [
      "¿Qué selección defendía Keylor Navas en el Mundial 2014?",
      "Costa Rica",
      "Honduras",
      "Panamá",
      "México",
      "Costa Rica llegó a cuartos con Navas como una de sus figuras.",
      "General"
    ],
    [
      "¿Qué defensor francés hizo los dos goles de la semifinal de 1998 ante Croacia?",
      "Lilian Thuram",
      "Marcel Desailly",
      "Laurent Blanc",
      "Bixente Lizarazu",
      "Thuram convirtió ambos tantos del 2-1 de Francia.",
      "General"
    ]
  ],
  [
    [
      "¿Desde qué equipo llegó Hernán Díaz a River en 1989?",
      "Rosario Central",
      "Colón",
      "Talleres",
      "Vélez",
      "El lateral llegó desde Rosario Central y tuvo una larga etapa en River.",
      "River"
    ],
    [
      "¿Desde qué club español regresó Leonardo Ponzio a River en 2012?",
      "Zaragoza",
      "Mallorca",
      "Betis",
      "Deportivo La Coruña",
      "Ponzio volvió desde Zaragoza para disputar el tramo final de la B Nacional.",
      "River"
    ],
    [
      "¿Quién era el entrenador de River cuando ganó el Clausura 2003?",
      "Manuel Pellegrini",
      "Ramón Díaz",
      "Leonardo Astrada",
      "Américo Gallego",
      "Pellegrini dirigió al River campeón del Clausura 2003.",
      "River"
    ],
    [
      "¿Qué DT ganó con River el Clausura 2008?",
      "Diego Simeone",
      "Néstor Gorosito",
      "Daniel Passarella",
      "Reinaldo Merlo",
      "El Cholo fue el entrenador de River en ese campeonato.",
      "River"
    ],
    [
      "¿Quién convirtió el gol de River en la Superfinal 2014 frente a San Lorenzo?",
      "Germán Pezzella",
      "Ramiro Funes Mori",
      "Fernando Cavenaghi",
      "Teófilo Gutiérrez",
      "Pezzella marcó de cabeza el único gol en San Luis.",
      "River"
    ],
    [
      "¿Quién anotó para River en la vuelta de la semifinal de la Libertadores 2015 ante Guaraní?",
      "Lucas Alario",
      "Carlos Sánchez",
      "Rodrigo Mora",
      "Leonardo Pisculichi",
      "Alario marcó el 1-1 en Paraguay que confirmó la clasificación a la final.",
      "River"
    ],
    [
      "¿Quién abrió de penal el 2-0 de River a Boca en la ida de semifinales de la Libertadores 2019?",
      "Rafael Borré",
      "Ignacio Fernández",
      "Gonzalo Martínez",
      "Juan Fernando Quintero",
      "Borré hizo el primero y Nacho Fernández anotó el segundo.",
      "River"
    ],
    [
      "¿Qué club peruano enfrentó a River en la final de la Sudamericana 2003?",
      "Cienciano",
      "Sporting Cristal",
      "Alianza Lima",
      "Universitario",
      "Cienciano ganó la final tras el 3-3 en Buenos Aires y el 1-0 en Perú.",
      "River"
    ],
    [
      "¿Quién fue el rival del Barcelona en la final de la Copa de Europa 1992?",
      "Sampdoria",
      "Milan",
      "Juventus",
      "Inter",
      "El Barça venció 1-0 a Sampdoria en Wembley con gol de Koeman.",
      "Barcelona"
    ],
    [
      "¿Contra qué equipo ganó el Barça la final de la Recopa 1997?",
      "PSG",
      "Bordeaux",
      "Monaco",
      "Marsella",
      "Un penal de Ronaldo le dio el 1-0 frente al PSG en Rotterdam.",
      "Barcelona"
    ],
    [
      "¿Desde qué club llegó Ronaldo Nazário al Barcelona en 1996?",
      "PSV",
      "Cruzeiro",
      "Inter",
      "Ajax",
      "Ronaldo llegó desde el PSV para jugar la temporada 1996/97.",
      "Barcelona"
    ],
    [
      "¿A qué equipo le ganó Barcelona la final de la Copa del Rey 2015?",
      "Athletic Club",
      "Atlético de Madrid",
      "Valencia",
      "Sevilla",
      "El Barça venció 3-1 al Athletic en una final recordada por el primer gol de Messi.",
      "Barcelona"
    ],
    [
      "¿Quién marcó el gol del triunfo del Barça en la Supercopa de Europa 2015 ante Sevilla?",
      "Pedro Rodríguez",
      "Neymar",
      "Luis Suárez",
      "Sergi Roberto",
      "Pedro hizo el 5-4 en el alargue de la final de Tiflis.",
      "Barcelona"
    ],
    [
      "¿De qué club llegó Deco al Barcelona en 2004?",
      "Porto",
      "Benfica",
      "Sporting de Lisboa",
      "Chelsea",
      "Deco llegó después de ganar la Champions con Porto.",
      "Barcelona"
    ],
    [
      "¿Qué club dejó Yaya Touré para incorporarse al Barça en 2007?",
      "Monaco",
      "Olympiacos",
      "Manchester City",
      "Marsella",
      "Yaya pasó del Monaco al Barcelona; después continuó en Manchester City.",
      "Barcelona"
    ],
    [
      "¿Quién asistió a Messi en su gol de cabeza de la final de la Champions 2009?",
      "Xavi",
      "Andrés Iniesta",
      "Dani Alves",
      "Thierry Henry",
      "Xavi envió el centro que Messi cabeceó por encima de Van der Sar.",
      "Barcelona"
    ],
    [
      "¿A quién le atajó Gatti el penal decisivo de la final de la Libertadores 1977?",
      "Vanderley",
      "Nelinho",
      "Dirceu Lopes",
      "Joãozinho",
      "Gatti frenó el remate de Vanderley y Boca conquistó su primera Libertadores.",
      "Boca"
    ],
    [
      "¿Qué club colombiano jugó la final de la Libertadores 1978 contra Boca?",
      "Deportivo Cali",
      "América de Cali",
      "Atlético Nacional",
      "Millonarios",
      "Después del 0-0 en Cali, Boca ganó 4-0 en la Bombonera.",
      "Boca"
    ],
    [
      "¿Qué equipo alemán enfrentó Boca en la Intercontinental correspondiente a 1977?",
      "Borussia Mönchengladbach",
      "Bayern Múnich",
      "Hamburgo",
      "Borussia Dortmund",
      "Boca empató en Buenos Aires y ganó 3-0 en Alemania; la serie se jugó en 1978.",
      "Boca"
    ],
    [
      "¿Quién era el arquero de Once Caldas en la final de la Libertadores 2004 ante Boca?",
      "Juan Carlos Henao",
      "Óscar Córdoba",
      "Miguel Calero",
      "Faryd Mondragón",
      "Henao defendió el arco del Once Caldas campeón por penales.",
      "Boca"
    ],
    [
      "¿Quién dirigía a Boca en la final de la Libertadores 2004?",
      "Carlos Bianchi",
      "Miguel Ángel Brindisi",
      "Jorge Benítez",
      "Alfio Basile",
      "Bianchi dirigió la final ante Once Caldas antes de cerrar su segunda etapa.",
      "Boca"
    ],
    [
      "¿Quién condujo al Boca campeón invicto del Apertura 1998?",
      "Carlos Bianchi",
      "Héctor Veira",
      "Carlos Bilardo",
      "Óscar Tabárez",
      "Fue el primer torneo de la primera etapa de Bianchi como entrenador de Boca.",
      "Boca"
    ],
    [
      "¿A qué equipo venció Boca en la Recopa Sudamericana 2006?",
      "São Paulo",
      "Internacional",
      "Santos",
      "Athletico Paranaense",
      "Boca ganó 2-1 en la ida y empató 2-2 en el Morumbí.",
      "Boca"
    ],
    [
      "¿Contra quién disputó Boca la final de la Copa Argentina 2015?",
      "Rosario Central",
      "Racing",
      "San Lorenzo",
      "Huracán",
      "Boca ganó 2-0 en el estadio Mario Alberto Kempes.",
      "Boca"
    ],
    [
      "¿Qué equipo enfrentó Arsenal en las finales de la FA Cup y la Copa de la Liga de 1993?",
      "Sheffield Wednesday",
      "Sheffield United",
      "Leeds United",
      "Nottingham Forest",
      "Arsenal ganó las dos copas frente a Sheffield Wednesday.",
      "Arsenal"
    ],
    [
      "¿Quién hizo el gol de Arsenal en Old Trafford que aseguró la Premier 2001/02?",
      "Sylvain Wiltord",
      "Thierry Henry",
      "Robert Pirès",
      "Freddie Ljungberg",
      "Wiltord convirtió el único gol del partido ante Manchester United.",
      "Arsenal"
    ],
    [
      "¿Quién abrió el marcador para Arsenal en la final de la FA Cup 2002?",
      "Ray Parlour",
      "Freddie Ljungberg",
      "Thierry Henry",
      "Patrick Vieira",
      "Parlour marcó el primero y Ljungberg completó el 2-0 ante Chelsea.",
      "Arsenal"
    ],
    [
      "¿Quién marcó el gol de Arsenal en la final de la FA Cup 2003?",
      "Robert Pirès",
      "Thierry Henry",
      "Dennis Bergkamp",
      "Sylvain Wiltord",
      "Pirès anotó el 1-0 frente a Southampton en Cardiff.",
      "Arsenal"
    ],
    [
      "¿Quién convirtió el penal que cerró la final de la FA Cup 2005 para Arsenal?",
      "Patrick Vieira",
      "Thierry Henry",
      "Ashley Cole",
      "Cesc Fàbregas",
      "Vieira selló la tanda ganada ante Manchester United.",
      "Arsenal"
    ],
    [
      "¿Quién le atajó un penal a Riquelme en la semifinal de Champions de 2006?",
      "Jens Lehmann",
      "Manuel Almunia",
      "David Seaman",
      "Łukasz Fabiański",
      "Lehmann evitó el gol de Villarreal que habría llevado la serie al alargue.",
      "Arsenal"
    ],
    [
      "¿Qué equipo le ganó a Arsenal la final de la Copa de la Liga 2011?",
      "Birmingham City",
      "Aston Villa",
      "Stoke City",
      "Bolton",
      "Birmingham venció 2-1 con un gol de Obafemi Martins en el cierre.",
      "Arsenal"
    ],
    [
      "¿Desde qué equipo llegó Marc Overmars a Arsenal en 1997?",
      "Ajax",
      "PSV",
      "Feyenoord",
      "Barcelona",
      "Overmars llegó desde Ajax y ganó el doblete con Arsenal en 1997/98.",
      "Arsenal"
    ],
    [
      "¿Quién hizo dos goles en el 4-0 de Olimpo a Instituto que selló el ascenso de 2001?",
      "Ceferino Díaz",
      "José Zelaya",
      "Alejandro Delorte",
      "Mauro Laspada",
      "Ceferino Díaz marcó dos; Zelaya y Laspada completaron la goleada.",
      "Olimpo"
    ],
    [
      "¿Qué defensor marcó de tiro libre en el 4-0 a Instituto del ascenso de Olimpo de 2001?",
      "Mauro Laspada",
      "Javier Páez",
      "Eduardo Tuzzio",
      "Cristian Tavio",
      "Laspada fue uno de los goleadores de aquella noche en el Carminatti.",
      "Olimpo"
    ],
    [
      "¿Quién fue el goleador de Olimpo con 30 tantos en la B Nacional 2006/07?",
      "Ismael Blanco",
      "Alejandro Delorte",
      "Mauro Olivi",
      "Diego Galván",
      "Blanco fue decisivo en la temporada de los dos torneos ganados por Olimpo.",
      "Olimpo"
    ],
    [
      "¿Contra qué equipo empató 0-0 Olimpo el día de su ascenso de mayo de 2010?",
      "San Martín de Tucumán",
      "San Martín de San Juan",
      "Atlético Tucumán",
      "Instituto",
      "El 4 de mayo Olimpo ya había asegurado el ascenso antes de jugar por otro resultado.",
      "Olimpo"
    ],
    [
      "¿Quién recibió el Balón de Oro del Mundial 1998?",
      "Ronaldo Nazário",
      "Zinedine Zidane",
      "Davor Šuker",
      "Rivaldo",
      "Ronaldo fue elegido mejor jugador del torneo pese a perder la final.",
      "General"
    ],
    [
      "¿Quién ganó el Balón de Oro del Mundial 1986?",
      "Diego Maradona",
      "Gary Lineker",
      "Jorge Valdano",
      "Lothar Matthäus",
      "Maradona recibió el premio al mejor jugador de México 1986.",
      "General"
    ],
    [
      "¿Por qué Caniggia no pudo jugar la final del Mundial 1990?",
      "Acumulación de amarillas",
      "Una expulsión directa",
      "Una lesión de rodilla",
      "Una decisión táctica",
      "La amarilla recibida en la semifinal lo dejó suspendido para la final.",
      "General"
    ],
    [
      "¿Quién dirigió a Italia en el Mundial 1994?",
      "Arrigo Sacchi",
      "Giovanni Trapattoni",
      "Dino Zoff",
      "Cesare Maldini",
      "El equipo de Sacchi llegó a la final y perdió por penales ante Brasil.",
      "General"
    ],
    [
      "¿Cuál fue el resultado de la final Brasil-Suecia del Mundial 1958?",
      "5-2 para Brasil",
      "4-2 para Brasil",
      "3-1 para Brasil",
      "2-1 para Suecia",
      "Brasil remontó el gol inicial sueco y ganó 5-2.",
      "General"
    ],
    [
      "¿Quién convirtió el cuarto gol de Brasil en la final del Mundial 1970?",
      "Carlos Alberto",
      "Jairzinho",
      "Gérson",
      "Tostão",
      "El capitán cerró el 4-1 ante Italia tras una gran jugada colectiva.",
      "General"
    ],
    [
      "¿Qué número de camiseta usó Johan Cruyff en el Mundial 1974?",
      "14",
      "10",
      "9",
      "7",
      "Cruyff llevó el 14 con la selección neerlandesa.",
      "General"
    ],
    [
      "¿Quién hizo los tres goles de Italia en el 3-2 a Brasil del Mundial 1982?",
      "Paolo Rossi",
      "Alessandro Altobelli",
      "Bruno Conti",
      "Francesco Graziani",
      "El hat-trick de Rossi eliminó a Brasil en la segunda fase.",
      "General"
    ],
    [
      "¿Con qué selección fue goleador Eusébio en el Mundial 1966?",
      "Portugal",
      "Brasil",
      "Mozambique",
      "Cabo Verde",
      "Eusébio convirtió nueve goles con Portugal en Inglaterra 1966.",
      "General"
    ],
    [
      "¿Quién dirigió a Países Bajos cuando ganó la Eurocopa 1988?",
      "Rinus Michels",
      "Guus Hiddink",
      "Louis van Gaal",
      "Leo Beenhakker",
      "Michels condujo al equipo que venció a la URSS en la final.",
      "General"
    ],
    [
      "¿Quién anotó el gol de oro de Alemania en la final de la Eurocopa 1996?",
      "Oliver Bierhoff",
      "Jürgen Klinsmann",
      "Andreas Möller",
      "Matthias Sammer",
      "Bierhoff convirtió ambos goles alemanes frente a República Checa.",
      "General"
    ],
    [
      "¿Qué italiano picó su penal ante Países Bajos en la semifinal de la Euro 2000?",
      "Francesco Totti",
      "Alessandro Del Piero",
      "Filippo Inzaghi",
      "Demetrio Albertini",
      "Totti ejecutó a lo Panenka frente a Van der Sar.",
      "General"
    ],
    [
      "¿Quién marcó para Grecia en la final de la Eurocopa 2004?",
      "Angelos Charisteas",
      "Theodoros Zagorakis",
      "Giorgos Karagounis",
      "Stelios Giannakopoulos",
      "Charisteas hizo de cabeza el 1-0 frente a Portugal.",
      "General"
    ],
    [
      "¿Contra qué selección remontó Brasil un 0-2 en la final de la Confederaciones 2009?",
      "Estados Unidos",
      "Sudáfrica",
      "España",
      "Italia",
      "Brasil terminó ganando 3-2 ante Estados Unidos.",
      "General"
    ]
  ],
  [
    [
      "¿Qué dos clubes se fusionaron para dar origen a River Plate en 1901?",
      "La Rosales y Santa Rosa",
      "Santa Rosa y La Boca",
      "La Rosales y Estrella del Sur",
      "Juventud y Santa Rosa",
      "La unión de La Rosales y Santa Rosa dio origen a River Plate.",
      "River"
    ],
    [
      "¿De qué club llegó Bernabé Ferreyra a River en 1932?",
      "Tigre",
      "Platense",
      "Huracán",
      "Ferro",
      "Su transferencia desde Tigre fue un hito del comienzo del profesionalismo.",
      "River"
    ],
    [
      "¿Quién ocupaba el puesto de centrodelantero en la delantera clásica de La Máquina de River?",
      "Adolfo Pedernera",
      "José Manuel Moreno",
      "Ángel Labruna",
      "Félix Loustau",
      "La delantera clásica era Muñoz, Moreno, Pedernera, Labruna y Loustau.",
      "River"
    ],
    [
      "¿Contra qué equipo ganó River la final de la Supercopa Sudamericana 1997?",
      "São Paulo",
      "Cruzeiro",
      "Santos",
      "Flamengo",
      "River empató en Brasil y ganó 2-1 en el Monumental.",
      "River"
    ],
    [
      "¿Quién convirtió los dos goles de River en la vuelta de la final de la Supercopa 1997?",
      "Marcelo Salas",
      "Enzo Francescoli",
      "Marcelo Gallardo",
      "Juan Pablo Ángel",
      "El chileno Salas marcó el doblete ante São Paulo.",
      "River"
    ],
    [
      "¿Qué club japonés enfrentó River en la Copa Suruga Bank 2015?",
      "Gamba Osaka",
      "Kashima Antlers",
      "Urawa Red Diamonds",
      "Sanfrecce Hiroshima",
      "River venció 3-0 a Gamba Osaka en Japón.",
      "River"
    ],
    [
      "¿Quién hizo tres goles para River en la final de la Copa Argentina 2016?",
      "Lucas Alario",
      "Sebastián Driussi",
      "Rodrigo Mora",
      "Gonzalo Martínez",
      "Alario convirtió tres en el 4-3 frente a Rosario Central.",
      "River"
    ],
    [
      "¿Qué club inglés contrató a Ramiro Funes Mori desde River en 2015?",
      "Everton",
      "West Ham",
      "Southampton",
      "Tottenham",
      "El defensor se incorporó al Everton después de ganar la Libertadores.",
      "River"
    ],
    [
      "¿En qué año se fundó el FC Barcelona?",
      "1899",
      "1902",
      "1895",
      "1905",
      "El club fue fundado el 29 de noviembre de 1899.",
      "Barcelona"
    ],
    [
      "¿Qué suizo impulsó la fundación del FC Barcelona?",
      "Joan Gamper",
      "Walter Wild",
      "Hans Krankl",
      "Paul Breitner",
      "Hans Gamper, conocido como Joan Gamper, fue el impulsor de la fundación.",
      "Barcelona"
    ],
    [
      "¿Quién dirigía al Barça campeón de la Recopa 1997?",
      "Bobby Robson",
      "Louis van Gaal",
      "Johan Cruyff",
      "Serra Ferrer",
      "Robson dirigió al Barça de Ronaldo durante la temporada 1996/97.",
      "Barcelona"
    ],
    [
      "¿Contra qué equipo perdió el Barça su primera final de Copa de Europa, en 1961?",
      "Benfica",
      "Real Madrid",
      "Milan",
      "Inter",
      "Benfica ganó 3-2 la final disputada en Berna.",
      "Barcelona"
    ],
    [
      "¿Contra qué equipo ganó el Barça la final de su primera Recopa, en 1979?",
      "Fortuna Düsseldorf",
      "Hamburgo",
      "Eintracht Frankfurt",
      "Borussia Mönchengladbach",
      "El Barça ganó 4-3 en Basilea después del alargue.",
      "Barcelona"
    ],
    [
      "¿A qué club italiano venció Barcelona en la final de la Recopa 1989?",
      "Sampdoria",
      "Parma",
      "Fiorentina",
      "Napoli",
      "El Barça de Cruyff ganó 2-0 en Berna.",
      "Barcelona"
    ],
    [
      "¿Qué pareja convirtió los goles del Barça en la final de la Recopa 1989?",
      "Julio Salinas y López Rekarte",
      "Lineker y Bakero",
      "Begiristain y Amor",
      "Laudrup y Stoichkov",
      "Salinas y López Rekarte marcaron ante Sampdoria.",
      "Barcelona"
    ],
    [
      "¿Con qué parte del cuerpo hizo Messi el gol ganador de la final del Mundial de Clubes 2009?",
      "El pecho",
      "La cabeza",
      "El pie izquierdo",
      "El pie derecho",
      "Messi empujó con el pecho el centro que selló el 2-1 ante Estudiantes.",
      "Barcelona"
    ],
    [
      "¿En qué fecha se fundó Boca Juniors?",
      "3 de abril de 1905",
      "25 de mayo de 1901",
      "4 de agosto de 1905",
      "15 de octubre de 1910",
      "Boca fue fundado el 3 de abril de 1905 en el barrio de La Boca.",
      "Boca"
    ],
    [
      "¿La bandera de qué país inspiró los colores azul y amarillo de Boca?",
      "Suecia",
      "Ucrania",
      "Finlandia",
      "Dinamarca",
      "La historia del club vincula los colores con la bandera de un barco sueco.",
      "Boca"
    ],
    [
      "¿Contra qué club inauguró Boca la Bombonera en mayo de 1940?",
      "San Lorenzo",
      "Racing",
      "Independiente",
      "Huracán",
      "Boca venció 2-0 a San Lorenzo en el encuentro inaugural.",
      "Boca"
    ],
    [
      "¿Cuál es el nombre oficial de la Bombonera?",
      "Alberto J. Armando",
      "Camilo Cichero",
      "Pedro Bidegain",
      "Tomás Adolfo Ducó",
      "El estadio lleva el nombre del expresidente Alberto J. Armando desde 2000.",
      "Boca"
    ],
    [
      "¿En qué estadio se jugó el desempate de la final de la Libertadores 1977 entre Boca y Cruzeiro?",
      "Centenario",
      "Maracaná",
      "Monumental de River",
      "Defensores del Chaco",
      "El tercer partido se disputó en Montevideo y Boca ganó por penales.",
      "Boca"
    ],
    [
      "¿En qué estadio se jugó la vuelta de la final de la Libertadores 2004 de Boca ante Once Caldas?",
      "Palogrande",
      "Atanasio Girardot",
      "Pascual Guerrero",
      "El Campín",
      "Once Caldas fue local en el Palogrande de Manizales.",
      "Boca"
    ],
    [
      "¿A qué rival derrotó Boca en la final de la Copa Máster de Supercopa 1992?",
      "Cruzeiro",
      "Olimpia",
      "Racing",
      "Nacional",
      "Boca ganó 2-1 la final de la Copa Máster ante Cruzeiro.",
      "Boca"
    ],
    [
      "¿Contra qué club ganó Boca la final de la Supercopa Sudamericana 1989?",
      "Independiente",
      "River",
      "Racing",
      "Estudiantes",
      "Tras dos empates sin goles, Boca ganó la tanda de penales ante Independiente.",
      "Boca"
    ],
    [
      "¿Cuál fue el primer nombre del club que se convirtió en Arsenal?",
      "Dial Square",
      "Royal London",
      "Woolwich United",
      "Highbury Athletic",
      "El club nació en 1886 como Dial Square y pronto adoptó el nombre Royal Arsenal.",
      "Arsenal"
    ],
    [
      "¿Qué actividad unía a los fundadores de Arsenal en Woolwich?",
      "Trabajaban en una fábrica de armamento",
      "Eran trabajadores ferroviarios",
      "Eran empleados portuarios",
      "Fabricaban automóviles",
      "Los fundadores trabajaban en el complejo de armamento Royal Arsenal.",
      "Arsenal"
    ],
    [
      "¿A qué equipo venció Arsenal en la final de su primera FA Cup, en 1930?",
      "Huddersfield Town",
      "Preston North End",
      "Aston Villa",
      "Bolton Wanderers",
      "Arsenal ganó 2-0 y conquistó su primer gran trofeo.",
      "Arsenal"
    ],
    [
      "¿En qué temporada ganó Arsenal su primer título de liga inglesa?",
      "1930/31",
      "1927/28",
      "1933/34",
      "1937/38",
      "El primer campeonato de liga llegó en la temporada 1930/31.",
      "Arsenal"
    ],
    [
      "¿Qué entrenador consiguió la primera liga de Arsenal en 1931?",
      "Herbert Chapman",
      "George Allison",
      "Tom Whittaker",
      "Bertie Mee",
      "Chapman dirigió el primer título de liga del club y fue una figura clave de su historia.",
      "Arsenal"
    ],
    [
      "¿Qué equipo belga enfrentó Arsenal en la final de la Copa de Ferias 1970?",
      "Anderlecht",
      "Brujas",
      "Standard de Lieja",
      "Amberes",
      "Arsenal perdió 3-1 afuera y ganó 3-0 en Highbury para quedarse con la copa.",
      "Arsenal"
    ],
    [
      "¿Quién convirtió el gol del triunfo de Arsenal en el 3-2 de la final de la FA Cup 1979?",
      "Alan Sunderland",
      "Frank Stapleton",
      "Liam Brady",
      "Brian Talbot",
      "Sunderland marcó justo después de que Manchester United igualara el partido.",
      "Arsenal"
    ],
    [
      "¿Qué jugador acumuló 722 partidos oficiales con Arsenal entre 1975 y 1993?",
      "David O’Leary",
      "Tony Adams",
      "Lee Dixon",
      "Nigel Winterburn",
      "O’Leary disputó 722 encuentros oficiales durante su extensa etapa en Arsenal.",
      "Arsenal"
    ],
    [
      "¿Qué arquero defendió el arco de Olimpo en el ascenso de 2001 con Gustavo Alfaro?",
      "Julio César Gaona",
      "Marcos Gutiérrez",
      "Laureano Tombolini",
      "Nereo Champagne",
      "Julio César Gaona fue el arquero de aquel equipo campeón.",
      "Olimpo"
    ],
    [
      "¿Qué arquero integró el Olimpo campeón del Apertura 2006 y Clausura 2007?",
      "Marcos Gutiérrez",
      "Julio César Gaona",
      "Nereo Champagne",
      "Laureano Tombolini",
      "Marcos Juan Gutiérrez fue el arquero del equipo de Leonardo Madelón.",
      "Olimpo"
    ],
    [
      "¿A qué equipo le ganó Olimpo 2-1 para asegurar el Clausura y el ascenso directo en junio de 2007?",
      "Atlético de Rafaela",
      "Ben Hur",
      "Unión",
      "Instituto",
      "El triunfo frente a Atlético de Rafaela coronó la campaña del equipo de Madelón.",
      "Olimpo"
    ],
    [
      "¿En qué año se inauguró el estadio Roberto Carminatti de Olimpo?",
      "1942",
      "1932",
      "1952",
      "1962",
      "La inauguración del Carminatti se realizó el 22 de enero de 1942.",
      "Olimpo"
    ],
    [
      "¿Quién convirtió el primer gol de la historia de los Mundiales, en 1930?",
      "Lucien Laurent",
      "Guillermo Stábile",
      "Héctor Castro",
      "Pedro Cea",
      "El francés Laurent marcó ante México en la primera jornada del torneo.",
      "General"
    ],
    [
      "¿Quién marcó el gol de Alemania en la final de la Confederaciones 2017?",
      "Lars Stindl",
      "Timo Werner",
      "Leon Goretzka",
      "Julian Draxler",
      "Stindl anotó el único gol frente a Chile.",
      "General"
    ],
    [
      "¿Cómo se definió el campeón del Mundial 1950?",
      "Con un grupo final de cuatro selecciones",
      "Con una final y semifinales",
      "Con una final de ida y vuelta",
      "Con una liguilla de ocho selecciones",
      "Uruguay fue campeón en un cuadrangular final; el duelo con Brasil decidió el título.",
      "General"
    ],
    [
      "¿Quién hizo el gol del triunfo de Alemania Federal en la final del Mundial 1954?",
      "Helmut Rahn",
      "Fritz Walter",
      "Max Morlock",
      "Uwe Seeler",
      "Rahn convirtió el 3-2 ante Hungría en Berna.",
      "General"
    ],
    [
      "¿Quién hizo un hat-trick para Inglaterra en la final del Mundial 1966?",
      "Geoff Hurst",
      "Bobby Charlton",
      "Roger Hunt",
      "Martin Peters",
      "Hurst marcó tres en el 4-2 ante Alemania Federal.",
      "General"
    ],
    [
      "¿Quién dirigió al Brasil campeón del Mundial 1970?",
      "Mário Zagallo",
      "Telê Santana",
      "Vicente Feola",
      "Carlos Alberto Parreira",
      "Zagallo fue campeón como jugador en 1958 y 1962 y como DT en 1970.",
      "General"
    ],
    [
      "¿Quién era el entrenador de Argentina en el Mundial 1978?",
      "César Luis Menotti",
      "Carlos Bilardo",
      "Osvaldo Zubeldía",
      "Juan Carlos Lorenzo",
      "Menotti dirigió el primer título mundial de Argentina.",
      "General"
    ],
    [
      "¿En qué club italiano jugaba Falcão durante el Mundial 1982?",
      "Roma",
      "Inter",
      "Fiorentina",
      "Napoli",
      "El mediocampista brasileño jugó en Roma entre 1980 y 1985.",
      "General"
    ],
    [
      "¿Quiénes marcaron para Dinamarca en la final de la Eurocopa 1992?",
      "John Jensen y Kim Vilfort",
      "Brian Laudrup y Flemming Povlsen",
      "Henrik Larsen y Lars Olsen",
      "Michael Laudrup y Peter Nielsen",
      "Jensen y Vilfort hicieron los goles del 2-0 ante Alemania.",
      "General"
    ],
    [
      "¿Quién era el arquero titular de Alemania en la Eurocopa 1996?",
      "Andreas Köpke",
      "Oliver Kahn",
      "Bodo Illgner",
      "Jens Lehmann",
      "Köpke defendió el arco del campeón de la Euro 1996.",
      "General"
    ],
    [
      "¿Quién hizo el tercer gol de Liverpool en la remontada de la final de Champions 2005?",
      "Xabi Alonso",
      "Steven Gerrard",
      "Vladimír Šmicer",
      "Luis García",
      "Alonso convirtió el rebote de su propio penal y puso el 3-3 ante Milan.",
      "General"
    ],
    [
      "¿Quién convirtió el gol del triunfo de Manchester United en la final de Champions 1999?",
      "Ole Gunnar Solskjær",
      "Teddy Sheringham",
      "Andy Cole",
      "Dwight Yorke",
      "Sheringham empató y Solskjær marcó el 2-1 en el descuento.",
      "General"
    ],
    [
      "¿Quién dirigió al Monaco finalista de la Champions 2004?",
      "Didier Deschamps",
      "Claude Puel",
      "Arsène Wenger",
      "Jean Tigana",
      "Deschamps llevó a Monaco a la final, donde perdió ante Porto.",
      "General"
    ],
    [
      "¿Quién marcó de taco para Porto en la final de la Copa de Europa 1987?",
      "Rabah Madjer",
      "Paulo Futre",
      "António Sousa",
      "Juary",
      "Madjer empató de taco ante Bayern; Juary anotó después el gol del título.",
      "General"
    ]
  ]
];
if(typeof module!=="undefined") module.exports=RAW;
