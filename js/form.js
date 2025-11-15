// form.js - validation + preview
const form = document.getElementById('demoForm');
const status = document.getElementById('status');
const preview = document.getElementById('preview');
const previewContent = document.getElementById('previewContent');

function showError(id,msg){ const el=document.getElementById('err-'+id); el.textContent=msg; el.style.display='block'; }
function hideError(id){ const el=document.getElementById('err-'+id); el.style.display='none'; }
function validEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

form.name.addEventListener('input', ()=> {
  const v = form.name.value.trim();
  if (v.length < 3) showError('name','Enter at least 3 characters');
  else hideError('name');
});
form.email.addEventListener('input', ()=> {
  const v = form.email.value.trim();
  if (!validEmail(v)) showError('email','Enter a valid email');
  else hideError('email');
});
form.topic.addEventListener('change', ()=> {
  if (!form.topic.value) showError('topic','Choose a topic');
  else hideError('topic');
});
form.message.addEventListener('input', ()=> {
  const v = form.message.value.trim();
  if (v.length < 10) showError('message','Message must be at least 10 characters');
  else hideError('message');
});

form.addEventListener('submit', (ev)=>{
  ev.preventDefault();
  let ok = true;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const topic = form.topic.value;
  const message = form.message.value.trim();

  if (name.length < 3){ showError('name','Enter at least 3 characters'); ok=false; } else hideError('name');
  if (!validEmail(email)){ showError('email','Enter a valid email'); ok=false; } else hideError('email');
  if (!topic){ showError('topic','Choose a topic'); ok=false; } else hideError('topic');
  if (message.length < 10){ showError('message','Message must be at least 10 characters'); ok=false; } else hideError('message');

  if (!ok) { status.textContent = 'Please fix the highlighted errors.'; return; }

  status.textContent = 'Form looks good — showing preview.';
  previewContent.innerHTML = `
    <p><strong>Name:</strong> ${escapeHTML(name)}</p>
    <p><strong>Email:</strong> ${escapeHTML(email)}</p>
    <p><strong>Topic:</strong> ${escapeHTML(topic)}</p>
    <p><strong>Message:</strong><br>${escapeHTML(message).replace(/\n/g,'<br>')}</p>
  `;
  preview.style.display = 'block';
  setTimeout(()=> { status.textContent = 'Submitted (demo). No data was sent to a server.'; }, 700);
});

document.getElementById('resetBtn').addEventListener('click', ()=>{
  form.reset();
  preview.style.display = 'none';
  status.textContent = '';
  ['name','email','topic','message'].forEach(hideError);
});

function escapeHTML(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
