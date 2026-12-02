(function(){const G=DG.G,f=G.fmt;
const lab=(x,y,t,a)=>`<text x="${x}" y="${y}" class="lb" text-anchor="${a||'middle'}">${t}</text>`;DG.lab=lab;
function grid(sq){
  const LB=d=>[sq?d.s:d.l,sq?d.s:d.b],fullc=d=>{const[L,B]=LB(d),c={};for(let i=0;i<L*B;i++)c[i]=1;return c};
  return{id:sq?'sa':'ra',kind:sq?'sq':'rect',per:0,diff:'⭐ Easy',unit:'m²',
    title:sq?'Square Garden':'Rectangle Garden',obj:sq?'Discover why Area = Side × Side.':'Discover why Area = Length × Breadth.',
    story:sq?'Create a square flower garden by planting flowers in every square.':'Cover the rectangular garden with grass, one square at a time.',
    mission:'Click every square to fill it. Then work out the area. Try other sizes too!',
    ask:sq?'How many m² do the flowers cover?':'How many m² of grass are needed?',
    dims:sq?[{k:'s',n:'Side',v:5,min:1,max:10,step:1}]:[{k:'l',n:'Length',v:6,min:1,max:12,step:1},{k:'b',n:'Breadth',v:4,min:1,max:8,step:1}],
    init:()=>({c:{}}),full:d=>({c:fullc(d)}),
    svg(d,st,Lv){const[L,B]=LB(d),u=Math.min(500/L,290/B),w=u*L,h=u*B,x0=(600-w)/2,y0=(380-h)/2+8;let s='';
      for(let i=0;i<L*B;i++){const x=x0+(i%L)*u,y=y0+((i/L)|0)*u;s+=`<rect data-i="${i}" class="cell${st.c[i]?' on':''}" x="${x}" y="${y}" width="${u}" height="${u}"/>`;
        if(st.c[i])s+=`<text x="${x+u/2}" y="${y+u*.7}" font-size="${u*.6}" text-anchor="middle">${sq?'🌸':'🌱'}</text>`}
      if(Lv===undefined||Lv>=1)s+=lab(x0+w/2,y0-8,`${sq?'Side':'Length'} = ${L} m`)+`<text transform="translate(${x0-10} ${y0+h/2}) rotate(-90)" class="lb" text-anchor="middle">${sq?'Side':'Breadth'} = ${B} m</text>`;
      return`<svg viewBox="0 0 600 380" role="img" aria-label="Garden grid">${s}</svg>`},
    click(d,st,i){st.c[i]?delete st.c[i]:st.c[i]=1},
    tools:[{l:'🌱 Fill all',f:(d,st)=>{st.c=fullc(d)}},{l:'Clear',f:(d,st)=>{st.c={}}}],
    live(d,st){const[L,B]=LB(d);return`Filled: ${Object.keys(st.c).length} of ${L*B} squares (each square = 1 m²)`},
    done(d,st){const[L,B]=LB(d);return Object.keys(st.c).length===L*B},notDone:()=>'Fill every square first, so you can see the whole garden!',
    ans(d){const[L,B]=LB(d);return L*B},
    hints(d){const[L,B]=LB(d);return[`Count the squares in ONE row. Then count how many rows there are.`,`One row has ${L} squares and there are ${B} rows. What do you do with equal groups?`]},
    tip(d,v){const[L,B]=LB(d);return v===L+B?'That is Length + Breadth. Equal rows of squares need multiplying, not adding!':'Count the squares in one row, then multiply by the number of rows.'},
    calc(d){const[L,B]=LB(d);return sq?['Area = Side × Side',`= ${L} × ${L}`,`= <b>${L*L} m²</b>`,'A square has equal length and breadth, so both are the side.']:
      ['Area = Length × Breadth',`= ${L} × ${B}`,`= <b>${L*B} m²</b>`,`${B} rows of ${L} squares: that is why we multiply.`]},
    why:d=>{const[L,B]=LB(d);return`Area = ${sq?'Side × Side':'Length × Breadth'} = ${L} × ${B} = ${L*B} m². You covered the surface with ${L*B} unit squares.`},
    lesson:{pd:sq?{s:3}:{l:5,b:3},q:sq?'Practice: a square garden has side 3 m. What is its area (m²)?':'Practice: a garden is 5 m long and 3 m broad. What is its area (m²)?',
      steps:sq?['This is a square garden. Area tells us how much flat space (surface) it covers.','Every side is 5 m. Each small square is 1 m by 1 m.','Flowers cover every square: 5 squares in each row and 5 rows.','Length and breadth of a square are EQUAL (both are the side). So Area = Side × Side.','Worked example: 5 × 5 = 25 m². We say square metres because we count squares.']:
      ['This is a rectangular garden. Area tells us how much flat space (surface) it covers.','Length = 6 m (across) and Breadth = 4 m (up). Each small square is 1 m by 1 m.','The grass covers every square: 6 squares in each row and 4 rows.','Counting 4 rows of 6 is the same as 6 × 4. So Area = Length × Breadth.','Worked example: 6 × 4 = 24 m². We say square metres because we count squares.']}}}
const tri={id:'ta',kind:'tri',per:0,diff:'⭐⭐ Medium',unit:'m²',title:'Triangular Flower Bed',obj:'Discover why Area = ½ × Base × Height.',
  story:'Create a triangular flower bed and find how much space it occupies.',mission:'Use the sliders (move the top point!). Show the rectangle, split it, then calculate.',
  ask:'How many m² does the flower bed occupy?',
  dims:[{k:'b',n:'Base',v:8,min:1,max:12,step:1},{k:'h',n:'Height',v:4,min:1,max:8,step:1},{k:'p',n:'Top point position',v:4,min:0,max:12,step:1}],
  init:()=>({rect:false,split:false}),full:()=>({rect:true,split:true}),
  svg(d,st,Lv){const b=d.b,h=d.h,P=Math.min(d.p,b),u=Math.min(500/b,250/h),w=u*b,hh=u*h,x0=(600-w)/2,y0=(380-hh)/2-6,yb=y0+hh,ax=x0+P*u,
      R=Lv===undefined?st.rect:Lv>=3,Sp=Lv===undefined?st.split:Lv>=3,sh=Lv===undefined||Lv>=1;let s='';
    for(let i=0;i<=b;i++)s+=`<line class="gl" x1="${x0+i*u}" y1="${y0}" x2="${x0+i*u}" y2="${yb}"/>`;
    for(let j=0;j<=h;j++)s+=`<line class="gl" x1="${x0}" y1="${y0+j*u}" x2="${x0+w}" y2="${y0+j*u}"/>`;
    if(R)s+=`<rect class="rectbg" x="${x0}" y="${y0}" width="${w}" height="${hh}"/>`;
    if(Sp)s+=`<polygon class="lo" points="${x0},${y0} ${ax},${y0} ${x0},${yb}"/><polygon class="lo" points="${ax},${y0} ${x0+w},${y0} ${x0+w},${yb}"/>`;
    s+=`<polygon class="trg" points="${x0},${yb} ${x0+w},${yb} ${ax},${y0}"/>`;
    if(sh){s+=`<line class="hl" x1="${ax}" y1="${y0}" x2="${ax}" y2="${yb}"/>`;
      const q=P>0.01?-1:1;s+=`<path class="hl" style="stroke-dasharray:none;stroke-width:2" d="M${ax+q*10},${yb} L${ax+q*10},${yb-10} L${ax},${yb-10}"/>`;
      s+=lab(x0+w/2,yb+22,`Base = ${b} m`)+lab(Math.min(ax+8,430),(y0+yb)/2,`Height = ${h} m (⊥ 90°)`,'start')}
    return`<svg viewBox="0 0 600 380" role="img" aria-label="Triangle on grid">${s}</svg>`},
  tools:[{l:'▭ Show rectangle',f:(d,st)=>{st.rect=true}},{l:'✂ Split into 2 triangles',f:(d,st)=>{st.rect=true;st.split=true}},{l:'Clear',f:(d,st)=>{st.rect=st.split=false}}],
  live:(d,st)=>st.rect?`Rectangle: ${d.b} × ${d.h} = ${d.b*d.h} m². ${st.split?'The orange pieces together = your triangle!':'Your triangle is half of it.'}`:'Red dashed line = height, always at 90° to the base (not the sloping side!).',
  done:(d,st)=>st.rect&&st.split,notDone:()=>'Press “Show rectangle”, then “Split into 2 triangles” to see why we divide by 2.',
  ans:d=>d.b*d.h/2,hints:d=>['Draw a rectangle with the same base and height. How does the triangle compare with it?',`The rectangle is ${d.b} × ${d.h}. The triangle is exactly half of it.`],
  tip:(d,v)=>v===d.b*d.h?'That is the whole rectangle. The triangle is only HALF of it, so divide by 2!':'Use ½ × Base × Height. Height is the red dashed line, not the sloping side.',
  calc:d=>['Area = ½ × Base × Height',`= ½ × ${d.b} × ${d.h}`,`= ½ × ${d.b*d.h}`,`= <b>${f(d.b*d.h/2)} m²</b>`,'We halve because the triangle fills exactly half of the rectangle with the same base and height.'],
  why:d=>`Area = ½ × ${d.b} × ${d.h} = ${f(d.b*d.h/2)} m². The triangle plus the two orange pieces make the full rectangle, and the two orange pieces match the triangle, so it is HALF.`,
  lesson:{pd:{b:6,h:4,p:2},q:'Practice: a triangle has base 6 m and perpendicular height 4 m. What is its area (m²)?',
    steps:['This is a triangular flower bed. Area is the space inside it.','Base = 8 m (the bottom side). Height = 4 m, measured straight up at a right angle (90°) to the base.','The green region is the bed. Careful: the sloping sides are NOT the height!','Draw a rectangle of the same base and height. The triangle fills exactly half of it, so Area = ½ × Base × Height.','Worked example: ½ × 8 × 4 = 16 m². (The rectangle is 8 × 4 = 32 m².)']}};
DG.games=(DG.games||[]).concat([grid(0),grid(1),tri]);
})();
