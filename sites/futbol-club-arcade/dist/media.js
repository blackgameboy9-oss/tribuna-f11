let ytMusic=null,ytReady=false,youtubeEnabled=true;
const YT_INSTRUMENTAL='4-5ZrnWM2GI';
let scURL='',scWidget=null,scReady=false,scInitializing=false,scMountedURL='';
/* Native local video reactions; no embedded player, modal, or focus interruption. */
const REACTIONS={
 "correct": [
  {
   "file": "cristiano.mp4",
   "label": "¡SÍÍÍ! La tribuna te escucha.",
   "seconds": 4.1
  },
  {
   "file": "ronaldinho.mp4",
   "label": "Esa sonrisa de saberla.",
   "seconds": 3.5
  },
  {
   "file": "dibu.mp4",
   "label": "El Dibu te la festeja.",
   "seconds": 3.8
  },
  {
   "file": "maradona-goal.mp4",
   "label": "Una jugada de otro planeta.",
   "seconds": 4.8
  },
  {
   "file": "mourinho-running.mp4",
   "label": "Mourinho ya salió a festejar.",
   "seconds": 4.8
  },
  {
   "file": "ancelotti-eyebrow.mp4",
   "label": "La ceja de Carletto lo aprueba.",
   "seconds": 3.15
  },
  {
   "file": "neymar-laughing.mp4",
   "label": "Ney aprueba la jugada.",
   "seconds": 1.77
  },
  {
   "file": "messi-laughing.mp4",
   "label": "Hasta Leo se está riendo.",
   "seconds": 2.27
  },
  {
   "file": "gallardo-reaction.mp4",
   "label": "Flick también se prende al festejo.",
   "seconds": 2.88
  },
  {
   "file": "riquelme-reaction.mp4",
   "label": "Román pide más aliento.",
   "seconds": 3.21
  },
  {
   "file": "ibrahimovic-laugh.mp4",
   "label": "Zlatan te da el visto bueno.",
   "seconds": 1.79
  },
  {
   "file": "ronaldinho-dance.mp4",
   "label": "Se activó el modo Jogo Bonito.",
   "seconds": 4.8
  },
  {
   "file": "klopp-celebration.mp4",
   "label": "Klopp ya está festejando con vos.",
   "seconds": 3.7
  },
  {
   "file": "maradona-dance.mp4",
   "label": "El Diego se puso a bailar.",
   "seconds": 4.8
  },
  {
   "file": "gareth-bale-heart.mp4",
   "label": "Bale te manda un corazón.",
   "seconds": 2.47
  }
 ],
 "wrong": [
  {
   "file": "maradona.mp4",
   "label": "El Diego no te la deja pasar.",
   "seconds": 3.6
  },
  {
   "file": "messi-bobo.mp4",
   "label": "Esa respuesta se fue pa’ allá.",
   "seconds": 4.8
  },
  {
   "file": "mbappe.mp4",
   "label": "La tribuna no perdona.",
   "seconds": 3.8
  },
  {
   "file": "mourinho-i-prefer-not-to-speak.mp4",
   "label": "Mourinho prefiere no opinar.",
   "seconds": 4.8
  },
  {
   "file": "guardiola-shocked.mp4",
   "label": "A Pep le saltó la térmica.",
   "seconds": 2
  },
  {
   "file": "aguero-laugh.mp4",
   "label": "El Kun y Henry no perdonan.",
   "seconds": 3.85
  },
  {
   "file": "luis-suarez-laugh.mp4",
   "label": "Luisito se está tentando.",
   "seconds": 3.3
  },
  {
   "file": "zidane-reaction.mp4",
   "label": "Zizou no lo puede creer.",
   "seconds": 2.94
  },
  {
   "file": "gattuso-sometimes-maybe-good.mp4",
   "label": "Gattuso tiene sentimientos encontrados.",
   "seconds": 3.25
  }
 ],
 "timeout": [
  {
   "file": "guardiola.mp4",
   "label": "Pep necesita un vaso de agua.",
   "seconds": 4.4
  },
  {
   "file": "neymar.mp4",
   "label": "Te agarraron distraído.",
   "seconds": 4.6
  },
  {
   "file": "mbappe-shocked.mp4",
   "label": "Te quedaste mirando el partido.",
   "seconds": 2.52
  },
  {
   "file": "ronaldo-shocked.mp4",
   "label": "Speed quedó procesando la respuesta.",
   "seconds": 4.8
  },
  {
   "file": "scaloni-reaction.mp4",
   "label": "Scaloni te está esperando.",
   "seconds": 2.7
  }
 ]
};
let reactionActive=false,reactionTimer=null,reactionLoadTimer=null,reactionLast={},memesEnabled=true;
let musicMounted=false,musicEnabled=true,musicVolume=22,musicURL=null,musicFileName='',musicRestoreStarted=false;
let reactionBags={};
function pickReaction(kind){if(!reactionBags[kind]||!reactionBags[kind].length){reactionBags[kind]=shuffle(REACTIONS[kind]);if(reactionBags[kind].length>1&&reactionBags[kind][0].file===reactionLast[kind]){const x=reactionBags[kind].shift();reactionBags[kind].push(x)}}const clip=reactionBags[kind].shift();reactionLast[kind]=clip.file;return clip}
let mediaVideo=null,mediaUnlocked=false;
function ensureReactionVideo(){if(mediaVideo)return mediaVideo;const toast=$('reaction-toast');toast.innerHTML='<div class="reaction-eyebrow">LA TRIBUNA REACCIONA</div><video id="reaction-video" playsinline preload="auto" disablepictureinpicture></video><p id="reaction-label"></p>';mediaVideo=$('reaction-video');mediaVideo.onended=()=>{if(reactionActive)closeReaction()};mediaVideo.onerror=()=>{if(reactionActive)closeReaction()};mediaVideo.onplaying=()=>{if(!reactionActive)return;clearTimeout(reactionLoadTimer);clearTimeout(reactionTimer);reactionTimer=setTimeout(closeReaction,5000)};return mediaVideo}
function unlockMedia(){const video=ensureReactionVideo();video.muted=!soundOn;video.volume=.8;if(!mediaUnlocked&&!reactionActive){video.src='assets/memes/unlock.mp4';try{const p=video.play();if(p&&p.then)p.then(()=>{mediaUnlocked=true;if(!reactionActive)video.pause()}).catch(()=>{})}catch{}}updateSoundCloudPlayback();updateYouTubePlayback()}
function showReaction(clip){closeReaction();reactionActive=true;const toast=$('reaction-toast'),video=ensureReactionVideo();toast.hidden=false;toast.className='reaction-toast visible';$('reaction-label').textContent=clip.label;video.setAttribute('aria-label',clip.label);video.src='assets/memes/'+clip.file;video.muted=!soundOn;video.volume=.8;try{const p=video.play();if(p&&p.catch)p.catch(()=>{if(!reactionActive)return;video.muted=true;video.play().catch(()=>closeReaction());$('reaction-label').textContent=clip.label+' · El navegador silenció el video.'})}catch{closeReaction()}reactionLoadTimer=setTimeout(closeReaction,7000);duckMusic()}
function closeReaction(){clearTimeout(reactionTimer);clearTimeout(reactionLoadTimer);reactionTimer=null;reactionLoadTimer=null;reactionActive=false;if(mediaVideo)mediaVideo.pause();const toast=$('reaction-toast');if(toast)toast.hidden=true;duckMusic()}
function playResultReaction(kind){if(memesEnabled)showReaction(pickReaction(kind))}
function bgAudio(){return $('background-music')}
function duckMusic(){const a=bgAudio();if(a)a.volume=(musicVolume/100)*(reactionActive?.30:1);if(scReady&&scWidget)scWidget.setVolume(musicVolume*(reactionActive?.30:1));if(ytReady&&ytMusic)ytMusic.setVolume(musicVolume*(reactionActive?.30:1))}
function updateMusicPlayback(){updateSoundCloudPlayback();updateYouTubePlayback();const a=bgAudio();if(!a)return;a.muted=!soundOn;duckMusic();if(musicEnabled&&soundOn&&game&&game.phase!=='done'&&!document.hidden&&musicURL&&!scURL&&!youtubeEnabled){const p=a.play();if(p&&p.catch)p.catch(()=>{const status=$('music-status');if(status)status.textContent='El navegador pausó el audio. Activá Sonido para retomarlo.'})}else if(a.pause)a.pause()}
function musicDB(){return new Promise((resolve,reject)=>{if(!window.indexedDB)return reject(Error('No storage'));const req=window.indexedDB.open('futbol-club-audio',1);req.onupgradeneeded=()=>req.result.createObjectStore('tracks');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function rememberTrack(file){let db;try{db=await musicDB();await new Promise((resolve,reject)=>{const tx=db.transaction('tracks','readwrite');tx.objectStore('tracks').put({blob:file,name:file.name},'background');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}catch{}finally{if(db)db.close()}}
async function restoreTrack(){if(musicRestoreStarted)return;musicRestoreStarted=true;let db;try{db=await musicDB();const item=await new Promise((resolve,reject)=>{const req=db.transaction('tracks').objectStore('tracks').get('background');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});if(item&&!musicURL&&!scURL&&!youtubeEnabled)useTrack(item.blob,item.name,false)}catch{}finally{if(db)db.close()}}
function useTrack(file,name,persist=true){if(!file)return;if(!file.type.startsWith('audio/')&&!/\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(name)){ $('music-status').textContent='Elegí un archivo de audio MP3, WAV, M4A u OGG.';return}youtubeEnabled=false;updateYouTubePlayback();scURL='';if($('sc-player-wrap'))$('sc-player-wrap').hidden=true;try{localStorage.removeItem('fc-soundcloud')}catch{}if(scWidget)scWidget.pause();const a=bgAudio();if(a.pause)a.pause();if(musicURL)URL.revokeObjectURL(musicURL);musicURL=URL.createObjectURL(file);musicFileName=name;a.src=musicURL;a.load();$('music-status').textContent='Instrumental cargada. Arranca al comenzar la partida.';$('track-label').textContent=name;updateMusicPlayback();if(persist)rememberTrack(file)}
function syncMedia(){const panel=$('crowd-panel');if(!musicMounted){musicMounted=true;panel.innerHTML=`<audio id="background-music" loop preload="auto"></audio><div class="yt-soundtrack"><iframe id="yt-music-frame" width="356" height="200" title="Toco y me voy · cover instrumental de Leandro Villarruel" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media" src="https://www.youtube.com/embed/4-5ZrnWM2GI?enablejsapi=1&playsinline=1&rel=0&autoplay=0"></iframe><div class="yt-track-copy"><span class="mini-label">BANDA SONORA</span><strong>Toco y me voy</strong><p>Cover instrumental · Leandro Villarruel</p><button class="secondary" id="youtube-select">Usar esta instrumental</button></div></div><div class="native-settings"><div class="native-track"><span class="mini-label">MÚSICA DEL JUEGO</span><span id="track-label">Toco y me voy · cover instrumental</span><small id="music-status">YouTube · cover de Leandro Villarruel. Se inicia con la partida.</small></div><label class="track-upload secondary">Cargar instrumental<input id="track-file" type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg" aria-label="Cargar Toco y me voy instrumental"></label><label class="volume-label">Volumen <input id="music-volume" aria-label="Volumen de la música" type="range" min="0" max="100" value="${musicVolume}"></label><button class="secondary" id="music-toggle" aria-pressed="true">♫ Música ON</button><button class="secondary" id="memes-toggle" aria-pressed="true">Memes ON</button></div><form id="sc-form" class="sc-form"><label for="sc-url">Instrumental de SoundCloud</label><input id="sc-url" type="url" placeholder="https://soundcloud.com/artista/tema" aria-label="Enlace de la versión instrumental en SoundCloud"><button class="secondary" type="submit">Usar SoundCloud</button></form><div id="sc-player-wrap" hidden></div>`;$('youtube-select').onclick=selectYouTube;$('sc-form').onsubmit=e=>{e.preventDefault();useSoundCloud($('sc-url').value)};$('track-file').onchange=e=>{const file=e.target.files[0];if(file)useTrack(file,file.name)};$('music-volume').oninput=e=>{musicVolume=Number(e.target.value);duckMusic()};$('music-toggle').onclick=()=>{musicEnabled=!musicEnabled;$('music-toggle').textContent='♫ Música '+(musicEnabled?'ON':'OFF');$('music-toggle').setAttribute('aria-pressed',String(musicEnabled));updateMusicPlayback()};$('memes-toggle').onclick=()=>{memesEnabled=!memesEnabled;$('memes-toggle').textContent='Memes '+(memesEnabled?'ON':'OFF');$('memes-toggle').setAttribute('aria-pressed',String(memesEnabled));if(!memesEnabled)closeReaction()};restoreTrack();if(!youtubeEnabled)restoreSoundCloud();initYouTubeMusic()}panel.hidden=false;if(mediaVideo)mediaVideo.muted=!soundOn;updateMusicPlayback();if(!game||game.phase==='done')closeReaction()}
document.addEventListener('visibilitychange',()=>{updateMusicPlayback();if(document.hidden)closeReaction()});
// Public SoundCloud widget: restored before play and started from the game gesture.

function validSoundCloud(input){try{const u=new URL(input);if(u.protocol!=='https:'||!['soundcloud.com','www.soundcloud.com','m.soundcloud.com'].includes(u.hostname)||u.pathname.split('/').filter(Boolean).length<2)return null;u.hostname='soundcloud.com';u.search='';u.hash='';return u.href}catch{return null}}
function useSoundCloud(input,persist=true){const url=validSoundCloud(input);if(!url){$('music-status').textContent='Pegá el enlace completo de una pista de SoundCloud.';return}youtubeEnabled=false;updateYouTubePlayback();scURL=url;if(bgAudio())bgAudio().pause();$('sc-url').value=url;$('track-label').textContent='SoundCloud · versión seleccionada';$('music-status').textContent='La música se inicia con la partida.';if(persist)try{localStorage.setItem('fc-soundcloud',url)}catch{}mountSoundCloud()}
function restoreSoundCloud(){try{const url=localStorage.getItem('fc-soundcloud');if(url)useSoundCloud(url,false)}catch{}}
function mountSoundCloud(){if(!scURL)return;const wrap=$('sc-player-wrap');wrap.hidden=false;if(scMountedURL!==scURL){if(scWidget)try{scWidget.pause()}catch{}scWidget=null;scReady=false;scInitializing=false;scMountedURL=scURL;wrap.innerHTML=`<iframe id="sc-music-frame" width="100%" height="120" title="Instrumental de SoundCloud" scrolling="no" frameborder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent(scURL)}&auto_play=false&show_artwork=false&show_comments=false&show_playcount=false&color=%23a487ff"></iframe>`}if(!window.SC||!window.SC.Widget||scInitializing||scWidget)return;scInitializing=true;const widget=window.SC.Widget('sc-music-frame');scWidget=widget;widget.bind(window.SC.Widget.Events.READY,()=>{if(scWidget!==widget)return;scReady=true;scInitializing=false;duckMusic();updateSoundCloudPlayback();widget.getCurrentSound(sound=>{if(sound&&sound.title&&scWidget===widget)$('track-label').textContent=sound.title})});widget.bind(window.SC.Widget.Events.FINISH,()=>{if(scWidget===widget&&shouldPlaySC()){widget.seekTo(0);widget.play()}});widget.bind(window.SC.Widget.Events.ERROR,()=>{if(scWidget===widget)$('music-status').textContent='SoundCloud no pudo reproducir esa pista. Probá otro enlace o el MP3.'})}
function shouldPlaySC(){return !!(scURL&&soundOn&&musicEnabled&&game&&game.phase!=='done'&&!document.hidden)}
function updateSoundCloudPlayback(){if(!scReady||!scWidget)return;try{scWidget.setVolume(musicVolume*(reactionActive?.30:1));if(shouldPlaySC())scWidget.play();else scWidget.pause()}catch{}}
window.initSoundCloud=mountSoundCloud;

function initYouTubeMusic(){if(ytMusic||!window.YT||!window.YT.Player||!musicMounted)return;ytMusic=new window.YT.Player('yt-music-frame',{events:{onReady:()=>{ytReady=true;duckMusic();updateYouTubePlayback()},onStateChange:e=>{if(e.data===0&&shouldPlayYT()){ytMusic.seekTo(0,true);ytMusic.playVideo()}},onError:()=>{$('music-status').textContent='YouTube no pudo cargar la instrumental. Podés probar el MP3 o SoundCloud.'}}})}
function shouldPlayYT(){return !!(youtubeEnabled&&soundOn&&musicEnabled&&game&&game.phase!=='done'&&!document.hidden)}
function updateYouTubePlayback(){if(!ytReady||!ytMusic)return;try{ytMusic.setVolume(musicVolume*(reactionActive?.30:1));if(shouldPlayYT()){ytMusic.unMute();ytMusic.playVideo()}else ytMusic.pauseVideo()}catch{}}
function selectYouTube(){youtubeEnabled=true;scURL='';if(scWidget)scWidget.pause();$('sc-player-wrap').hidden=true;if(bgAudio())bgAudio().pause();$('track-label').textContent='Toco y me voy · cover instrumental';$('music-status').textContent='YouTube · se inicia con la partida.';updateMusicPlayback()}
window.onYouTubeIframeAPIReady=initYouTubeMusic;
