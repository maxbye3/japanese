import { getApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, runTransaction, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const app = getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const target = doc(db, 'japanese', 'japan');
const queue = window.JapaneseCloud;
let owner = false, saving = false, error = '';
function render() { if (error) window.PracticeSync?.fail(error); }
async function flush() {
  if (saving || !owner || !navigator.onLine) { render(); return; }
  saving = true; error = ''; render();
  try {
    for (const record of queue.pending()) {
      if (!owner) break;
      await runTransaction(db, async transaction => {
        const snapshot = await transaction.get(target);
        const current = snapshot.data()?.correctAnswers?.[record.category]?.[record.id];
        if (current?.revision === record.revision) return;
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
onAuthStateChanged(auth, user => {
  owner = Boolean(user && user.emailVerified && user.email?.toLowerCase() === 'maxbye@gmail.com');
  error = user && !owner ? 'Use your owner Google account to save correct answers.' : '';
  render();
  if (owner) void flush();
});
window.addEventListener('japanese:cloud-answers', () => { render(); if (!saving) void flush(); });
window.addEventListener('online', flush);
// Retry on reconnect, sign-in, or the next answer; never poll a failing write.
render();
