(()=>{
const cfg=window.OPENMED_FIREBASE, box=document.getElementById('acct');
if(!cfg||!cfg.apiKey||!box)return;
const V='10.12.2', base='https://www.gstatic.com/firebasejs/'+V+'/';
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const css=document.createElement('style');css.textContent=`
#acct{flex:none;margin-left:6px;position:relative}
.signin{background:var(--ink);color:var(--bg);border-color:var(--ink);font-weight:500;min-height:40px;padding:0 14px;white-space:nowrap}
.av{width:38px;height:38px;min-height:38px;border-radius:50%;padding:0;overflow:hidden;display:grid;place-items:center;font-weight:500;background:var(--red);color:#fff;border:2px solid var(--line)}
.av img{width:100%;height:100%;object-fit:cover}
.menu{overscroll-behavior:contain;position:fixed;top:64px;right:max(5vw,16px);z-index:30;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:14px;min-width:240px;box-shadow:0 18px 40px -18px rgba(0,0,0,.5)}
.menu b{display:block}.menu small{display:block;color:var(--mut);margin-bottom:12px;overflow-wrap:anywhere}.menu button{width:100%}
#authm{position:fixed;inset:0;overscroll-behavior:contain;z-index:40;background:rgba(10,12,15,.6);display:grid;place-items:center;padding:16px}#authm[hidden]{display:none}
.ab{background:var(--bg);border-radius:20px;padding:24px;width:min(420px,100%);max-height:92vh;overflow:auto;border:1px solid var(--line)}
.ab h2{margin:0 0 4px}.ab p{margin:0 0 16px}
.ab input{width:100%;font:16px Inter,sans-serif;padding:12px 14px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);margin:6px 0;min-height:46px}
.ab .g{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;background:#fff;color:#1f1f1f;border-color:#dadce0;font-weight:500}
.ab .or{display:flex;align-items:center;gap:10px;color:var(--mut);font-size:13px;margin:14px 0 6px}.ab .or:before,.ab .or:after{content:"";flex:1;height:1px;background:var(--line)}
.ab .pri{width:100%;margin-top:8px}.ab .lnk{background:none;border:0;color:var(--blue);padding:0;min-height:36px;text-decoration:underline}
.ab .fl{display:block;font-size:13px;font-weight:500;margin:10px 0 0}.ab .err{color:var(--red);font-size:14px;min-height:20px;margin:6px 0 0}.ab .ok{color:var(--ok)}
.ab .row2{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}`;
document.head.appendChild(css);

const m=document.createElement('div');m.id='authm';m.hidden=true;document.body.appendChild(m);
let mode='in',auth,db,user=null,timer=null,ready=false;
const G='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const nice=e=>({'auth/invalid-email':'That email doesn\'t look right.','auth/missing-password':'Enter a password.','auth/weak-password':'Use at least 6 characters.','auth/email-already-in-use':'That email already has an account — sign in instead.','auth/invalid-credential':'Wrong email or password.','auth/wrong-password':'Wrong email or password.','auth/user-not-found':'No account with that email.','auth/too-many-requests':'Too many tries — wait a minute and try again.','auth/popup-closed-by-user':'Google sign-in was closed.','auth/network-request-failed':'No connection — check your internet.','auth/unauthorized-domain':'This website isn\'t allowed in Firebase yet (add it under Authorized domains).'}[e&&e.code]||'Something went wrong. Try again.');

function form(){m.innerHTML=`<div class="ab" role="dialog" aria-modal="true" aria-labelledby="aht">
<h2 id="aht">${mode==='up'?'Create your account':mode==='reset'?'Reset password':'Sign in to OpenMed'}</h2>
<p class="mut small">${mode==='reset'?'We\'ll email you a link to set a new password.':'Your progress syncs across all your devices.'}</p>
${mode==='reset'?'':`<button class="g" data-a="google">${G}Continue with Google</button><div class="or">or with email</div>`}
<form id="af" novalidate>${mode==='up'?'<label class="fl" for="an">Your name</label><input id="an" name="name" placeholder="e.g. Sara Ahmed…" autocomplete="name" maxlength="40">':''}
<label class="fl" for="ae">Email</label><input id="ae" name="email" type="email" placeholder="name@example.com…" autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off">
${mode==='reset'?'':`<label class="fl" for="ap">Password</label><input id="ap" name="password" type="password" placeholder="${mode==='up'?'At least 6 characters…':'Your password…'}" autocomplete="${mode==='up'?'new-password':'current-password'}">`}
<button class="pri" type="submit">${mode==='up'?'Create account':mode==='reset'?'Send reset link':'Sign in'}</button></form>
<p class="err" id="aerr" aria-live="polite"></p>
<div class="row2">${mode==='in'?'<button class="lnk" data-a="up">Create an account</button><button class="lnk" data-a="reset">Forgot password?</button>':'<button class="lnk" data-a="in">Back to sign in</button>'}<button class="lnk" data-a="close">Close</button></div></div>`;
m.querySelector('#af').addEventListener('submit',submit)}
const err=(t,ok)=>{const e=m.querySelector('#aerr');e.textContent=t;e.classList.toggle('ok',!!ok)};
function open(md){mode=md||'in';form();m.hidden=false;if(matchMedia('(pointer:fine)').matches)setTimeout(()=>{const f=m.querySelector('input');f&&f.focus()},50)}
const close=()=>{m.hidden=true};
async function submit(e){e.preventDefault();const em=m.querySelector('#ae').value.trim(),pw=(m.querySelector('#ap')||{}).value||'';const btn=m.querySelector('#af .pri'),lbl=btn.textContent;btn.disabled=true;btn.textContent=mode==='up'?'Creating account…':mode==='reset'?'Sending…':'Signing in…';err('');
try{if(mode==='reset'){await auth.sendPasswordResetEmail(em);err('Check your inbox for the reset link.',true)}
else if(mode==='up'){const nm=(m.querySelector('#an').value||'').trim();if(!nm){err('Enter your name.');btn.disabled=false;return}
const c=await auth.createUserWithEmailAndPassword(em,pw);await c.user.updateProfile({displayName:nm});c.user.sendEmailVerification().catch(()=>{});paint(c.user);OM.setUser({name:nm,photo:''});push();close()}
else{await auth.signInWithEmailAndPassword(em,pw);close()}}catch(x){err(nice(x));const f=m.querySelector(x.code&&/password/.test(x.code)?'#ap':'#ae');f&&f.focus()}btn.disabled=false;btn.textContent=lbl}
async function google(){err('');const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
try{await auth.signInWithPopup(p);close()}catch(x){if(x.code==='auth/popup-blocked'){auth.signInWithRedirect(p)}else err(nice(x))}}
m.addEventListener('click',e=>{if(e.target===m)return close();const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
if(a==='google')google();else if(a==='close')close();else{mode=a;form()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();const mn=document.querySelector('.menu');mn&&mn.remove()}});

const nm=u=>u.displayName||(u.email||'').split('@')[0]||'Student';
function paint(u){if(!u){box.innerHTML='<button class="signin">Sign in</button>';box.firstChild.onclick=()=>open('in');return}
const n=nm(u);box.innerHTML=`<button class="av" aria-label="Account: ${esc(n)}">${u.photoURL?`<img src="${esc(u.photoURL)}" alt="" width="38" height="38" referrerpolicy="no-referrer">`:esc(n[0].toUpperCase())}</button>`;
box.firstChild.onclick=ev=>{ev.stopPropagation();const old=document.querySelector('.menu');if(old)return old.remove();
const d=document.createElement('div');d.className='menu';d.innerHTML=`<b></b><small></small><button class="pri">Sign out</button>`;d.querySelector('b').textContent=n;d.querySelector('small').textContent=u.email||'';
d.querySelector('button').onclick=async()=>{d.remove();await auth.signOut();OM.set({})};document.body.appendChild(d)};}
document.addEventListener('click',e=>{const mn=document.querySelector('.menu');if(mn&&!mn.contains(e.target))mn.remove()});

const merge=(a,b)=>{if(!b)return a;const o={v:2,done:Object.assign({},b.done,a.done),quiz:Object.assign({},b.quiz,a.quiz),cards:Object.assign({},b.cards),cases:Object.assign({},b.cases,a.cases),sims:Object.assign({},b.sims,a.sims),ecg:Object.assign({},b.ecg,a.ecg),osce:Object.assign({},b.osce,a.osce),vp:Object.assign({},b.vp,a.vp),lb:a.lb===undefined?b.lb:a.lb,days:Object.assign({},b.days),goal:a.goal||b.goal};for(const k in a.days||{})o.days[k]=Math.max(a.days[k],o.days[k]||0);
for(const k in a.cards||{}){const x=a.cards[k],y=o.cards[k];if(!y||x.box>y.box||(x.box===y.box&&x.due>y.due))o.cards[k]=x}return o};
const lbDoc=()=>db.collection('leaderboard').doc(String(OM.weekKey())).collection('users').doc(user.uid);
const push=()=>{if(!user||!ready)return;clearTimeout(timer);timer=setTimeout(()=>{const S=OM.get();db.collection('users').doc(user.uid).set({name:nm(user),progress:S,updated:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(()=>{});
if(S.lb)lbDoc().set({name:nm(user).slice(0,60),photo:(user.photoURL||'').slice(0,500),pts:Math.min(2000,Math.round(OM.weekPts()))}).catch(()=>{})},1500)};
OM.lb={signedIn:()=>!!user,uid:()=>user&&user.uid,signIn:()=>open('in'),
 top:async()=>{if(!db||!user)return null;const q=await db.collection('leaderboard').doc(String(OM.weekKey())).collection('users').orderBy('pts','desc').limit(25).get();return q.docs.map(d=>Object.assign({id:d.id},d.data()))},
 leave:async()=>{if(db&&user)await lbDoc().delete().catch(()=>{})},
 push:()=>push()};

paint(null);
(async()=>{try{await load(base+'firebase-app-compat.js');await load(base+'firebase-auth-compat.js');await load(base+'firebase-firestore-compat.js')}catch(e){box.innerHTML='';return}
firebase.initializeApp(cfg);auth=firebase.auth();db=firebase.firestore();
auth.getRedirectResult().catch(()=>{});
OM.onSave(push);
auth.onAuthStateChanged(async u=>{user=u;ready=false;paint(u);OM.setUser(u?{name:nm(u),photo:u.photoURL||''}:null);if(!u)return;
try{const snap=await db.collection('users').doc(u.uid).get();const cloud=snap.exists?snap.data().progress:null;OM.set(merge(OM.get(),cloud));ready=true;push()}catch(e){ready=true}});
})();
})();
