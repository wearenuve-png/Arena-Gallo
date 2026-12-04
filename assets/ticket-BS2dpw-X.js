import{b as t,f as v,h as n}from"./chrome-DvrMVul2.js";const c={hi:"#159a8a",mid:"#58b5a9",dim:"#cddfda"},a=i=>String(i??"").replace(/[&<>"']/g,l=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[l]);function r(i){const l=i.sec==="PISTA",e=i.kind==="extra",d=`${i.qty} ${i.extra==="shuttle"?i.qty===1?"persona":"personas":i.qty===1?"carro":"carros"}`,s=String(i.qr).startsWith("data:image/png")?i.qr:"";return`<article class="ticket" aria-label="Boleto ${a(i.code)}-${i.n} para ${a(i.eventName)}">
    <div class="main">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <div style="height:30px">${t({title:"Arena Gallo",arena:"#1a1714",colors:c}).replace("<svg ",'<svg style="height:30px;width:auto;display:block" ')}</div>
        <span class="lbl" style="font-variant-numeric:tabular-nums">Compra ${a(i.code)}</span>
      </div>
      <div style="font-size:clamp(34px,4.4vw,52px);font-weight:800;font-stretch:64%;line-height:.86;text-transform:uppercase;margin-top:16px">${a(i.eventName)}</div>
      <div style="font-size:14px;color:#5c554c;margin-top:8px;font-variant-numeric:tabular-nums">${[v(i.date),n(i.date),a(i.detail||i.level)].filter(Boolean).join(" · ")}</div>
      <div style="display:flex;flex-wrap:wrap;gap:12px clamp(18px,3vw,34px);margin-top:18px;padding-top:14px;border-top:1px solid #d9d1c2">
        ${e?`<div><div class="lbl">Extra</div><div class="val val-sm">${a(i.label)}</div></div><div><div class="lbl">Cantidad</div><div class="val val-sm">${a(d)}</div></div>`:l?'<div><div class="lbl">Acceso</div><div class="val">PISTA</div></div><div><div class="lbl">Ubicación</div><div class="val">DE PIE</div></div>':`<div><div class="lbl">Sección</div><div class="val">${a(i.sec)}</div></div><div><div class="lbl">Fila</div><div class="val">${a(i.row)}</div></div><div><div class="lbl">Asiento</div><div class="val">${a(i.num)}</div></div>`}
        <div style="margin-left:auto;text-align:right;min-width:min(140px,100%)"><div class="lbl">A nombre de</div><div style="font-weight:650;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a(i.holder)}</div></div>
      </div>
    </div>
    <div class="stub">${s?`<img src="${s}" alt="Código QR del boleto ${i.n}" width="128" height="128">`:""}<span class="lbl" style="font-variant-numeric:tabular-nums">${a(i.code)}-${i.n}</span></div>
  </article>`}export{r as t};
