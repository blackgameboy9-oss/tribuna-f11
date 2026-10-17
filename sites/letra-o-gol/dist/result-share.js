/* Shared result card. Generated locally, with no answers or external images. */
window.TribunaShare={mount(container,options){
 if(!container)return;container.querySelector('.tribuna-share-card')?.remove();
 const section=document.createElement('section');section.className='tribuna-share-card';section.setAttribute('aria-label','Compartir el resultado');
 const note=document.createElement('p');note.textContent='Llevate el marcador. Sin revelar respuestas.';
 const actions=document.createElement('div');const status=document.createElement('p');status.setAttribute('role','status');status.className='tribuna-share-status';
 function action(label,fn){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=label;b.onclick=async()=>{try{await fn()}catch(e){status.textContent=e?.name==='AbortError'?'Se canceló el envío.':'No se pudo completar. Probá copiar el resultado.'}};actions.appendChild(b)}
 const text=options.text||[options.title,options.subtitle,...options.lines,options.url].join('\n');
 if(navigator.share)action('Compartir ↗',async()=>{await navigator.share({title:options.title,text});status.textContent='Resultado compartido.'});
 action('Copiar resultado',async()=>{try{await navigator.clipboard.writeText(text);status.textContent='Copiado. ¡Mandalo al grupo!'}catch{let area=section.querySelector('textarea');if(!area){area=document.createElement('textarea');area.setAttribute('aria-label','Resultado para copiar');area.readOnly=true;section.appendChild(area)}area.value=text;area.focus();area.select();status.textContent='Seleccioná y copiá el resultado.'}});
 action('Descargar cartelito ↓',async()=>{const canvas=document.createElement('canvas');canvas.width=1000;const lines=options.lines.slice(0,10);canvas.height=Math.max(600,360+lines.length*62);const ctx=canvas.getContext('2d');if(!ctx)throw Error();
 const bg=ctx.createLinearGradient(0,0,1000,canvas.height);bg.addColorStop(0,'#291442');bg.addColorStop(1,'#100c1c');ctx.fillStyle=bg;ctx.fillRect(0,0,1000,canvas.height);
 ctx.strokeStyle='#b59ad055';ctx.lineWidth=2;ctx.strokeRect(28,28,944,canvas.height-56);ctx.fillStyle='#d5fa57';ctx.font='bold 27px sans-serif';ctx.fillText('TRIBUNA F11  /  EL TABLERO HABLÓ',64,88);
 ctx.fillStyle='#fff';ctx.font='bold 52px sans-serif';ctx.fillText(options.title,64,166,870);ctx.fillStyle='#bfaed1';ctx.font='24px sans-serif';ctx.fillText(options.subtitle||'',64,212,870);
 lines.forEach((line,i)=>{ctx.fillStyle='#ffffff0b';ctx.fillRect(60,246+i*62,880,50);ctx.fillStyle='#fff';ctx.font='26px sans-serif';ctx.fillText(String(line),78,281+i*62,838)});
 ctx.fillStyle='#d5fa57';ctx.font='20px sans-serif';ctx.fillText('tribuna-lvd.netlify.app · ¿Sale revancha?',64,canvas.height-65);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error();const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='tribuna-resultado.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Cartelito descargado. No contiene respuestas.';
 });section.append(note,actions,status);container.appendChild(section);
}};
