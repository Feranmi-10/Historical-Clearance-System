import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, signOut } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import { getFirestore, doc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const cfg = window.firebaseConfig || {};
const appCfg = window.appConfig || {};
const app = initializeApp(cfg);
const auth = getAuth(app);
const db = getFirestore(app);

function toast(msg, type = '') {
  const node = document.createElement('div');
  node.className = `toast-item ${type}`;
  node.textContent = msg;
  $('#toast').appendChild(node);
  setTimeout(() => node.remove(), 4200);
}
function setLoading(button, isLoading, text = 'Please wait...') {
  if (!button) return;
  if (isLoading) { button.dataset.originalText = button.textContent; button.textContent = text; button.disabled = true; }
  else { button.textContent = button.dataset.originalText || button.textContent; button.disabled = false; }
}

$$('[data-toggle-password]').forEach(btn => btn.addEventListener('click', () => {
  const input = document.getElementById(btn.dataset.togglePassword);
  if (!input) return;
  const showing = input.type === 'text';
  input.type = showing ? 'password' : 'text';
  btn.textContent = showing ? 'Show' : 'Hide';
}));

$('#adminSignupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = e.submitter || e.target.querySelector('button[type="submit"]');
  const expected = appCfg.adminInviteCode || '';
  if (!expected || expected === 'CHANGE_THIS_ADMIN_CODE') return toast('Admin invite code is not configured.', 'error');
  if ($('#adminInviteCode').value !== expected) return toast('Invalid private invite code.', 'error');
  if ($('#adminPassword').value !== $('#adminConfirmPassword').value) return toast('Passwords do not match.', 'error');

  setLoading(btn, true, 'Creating admin...');
  try {
    const cred = await createUserWithEmailAndPassword(auth, $('#adminEmail').value.trim(), $('#adminPassword').value);
    await setDoc(doc(db, 'users', cred.user.uid), {
      name: $('#adminName').value.trim(),
      matric: $('#adminStaffId').value.trim(),
      email: $('#adminEmail').value.trim(),
      role: 'admin',
      adminDepartment: $('#adminDepartment').value,
      clearanceStatus: 'Cleared',
      createdAt: serverTimestamp()
    });
    try { await sendEmailVerification(cred.user); } catch (_) {}
    await signOut(auth);
    toast('Admin account created. You can now login from the admin login page.', 'success');
    e.target.reset();
  } catch (err) { toast(err.message, 'error'); }
  finally { setLoading(btn, false); }
});
