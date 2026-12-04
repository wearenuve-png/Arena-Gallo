import{m as f,t as n,x as $,y as g,z as b,f as c,h as v,i as y,w as x,s as w}from"./chrome-DvrMVul2.js";/* empty css              */import{e as L,c as A}from"./media-Ucd6dQnn.js";f("eventos");const E=new URLSearchParams(location.search);let s=E.get("tipo")||"todos";s!=="todos"&&!n(s)&&(s="todos");const d=$(),S={id:"todos",label:"Todo",color:"#f3eee6"},p=document.getElementById("tipos"),l=document.getElementById("grid");l.classList.add("arte");function m(){p.innerHTML=[S,...g].map(t=>{const e=d.filter(o=>t.id==="todos"||o.tipo===t.id).length,a=s===t.id;return`<button type="button" data-t="${t.id}" aria-pressed="${a}" style="--c:${t.color}" ${e?"":"disabled"}>${t.label}<sup>${e}</sup></button>`}).join(""),p.querySelectorAll("button").forEach(t=>t.addEventListener("click",()=>{s=t.dataset.t;const e=new URL(location.href);s==="todos"?e.searchParams.delete("tipo"):e.searchParams.set("tipo",s),history.replaceState(null,"",e),m(),u()}))}function h(t){const e=w(t);return e.soldOut?{cls:"agotado",txt:"Agotado"}:e.open?{cls:"abierta",txt:"A la venta"}:e.locked?{cls:"bloqueada",txt:`Abre en ${e.left.short}`}:{cls:"cerrada",txt:"Venta cerrada"}}function u(){const t=d.filter(a=>s==="todos"||a.tipo===s),e=n(s);document.getElementById("count").textContent=s==="todos"?`${t.length} fechas en Arena Gallo, de la más cercana a la más lejana.`:`${t.length} ${t.length===1?"fecha":"fechas"} de ${e.label.toLowerCase()}.`,l.innerHTML=t.map(a=>{const o=n(a.tipo),i=h(a),r=b(a.date);return`<a class="evcard${a.soldOut?" out":""}${L(a.id)?" arte":""}" href="/evento.html?id=${a.id}">
      <div class="poster">
        <img src="${A(a.id)}" alt="" width="576" height="720" loading="lazy">
        <div class="tint"></div>
        <div class="when"><span>${c(a.date).split(" ")[0]}</span><b>${r.day.padStart(2,"0")}</b><span>${r.mon}</span></div>
        <span class="tag" style="background:${o.color};color:#12100e">${o.single}</span>
        <h3>${a.name}</h3>
      </div>
      <div class="info">
        <span class="ev-n">${a.name}</span>
        <div class="row"><span>${c(a.date)} · ${v(a.date)}</span><span>desde <b>${y(x(a))}</b></span></div>
        <span class="pill ${i.cls}" data-badge="${a.id}">${i.txt}</span>
      </div></a>`}).join("")||'<p class="muted">No hay fechas de este tipo por ahora.</p>'}m();u();setInterval(()=>{l.querySelectorAll("[data-badge]").forEach(t=>{const e=h(d.find(a=>a.id===t.dataset.badge));t.textContent!==e.txt&&(t.className="pill "+e.cls,t.textContent=e.txt)})},1e3);
