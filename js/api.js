// api.js - fetch posts + search + pagination (uses jsonplaceholder)
const API = 'https://jsonplaceholder.typicode.com/posts';
const postsEl = document.getElementById('posts');
const status = document.getElementById('status');
const q = document.getElementById('searchQ');
const pager = document.getElementById('pager');
const refresh = document.getElementById('refresh');

let data = [];
let perPage = 6;
let page = 1;
let filtered = [];

async function load() {
  status.textContent = 'Loading posts…';
  postsEl.innerHTML = '';
  pager.innerHTML = '';
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error('Network error');
    data = await res.json();
    filtered = data;
    status.textContent = '';
    render();
  } catch (e) {
    status.textContent = 'Failed to load posts. ' + e.message;
  }
}

function render() {
  postsEl.innerHTML = '';
  const start = (page-1)*perPage;
  const pageItems = filtered.slice(start, start + perPage);
  if (!pageItems.length) {
    postsEl.innerHTML = '<p>No posts found.</p>';
  } else {
    pageItems.forEach(p=>{
      const el = document.createElement('article');
      el.className = 'post';
      el.innerHTML = `<div class="meta">Post #${p.id} — User ${p.userId}</div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.body)}</p>`;
      postsEl.appendChild(el);
    });
  }
  renderPager();
}

function renderPager(){
  pager.innerHTML = '';
  const total = Math.ceil(filtered.length / perPage);
  if (total <= 1) return;
  const prev = document.createElement('button');
  prev.className = 'btn';
  prev.textContent = 'Previous';
  prev.disabled = page === 1;
  prev.addEventListener('click', ()=>{ page = Math.max(1, page-1); render(); });
  const next = document.createElement('button');
  next.className = 'btn';
  next.textContent = 'Next';
  next.disabled = page === total;
  next.addEventListener('click', ()=>{ page = Math.min(total, page+1); render(); });

  pager.appendChild(prev);
  for (let i=1;i<=total;i++){
    const b = document.createElement('button');
    b.className = 'btn' + (i===page?' primary':'');
    b.textContent = i;
    b.addEventListener('click', ()=>{ page=i; render(); });
    pager.appendChild(b);
  }
  pager.appendChild(next);
}

q.addEventListener('input', ()=>{
  const term = q.value.trim().toLowerCase();
  page = 1;
  filtered = data.filter(d => d.title.toLowerCase().includes(term) || d.body.toLowerCase().includes(term));
  render();
});

refresh.addEventListener('click', ()=>load());

function escapeHTML(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

load();
