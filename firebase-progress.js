import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, runTransaction, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const app = initializeApp({apiKey:'AIzaSyAYu4teVOnU2Hzg_ImPRGxMIiCu7gMOwQg',authDomain:'maxbye-b0852.firebaseapp.com',projectId:'maxbye-b0852',storageBucket:'maxbye-b0852.firebasestorage.app',messagingSenderId:'57012876259',appId:'1:57012876259:web:c028eede6f0ddaa015a6d6'});
const auth = getAuth(app);
const db = getFirestore(app);
const target = doc(db, 'japanese', 'japan');
const queue = window.JapaneseCloud;
const bar = document.querySelector('#cloud-status');
const status = document.querySelector('#cloud-status-text');
const login = document.querySelector('#cloud-sign-in');
const retry = document.querySelector('#cloud-retry');
const logout = document.querySelector('#cloud-sign-out');
let owner = false, saving = false, error = '';
bar.hidden = false;
login.disabled = false;
function render() {
  const count = queue.pending().length;
  login.hidden = owner;
  logout.hidden = !auth.currentUser;
  retry.hidden = !owner || !error;
  retry.disabled = saving;
  status.textContent = error || (saving ? 'Saving correct answers…' : owner
    ? count ? count + ' answer updates waiting to sync.' : 'Correct answers sync to Firebase.'
    : 'Sign in to save correct answers across devices.' + (count ? ' ' + count + ' answer updates waiting.' : ''));
  if (queue.storageError) status.textContent += ' Browser storage is unavailable — keep this page open until saved.';
}
async function flush() {
  if (saving || !owner || !navigator.onLine) { render(); return; }
  saving = true; error = ''; render();
  try {
    for (const record of queue.pending()) {
      if (!owner) break;
      await runTransaction(db, async transaction => {
        const snapshot = await transaction.get(target);
        const current = snapshot.data()?.correctAnswers?.[record.category]?.[record.id];
        // A delayed device must not replace a newer result. A correction belongs to its attempt.
        if (current && current.updatedAt > record.updatedAt) return;
        if (!record.correct && current?.attemptId !== record.attemptId) return;
        transaction.set(target, {
          correctAnswers: { [record.category]: { [record.id]: record } },
          updatedAt: serverTimestamp(),
        }, { merge: true });
      });
      queue.acknowledge(record);
    }
  } catch (failure) {
    error = 'Could not save to Firebase (' + failure.code + '). Your answers are queued; retry when connected and signed in.';
  } finally {
    saving = false; render();
  }
  // Include answers entered while an earlier write was in flight.
  if (!error && owner && queue.pending().length) void flush();
}
login.onclick = () => signInWithPopup(auth, new GoogleAuthProvider()).catch(failure => {
  error = failure.code === 'auth/unauthorized-domain'
    ? 'Sign-in needs this site’s domain added to Firebase Authentication’s authorized domains.'
    : 'Could not sign in: ' + failure.message;
  render();
});
logout.onclick = () => signOut(auth).catch(failure => { error = failure.message; render(); });
retry.onclick = flush;
onAuthStateChanged(auth, user => {
  owner = Boolean(user && user.email?.toLowerCase() === 'maxbye@gmail.com');
  error = user && !owner ? 'Use your owner Google account to save correct answers.' : '';
  render();
  if (owner) void flush();
});
window.addEventListener('japanese:cloud-answers', () => { render(); if (!saving) void flush(); });
window.addEventListener('online', flush);
window.setInterval(() => { if (queue.pending().length) void flush(); }, 30000);
render();
