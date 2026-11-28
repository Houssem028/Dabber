/* Dabber shared app foundation */
(() => {
  const cfg = window.DABBER_FIREBASE_CONFIG || {};
  const ready = cfg.apiKey && !String(cfg.apiKey).startsWith("YOUR_") &&
    cfg.projectId && !String(cfg.projectId).startsWith("YOUR_");
  window.Dabber = {
    ready,
    auth: null,
    db: null,
    user: null,
    init() {
      if (!ready || !window.firebase) return false;
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      this.auth = firebase.auth();
      this.db = firebase.firestore();
      this.auth.onAuthStateChanged(user => {
        this.user = user || null;
        document.dispatchEvent(new CustomEvent("dabber-auth", { detail: this.user }));
      });
      return true;
    },
    async signIn(email, password) { return this.auth.signInWithEmailAndPassword(email, password); },
    async signUp(email, password) { return this.auth.createUserWithEmailAndPassword(email, password); },
    async signOut() { return this.auth.signOut(); },
    async publish(data) {
      if (!this.user) throw new Error("AUTH_REQUIRED");
      return this.db.collection("listings").add({
        ...data, ownerId: this.user.uid, ownerEmail: this.user.email || "",
        createdAt: firebase.firestore.FieldValue.serverTimestamp(), status: "published"
      });
    },
    watchListings(callback) {
      return this.db.collection("listings").orderBy("createdAt", "desc").limit(100)
        .onSnapshot(snapshot => callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).filter(item => item.status === "published")));
    }
  };
  window.Dabber.init();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();
