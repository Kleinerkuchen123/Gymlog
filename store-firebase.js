/* Speichert dein Training in Firebase (Firestore), damit Handy und PC dasselbe sehen.
   Pfad: users/<deine-uid>/workouts/<id>  und  users/<deine-uid>  (Einstellungen) */
window.GymStore=(()=>{
  let fs=null,uid=null,cb=null,unsub=[];
  const user=()=>fs.collection("users").doc(uid);
  const ok=()=>cb.status("Gespeichert ✓"),bad=e=>cb.status("Speichern fehlgeschlagen ("+(e&&e.code||"Fehler")+")");
  return{
    start(c){cb=c;
      if(!window.firebase||!window.FIREBASE_CONFIG||!FIREBASE_CONFIG.apiKey||FIREBASE_CONFIG.apiKey.startsWith("HIER")){
        cb.auth("none");cb.status("Firebase noch nicht eingerichtet – speichert nur auf diesem Gerät");return}
      firebase.initializeApp(FIREBASE_CONFIG);fs=firebase.firestore();
      firebase.auth().onAuthStateChanged(u=>{
        unsub.forEach(f=>f());unsub=[];
        if(!u){uid=null;cb.auth("out");cb.status("Nicht angemeldet");return}
        uid=u.uid;cb.auth("in");cb.status("Verbinde …");
        unsub.push(user().onSnapshot(s=>{if(s.exists)cb.s(s.data())},()=>{}));
        unsub.push(user().collection("photos").onSnapshot(s=>{const p={};s.docs.forEach(d=>{const v=d.data();if(v&&typeof v.url==="string")p[d.id]=v.url});cb.p(p)},()=>{}));
        unsub.push(user().collection("workouts").onSnapshot({includeMetadataChanges:true},s=>{
          cb.status(s.metadata.hasPendingWrites?"Speichert …":s.metadata.fromCache?"Offline – wird später gespeichert":"Synchronisiert ✓");
          const w={};s.docs.forEach(d=>{const v=d.data();if(v&&Array.isArray(v.items))w[d.id]={...v,id:d.id}});cb.w(w);
        },e=>cb.status("Fehler beim Laden ("+e.code+")")));
      });
    },
    saveW(w){if(uid)user().collection("workouts").doc(w.id).set(w).then(ok,bad)},
    delW(id){if(uid)user().collection("workouts").doc(id).delete().then(ok,bad)},
    savePhoto(id,url){if(!uid)return;const r=user().collection("photos").doc(id);(url?r.set({url}):r.delete()).then(ok,bad)},
    saveS(s){if(uid)user().set(s).then(ok,bad)},
    login(){return firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider())},
    logout(){firebase.auth().signOut()}
  };
})();
