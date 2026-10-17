export type Kit={primary:string;secondary:string;pattern:'plain'|'stripes'|'sash'|'band'|'sleeves'|'halves';number:string;alternate:boolean};
const profiles:Record<string,Partial<Kit>>={
 '16':{primary:'#ffffff',secondary:'#d91f35',pattern:'sash',number:'#181724'},
 '83':{primary:'#17468d',secondary:'#a51442',pattern:'stripes',number:'#ffe77e'},
 '359':{primary:'#df2539',secondary:'#ffffff',pattern:'sleeves',number:'#ffffff'},
 '2636':{primary:'#e8c737',secondary:'#171717',pattern:'stripes',number:'#ffffff'},
 '5':{primary:'#113a86',secondary:'#f2c533',pattern:'band',number:'#ffffff'},
 '432':{primary:'#a61c32',secondary:'#f2a32b',pattern:'halves',number:'#ffffff'},
 'sa-384':{primary:'#ffffff',secondary:'#cf2639',pattern:'sash',number:'#171717'},
 'sa-166':{primary:'#ffffff',secondary:'#161616',pattern:'stripes',number:'#ffffff'},
 'sa-186':{primary:'#ffffff',secondary:'#174b9c',pattern:'stripes',number:'#102446'},
 'sa-182':{primary:'#f5f5f5',secondary:'#25854b',pattern:'stripes',number:'#151515'}
};
const hex=(s:string,fallback:string)=>/^#[0-9a-f]{6}$/i.test(s||'')?s:fallback;
function distance(a:string,b:string){const rgb=(s:string)=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const x=rgb(a),y=rgb(b);return Math.sqrt(x.reduce((n,v,i)=>n+(v-y[i])**2,0))}
function numberColor(color:string){const r=parseInt(color.slice(1,3),16),g=parseInt(color.slice(3,5),16),b=parseInt(color.slice(5,7),16);return .299*r+.587*g+.114*b>170?'#172239':'#ffffff'}
export function teamKit(roster:any):Kit{const profile=profiles[String(roster?.id)];const primary=hex(roster?.color,'#555a75'),secondary=hex(roster?.alternateColor,'#ffffff');const alternate=roster?.uniformType==='away'&&!!profile&&Math.min(distance(primary,profile.primary!),distance(primary,profile.secondary!))>105;
 if(profile&&!alternate)return {primary:profile.primary!,secondary:profile.secondary!,pattern:profile.pattern!,number:profile.number!,alternate:false};
 return {primary,secondary,pattern:'plain',number:numberColor(primary),alternate};
}
export function goalkeeperKit():Kit{return {primary:'#7ee2a3',secondary:'#1c6a55',pattern:'plain',number:'#173d36',alternate:false}}
