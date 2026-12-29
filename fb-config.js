import{initializeApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
export*from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import{getFirestore}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
export const app=initializeApp({apiKey:"AIzaSyAb6i86egPz_k9QFzDo-CXaMtyMfKAwVME",authDomain:"jbc-narsingdi.firebaseapp.com",projectId:"jbc-narsingdi",storageBucket:"jbc-narsingdi.firebasestorage.app",messagingSenderId:"620656307934",appId:"1:620656307934:web:819b1807e2a9dcddf59c4f"});
export const db=getFirestore(app);
