// Impostazioni: anno, e quanti giorni sono aperti subito (1..APERTI)
const ANNO=2026,APERTI=4;
function regia(){try{const q=new URLSearchParams(location.search).get('regia');if(q==='1')localStorage.setItem('regia','1');if(q==='0')localStorage.removeItem('regia');return localStorage.getItem('regia')==='1'}catch(e){return false}}
const REGIA=regia();
const sblocco=d=>new Date(ANNO,11,d);
const aperto=d=>d<=APERTI||REGIA||new Date()>=sblocco(d);
const mancano=d=>{const n=Math.ceil((sblocco(d)-new Date())/864e5);return n===1?'Manca 1 giorno':'Mancano '+n+' giorni'};
(()=>{const c=document.getElementById('neve');if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const x=c.getContext('2d');let W,H;const f=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:Math.random()*3+1,v:Math.random()+.5,o:Math.random()*6}));const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);(function g(){x.clearRect(0,0,W,H);x.fillStyle='#ffffffd9';f.forEach(p=>{p.y+=p.v/H;p.o+=.01;p.x+=Math.sin(p.o)*.0008;if(p.y>1.01){p.y=-.01;p.x=Math.random()}x.beginPath();x.arc(p.x*W,p.y*H,p.r,0,7);x.fill()});requestAnimationFrame(g)})()})();
