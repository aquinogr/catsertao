'use strict';
/* Camada visual da Triagem de Sistemas Preventivos: lista de tipos com ícone,
   desenho do prédio e placas do resultado. NÃO calcula nada: lê e aciona os
   campos do motor (sistemas-preventivos.js), que segue sendo a única fonte das
   regras do COSCIP. Se este arquivo falhar, a triagem funciona sem ele. */
(function(){
const $=i=>document.getElementById(i);

// Espera o motor preencher o campo de tipo antes de ligar a lista visual:
// clicar antes disso marcaria um tipo que ainda não existe no campo.
function iniciar(DADOS){
const E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const N=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let tt;const toast=m=>{$('aviso').textContent=m;$('aviso').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('aviso').hidden=true,5000)};
const fire=(e,t)=>e.dispatchEvent(new Event(t,{bubbles:true}));

/* tipos */
const ART={
T:{
 "A": "<path fill=\"var(--iw)\" d=\"M10 24v22h32V24\"/><path fill=\"var(--gr)\" d=\"M5 26L26 7l21 19z\"/><path fill=\"var(--ga)\" d=\"M22 46V34h8v12z\"/>",
 "B": "<path fill=\"var(--iw)\" d=\"M10 46V6h32v40z\"/><path fill=\"var(--ga)\" d=\"M16 12h7v7h-7zM29 12h7v7h-7zM16 24h7v7h-7zM29 24h7v7h-7z\"/><path fill=\"var(--gr)\" d=\"M22 46V36h8v10z\"/>",
 "C": "<path fill=\"var(--iw)\" d=\"M5 46V18h42v28z\"/><path fill=\"var(--gy)\" d=\"M5 18l6-9h30l6 9z\"/><path fill=\"var(--ga)\" d=\"M11 25h7v7h-7zM22 25h8v7h-8zM34 25h7v7h-7z\"/><path fill=\"var(--gr)\" d=\"M22 46v-9h8v9z\"/>",
 "D": "<path fill=\"none\" d=\"M6 12v32M46 44V32\"/><path fill=\"var(--iw)\" d=\"M6 26h34q6 0 6 6v5H6z\"/><path fill=\"var(--gy)\" d=\"M10 26v-6h12v6z\"/>",
 "E": "<path fill=\"var(--iw)\" d=\"M8 22v24h36V22\"/><path fill=\"var(--gr)\" d=\"M6 8h40l3 14H3z\"/><path fill=\"none\" d=\"M16 8l-2 14M26 8v14M36 8l2 14\"/><path fill=\"var(--ga)\" d=\"M13 29h13v10H13z\"/><path fill=\"var(--gy)\" d=\"M32 46V29h7v17z\"/>",
 "F": "<path fill=\"var(--gy)\" d=\"M5 17h42v27H5z\"/><path fill=\"none\" d=\"M18 17V9h16v8M5 29h16M31 29h16\"/><path fill=\"var(--iw)\" d=\"M21 25h10v8H21z\"/>",
 "G": "<path fill=\"var(--iw)\" d=\"M9 28V6h34v22z\"/><path fill=\"var(--ga)\" d=\"M15 12h7v8h-7zM30 12h7v8h-7z\"/><path fill=\"var(--gr)\" d=\"M5 28h42l2 7H3z\"/><path fill=\"var(--gy)\" d=\"M9 35v11h34V35z\"/><path fill=\"var(--iw)\" d=\"M29 46V38h8v8z\"/>",
 "H": "<path fill=\"var(--gr)\" d=\"M4 8h44v8H4zM4 16h9q0 18-9 22zM48 16h-9q0 18 9 22z\"/><path fill=\"var(--gy)\" d=\"M9 46v-6h34v6z\"/><path fill=\"var(--ga)\" d=\"M20 33a6 6 0 1112 0v7H20z\"/><path fill=\"var(--iw)\" d=\"M21 21a5 5 0 1010 0 5 5 0 10-10 0z\"/>",
 "I": "<path fill=\"var(--iw)\" d=\"M7 46V14h38v32z\"/><path fill=\"var(--gr)\" d=\"M22 19h8v6h6v8h-6v6h-8v-6h-6v-8h6z\"/>",
 "J": "<path fill=\"var(--iw)\" d=\"M9 22h34v20H9z\"/><path fill=\"var(--gy)\" d=\"M4 20L26 6l22 14v3H4z\"/><path fill=\"none\" d=\"M16 23v18M26 23v18M36 23v18\"/><path fill=\"var(--ga)\" d=\"M4 41h44v5H4z\"/>",
 "K": "<path fill=\"var(--ga)\" d=\"M4 19L26 9l22 10-22 10z\"/><path fill=\"var(--iw)\" d=\"M13 24v12q13 9 26 0V24l-13 6z\"/><path fill=\"none\" d=\"M44 21v15\"/><path fill=\"var(--gy)\" d=\"M41 36h6v7h-6z\"/>",
 "L": "<path fill=\"var(--iw)\" d=\"M5 46V28l13-9v9l13-9v9h16v18z\"/><path fill=\"var(--gr)\" d=\"M36 28V7h8v21z\"/><path fill=\"var(--ga)\" d=\"M12 34h7v6h-7zM24 34h7v6h-7zM36 34h6v6h-6z\"/>",
 "M": "<path fill=\"var(--iw)\" d=\"M4 46V18L26 6l22 12v28z\"/><path fill=\"var(--gr)\" d=\"M11 40v-8l5-9h20l5 9v8z\"/><path fill=\"var(--ga)\" d=\"M18 27h16l2 5H16z\"/><path fill=\"var(--ink)\" d=\"M13 40h6v4h-6zM33 40h6v4h-6z\"/>",
 "N": "<path fill=\"var(--ga)\" d=\"M4 46V20L26 7l22 13v26z\"/><path fill=\"var(--iw)\" d=\"M11 46V26h30v20z\"/><path fill=\"var(--gy)\" d=\"M15 35h11v11H15zM26 35h11v11H26zM20 26h12v9H20z\"/>",
 "O": "<path fill=\"var(--gr)\" d=\"M8 46V8h22v38z\"/><path fill=\"var(--iw)\" d=\"M13 14h12v9H13z\"/><path fill=\"none\" d=\"M30 26h5v11c0 5 8 5 8 0V20l-6-6M4 46h30\"/><path fill=\"var(--gy)\" d=\"M19 28q6 6 3 10-3 3-6 0-3-4 3-10z\"/>",
 "P": "<path fill=\"var(--iw)\" d=\"M6 46V30l12-9 12 9v16z\"/><path fill=\"var(--iw)\" d=\"M30 46V19l8-9 8 9v27z\"/><path fill=\"none\" d=\"M38 10V3M35 6h6\"/><path fill=\"var(--ga)\" d=\"M35 30v-6a3 3 0 016 0v6z\"/><path fill=\"var(--gr)\" d=\"M14 46V37a4 4 0 018 0v9z\"/>",
 "Q": "<path fill=\"var(--ga)\" d=\"M7 46V10h10v36z\"/><path fill=\"var(--gy)\" d=\"M17 46V15h9v31z\"/><path fill=\"var(--gr)\" d=\"M28 17l9-3 9 30-9 2z\"/><path fill=\"none\" d=\"M7 18h10M17 23h9M4 46h44\"/>"
},
X:{
 "Extintor": "<path d=\"M13 36V19q0-7 7-7t7 7v17z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M20 12V7M20 7h9M20 7c-6 0-9 3-9 9\"/>",
 "Hidrante Público (Vilas)": "<path d=\"M14 33V15q0-7 6-8 6 1 6 8v18z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10 35h20M9 23h22\"/>",
 "Hidrante": "<path d=\"M20 11a9 9 0 100 18 9 9 0 000-18zm0 6a3 3 0 110 6 3 3 0 010-6z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 6h28v28H6zM26 20h8\"/>",
 "Chuveiros Automáticos": "<path d=\"M9 20q2-7 11-7t11 7z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M20 5v9M8 24l-3 9M16 25l-1 10M24 25l1 10M32 24l3 9\"/>",
 "Alarme Manual": "<path d=\"M20 12a8 8 0 100 16 8 8 0 000-16z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M7 7h26v26H7z\"/>",
 "Detecção e Alarme": "<path d=\"M8 9h24l-4 9H12z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10 24q10 8 20 0M7 30q13 10 26 0\"/>",
 "Sinalização de Emergência": "<path d=\"M22 13l9 7-9 7z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M4 9h32v22H4z M10 20h16\"/>",
 "Escadas (NE/EP/PF)": "<path d=\"M5 34h8v-7h7v-7h7v-7h8\"/>",
 "Iluminação de Emergência": "<path d=\"M6 9h28v11H6z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M11 26l-4 7M20 27v8M29 26l4 7\"/>",
 "Unidade de Passagem": "<path d=\"M5 7v26M35 7v26M11 20h18M15 15l-5 5 5 5M25 15l5 5-5 5\"/>",
 "Portas e Antipânico": "<path d=\"M9 35V5h22v30M13 21h14M5 35h30\"/>",
 "Elevador de Emergência": "<path d=\"M10.500 22.500l3.500-6 3.500 6zM22.500 17.500h7l-3.500 6z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 5h24v30H8zM20 5v30\"/>",
 "Área de Refúgio": "<path d=\"M20 16a3 3 0 110 6 3 3 0 010-6zM14 33q0-9 6-9t6 9z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 18L20 6l14 12v16H6z\"/>",
 "Distâncias máximas a percorrer": "<path d=\"M8 29a3.500 3.500 0 110 7 3.500 3.500 0 010-7z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 32q2-10 12-10t12-12M27 9l6 0-1 6\"/>",
 "Central de GLP": "<path d=\"M12 35q-3 0-3-4V20q0-7 11-7t11 7v11q0 4-3 4z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M15 9h10\"/>",
 "SPDA (Para-raios)": "<path d=\"M23 3L9 23h9l-3 14 16-21h-9z\" fill=\"currentColor\" stroke=\"none\"/>",
 "Heliponto": "<path d=\"M20 5a15 15 0 100 30 15 15 0 000-30zM15 12v16M25 12v16M15 20h10\"/>",
 "Áreas comuns do condomínio": "<path d=\"M5 34V18l9-7 9 7v16zM23 34V22h12v12z\"/>",
 "Casa próxima de bloco de uso comum": "<path d=\"M5 34V20l9-7 9 7v14zM27 34V10h8v24z\"/>"
}
},ico=t=>`<svg class="ico" viewBox="0 0 52 52" aria-hidden="true">${ART.T[t]}</svg>`;
const O=DADOS.ocupacoes, hay=o=>N(o.classificacao+' '+o.exemplos+' '+(o.tipo==='Q'?DADOS.nt106.map(q=>q.nome).join(' '):''));
function types(){const q=N($('uso').value).trim().split(/\s+/).filter(Boolean).map(w=>w.length>4?w.replace(/s$/,''):w);
 let l=O.filter(o=>q.every(w=>hay(o).includes(w))),ob=0;if(!l.length){l=O.filter(o=>q.every(w=>N(o.observacoes).includes(w)));ob=1}
 $('types').innerHTML=(l.length?l:O).map(o=>`<li><button type="button" data-t="${o.tipo}">${ico(o.tipo)}<span><b>${E(o.classificacao)}</b><small>${E(o.exemplos)}</small></span><i>${o.tipo}</i></button></li>`).join('');
 $('usom').textContent=l.length?(q.length?(l.length===1?'1 tipo cita esse uso':l.length+' tipos citam esse uso')+(ob?' nas observações.':'.')+' Confira os exemplos antes de continuar.':''):'Nenhum exemplo cita esse uso. Escolha pela lista completa.'}
function chosen(){const o=O.find(o=>o.tipo===$('tipo').value);$('pick').hidden=!!o;$('chosen').hidden=!o;if(o){$('ci').innerHTML=ico(o.tipo);$('cl').textContent=o.tipo;$('cn').textContent=o.classificacao}}
$('uso').oninput=types;
$('types').onclick=e=>{const b=e.target.closest('[data-t]');if(b){$('tipo').value=b.dataset.t;fire($('tipo'),'change');chosen();$('chosen').scrollIntoView({block:'nearest'});$('troca').focus({preventScroll:true})}};
$('troca').onclick=()=>{$('tipo').value='';fire($('tipo'),'change');chosen();$('uso').focus()};

/* desenho do prédio */
function pic(){const v=i=>$(i).value===''?null:+$(i).value,p=Math.max(1,Math.floor(v('pavimentos')||1)),h=v('altura'),a=v('area'),ap=v('area-pav');
 const n=Math.min(p,9),fh=Math.min(46,190/n),g=236,x=92,w=150,top=g-n*fh,last=g-(n-1)*fh;let s='';
 for(let i=0;i<n;i++){const y=g-(i+1)*fh;s+=`<rect x="${x}" y="${y}" width="${w}" height="${fh}" fill="#fff" stroke="#14204a" stroke-width="3"/>`;
  const wh=Math.min(20,fh*.5);for(let k=0;k<4;k++)if(!(i===0&&k===1))s+=`<rect x="${x+14+k*34}" y="${y+(fh-wh)/2}" width="20" height="${wh}" fill="#2c3e9e"/>`;
  if(i===0)s+=`<rect x="${x+46}" y="${g-Math.min(32,fh*.8)}" width="24" height="${Math.min(32,fh*.8)}" fill="#c1121f"/>`}
 s+=`<path d="M20 ${g}H300" stroke="currentColor" stroke-width="4"/>`;
 if(p>1)s+=`<path d="M58 ${g}V${last}M48 ${g}h20M48 ${last}H${x+w}" stroke="#c1121f" stroke-width="4" fill="none"/>`;
 s+=`<text x="${p>1?48:20}" y="${p>1?Math.max(16,last-10):g-14}" ${p>1?'text-anchor="middle"':''}>${h===null?'altura':h.toLocaleString('pt-BR')+' m'}</text>`;
 s+=`<text x="${x+w/2}" y="${top-10}" text-anchor="middle">${p>n?p+' pavimentos (desenho reduzido)':p===1?'1 pavimento':p+' pavimentos'}</text>`;
 s+=`<text x="${x+w/2}" y="${g+26}" text-anchor="middle">${ap===null?'área do maior pavimento':ap.toLocaleString('pt-BR')+' m² no maior'}</text><text x="${x+w/2}" y="${g+48}" text-anchor="middle">${a===null?'':a.toLocaleString('pt-BR')+' m² no total'}</text>`;
 $('pic').innerHTML=s}
['altura','pavimentos','area','area-pav'].forEach(i=>$(i).addEventListener('input',pic));
$('igual').onclick=()=>{if($('area').value===''){toast('Informe primeiro a área total.');return}$('area-relevante').value=$('area').value};

/* placas do resultado */
const G=[['Combate e alarme',/^(Extintor|Hidrante|Chuveiros|Alarme|Detecção)/],['Saída das pessoas',/^(Sinaliza|Escadas|Ilumina|Unidade|Portas|Elevador|Área de Ref|Distâncias)/],['Instalações',/./]];
function signs(){const c=[...document.querySelectorAll('#exigidos .sp-result,#verificar .sp-result')];
 $('signs').innerHTML=G.map((g,k)=>{const l=c.map((x,i)=>[x,i,x.querySelector('h3').textContent]).filter(x=>G.findIndex(y=>y[1].test(x[2]))===k);
  return l.length?`<div class="g${k}"><h3>${g[0]}</h3><ul>${l.map(([x,i,n])=>{const t=x.querySelector('.sp-tag').textContent;return `<li><button type="button" data-c="${i}" class="${t==='Exigido'?'':'soft'}"><svg viewBox="0 0 40 40" aria-hidden="true">${ART.X[n]||''}</svg><span>${E(n)}</span>${t==='Exigido'?'':`<small>${E(t)}</small>`}</button></li>`}).join('')}</ul></div>`:''}).join('');
 $('signs').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;document.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));const x=c[b.dataset.c];x.classList.add('lit');x.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
new MutationObserver(signs).observe($('exigidos'),{childList:true});
$('copiar').onclick=()=>{const t=['Triagem de sistemas preventivos (resultado orientativo)',$('perfil').innerText,...[...document.querySelectorAll('#exigidos .sp-result,#verificar .sp-result,#cond-resultado .sp-result:not(.no)')].map(x=>'- '+x.querySelector('h3').textContent+': '+x.querySelector('.sp-tag').textContent+' ('+x.querySelector('.ref').textContent+')')].join('\n');
 navigator.clipboard.writeText(t).then(()=>toast('Resultado copiado.'),()=>toast('O navegador não deixou copiar. Selecione o texto e copie.'))};

$('aud').textContent='Base auditada em '+DADOS.meta.auditadoEm.split('-').reverse().join('/')+'.';
$('tipo').addEventListener('change',chosen);
types();pic();
$('tipo-wrap').hidden=true;chosen();
}

fetch('content/sistemas-preventivos.json').then(r=>{if(!r.ok)throw new Error();return r.json()}).then(d=>{
 let n=0;const t=setInterval(()=>{
  if($('tipo')&&$('tipo').options.length>1){clearInterval(t);iniciar(d)}
  else if(++n>100)clearInterval(t);
 },50);
}).catch(()=>{});
})();
