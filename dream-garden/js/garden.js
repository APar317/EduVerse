(function(){const G=DG.G,f=G.fmt,U=30,W=20,H=12,NM={rect:'Rectangle',sq:'Square',tri:'Triangle'},DEF={rect:[6,4],sq:[4,4],tri:[6,4]},DEC=['🌳','🌼','🌱','🌷','🪨','🟫','⛲','🐝'];
const hit=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
function calc(o){const w=o.w,h=o.h;if(o.t==='rect')return{a:w*h,p:2*(w+h),fa:`${w} × ${h}`,fp:`2 × (${w} + ${h})`};
  if(o.t==='sq')return{a:w*w,p:4*w,fa:`${w} × ${w}`,fp:`4 × ${w}`};
  const sl=Math.sqrt((w/2)**2+h*h);return{a:w*h/2,p:w+2*sl,fa:`½ × ${w} × ${h}`,fp:`${w} + ${f(sl)} + ${f(sl)}`,note:`Equal sloping sides ≈ ${f(sl)} m each (isosceles bed).`}}
DG.designer={open(mission){
  const st=DG.store.s,g=st.garden=st.garden||{shapes:[],decos:[],n:1};let sel=null,drag=null;
  DG.ui.show(`<div class="dg-play"><aside class="panel"><h2>🏡 Garden Designer</h2><p>${mission?'<b>Mission F:</b> place at least one rectangle, one square and one triangle.':'Free design mode: build anything you like!'}</p>
    <div class="row"><button data-add="rect">▭ Rectangle</button><button data-add="sq">◼ Square</button><button data-add="tri">▲ Triangle</button></div>
    <h3>Decorations</h3><div class="row">${DEC.map(e=>`<button class="alt" data-deco="${e}">${e}</button>`).join('')}</div>
    <p class="muted">Drag shapes and decorations. Shapes snap to the grid and cannot overlap. Each square on the grid = 1 m².</p>
    <div class="row"><button class="alt" id="clr">🗑 Clear all</button><button class="alt" data-go="${mission?'missions':'home'}">◀ Back</button></div></aside>
    <section class="panel work"><svg id="cv" class="cv" viewBox="0 0 600 360"></svg></section>
    <aside class="panel"><div id="inf"></div><h3>Garden overview</h3><div id="ov"></div>${mission?'<p><button id="fin" class="o" disabled>✅ Finish Dream Garden</button></p>':''}</aside></div>`,()=>{
    const $=q=>document.querySelector('#dg '+q),cv=$('#cv'),inf=$('#inf'),ov=$('#ov'),fin=$('#fin'),save=()=>DG.store.save();
    const valid=(s,ig)=>s.x>=0&&s.y>=0&&s.x+s.w<=W&&s.y+s.h<=H&&!g.shapes.some(o=>o.id!==ig&&hit(s,o));
    const cur=()=>sel&&sel.t==='s'?g.shapes.find(x=>x.id===sel.id):null;
    function calcBox(){const o=cur(),c=$('#cb');if(!o||!c)return;const r=calc(o);
      c.innerHTML=`<div class="calc"><b>Area</b> (space inside)<br>${r.fa} = <b>${f(r.a)} m²</b></div><div class="calc per"><b>Perimeter</b> (fence around)<br>${r.fp} = <b>${f(r.p)} m</b></div>${r.note?`<small>${r.note}</small>`:''}`}
    function buildInfo(){const o=cur();if(o){const dm=o.t==='rect'?[['w','Length',12],['h','Breadth',10]]:o.t==='sq'?[['w','Side',10]]:[['w','Base',12],['h','Height',10]];
      inf.innerHTML=`<h3>${NM[o.t]} ${o.id}</h3>${dm.map(([k,n,mx])=>`<label>${n}: <b id="d${k}">${o[k]}</b> m<input type="range" data-k="${k}" min="1" max="${mx}" step="1" value="${o[k]}"></label>`).join('')}<div id="cb"></div><button class="alt" id="del">🗑 Delete</button>`;calcBox()}
      else inf.innerHTML=sel?'<h3>Decoration</h3><button class="alt" id="del">🗑 Remove</button>':'<p>Tap a shape to see its area and perimeter and to resize it.</p>'}
    function draw(){let s='';for(let i=0;i<=W;i++)s+=`<line class="gl" x1="${i*U}" y1="0" x2="${i*U}" y2="${H*U}"/>`;for(let j=0;j<=H;j++)s+=`<line class="gl" x1="0" y1="${j*U}" x2="${W*U}" y2="${j*U}"/>`;
      g.shapes.forEach(o=>{const x=o.x*U,y=o.y*U,w=o.w*U,h=o.h*U,on=sel&&sel.t==='s'&&sel.id===o.id;
        s+=`<g data-sid="${o.id}" class="shp ${o.t}${on?' sel':''}">${o.t==='tri'?`<polygon points="${x},${y+h} ${x+w},${y+h} ${x+w/2},${y}"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`}<text x="${x+w/2}" y="${y+h/2+(o.t==='tri'?h*.2:4)}" text-anchor="middle" class="lb">${NM[o.t]} ${o.id}</text></g>`});
      g.decos.forEach(o=>s+=`<text data-did="${o.id}" class="deco" x="${o.x}" y="${o.y}" font-size="28">${o.e}</text>`);cv.innerHTML=s;calcBox();
      const rows=g.shapes.map(o=>({o,r:calc(o)}));ov.innerHTML=rows.length?`<table><tr><th>Section</th><th>Area</th><th>Perim.</th></tr>${rows.map(({o,r})=>`<tr><td>${NM[o.t]} ${o.id}</td><td>${f(r.a)} m²</td><td>${f(r.p)} m</td></tr>`).join('')}<tr><th>Total</th><th>${f(rows.reduce((a,x)=>a+x.r.a,0))} m²</th><th>${f(rows.reduce((a,x)=>a+x.r.p,0))} m</th></tr></table><small>Area = space inside each section. Perimeter = fence around each section.</small>`:'<p class="muted">Add a shape to begin.</p>';
      if(fin)fin.disabled=!['rect','sq','tri'].every(t=>g.shapes.some(o=>o.t===t))}
    const pt=e=>{const r=cv.getBoundingClientRect(),k=600/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k]};
    document.querySelector('#dg').onclick=e=>{const a=e.target.closest('[data-add]'),d=e.target.closest('[data-deco]');
      if(a){const t=a.dataset.add,[w,h]=DEF[t];for(let y=0;y<=H-h;y++)for(let x=0;x<=W-w;x++){const c={id:g.n,t,x,y,w,h};if(valid(c)){g.n++;g.shapes.push(c);sel={t:'s',id:c.id};buildInfo();draw();save();return}}DG.toast('No free space left!')}
      else if(d){g.decos.push({id:g.n++,e:d.dataset.deco,x:60+Math.random()*480,y:60+Math.random()*260});draw();save()}
      else if(e.target.id==='del'){if(sel.t==='s')g.shapes=g.shapes.filter(x=>x.id!==sel.id);else g.decos=g.decos.filter(x=>x.id!==sel.id);sel=null;buildInfo();draw();save()}
      else if(e.target.id==='clr'&&confirm('Clear the whole garden?')){g.shapes=[];g.decos=[];sel=null;buildInfo();draw();save()}
      else if(e.target.id==='fin')DG.ui.win({id:'mF',stars:3,pts:30,msg:'You designed a complete Dream Garden with a rectangle, a square and a triangle. You know area (inside) and perimeter (around)!',next:[['Back to challenges','missions']]})};
    inf.oninput=e=>{const k=e.target.dataset.k,o=cur();if(!k||!o)return;const n=+e.target.value,c={...o,[k]:n};if(o.t==='sq')c.h=n;
      if(valid(c,o.id)){Object.assign(o,c);$('#d'+k).textContent=n;draw();save()}else{e.target.value=o[k];DG.toast('No room: shapes cannot overlap or leave the plot.')}};
    cv.onpointerdown=e=>{const a=e.target.closest('[data-sid],[data-did]');if(!a){sel=null;buildInfo();draw();return}const[px,py]=pt(e);
      if(a.dataset.sid){const o=g.shapes.find(x=>x.id==a.dataset.sid);sel={t:'s',id:o.id};drag={o,dx:px-o.x*U,dy:py-o.y*U}}else{const o=g.decos.find(x=>x.id==a.dataset.did);sel={t:'d',id:o.id};drag={o,dx:px-o.x,dy:py-o.y,d:1}}
      buildInfo();draw();cv.setPointerCapture(e.pointerId)};
    cv.onpointermove=e=>{if(!drag)return;const[px,py]=pt(e),o=drag.o;if(drag.d){o.x=Math.max(0,Math.min(575,px-drag.dx));o.y=Math.max(25,Math.min(358,py-drag.dy))}
      else{const nx=Math.round((px-drag.dx)/U),ny=Math.round((py-drag.dy)/U);for(const c of[{...o,x:nx,y:ny},{...o,x:nx},{...o,y:ny}])if(valid(c,o.id)){o.x=c.x;o.y=c.y;break}}draw()};
    cv.onpointerup=cv.onpointercancel=()=>{if(drag){drag=null;save()}};
    buildInfo();draw()})}};
})();
