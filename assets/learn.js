{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],he=document.documentElement.lang==='he',T=(h,e)=>he?h:e;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* looping drawings: each has its own stop button, and rests when off screen */
$$('.fig[data-loop]').forEach(f=>{const v=$('svg',f),b=$('.stop',f),L=$$('.beat li',f),D=+f.dataset.loop,cut=(f.dataset.cut||'').split(',').map(Number);let off=calm,seen=false;
 const set=()=>{off||!seen?v.pauseAnimations():v.unpauseAnimations();if(b){b.textContent=off?T('הפעלת התנועה','Play the motion'):T('עצירת התנועה','Stop the motion');b.setAttribute('aria-pressed',off)}};
 if(calm)v.setCurrentTime(+f.dataset.rest||0);
 if(b)b.onclick=()=>{off=!off;set()};
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;set()}).observe(f);set();
 if(!f.dataset.cut)L.forEach(l=>l.classList.add('on'));else if(L.length)setInterval(()=>{if(!seen||off)return;const t=v.getCurrentTime()%D;let k=0;cut.forEach((c,i)=>{if(t>=c)k=i});L.forEach((l,i)=>l.classList.toggle('on',i===k))},200)});
/* checklist */
const C=$('.tick');if(C){const go=()=>{const a=$$('input',C),n=a.filter(x=>x.checked).length;$('#tn').textContent=T(`סימנתם ${n} מתוך ${a.length}`,`${n} of ${a.length} ticked`)};C.onchange=go;go();
 $('#cp').onclick=async e=>{const t=$$('li',C).map(l=>($('input',l).checked?'[x] ':'[ ] ')+$('b',l).textContent+' '+$('span span',l).textContent).join('\n');try{await navigator.clipboard.writeText(t);e.target.textContent=T('הרשימה הועתקה','List copied')}catch{e.target.textContent=T('ההעתקה נחסמה בדפדפן','The browser blocked copying')}};$('#pr').onclick=()=>print()}
}
