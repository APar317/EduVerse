DG.store={key:'dreamGarden.v1',s:null,
  def(){return{pts:0,stars:0,coins:0,done:{},best:{},badges:[],sound:true,teacher:false,name:'',garden:null}},
  load(){try{this.s=Object.assign(this.def(),JSON.parse(localStorage.getItem(this.key)||'{}'))}catch(e){this.s=this.def()}return this.s},
  save(){try{localStorage.setItem(this.key,JSON.stringify(this.s))}catch(e){}},
  reset(){this.s=this.def();this.save()}};
