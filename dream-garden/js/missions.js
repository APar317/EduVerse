(function(){const G=DG.G,f=G.fmt,lab=DG.lab,R=(k,n,v,mx)=>({k,n,v,min:1,max:mx,step:1});
const M=[
 {id:'mA',t:'A · Garden of 40 m²',kind:'rect',dims:[R('l','Length',4,12),R('b','Breadth',4,12)],task:'Build a rectangular garden whose area is exactly 40 m².',info:d=>`Area = ${d.l} × ${d.b} = ${d.l*d.b} m²`,ok:d=>d.l*d.b===40,hint:'Which two numbers multiply to give 40? Try 8 and 5.',why:'Area = Length × Breadth, so any pair with product 40 works (like 8 × 5 or 10 × 4).'},
 {id:'mB',t:'B · Square with perimeter 28 m',kind:'sq',dims:[R('s','Side',4,12)],task:'Build a square garden whose perimeter is exactly 28 m.',info:d=>`Perimeter = 4 × ${d.s} = ${4*d.s} m`,ok:d=>4*d.s===28,hint:'Perimeter = 4 × side. What is 28 ÷ 4?',why:'28 ÷ 4 = 7, so the side is 7 m.'},
 {id:'mC',t:'C · Triangular flower bed',kind:'tri',fixed:{b:10,h:6},task:'A triangular flower bed has base 10 m and perpendicular height 6 m.',ask:'What is its area?',ans:30,unit:'m²',hint:'Area = ½ × base × height.',why:'½ × 10 × 6 = 30 m²: half of the 10 × 6 rectangle (60 m²).'},
 {id:'mD',t:'D · Fence a triangle',kind:'tri3',fixed:{a:6,b:8,c:10},task:'A triangular garden has sides 6 m, 8 m and 10 m.',ask:'How much fencing is needed?',ans:24,unit:'m',hint:'Add all three sides.',why:'6 + 8 + 10 = 24 m. Bonus: 6² + 8² = 10², so it is a right-angled triangle!'},
 {id:'mE',t:'E · Same fence, different areas',kind:'rect',dims:[R('l','Length',5,12),R('b','Breadth',5,12)],collect:1,task:'Make at least THREE rectangles with the SAME perimeter but DIFFERENT areas. Choose a size, then press “Add garden”.',hint:'Keep Length + Breadth the same, e.g. 9 + 1, 8 + 2, 7 + 3 all give perimeter 20 m.',why:'Same perimeter does not mean same area! The closer to a square, the bigger the area.'},
 {id:'mF',t:'F · Design your Dream Garden',design:1}];
function mini(m,d){let s='';
 if(m.kind==='rect'||m.kind==='sq'){const L=m.kind==='sq'?d.s:d.l,B=m.kind==='sq'?d.s:d.b,u=Math.min(420/L,240/B),w=L*u,h=B*u,x=(600-w)/2,y=(380-h)/2;
   s=`<rect class="plot" x="${x}" y="${y}" width="${w}" height="${h}" stroke="#2e9d57" style="stroke:#2e9d57;stroke-width:3"/>`+lab(300,y-8,(m.kind==='sq'?'Side':'Length')+` = ${L} m`)+lab(x-8,y+h/2,(m.kind==='sq'?'Side':'Breadth')+` = ${B} m`,'end')}
 else if(m.kind==='tri'){s=`<polygon class="trg" points="150,300 450,300 300,100"/><line class="hl" x1="300" y1="100" x2="300" y2="300"/>`+lab(300,325,`Base = ${d.b} m`)+lab(308,200,`Height = ${d.h} m`,'start')}
 else{const p=G.triPts(d.a,d.b,d.c),u=Math.min(400/d.a,240/Math.abs(p[2][1]||1)),P=p.map(q=>[100+q[0]*u,300+q[1]*u]);s=`<polygon class="trg" points="${P.map(q=>q.join(',')).join(' ')}"/>`+lab((P[0][0]+P[1][0])/2,325,`${d.a} m`)+lab((P[1][0]+P[2][0])/2+14,(P[1][1]+P[2][1])/2,`${d.b} m`,'start')+lab((P[0][0]+P[2][0])/2-14,(P[0][1]+P[2][1])/2,`${d.c} m`,'end')}
 return`<svg viewBox="0 0 600 380">${s}</svg>`}
DG.missions={list:M,
 menu(){const S=DG.store.s;DG.ui.show(`<h2 class="sec">🧩 Combined Challenges</h2><div class="grid">${M.map(m=>`<article class="card"><h3>${m.t}</h3><p class="meta">${S.done[m.id]?'✅ Completed':'▶ Ready'}</p><button data-go="mission" data-arg="${m.id}">${S.done[m.id]?'Play again':'Start'}</button></article>`).join('')}</div><p class="row"><button class="alt" data-go="home">◀ Dashboard</button></p>`)},
 open(id){const m=M.find(x=>x.id===id);if(m.design)return DG.designer.open(true);
  const d=Object.assign({},m.fixed);(m.dims||[]).forEach(x=>d[x.k]=x.v);let hn=0,list=[];
  DG.ui.show(`<div class="dg-play"><aside class="panel"><h2>Challenge ${m.t}</h2><p>${m.task}</p>${m.ask?`<div class="q"><b>${m.ask}</b><div class="row"><input id="ans" type="number" step="any"><span>${m.unit}</span></div></div>`:''}<p id="fb" class="fb"></p>
    <div class="row"><button id="ck">${m.collect?'➕ Add garden':'Check'}</button><button class="alt" id="hn">💡 Hint</button><button class="alt" data-go="missions">◀ Back</button></div></aside>
    <section class="panel work"><div id="ws" class="ws"></div><p id="live" class="live"></p><div id="lst"></div></section><aside class="panel"><div id="sd"></div></aside></div>`,()=>{
   const $=q=>document.querySelector('#dg '+q),say=(t,c)=>{$('#fb').className='fb '+(c||'');$('#fb').innerHTML=t};
   const draw=()=>{$('#ws').innerHTML=mini(m,d);$('#live').textContent=m.info?m.info(d):''};
   $('#sd').innerHTML=(m.dims||[]).map(x=>`<label>${x.n}: <b id="v${x.k}">${x.v}</b> m<input type="range" data-k="${x.k}" min="${x.min}" max="${x.max}" step="1" value="${x.v}"></label>`).join('')||'<p class="muted">Use the numbers in the mission.</p>';
   $('#sd').oninput=e=>{const k=e.target.dataset.k;if(k){d[k]=+e.target.value;$('#v'+k).textContent=d[k];draw()}};
   const win=()=>{const st=hn?2:3;DG.ui.win({id:m.id,stars:st,pts:st*10,msg:m.why,next:[['Back to challenges','missions']]})};
   $('#hn').onclick=()=>{hn++;say('💡 '+m.hint,'hint')};
   $('#ck').onclick=()=>{
    if(m.collect){const a=d.l*d.b;if(list.some(x=>x.a===a)){say('You already have a garden with that area. Try different sizes!','bad');return}list.push({l:d.l,b:d.b,a,p:2*(d.l+d.b)});
      $('#lst').innerHTML='<table><tr><th>Garden</th><th>Area</th><th>Perimeter</th></tr>'+list.map(x=>`<tr><td>${x.l} × ${x.b}</td><td>${x.a} m²</td><td>${x.p} m</td></tr>`).join('')+'</table>';
      const gp={};list.forEach(x=>(gp[x.p]=gp[x.p]||[]).push(x));const best=Math.max(...Object.values(gp).map(a=>a.length));
      if(best>=3)win();else say(`Most gardens sharing one perimeter so far: ${best}. You need 3.`,'bad');return}
    if(m.ask){const v=parseFloat($('#ans').value);if(isNaN(v)){say('Type a number first.','bad');return}if(Math.abs(v-m.ans)<1e-6)win();else{DG.rewards.sound('bad');say('Not quite. '+m.hint,'bad')}return}
    if(m.ok(d))win();else{DG.rewards.sound('bad');say('Not yet: '+m.info(d)+'. Keep adjusting!','bad')}};
   draw()})}};
})();
