export function timelineSymbol(action:any){
 const kind=String(action.kind||''),text=String(action.text||'');
 if(/disallow|cancel|anulad/i.test(kind+' '+text))return /goal|gol/i.test(kind+' '+text)?'var':'none';
 if(/^(goal|own-goal|penalty---scored|penalty-scored)$/.test(kind))return 'goal';
 if(/second-yellow|red-card/.test(kind))return 'red';
 if(/yellow/.test(kind))return 'yellow';
 if(/substitution/.test(kind))return 'change';
 if(/corner/.test(kind)||/tiro de esquina|c[oó]rner|corner/i.test(text))return 'corner';
 if(/offside/.test(kind)||/fuera de juego|posici[oó]n adelantada/i.test(text))return 'offside';
 if(/var|video/.test(kind))return 'var';
 if(/shot|save|penalty.*miss/.test(kind)||/remate |remate[,.]|disparo |atajada|parada |remate rechazado/i.test(text))return 'shot';
 if(/kickoff|half-time|full-time|end/.test(kind))return 'whistle';
 return 'none';
}
export default function TimelineIcon({action}:{action:any}){
 const symbol=timelineSymbol(action);
 if(symbol==='none')return null;
 const names:Record<string,string>={goal:'Gol',red:'Tarjeta roja',yellow:'Tarjeta amarilla',change:'Cambio',corner:'Tiro de esquina',offside:'Fuera de juego',var:'Revisión o decisión arbitral',shot:'Remate',whistle:'Inicio o final del período'};
 return <svg className={'event-symbol symbol-'+symbol} viewBox="0 0 24 24" role="img" aria-label={names[symbol]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
 {symbol==='goal'&&<><circle cx="12" cy="12" r="9"/><path d="m12 7 4.7 3.4-1.8 5.5H9.1l-1.8-5.5ZM12 3v4m-8.5 3 3.8.4m-.6 8 2.4-2.5m5.8 0 2.4 2.5m3.2-8.4-3.8.4"/></>}
 {(symbol==='red'||symbol==='yellow')&&<rect x="6" y="3" width="12" height="18" rx="2" fill={symbol==='red'?'#f66d76':'#f2ce65'} stroke="none"/>}
 {symbol==='change'&&<><path d="M4 8h15l-4-4M20 16H5l4 4"/><path d="m19 8-4 4M5 16l4-4"/></>}
 {(symbol==='corner'||symbol==='offside')&&<><path d="M7 21V3l12 4-12 4"/>{symbol==='corner'&&<path d="M3 21h18M12 21a5 5 0 0 1 5-5"/>}{symbol==='offside'&&<path d="M17 13v8m4-8v8"/>}</>}
 {symbol==='shot'&&<><path d="M3 20V5h18v15M8 5v15m8-15v15M3 10h18M3 15h18"/><circle cx="15" cy="16" r="3" fill="currentColor"/><path d="m5 21 5-4"/></>}
 {symbol==='var'&&<><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4m-4-10 3 3 5-6"/></>}
 {symbol==='whistle'&&<><circle cx="9" cy="15" r="5"/><path d="m12 11 8-3v7h-6M8 4v3m-5-1 2 2m12-5-2 3"/></>}
 </svg>
}
