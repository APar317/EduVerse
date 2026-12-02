window.DG=window.DG||{};
DG.G={
  rectArea:(l,b)=>l*b, squareArea:s=>s*s, triArea:(b,h)=>b*h/2,
  rectPerim:(l,b)=>2*(l+b), squarePerim:s=>4*s, triPerim:(a,b,c)=>a+b+c,
  validTri:(a,b,c)=>a>0&&b>0&&c>0&&a+b>c&&a+c>b&&b+c>a,
  fmt:n=>String(Math.round(n*100)/100),
  // Triangle: base A on the x-axis (P0→P1), side B = P1→P2, side C = P2→P0. y points DOWN (screen style).
  triPts(a,b,c){const x=(a*a+c*c-b*b)/(2*a),y=Math.sqrt(Math.max(0,c*c-x*x));return[[0,0],[a,0],[x,-y]]}
};
