import type { Metadata, Viewport } from 'next';
import './globals.css';
import './themes.css';
const siteURL='https://tribuna-lvd.netlify.app/';
const description='Tribuna F11: elegí hasta cuatro clubes y seguí sus próximos partidos, resultados, tablas, noticias y formaciones. También jugá trivia y desafíos de fútbol.';
export const metadata: Metadata={
 metadataBase:new URL(siteURL),
 title:'Tribuna F11 · Fútbol, resultados y juegos',
 description,
 applicationName:'Tribuna F11',
 manifest:'/manifest.webmanifest',
 appleWebApp:{capable:true,title:'Tribuna F11',statusBarStyle:'black-translucent'},
 icons:{apple:'/icons/tribuna-180.png'},
 verification:{google:'P7Sfrujcj1f8FecxBbj7rIPX5U_D6enY-QXj7pD1Ueg'},
 alternates:{canonical:siteURL},
 robots:{index:true,follow:true},
 openGraph:{type:'website',locale:'es_AR',url:siteURL,siteName:'Tribuna F11',title:'Tribuna F11 · Tu fútbol, tu tribuna',description},
 twitter:{card:'summary',title:'Tribuna F11',description}
};
export const viewport:Viewport={themeColor:'#1c1137'};
const identity={'@context':'https://schema.org','@type':'WebSite',name:'Tribuna F11',alternateName:'TribunaF11',url:siteURL,inLanguage:'es-AR',description};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="es-AR" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('tribuna-theme')==='pitch'?'pitch':localStorage.getItem('tribuna-theme')==='dark'?'dark':'purple'}catch(e){}"}}/></head><body><div className="theme-pitch-decoration" aria-hidden="true"><i/><i/><span className="stadium-beam"/></div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(identity)}}/>{children}</body></html>}
