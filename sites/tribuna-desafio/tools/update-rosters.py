"""Rebuild verified ordinary-match lineups and first-team impostor questions only.
Run with Python 3 from any directory. Preserves every unrelated data bank.
"""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
SOURCES={
'r14':'https://estadisticasriver.com/partido/river-plate-vs-godoy-cruz-mendoza-torneo-final-2014-19-02-2014/',
'r17':'https://www.goleamos.com/index.php?idp=43792&pagina=ficha',
'r23':'https://www.goleamos.com/index.php?idp=74564&pagina=ficha',
'b14':'https://historiadeboca.com.ar/partido/boca-2-belgrano-cba-3-torneo-final-2014/5951.html',
'b17':'https://historiadeboca.com.ar/partido/boca-1-patronato-er-1-campeonato-2016-2017/6126/2017/56/20.html',
'b21':'https://historiadeboca.com.ar/partido/boca-1-colon-sta-fe-0-campeonato-2021/6342.html'}
def make(title,context,formation,rows,bench,src,explanation):
 lines=[[(p.rsplit(':',1)[0],int(p.rsplit(':',1)[1])) for p in row.split('|')] for row in rows.split('/')]
 ys={3:[69,46,15],4:[69,49,30,12]}[len(lines)-1]
 players=[dict(name=lines[0][0][0],number=lines[0][0][1],x=50,y=88)]
 for row,y in zip(lines[1:],ys):
  players += [dict(name=n,number=k,x=round((i+1)*100/(len(row)+1),3),y=y) for i,(n,k) in enumerate(row)]
 return dict(title=title,context=context,formation=formation,players=players,bench=bench.split('|'),source=SOURCES[src],explanation=explanation)
river=[
make('River ante Godoy Cruz · 2014','Torneo Final · Fecha 3 · 19 de febrero de 2014','3-4-1-2','Barovero:1/Mercado:25|Pezzella:20|Álvarez Balanta:3/Carbonero:7|Kranevitter:5|Ponzio:23|Vangioni:21/Lanzini:10/Teo Gutiérrez:29|Cavenaghi:9','Ramiro Funes Mori|Cristian Ledesma|Villalva|Chichizola|Fabbro|Ferreyra|Menseguez','r14','Fecha 3 del Torneo Final: River recibió a Godoy Cruz con línea de tres. Funes Mori, Ferreyra y Cristian Ledesma entraron desde el banco.'),
make('River ante Quilmes · 2017','Primera División 2016/17 · Fecha 19 · 9 de abril de 2017','4-4-2','Batalla:1/Moreira:4|Maidana:2|Martínez Quarta:28|Casco:20/Nacho Fernández:26|Ponzio:23|Ariel Rojas:32|Pity Martínez:10/Driussi:11|Alario:13','Rodrigo Mora|Exequiel Palacios|Mayada','r17','Una fecha de liga en el Monumental ante Quilmes. Mora, Palacios y Mayada fueron suplentes e ingresaron en el segundo tiempo.'),
make('River ante Belgrano · 2023','Liga Profesional · Fecha 2 · 4 de febrero de 2023','4-2-3-1','Armani:1/Herrera:15|Maidana:4|Enzo Díaz:13|Casco:20/Enzo Pérez:24|Aliendro:29/Solari:36|Nacho Fernández:10|Paradela:26/Borja:9','Rondón|Barco|Franco Alfonso|Lucas Beltrán|Zuculini|Santiago Simón|Robert Rojas','r23','Segunda fecha de la Liga Profesional en Córdoba. Enzo Díaz fue titular en la zaga; Rondón, Barco, Alfonso y Beltrán entraron en el complemento.')]
river[0]['numberSource']='https://www.montevideo.com.uy/Archivo/River-1--Godoy-Cruz-2---Temporada-Regular--uc225740?plantilla=1685'
river[1]['numberSource']='https://www.fotmob.com/en-GB/matches/river-plate-vs-quilmes/3epke3'
river[2]['numberSource']='https://lahistoriariver.com/partidos/belgrano-cordoba-vs-river-plate-liga-profesional-argentina-04-02-2023'
boca=[
make('Boca ante Belgrano · 2014','Torneo Final · Fecha 2 · 16 de febrero de 2014','4-4-2','Orión:1/Grana:4|Cata Díaz:2|Forlín:6|Nahuel Zárate:3/Erbes:21|Gago:8|Pablo Ledesma:5|Sánchez Miño:11/Burrito Martínez:7|Gigliotti:9','Luciano Acosta|Fragapane|Claudio Riaño|Trípodi|Claudio Pérez|Marín|Federico Bravo','b14','Segunda fecha del Torneo Final en la Bombonera. Claudio Riaño, Luciano Acosta y Franco Fragapane ingresaron desde el banco.'),
make('Boca ante Patronato · 2017','Primera División 2016/17 · Fecha 20 · 16 de abril de 2017','4-3-3','Rossi:12/Peruzzi:4|Vergini:27|Insaurralde:25|Fabra:18/Pablo Pérez:8|Wilmar Barrios:16|Bentancur:30/Pavón:7|Benedetto:9|Nazareno Solís:17','Walter Bou|Leonardo Jara|Oscar Benítez|Werner|Tobio|Jonathan Silva|Zuqui','b17','Fecha 20 del campeonato: Boca recibió a Patronato. Solís fue titular por la izquierda; Bou, Jara y Oscar Benítez ingresaron en el segundo tiempo.'),
make('Boca ante Colón · 2021','Liga Profesional · Fecha 13 · 26 de septiembre de 2021','4-3-1-2','Rossi:1/Advíncula:17|Izquierdoz:24|Marcos Rojo:6|Fabra:18/Rodrigo Montes:41|Rolón:14|Almendra:32/Cardona:8/Pavón:31|Orsini:9','Aaron Molinas|Cristian Medina|Briasco|Diego González|Luis Vázquez|Alan Varela|Zeballos','b21','Una fecha de liga ante Colón, con Montes, Rolón y Almendra en el medio. Molinas, Medina, Briasco, Diego González y Vázquez entraron desde el banco.')]
rgroups=[
('Barovero|Chichizola|Batalla','Darío Cvitanich','Dar%C3%ADo_Cvitanich','Jugó en Banfield, Boca y Racing, entre otros clubes; nunca en la Primera de River.'),
('Cavenaghi|Alario|Borja','Mauro Boselli','Mauro_Boselli','Tuvo etapas en Boca y Estudiantes; no jugó en la Primera de River.'),
('Ponzio|Kranevitter|Ariel Rojas','Diego Valeri','Diego_Valeri','Su carrera pasó por Lanús, Porto, Almería y Portland; no por River.'),
('Nacho Fernández|Lanzini|Paradela','José Sosa','Jos%C3%A9_Sosa','El Principito se formó y jugó en Estudiantes; no tuvo una etapa en la Primera de River.'),
('Carbonero|Mayada|Ferreyra','Mariano González','Mariano_Gonz%C3%A1lez','Jugó en Racing, Estudiantes, Huracán y otros clubes; no en River.'),
('Solari|Driussi|Villalva','Maxi Morález','Maxi_Mor%C3%A1lez','Jugó en Racing y Vélez, además de clubes del exterior; no en River.'),
('Teo Gutiérrez|Rodrigo Mora|Menseguez','Diego Milito','Diego_Milito','El delantero jugó en Racing, Genoa, Zaragoza e Inter; nunca en River.'),
('Maidana|Pezzella|Martínez Quarta','Gabriel Milito','Gabriel_Milito','Su carrera como jugador pasó por Independiente, Zaragoza y Barcelona; no por River.'),
('Moreira|Herrera|Vangioni','Javier Zanetti','Javier_Zanetti','Como profesional jugó en Talleres de Escalada, Banfield e Inter; no en River.'),
('Álvarez Balanta|Ramiro Funes Mori|Enzo Díaz','Walter Samuel','Walter_Samuel','Jugó en Newell’s, Boca, Roma, Real Madrid, Inter y Basilea; no en River.')]
bgroups=[
('Gago|Pablo Ledesma|Sánchez Miño','Fernando Belluschi','Fernando_Belluschi','Aunque estuvo vinculado a Boca en el mercado, jugó en River y no en la Primera de Boca.'),
('Cardona|Aaron Molinas|Luciano Acosta','Leonardo Pisculichi','Leonardo_Pisculichi','Tuvo etapas en Argentinos Juniors y River, entre otros; nunca jugó en Boca.'),
('Gigliotti|Claudio Riaño|Walter Bou','Rodrigo Mora','Rodrigo_Mora','El delantero uruguayo jugó en River; no tuvo una etapa en la Primera de Boca.'),
('Nazareno Solís|Pavón|Burrito Martínez','Daniel Ludueña','Daniel_Ludue%C3%B1a','Surgió de River y desarrolló gran parte de su carrera en México; no jugó en Boca.'),
('Benedetto|Orsini|Luis Vázquez','Ernesto Farías','Ernesto_Far%C3%ADas','Jugó en Estudiantes, River e Independiente, entre otros clubes; no en Boca.'),
('Briasco|Fragapane|Oscar Benítez','Mariano Pavone','Mariano_Pavone','El Tanque pasó por Estudiantes, River, Lanús y Vélez; nunca por la Primera de Boca.'),
('Almendra|Rodrigo Montes|Cristian Medina','Maxi Morález','Maxi_Mor%C3%A1lez','Jugó en Racing y Vélez, además de clubes del exterior; nunca en Boca.'),
('Forlín|Vergini|Insaurralde','Diego Milito','Diego_Milito','Fue jugador de Racing, Genoa, Zaragoza e Inter; no de Boca.'),
('Pablo Pérez|Zuqui|Diego González','José Sosa','Jos%C3%A9_Sosa','El Principito tuvo sus etapas argentinas en Estudiantes; no jugó en Boca.'),
('Erbes|Wilmar Barrios|Bentancur','Diego Valeri','Diego_Valeri','Su carrera incluyó Lanús, Porto, Almería y Portland; no jugó en Boca.')]
def impostors(club,groups,formations):
 verified={n:f['source'] for f in formations for n in [*[p['name'] for p in f['players']],*f['bench']]}
 result=[]
 for i,(players,answer,slug,explanation) in enumerate(groups):
  real=players.split('|');sources=list(dict.fromkeys(verified[n] for n in real))
  result.append(dict(id=f'{club}-impostor-{i+1}',question=f'Tres jugaron en la Primera de {"River" if club=="river" else "Boca"}. ¿Quién es el impostor?',options=real+[answer],answer=answer,explanation=f'{answer} es el impostor. {explanation} Los otros tres sí jugaron en la Primera del club.',source='https://es.wikipedia.org/wiki/'+slug,rosterSource=sources[0],rosterSources=sources))
 return result
p=ROOT/'dist/data.js';s=p.read_text();d=json.loads(s[s.index('{'):s.rindex('};')+1])
for club,formations,groups in [('river',river,rgroups),('boca',boca,bgroups)]:
 d[club]['formations']=formations;d[club]['impostors']=impostors(club,groups,formations)
 for f in formations:
  assert len(f['players'])==len(set(x['name'] for x in f['players']))==11
  assert len(f['bench'])>=3 and not set(x['name'] for x in f['players'])&set(f['bench'])
 for q in d[club]['impostors']:assert len(q['options'])==len(set(q['options']))==4 and q['answer'] in q['options']
p.write_text('const DATA = '+json.dumps(d,ensure_ascii=False,indent=2)+';\nif(typeof module!=="undefined")module.exports=DATA;\n')
print('Rebuilt six verified ordinary-match lineups and twenty impostor questions.')
