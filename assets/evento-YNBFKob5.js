const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sorpresa-hVIOA6Kp.js","assets/performer-wmOUgwLK.js"])))=>i.map(i=>d[i]);
import{e as T,n as N,c as O,m as D,t as G,u as U,v as F,h as Z,i as E,w as H}from"./chrome-CfUwC3ep.js";/* empty css              */import{s as V,t as W,p as Q,r as X}from"./musica-CsHQ-G08.js";import{m as J}from"./salebox-CyuyB4Ey.js";import{e as K,a as M,b as Y}from"./media-CW9fz8Te.js";import{T as $}from"./tarjetas-G9gniMni.js";const ee=13,te=20,ae=2.6,w=Math.PI-40*Math.PI/180;function A(e,s){const i=Math.sin(e),c=Math.cos(e),d=2/ae;return[(ee+s)*Math.sign(i)*Math.abs(i)**d,(te+s)*Math.sign(c)*Math.abs(c)**d]}const L=e=>e.toFixed(2);function se(e,s,i,c,d=10){const o=[],a=[];for(let n=0;n<=d;n++){const r=i+(c-i)*n/d;o.push(A(r,s)),a.unshift(A(r,e))}return"M"+[...o,...a].map(([n,r])=>`${L(n)},${L(r)}`).join("L")+"Z"}const ne=[{id:"lower",d0:3.5,d1:15.4,n:24},{id:"suites",d0:16.6,d1:21.2,n:22},{id:"club",d0:22.6,d1:28,n:20},{id:"upper",d0:30.6,d1:36.9,n:26}];function oe(e,{label:s="Plano del recinto"}={}){const c=ne.map(o=>{const a=2*w/o.n;let n="";for(let r=0;r<o.n;r++)n+=se(o.d0,o.d1,-w+r*a+.006,-w+(r+1)*a-.006,4);return`<path data-z="${o.id}" d="${n}" fill="${e[o.id]}" fill-opacity="${o.id==="suites"?.9:.82}"/>`}).join("");let d="M";for(let o=0;o<=64;o++){const[a,n]=A(Math.PI*2*o/64,-.8);d+=`${L(a)},${L(n)}${o<64?"L":"Z"}`}return`<svg viewBox="-51 -48 102 106" role="img" aria-label="${s}">
    <path d="${d}" data-z="ga" fill="${e.ga}" fill-opacity=".85"/>
    ${c}
    <rect x="-13.5" y="-35" width="27" height="12.5" rx="1" fill="#2a2724"/>
    <text x="0" y="-27.4" text-anchor="middle" font-size="3.6" font-weight="800" font-stretch="70%" fill="#c4bcb0" letter-spacing=".4">ESCENARIO</text>
  </svg>`}const re="modulepreload",ie=function(e){return"/"+e},k={},le=function(s,i,c){let d=Promise.resolve();if(i&&i.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),n=a?.nonce||a?.getAttribute("nonce");d=Promise.allSettled(i.map(r=>{if(r=ie(r),r in k)return;k[r]=!0;const m=r.endsWith(".css"),b=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${r}"]${b}`))return;const u=document.createElement("link");if(u.rel=m?"stylesheet":re,m||(u.as="script"),u.crossOrigin="",u.href=r,n&&u.setAttribute("nonce",n),document.head.appendChild(u),m)return new Promise((f,p)=>{u.addEventListener("load",f),u.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${r}`)))})}))}function o(a){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=a,window.dispatchEvent(n),!n.defaultPrevented)throw a}return d.then(a=>{for(const n of a||[])n.status==="rejected"&&o(n.reason);return s().catch(o)})},C={sorpresa:()=>le(()=>import("./sorpresa-hVIOA6Kp.js"),__vite__mapDeps([0,1]))};function de(e){return!!C[e]}async function R(e,s,{forzar:i=!1}={}){const c=C[s];if(!c||document.querySelector(".entrada"))return;const d=i||new URLSearchParams(location.search).has("entrada"),o=`ag_entrada_${e.id}`;if(!d&&(sessionStorage.getItem(o)||matchMedia("(prefers-reduced-motion: reduce)").matches))return;sessionStorage.setItem(o,"1");const a=document.createElement("div");a.className="entrada",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label",`Entrada a ${e.name}`),a.innerHTML='<canvas aria-hidden="true"></canvas><p class="entrada-txt" aria-live="polite"></p><button type="button" class="entrada-skip">Saltar</button>',document.body.append(a),document.documentElement.classList.add("en-entrada");const n=a.querySelector(".entrada-txt"),r=a.querySelector(".entrada-skip");r.focus({preventScroll:!0});let m=null,b=!1;const u=()=>{a.classList.contains("out")||(a.classList.toggle("rapida",b),a.classList.add("out"),document.documentElement.classList.remove("en-entrada"),setTimeout(()=>{m?.dispose(),a.remove()},900))},f=new Promise(p=>{const S=()=>{b=!0,p()};r.addEventListener("click",S),addEventListener("keydown",g=>{g.key==="Escape"&&S()})});try{m=(await c()).crear(a.querySelector("canvas"),{onTexto:g=>{n.classList.remove("on"),setTimeout(()=>{n.textContent=g,g&&n.classList.add("on")},260)}}),await Promise.race([m.ready,f]),a.classList.add("lista");const S=parseFloat(new URLSearchParams(location.search).get("entrada"));await Promise.race([m.play(),f])}catch(p){console.warn("entrada",p)}u()}const t=T(new URLSearchParams(location.search).get("id"))||N(),l=O(t.tema||t.id),P=l&&l.musica!==!1,ce=de(t.tema)&&!matchMedia("(prefers-reduced-motion: reduce)").matches;D("eventos",{cta:!1});const I=G(t.tipo);document.title=`${t.name} · Arena Gallo +`;const j=`/asientos.html?evento=${t.id}`,x=`/tarjeta.html?evento=${t.id}`,ue=e=>{const[s,i]=t.prices[e];return s===i?E(s):`${E(Math.min(s,i))} – ${E(Math.max(s,i))}`},B='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>',_=[["suites","Suites VIP","#ffcf6b","22 suites privadas de 16 asientos"],["lower","Platea Baja","#e0182d","14 filas, lo más cerca del escenario"],["club","Club Gallo","#f08a24","6 filas en el nivel intermedio"],["ga","Pista General","#f4efe6","De pie, frente al escenario"],["upper","Platea Alta","#4f86d6","7 filas con vista de todo el recinto"]],me=Object.fromEntries(_.map(([e,,s])=>[e,s]));document.getElementById("app").innerHTML=`
<section class="ev-hero${l?" themed":""}${K(t.id)?" arte":""}">
  ${t.img&&t.img.recorte?`<div class="ev-crop" role="img" aria-label="${t.name} en vivo" style="background-image:url('${M(t.id)}');background-size:${t.img.recorte.size};background-position:${t.img.recorte.pos};aspect-ratio:${t.img.recorte.ratio}"></div>`:`<img src="${M(t.id)}" alt="" width="1280" height="720">`}
  ${l&&l.ui&&l.ui.telon?'<div class="drapes" aria-hidden="true"><i></i><i></i></div>':""}
  <div class="container">
    <div>
      <nav class="crumbs" aria-label="Ruta"><a href="/eventos.html">Cartelera</a><span aria-hidden="true">/</span><a href="/eventos.html?tipo=${I.id}">${I.label}</a></nav>
      ${l?`<p class="artist-tag"><i></i>${l.sorpresa?"<b>Artista sorpresa</b>":l.gira?`Gira <b>${l.gira}</b>`:`Álbum <b>${l.album}</b>`}</p>`:""}
      <h1 class="ev-name">${t.name}</h1>
      <p class="ev-blurb">${t.blurb}</p>
      ${t.sorpresa?'<button type="button" class="btn btn-ghost revela" data-revela>Avísame cuando se revele</button>':""}
      ${ce?'<button type="button" class="btn btn-ghost repite" data-repite>Volver a ver la animación</button>':""}
      ${l&&l.eras?`<ul class="eras" aria-label="Eras del show">${l.eras.map(e=>`<li>${e}</li>`).join("")}</ul>`:""}
      <dl class="facts">
        <div><dt>${U(t.date)}</dt><dd>${F(t.date).replace(/ \d{4}$/,"")}</dd></div>
        <div><dt>Inicio</dt><dd>${Z(t.date)}</dd></div>
        <div><dt>Puertas</dt><dd>${t.doors}</dd></div>
        <div><dt>Edad</dt><dd>${t.age}</dd></div>
      </dl>
      ${P?'<div id="snd"></div>':""}
    </div>
    <div id="salebox"></div>
  </div>
</section>
<section class="container ev-body">
  <div class="ev-grid">
    <div>
      <h2>Zonas y precios</h2>
      <p class="muted" style="margin:0">Desde ${E(H(t))}. Elige una zona para ver sus asientos en 3D.</p>
      <div class="plan" id="plan">
        ${oe(me,{label:`Plano de Arena Gallo con las zonas a la venta para ${t.name}`})}
        <div class="prices">${_.map(([e,s,i,c])=>`
          <a href="${x}&nivel=${e}" data-zone="${e}"><span class="zdot" style="background:${i}"></span>
            <span><span class="n">${s}</span><br><small class="muted2">${c}</small></span><span class="p">${ue(e)}</span>${B}</a>`).join("")}</div>
      </div>
      <p class="note">${t.confirmado?"":"<b>Precios por confirmar.</b> "}Los precios no incluyen el ${t.cargo} % de cargo por servicio. Máximo 8 boletos por compra.</p>
      ${t.windows.some(e=>e.tarjetas)?`<div class="perks"><span class="perks-k">Preventa BAC y AMEX</span>${["bac","amex"].map(e=>`<span><i style="background:${$[e].color}"></i>${$[e].nombre}: ${$[e].descuento} % menos y hasta ${Math.max(...$[e].cuotas)} cuotas</span>`).join("")}</div>`:""}
      <a href="${j}&vista=asiento" class="pov-cta">
        <img src="${Y(t.id)}" alt="" width="1600" height="686" loading="lazy">
        <div><b>Mira el escenario desde tu asiento antes de pagar.</b><span class="btn btn-white">Abrir el recinto en 3D <span class="arr">${B}</span></span></div>
      </a>
    </div>
    <div>
      ${P?'<section class="setlist" aria-labelledby="slh"><h2 id="slh">Escucha antes de elegir</h2><p class="muted" style="margin:0">Las canciones de la noche. Siguen sonando cuando entres al recinto 3D.</p><div id="tracks"></div></section><h2 style="margin-top:36px">Antes de ir</h2>':t.spotify?`<section aria-labelledby="sph"><h2 id="sph">Escucha antes de ir</h2><iframe class="spotify" title="Playlist oficial de ${t.name} en Spotify" src="https://open.spotify.com/embed/playlist/${t.spotify}?utm_source=generator&theme=0" width="100%" height="352" loading="lazy" allow="encrypted-media"></iframe></section><h2 style="margin-top:36px">Antes de ir</h2>`:"<h2>Antes de ir</h2>"}
      <ul class="know">
        <li><b>Puertas a las ${t.doors}</b>Llega con tiempo: en la entrada principal se forman filas.</li>
        <li><b>Boletos digitales</b>Tu código QR aparece en Mis boletos al terminar la compra. Muéstralo en el torniquete.</li>
        <li><b>Parqueo en Ciudad Cayalá</b>Se llena rápido en noches de evento: puedes asegurar tu lugar al comprar tus boletos.</li>
        ${(t.extras||[]).some(e=>e.id==="shuttle")?`<li><b>Shuttle ida y vuelta</b>Salidas desde ${t.extras.find(e=>e.id==="shuttle").salidas.join(", ")}. Lo agregas al comprar tus boletos.</li>`:""}
        <li><b>Accesibilidad</b>Rampas y lugares para silla de ruedas en Platea Baja.</li>
        <li><b>Edad</b>${t.age==="18+"?"Solo mayores de 18 años, con documento de identificación.":"Para todas las edades. Los menores entran con un adulto."}</li>
      </ul>
    </div>
  </div>
</section>`;if(P){document.getElementById("snd").append(V(t.id,{label:"Escuchar a "+l.nombre})),W(t.id).then(s=>document.getElementById("tracks").append(s));const e=Q(t.id,{variant:"dock"});e.classList.add("away"),document.body.append(e),new IntersectionObserver(([s])=>e.classList.toggle("away",s.isIntersecting)).observe(document.getElementById("snd")),X(t.id)}const q=`ag_revela_${t.id}`,y=document.querySelector("[data-revela]"),z=e=>{e.textContent="Listo, te avisamos cuando se revele",e.disabled=!0};y&&(localStorage.getItem(q)&&z(y),y.addEventListener("click",()=>{localStorage.setItem(q,"1"),z(y)}));document.querySelector("[data-repite]")?.addEventListener("click",()=>R(t,t.tema,{forzar:!0}));R(t,t.tema);J(document.getElementById("salebox"),t,{buyHref:x,buyLabel:"Comprar boletos",previewHref:`${j}&vista=asiento`});const h=document.getElementById("plan"),v=e=>{h.classList.toggle("hov",!!e),h.querySelectorAll("[data-z]").forEach(s=>s.classList.toggle("on",s.dataset.z===e)),h.querySelectorAll("[data-zone]").forEach(s=>s.classList.toggle("on",s.dataset.zone===e))};h.querySelectorAll("[data-zone]").forEach(e=>{e.addEventListener("mouseenter",()=>v(e.dataset.zone)),e.addEventListener("focus",()=>v(e.dataset.zone)),e.addEventListener("mouseleave",()=>v(null)),e.addEventListener("blur",()=>v(null))});h.querySelectorAll("svg [data-z]").forEach(e=>{e.addEventListener("mouseenter",()=>v(e.dataset.z)),e.addEventListener("mouseleave",()=>v(null)),e.addEventListener("click",()=>{location.href=`${x}&nivel=${e.dataset.z}`})});
