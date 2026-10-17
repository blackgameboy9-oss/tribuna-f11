const Hangman=(()=>{
 const normalize=s=>String(s).toUpperCase().normalize('NFD').replace(/N\u0303/g,'Ñ').replace(/[\u0300-\u036f]/g,'');
 const compact=s=>normalize(s).replace(/[^A-ZÑ]/g,'');
 const letters=s=>[...new Set([...normalize(s)].filter(c=>/[A-ZÑ]/.test(c)))];
 const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 function create(words,rounds=6,clock=0,seen=[],players=[{name:"Jugador 1",clubs:[]},{name:"Jugador 2",clubs:[]}]){if(![3,6,9].includes(rounds)||![0,60,90].includes(clock))throw Error('Configuración inválida');if(!Array.isArray(players)||players.length<2||players.length>12)throw Error('Jugadores inválidos');const zeros=()=>players.map(()=>0);return {version:2,players:players.map(p=>({...p,clubs:[...(p.clubs||[])]})),rounds,clock,index:0,phase:'handoff',scores:zeros(),solved:zeros(),totalErrors:zeros(),hints:zeros(),decks:[0,1,2].map(l=>{const pool=words.filter(w=>w.level===l);return [...shuffle(pool.filter(w=>!seen.includes(w.id))),...shuffle(pool.filter(w=>seen.includes(w.id)))].map(w=>w.id)}),positions:[0,0,0],current:null}}
 const level=g=>Math.min(2,Math.floor(Math.floor(g.index/g.players.length)*3/g.rounds));
 const word=(g,words)=>words.find(w=>w.id===g.current?.id);
 const points=g=>Math.max(100,[300,450,600][level(g)]-g.current.errors*30-(g.current.extra?100:0));
 function open(g,words,now=Date.now()){if(g.phase!=='handoff')return false;if(!g.current){const l=level(g),id=g.decks[l][g.positions[l]++];if(!words.some(w=>w.id===id))throw Error('No quedan palabras');g.current={id,letters:[],errors:0,extra:false,result:'playing',guesses:[],deadline:g.clock?now+g.clock*1000:null,earned:0}}else if(g.clock){g.current.deadline=now+g.current.remaining}g.phase='playing';return true}
 function finish(g,result){if(g.current.result!=='playing')return;g.current.result=result;g.phase='result';const player=g.index%g.players.length;g.totalErrors[player]+=g.current.errors;if(g.current.extra)g.hints[player]++;if(result==='won'){g.current.earned=points(g);g.scores[player]+=g.current.earned;g.solved[player]++}}
 function check(g,words){if(letters(word(g,words).answer).every(c=>g.current.letters.includes(c)))finish(g,'won');else if(g.current.errors>=6)finish(g,'lost')}
 function letter(g,words,value){const c=normalize(value);if(g.phase!=='playing'||!/^([A-ZÑ])$/.test(c)||g.current.letters.includes(c))return null;g.current.letters.push(c);const hit=letters(word(g,words).answer).includes(c);if(!hit)g.current.errors++;check(g,words);return hit}
 function solve(g,words,value){const valueKey=compact(value);if(g.phase!=='playing'||!valueKey||g.current.guesses.includes(valueKey))return null;g.current.guesses.push(valueKey);const hit=valueKey===compact(word(g,words).answer);if(hit){g.current.letters=letters(word(g,words).answer);finish(g,'won')}else{g.current.errors++;check(g,words)}return hit}
 function hint(g){if(g.phase!=='playing'||g.current.extra)return false;g.current.extra=true;return true}
 function timeout(g){if(g.phase!=='playing')return false;finish(g,'timeout');return true}
 function pause(g,now=Date.now()){if(g.phase!=='playing')return;g.current.remaining=g.clock?Math.max(0,g.current.deadline-now):0;g.phase='handoff'}
 function next(g){if(g.phase!=='result')return false;g.index++;g.current=null;g.phase=g.index>=g.rounds*g.players.length?'done':'handoff';return true}
 return {normalize,compact,letters,shuffle,create,level,word,points,open,letter,solve,hint,timeout,pause,next};
})();
if(typeof module!=='undefined')module.exports=Hangman;
