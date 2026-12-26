// Thème clair, sombre ou automatique, et paysage de l'en-tête : partagé par la page et l'application
{
const r=document.documentElement,nuit=matchMedia('(prefers-color-scheme:dark)');
let choix='auto';try{choix=localStorage.getItem('theme')||'auto'}catch{}
const applique=()=>{const s=choix==='sombre'||(choix==='auto'&&nuit.matches);r.dataset.theme=s?'sombre':'clair';
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',s?'#081c26':'#bfe3ec');
 try{window.AndroidApp?.theme?.(s)}catch{}};
window.theme={get choix(){return choix},get sombre(){return r.dataset.theme==='sombre'},
 change(c){choix=c;try{localStorage.setItem('theme',c)}catch{}applique();dispatchEvent(new Event('theme'))}};
nuit.addEventListener?.('change',()=>{applique();dispatchEvent(new Event('theme'))});
applique();
// Nouvelle version installée : recharge la page tout de suite, sauf pendant une saisie
const sw=!window.AndroidApp&&navigator.serviceWorker;
if(sw?.controller){let fait=false;sw.addEventListener('controllerchange',()=>{if(!fait&&!document.querySelector('dialog[open]')){fait=true;location.reload()}})}
const SCENE=`<svg viewBox="0 0 390 120" preserveAspectRatio="xMidYMax meet" overflow="visible" aria-hidden="true">
<circle class="astre soleil" cx="318" cy="22" r="17"/><path class="astre lune" d="M326 6a17 17 0 1 0 9 22 14 14 0 0 1-9-22z"/>
<g class="etoiles"><circle cx="40" cy="6" r="1.4"/><circle cx="96" cy="26" r="1"/><circle cx="158" cy="4" r="1.3"/><circle cx="214" cy="20" r="1"/><circle cx="262" cy="-8" r="1.5"/><circle cx="366" cy="-14" r="1.2"/><circle cx="-60" cy="12" r="1.4"/><circle cx="-190" cy="-4" r="1.2"/><circle cx="450" cy="10" r="1.3"/><circle cx="560" cy="-10" r="1.2"/></g>
<g class="nuages"><path d="M62 30h52a9 9 0 0 0-3-17 15 15 0 0 0-28-4 11 11 0 0 0-17 8 7 7 0 0 0-4 13z"/><path d="M206 18h34a6 6 0 0 0-2-12 10 10 0 0 0-19-2 8 8 0 0 0-10 6 4 4 0 0 0-3 8z"/></g>
<path class="loin" d="M-1200 120V70Q-900 30-640 66T-240 58Q-120 34 0 62T190 52Q290 30 400 60T760 54Q980 36 1600 70V120Z"/>
<path class="pres" d="M-1200 120V86Q-700 66-260 84T120 78Q240 70 380 86T900 80Q1200 74 1600 88V120Z"/>
<g class="station"><path class="ombre" d="M26 98h96v3H26z"/><rect class="poteau" x="42" y="58" width="5" height="41"/><rect class="poteau" x="101" y="58" width="5" height="41"/><rect class="toit" x="24" y="46" width="100" height="13" rx="2"/><rect class="bande" x="24" y="55" width="100" height="4"/><path class="halo" d="M47 59h54l9 40H38z"/>
<rect class="pompe" x="64" y="70" width="20" height="29" rx="2"/><rect class="ecran" x="68" y="74" width="12" height="8" rx="1"/><path class="tuyau" d="M84 78h5v13a3 3 0 0 0 6 0V76" /></g>
<rect class="route" x="-1200" y="98" width="2800" height="24"/><path class="ligne" d="M-1200 110H1600"/>
<g class="camion"><path class="phare" d="M283 88l74 6v12l-74-8z"/><path class="caisse" d="M186 54h58v44h-58a3 3 0 0 1-3-3V57a3 3 0 0 1 3-3z"/><path class="cabine" d="M244 62h19a5 5 0 0 1 4 2l12 16 4 3a3 3 0 0 1 1 2v13h-40z"/><path class="vitre" d="M250 67h12a3 3 0 0 1 2 1l8 12h-22z"/><path class="filet" d="M183 84h61v4h-61z"/>
<rect class="feu" x="280" y="86" width="4" height="6" rx="1"/><g class="roue"><circle cx="204" cy="99" r="8.5"/><circle cx="264" cy="99" r="8.5"/></g><g class="moyeu"><circle cx="204" cy="99" r="3.5"/><circle cx="264" cy="99" r="3.5"/></g></g></svg>`;
addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.scene').forEach(e=>e.innerHTML=SCENE));
}
