(function(){const G=DG.G,f=G.fmt,lab=DG.lab,M=30;
function fence(o){
  return{...o,per:1,unit:'m',init:()=>({e:{}}),
    full(d){const e={};o.lens(d).forEach((_,i)=>e[i]=1);return{e}},
    svg(d,st,Lv){const pts=o.pts(d);if(!pts)return`<svg viewBox="0 0 600 380"><text x="300" y="190" class="lb bad" text-anchor="middle">Not a valid triangle!</text><text x="300" y="215" class="lb" text-anchor="middle">Two sides together must be longer than the third.</text></svg>`;
      const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),mx=Math.min(...xs),my=Math.min(...ys),w=Math.max(...xs)-mx||1,h=Math.max(...ys)-my||1,u=Math.min(400/w,240/h),ox=(600-w*u)/2,oy=(380-h*u)/2;
      const P=pts.map(p=>[ox+(p[0]-mx)*u,oy+(p[1]-my)*u]),cx=P.reduce((a,p)=>a+p[0],0)/P.length,cy=P.reduce((a,p)=>a+p[1],0)/P.length,names=o.names(d),sh=Lv===undefined||Lv>=1;
      let s=`<polygon class="plot" points="${P.map(p=>p.join(',')).join(' ')}"/>`,posts='';
      P.forEach((p,i)=>{const q=P[(i+1)%P.length],len=Math.hypot(q[0]-p[0],q[1]-p[1]),on=st.e[i];
        s+=on?`<line class="fence${st.last===i?' draw':''}" style="--len:${len}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`:`<line class="edge" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`;
        s+=`<line class="hit" data-i="${i}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`;if(on)posts+=`<circle class="post" cx="${p[0]}" cy="${p[1]}" r="6"/><circle class="post" cx="${q[0]}" cy="${q[1]}" r="6"/>`;
        if(sh){const mx2=(p[0]+q[0])/2,my2=(p[1]+q[1])/2,vx=mx2-cx,vy=my2-cy,n=Math.hypot(vx,vy)||1;s+=lab(mx2+vx/n*(Math.abs(vx/n)>.5?50:20),my2+vy/n*22+4,names[i])}});
      return`<svg viewBox="0 0 600 380" role="img" aria-label="Plot to fence">${s+posts}</svg>`},
    click(d,st,i){if(st.e[i]){delete st.e[i];return}const L=o.lens(d),used=Object.keys(st.e).reduce((a,k)=>a+L[k],0);
      if(used+L[i]>M)return`Not enough fencing! You only have ${M} m. Try smaller sizes.`;st.e[i]=1;st.last=i},
    tools:[{l:'🔨 Fence all sides (animated)',f:(d,st,dr)=>{st.e={};const L=o.lens(d);let used=0;L.forEach((len,i)=>setTimeout(()=>{if(used+len>M){DG.toast('Not enough fencing material!');return}used+=len;st.e[i]=1;st.last=i;dr()},i*700))}},{l:'Clear',f:(d,st)=>{st.e={}}}],
    live(d,st){const L=o.lens(d);if(!o.pts(d))return'Fix the side lengths to make a real triangle.';return`Fence placed: ${f(Object.keys(st.e).reduce((a,k)=>a+L[k],0))} m  (you have ${M} m of material)`},
    done(d,st){return!!o.pts(d)&&o.lens(d).every((_,i)=>st.e[i])},
    notDone(d){return!o.pts(d)?'These sides do not make a triangle. Change the sliders.':o.lens(d).reduce((a,b)=>a+b,0)>M?`This plot needs more than ${M} m of fence. Make it smaller!`:'Click each boundary side to build the fence all the way round.'},
    ans:d=>o.perim(d)};}
const rect=fence({id:'rp',kind:'rect',diff:'⭐ Easy',title:'Rectangle Fence Builder',obj:'Discover why Perimeter = 2 × (Length + Breadth).',
  story:'Install fencing around a rectangular garden. Your fence material is limited!',mission:'Click the four sides to build the fence. Then work out how much fencing you used.',ask:'How many metres of fencing are needed?',
  dims:[{k:'l',n:'Length',v:6,min:1,max:12,step:.5},{k:'b',n:'Breadth',v:4,min:1,max:8,step:.5}],
  pts:d=>[[0,0],[d.l,0],[d.l,d.b],[0,d.b]],lens:d=>[d.l,d.b,d.l,d.b],names:d=>[`Length = ${d.l} m`,`Breadth = ${d.b} m`,`Length = ${d.l} m`,`Breadth = ${d.b} m`],perim:d=>G.rectPerim(d.l,d.b),
  hints:d=>['Perimeter is the distance all the way around. Walk round the edge and add every side.',`A rectangle has 4 sides: ${d.l}, ${d.b}, ${d.l}, ${d.b}. Add them.`],
  tip:(d,v)=>v===d.l*d.b?'That is the AREA (inside). Perimeter goes around the edge: add all four sides.':v===d.l+d.b?'That is only two sides. A rectangle has FOUR sides.':'Add all four sides: Length + Breadth + Length + Breadth.',
  calc:d=>['Perimeter = Length + Breadth + Length + Breadth',`= ${d.l} + ${d.b} + ${d.l} + ${d.b}`,`= <b>${f(2*(d.l+d.b))} m</b>`,`Shortcut: 2 × (Length + Breadth) = 2 × (${d.l} + ${d.b}) = ${f(2*(d.l+d.b))} m`],
  why:d=>`Perimeter = 2 × (${d.l} + ${d.b}) = ${f(2*(d.l+d.b))} m. Opposite sides are equal, so two lengths + two breadths = 2 × (L + B).`,
  lesson:{pd:{l:5,b:3},q:'Practice: a garden is 5 m long and 3 m broad. How much fencing goes all the way round (m)?',
    steps:['This is a rectangular plot. Perimeter is the total length of its outer boundary.','Length = 6 m and Breadth = 4 m. A fence goes along all four sides.','The brown fence runs around the complete boundary: 6, 4, 6, 4.','Perimeter = L + B + L + B. Opposite sides are equal, so P = 2 × (L + B).','Worked example: P = 2 × (6 + 4) = 20 m. Perimeter is a length, so we use metres (m), not m².']}});
const sqr=fence({id:'sp',kind:'sq',diff:'⭐ Easy',title:'Square Boundary Challenge',obj:'Discover why Perimeter = 4 × Side.',
  story:'Fence a square garden. All four sides are the same length.',mission:'Build the fence side by side. Then calculate the fencing needed.',ask:'How many metres of fencing are needed?',
  dims:[{k:'s',n:'Side',v:5,min:1,max:7,step:.5}],pts:d=>[[0,0],[d.s,0],[d.s,d.s],[0,d.s]],lens:d=>[d.s,d.s,d.s,d.s],names:d=>Array(4).fill(`Side = ${d.s} m`),perim:d=>G.squarePerim(d.s),
  hints:d=>['All four sides of a square are equal.',`Add ${d.s} four times, or use a quicker way: multiply!`],
  tip:(d,v)=>v===d.s*d.s?'That is the AREA. Perimeter is the boundary: 4 equal sides.':'A square has 4 equal sides. Add them up (or multiply one side by 4).',
  calc:d=>['Perimeter = Side + Side + Side + Side',`= ${d.s} + ${d.s} + ${d.s} + ${d.s}`,`= 4 × ${d.s} = <b>${f(4*d.s)} m</b>`,'Adding the same number 4 times is the same as multiplying by 4.'],
  why:d=>`Perimeter = 4 × ${d.s} = ${f(4*d.s)} m. All 4 sides are equal, so repeated addition becomes 4 × side.`,
  lesson:{pd:{s:3},q:'Practice: a square garden has side 3 m. How much fencing is needed (m)?',
    steps:['This is a square plot. Perimeter is the length of its whole boundary.','Each side is 5 m. A square has four sides of equal length.','The fence goes round all four sides: 5, 5, 5, 5.','Perimeter = Side + Side + Side + Side = 4 × Side.','Worked example: 4 × 5 = 20 m.']}});
const tri=fence({id:'tp',kind:'tri',diff:'⭐⭐ Medium',title:'Triangle Fence Mission',obj:'Add all three sides to find the perimeter.',
  story:'Install a fence around a triangular flower bed.',mission:'Change the three sides (they must make a real triangle!), fence it, then calculate.',ask:'How many metres of fencing are needed?',
  dims:[{k:'a',n:'Side A',v:5,min:1,max:12,step:.5},{k:'b',n:'Side B',v:5,min:1,max:12,step:.5},{k:'c',n:'Side C',v:6,min:1,max:12,step:.5}],
  pts:d=>G.validTri(d.a,d.b,d.c)?G.triPts(d.a,d.b,d.c):null,lens:d=>[d.a,d.b,d.c],names:d=>[`Side A = ${d.a} m`,`Side B = ${d.b} m`,`Side C = ${d.c} m`],perim:d=>G.triPerim(d.a,d.b,d.c),
  hints:()=>['Perimeter is the total distance around the triangle.','Add Side A + Side B + Side C. Do not multiply just one side!'],
  tip:(d,v)=>v===d.a*3?'Multiplying one side by 3 only works if ALL three sides are equal. Add A + B + C.':'Add all three sides: A + B + C.',
  calc:d=>G.validTri(d.a,d.b,d.c)?['Perimeter = Side A + Side B + Side C',`= ${d.a} + ${d.b} + ${d.c}`,`= <b>${f(d.a+d.b+d.c)} m</b>`,'Only an EQUILATERAL triangle (3 equal sides) can use 3 × side.']:['Not a valid triangle: the two shorter sides must add up to MORE than the longest side.'],
  why:d=>`Perimeter = ${d.a} + ${d.b} + ${d.c} = ${f(d.a+d.b+d.c)} m. For any triangle you add all three sides.`,
  lesson:{pd:{a:3,b:4,c:5},q:'Practice: a triangular bed has sides 3 m, 4 m and 5 m. How much fencing is needed (m)?',
    steps:['This is a triangular flower bed. Its perimeter is the total length of its three sides.','Side A = 5 m, Side B = 5 m and Side C = 6 m.','The fence must go along all three sides.','Perimeter = Side A + Side B + Side C. (A triangle exists only if any two sides add up to more than the third.)','Worked example: 5 + 5 + 6 = 16 m.']}});
DG.games=(DG.games||[]).concat([rect,sqr,tri]);
})();
