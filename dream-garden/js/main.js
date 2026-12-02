(function(){'use strict';
const root=document.getElementById('dg');if(!root||!window.DG)return;
const R=DG.rewards,S=()=>DG.store.s,$=q=>root.querySelector(q),f=DG.G.fmt;DG.store.load();
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SEC={area:['ra','sa','ta'],per:['rp','sp','tp']},get=id=>DG.games.find(g=>g.id===id);
const unlocked=id=>{if(S().teacher)return true;for(const k in SEC){const i=SEC[k].indexOf(id);if(i>=0)return i===0||!!S().done[SEC[k][i-1]]}return false};
const allDone=()=>DG.games.every(g=>S().done[g.id]),dd=g=>{const d={};g.dims.forEach(x=>d[x.k]=x.v);return d};
const ICON=(k,per)=>{const st=per?'fill="#c8f0d0" stroke="#8b5a2b" stroke-width="5" stroke-dasharray="8 4"':'fill="#7ddc8b" stroke="#2e9d57" stroke-width="3"';
  return`<svg viewBox="0 0 80 60">${{rect:`<rect x="8" y="10" width="64" height="40" ${st}/>`,sq:`<rect x="20" y="6" width="44" height="44" ${st}/>`,tri:`<polygon points="10,52 70,52 40,6" ${st}/>`}[k]}</svg>`};
function toast(m){let t=$('.dg-toast');if(!t){t=document.createElement('div');t.className='dg-toast';root.appendChild(t)}t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2600)}
function modal(html,close){const m=document.createElement('div');m.className='dg-modal';m.innerHTML=`<div class="dg-box pop">${html}<p><button class="alt" data-x>${close||'Close'}</button></p></div>`;
  m.onclick=e=>{if(e.target===m||e.target.dataset.x!==undefined)m.remove()};root.appendChild(m)}
function head(){const s=S();return`<header class="dg-top"><button class="alt" data-go="home">🌿 Dream Garden</button><div class="dg-stats">${s.name?`<span>👤 ${esc(s.name)}</span>`:''}<span>Lv ${R.level()}</span><span>⭐ ${s.stars}</span><span>🪙 ${s.coins}</span><span>🎯 ${s.pts}</span><button class="alt" data-snd>${s.sound?'🔊':'🔇'}</button></div></header>`}
function show(html,after){root.onclick=null;root.innerHTML=head()+`<main class="dg-main">${html}</main>`;window.scrollTo(0,0);if(after)after()}
function win(o){const r=R.award(o.id,o.stars,o.pts);R.sound('win');
  modal(`<div class="confetti">${Array.from({length:24},(_,i)=>`<i style="left:${i*4.2}%;animation-delay:${(i%6)*.12}s;background:hsl(${i*37} 80% 55%)"></i>`).join('')}</div><h2>🎉 Mission complete!</h2><div class="stars">${'⭐'.repeat(o.stars)}${'☆'.repeat(3-o.stars)}</div><p>${o.msg}</p>
  <p><b>${r.fresh?`+${o.pts} points, +${o.stars*5+5} coins`:'Replay: best stars saved, no extra points.'}</b></p>${r.nb.map(b=>`<p>🏅 New badge: <b>${b[2]} ${b[1]}</b></p>`).join('')}
  <div class="row">${(o.next||[]).map(n=>`<button data-go="${n[1]}" data-arg="${n[2]||''}">${n[0]}</button>`).join('')}<button class="alt" data-go="home">Dashboard</button></div>`,'Keep experimenting');
  const h=$('.dg-top');if(h)h.outerHTML=head()}
DG.ui={show,toast,win};DG.toast=toast;
root.addEventListener('click',e=>{const t=e.target.closest('[data-go]');if(t&&!t.disabled)go(t.dataset.go,t.dataset.arg);
  if(e.target.closest('[data-snd]')){S().sound=!S().sound;DG.store.save();root.querySelectorAll('[data-snd]').forEach(b=>b.textContent=S().sound?'🔊':'🔇')}});
function go(n,a){if(n==='intro')return intro();if(n==='home')return home();if(n==='learn')return learn(a);if(n==='play')return play(a);
  if(n==='missions')return allDone()||S().teacher?DG.missions.menu():toast('Finish all 6 games to unlock the challenges!');
  if(n==='designer')return allDone()||S().teacher?DG.designer.open(false):toast('Finish all 6 games to unlock the designer!');
  if(n==='mission')return DG.missions.open(a)}
function intro(){const s=S();
  show(`<section class="dg-hero pop"><h1>🌳 DREAM GARDEN PROJECT</h1><p class="sub">Become a Garden Designer and Master Mathematics!</p>
  <p class="story">“You have received an empty piece of land. Your mission is to build a beautiful garden using rectangles, squares and triangles. To complete your project, you must understand area and perimeter.”</p>
  <p><input id="nm" type="text" placeholder="Your name (optional)" maxlength="20" value="${esc(s.name)}"></p>
  <div class="row"><button id="st">▶ Start Game</button><button class="alt" id="how">❓ How to Play</button><button class="alt" data-snd>${s.sound?'🔊':'🔇'}</button></div>
  <p><b>Progress:</b> ${DG.games.filter(g=>s.done[g.id]).length}/6 games · ⭐ ${s.stars} · 🪙 ${s.coins} · 🏅 ${s.badges.length} badges</p></section>`,()=>{
    $('#st').onclick=()=>{S().name=$('#nm').value.trim();DG.store.save();home()};
    $('#how').onclick=()=>modal(`<h2>How to Play</h2><ol style="text-align:left"><li>Pick a garden game on the dashboard.</li><li>Watch the short lesson and try the practice question.</li><li>Build the garden: click squares or fence sides.</li><li>Change sizes with the sliders and watch the maths change.</li><li>Answer the question to earn ⭐ stars: 1 for solving, 1 for experimenting, 1 for solving without hints.</li><li>Finish all 6 games to unlock Challenges and the Garden Designer!</li></ol>`)})}
function home(){const s=S(),card=g=>{const un=unlocked(g.id),dn=s.done[g.id];
  return`<article class="card ${un?'':'lock'}">${ICON(g.kind,g.per)}<h3>${g.title}</h3><p>${g.obj}</p><p class="meta">${g.diff} · ${dn?'✅ '+'⭐'.repeat(s.best[g.id]||1):un?'▶ Ready':'🔒 Locked'}</p><button ${un?'':'disabled'} data-go="learn" data-arg="${g.id}">${dn?'Play again':'Start'}</button></article>`},
  ok=allDone()||s.teacher;
  show(`<h2 class="sec">A. AREA GAMES (space inside)</h2><div class="grid">${DG.games.filter(g=>!g.per).map(card).join('')}</div>
  <h2 class="sec">B. PERIMETER GAMES (boundary around)</h2><div class="grid">${DG.games.filter(g=>g.per).map(card).join('')}</div>
  <h2 class="sec">🚀 Bonus</h2><div class="grid"><article class="card ${ok?'':'lock'}"><h3>🧩 Combined Challenges</h3><p>Six missions that mix area and perimeter.</p><button ${ok?'':'disabled'} data-go="missions">${ok?'Open':'🔒 Finish all 6 games'}</button></article>
  <article class="card ${ok?'':'lock'}"><h3>🏡 Garden Designer</h3><p>Design your own garden with trees, flowers and paths.</p><button ${ok?'':'disabled'} data-go="designer">${ok?'Open':'🔒 Finish all 6 games'}</button></article></div>
  <h2 class="sec">🏅 Badges</h2><div class="badges">${R.list.map(b=>`<span class="bdg ${s.badges.includes(b[0])?'on':''}">${b[2]} ${b[1]}</span>`).join('')}</div>
  <p class="row"><label><input type="checkbox" id="tch" ${s.teacher?'checked':''}> 👩‍🏫 Teacher mode: unlock everything</label><button class="alt" id="rs">Reset progress</button><button class="alt" data-go="intro">Title screen</button></p>`,()=>{
    $('#tch').onchange=e=>{S().teacher=e.target.checked;DG.store.save();home()};
    $('#rs').onclick=()=>{if(confirm('Erase all progress?')){DG.store.reset();intro()}}})}
function learn(id){const g=get(id);if(!unlocked(id))return toast('Finish the previous game first!');const L=g.lesson,N=L.steps.length+1;let i=0;
  const render=()=>{const pr=i===N-1,d=pr?L.pd:dd(g),st=(i>=2||pr)?g.full(d):g.init(d);
    show(`<div class="dg-learn panel pop"><h2>📘 ${g.title}: let's learn!</h2><div class="dots">${Array.from({length:N},(_,k)=>`<i class="${k===i?'on':k<i?'dn':''}"></i>`).join('')}</div>
    <div class="ws">${g.svg(d,st,pr?9:i)}</div>${pr?`<p><b>${L.q}</b></p><div class="row"><input id="pa" type="number" step="any"><span>${g.unit}</span><button id="pc">Check</button></div><p id="pf" class="fb"></p>`:`<p class="lt">${L.steps[i]}</p>`}
    <div class="row"><button class="alt" id="pb" ${i?'':'disabled'}>◀ Back</button>${pr?'<button class="o" id="go" disabled>🌱 Start the game</button><button class="alt" id="sk">Skip</button>':'<button id="nx">Next ▶</button>'}</div></div>`,()=>{
      $('#pb').onclick=()=>{i--;render()};
      if(pr){const chk=()=>{const v=parseFloat($('#pa').value),ok=Math.abs(v-g.ans(L.pd))<1e-6;$('#pf').className='fb '+(ok?'good':'bad');
          $('#pf').textContent=ok?'🎉 Correct! You are ready.':'Not yet. Look at the picture and try again.';R.sound(ok?'ok':'bad');$('#go').disabled=!ok};
        $('#pc').onclick=chk;$('#pa').onkeydown=e=>{if(e.key==='Enter')chk()};$('#go').onclick=$('#sk').onclick=()=>play(id)}
      else $('#nx').onclick=()=>{i++;render()}})};
  render()}
function play(id){const g=get(id);if(!unlocked(id))return toast('Finish the previous game first!');
  let d=dd(g),st=g.init(d),exp=0,hn=0,hi=0,shown=false;
  show(`<div class="dg-play"><aside class="panel"><h2>${g.title}</h2><p class="story">${g.story}</p><p><b>Mission:</b> ${g.mission}</p>
    <div class="q"><b>${g.ask}</b><div class="row"><input id="ans" type="number" step="any" inputmode="decimal"><span>${g.unit}</span><button id="chk">Check</button></div></div><p id="fb" class="fb"></p>
    <div class="row"><button class="alt" id="hint">💡 Hint</button><button class="alt" id="learn">📘 Learn Again</button><button class="alt" id="rst">↺ Reset</button></div></aside>
    <section class="panel work"><div id="ws" class="ws"></div><div id="tools" class="row"></div><p id="live" class="live"></p></section>
    <aside class="panel"><h3>Change the size</h3><div id="dims"></div><h3>Live calculation</h3><div id="calc"></div><button class="alt" id="show">🧮 Show calculation</button></aside></div>`,()=>{
    const say=(m,c)=>{$('#fb').className='fb '+(c||'');$('#fb').innerHTML=m};
    const draw=()=>{$('#ws').innerHTML=g.svg(d,st);st.last=-1;$('#live').textContent=g.live(d,st);
      $('#calc').innerHTML=shown?g.calc(d).map(x=>`<div class="step">${x}</div>`).join(''):'<p class="muted">Solve first, or press “Show calculation”.</p>'};
    $('#dims').innerHTML=g.dims.map(x=>`<label>${x.n}: <b id="v${x.k}">${x.v}</b> m<input type="range" data-k="${x.k}" min="${x.min}" max="${x.max}" step="${x.step}" value="${x.v}"></label>`).join('');
    $('#dims').oninput=e=>{const k=e.target.dataset.k;if(!k)return;d[k]=+e.target.value;$('#v'+k).textContent=d[k];st=g.init(d);exp++;say('');draw()};
    $('#ws').onclick=e=>{const t=e.target.closest('[data-i]');if(t&&g.click){const m=g.click(d,st,+t.dataset.i);if(m)toast(m);draw()}};
    $('#tools').innerHTML=g.tools.map((t,i)=>`<button class="alt" data-t="${i}">${t.l}</button>`).join('');
    $('#tools').onclick=e=>{const b=e.target.closest('[data-t]');if(b){g.tools[b.dataset.t].f(d,st,draw);draw()}};
    $('#hint').onclick=()=>{const h=g.hints(d);say('💡 '+h[Math.min(hi,h.length-1)],'hint');hi++;hn++};
    $('#show').onclick=()=>{shown=true;hn++;draw()};$('#learn').onclick=()=>learn(id);$('#rst').onclick=()=>play(id);
    const chk=()=>{const v=parseFloat($('#ans').value);if(isNaN(v))return say('Type a number first.','bad');
      if(!g.done(d,st))return say(g.notDone(d,st),'bad');
      if(Math.abs(v-g.ans(d))>=1e-6){R.sound('bad');return say('Not quite. '+g.tip(d,v),'bad')}
      const stars=1+(exp>0?1:0)+(hn===0?1:0),i=DG.games.indexOf(g),nx=DG.games[i+1];shown=true;draw();say('✅ Correct!','good');
      win({id:g.id,stars,pts:stars*10,msg:g.why(d)+(exp?'':'<br><small>Tip: change the size with the sliders to earn the experiment star!</small>'),next:nx?[['Next game ▶','learn',nx.id]]:[['Challenges','missions']]})};
    $('#chk').onclick=chk;$('#ans').onkeydown=e=>{if(e.key==='Enter')chk()};draw()})}
intro();
})();
