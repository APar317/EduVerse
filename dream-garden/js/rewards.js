DG.rewards={
  list:[['rect','Rectangle Expert','🟩',d=>d.ra&&d.rp],['sq','Square Master','🟦',d=>d.sa&&d.sp],
    ['tri','Triangle Explorer','🔺',d=>d.ta&&d.tp],['area','Area Champion','🏆',d=>d.ra&&d.sa&&d.ta],
    ['per','Perimeter Champion','🥇',d=>d.rp&&d.sp&&d.tp],['arch','Dream Garden Architect','🏡',d=>d.mF]],
  level(){return 1+Math.floor(DG.store.s.pts/60)},
  award(id,stars,pts){const s=DG.store.s,fresh=!s.done[id];s.done[id]=1;s.best[id]=Math.max(s.best[id]||0,stars);
    if(fresh){s.pts+=pts;s.stars+=stars;s.coins+=stars*5+5}
    const nb=[];this.list.forEach(b=>{if(!s.badges.includes(b[0])&&b[3](s.done)){s.badges.push(b[0]);nb.push(b)}});
    DG.store.save();return{fresh,nb}},
  sound(k){if(!DG.store.s.sound)return;try{const A=this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)();
    ({ok:[660],bad:[200],win:[523,659,784,1047]}[k]||[440]).forEach((f,i)=>{const o=A.createOscillator(),g=A.createGain(),t=A.currentTime+i*.12;
      o.type='triangle';o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+.15)})}catch(e){}}
};
