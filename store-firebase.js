/* Speichert dein Training in der Firebase Realtime Database, damit Handy und PC dasselbe sehen.
   Pfade: users/<deine-uid>/settings, users/<deine-uid>/workouts/<id>, users/<deine-uid>/photos/<id> */
window.GymStore=(()=>{
  let db=null,uid=null,cb=null,refs=[];
  const r=p=>db.ref("users/"+uid+"/"+p);
  const ok=()=>cb.status("Gespeichert ✓"),bad=e=>cb.status("Speichern fehlgeschlagen ("+(e&&e.code||"Fehler")+")");
  /* Realtime Database speichert leere Listen nicht – hier wieder ergänzen */
  const fix=(id,w)=>{if(!w||typeof w!=="object")return null;const items=Array.isArray(w.items)?w.items:Object.values(w.items||{});
    return{...w,id,end:w.end||null,items:items.filter(Boolean).map(it=>({...it,sets:Array.isArray(it.sets)?it.sets:Object.values(it.sets||{})}))}};
  return{
    start(c){cb=c;
      if(!window.firebase||!window.FIREBASE_CONFIG||!FIREBASE_CONFIG.apiKey||FIREBASE_CONFIG.apiKey.startsWith("HIER")){
        cb.auth("none");cb.status("Firebase noch nicht eingerichtet – speichert nur auf diesem Gerät");return}
      firebase.initializeApp(FIREBASE_CONFIG);db=firebase.database();
      db.ref(".info/connected").on("value",s=>{if(uid)cb.status(s.val()?"Synchronisiert ✓":"Offline – wird später gespeichert")});
      firebase.auth().onAuthStateChanged(u=>{
        refs.forEach(x=>x.off());refs=[];
        if(!u){uid=null;cb.auth("out");cb.status("Nicht angemeldet");return}
        uid=u.uid;cb.auth("in");cb.status("Verbinde …");
        const st=r("settings"),wo=r("workouts"),ph=r("photos");refs=[st,wo,ph];
        st.on("value",s=>{if(s.exists())cb.s(s.val())});
        ph.on("value",s=>{const v=s.val()||{},p={};for(const k in v)if(v[k]&&typeof v[k].url==="string")p[k]=v[k].url;cb.p(p)});
        wo.on("value",s=>{const v=s.val()||{},w={};for(const k in v){const x=fix(k,v[k]);if(x)w[k]=x}cb.w(w);cb.status("Synchronisiert ✓")},
          e=>cb.status("Fehler beim Laden ("+(e&&e.code||"Regeln prüfen")+")"));
      });
    },
    saveW(w){if(uid)r("workouts/"+w.id).set(JSON.parse(JSON.stringify(w))).then(ok,bad)},
    delW(id){if(uid)r("workouts/"+id).remove().then(ok,bad)},
    saveS(s){if(uid)r("settings").set(s).then(ok,bad)},
    savePhoto(id,url){if(uid)(url?r("photos/"+id).set({url}):r("photos/"+id).remove()).then(ok,bad)},
    login(){return firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider())},
    logout(){firebase.auth().signOut()}
  };
})();
