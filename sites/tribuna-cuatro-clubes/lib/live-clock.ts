export function clockFromStatus(status:any,observedAt=Date.now()){
 const display=String(status.displayClock||status.type?.shortDetail||''),colon=display.match(/^(\d+):(\d{2})$/),minute=display.match(/^(\d+)[′']?(?:\s*\+\s*(\d+))?/);
 const numeric=Number(status.clock),parsed=colon?Number(colon[1])*60+Number(colon[2]):minute?(Number(minute[1])+Number(minute[2]||0))*60:null;
 const seconds=Number.isFinite(numeric)&&numeric>0?numeric:parsed;
 const running=status.type?.state==='in'&&!/HALFTIME|BREAK|SUSPEND|DELAY|INTERRUPT|PENALT|SHOOTOUT/i.test(status.type?.name||'')&&!/entretiempo|descanso|suspendido|demorado|penales/i.test(status.type?.detail||'');
 return {seconds,observedAt,running,precision:colon||seconds!=null&&seconds%60!==0?'second':'minute'};
}
export function matchClock(event:any,now=Date.now(),fallbackObservedAt?:string){
 const info=event.clockInfo;if(event.status!=='in')return {text:event.statusText||'',estimated:false};if(!info?.running)return {text:event.statusText||event.clock||'En juego',estimated:false};
 if(info.seconds==null)return {text:event.clock||'En juego',estimated:false};const observed=Number(info.observedAt)||Date.parse(fallbackObservedAt||'');const age=Number.isFinite(observed)?Math.max(0,(now-observed)/1000):0;const seconds=Math.floor(info.seconds+Math.min(age,90));return {text:`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`,estimated:true,waiting:age>90};
}
