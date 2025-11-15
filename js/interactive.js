// interactive.js - gallery + filters + lightbox
const items = [
  {id:1,title:'Mountain View',cat:'nature',img:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop'},
  {id:2,title:'Forest Path',cat:'nature',img:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop&crop=entropy&cs=tinysrgb'},
  {id:3,title:'Modern Workspace',cat:'workspace',img:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop'},
  {id:4,title:'Laptop & Code',cat:'code',img:'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop'},
  {id:5,title:'Desk Setup',cat:'workspace',img:'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop'},
  {id:6,title:'Night Code',cat:'code',img:'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1200&auto=format&fit=crop'}
];

const gallery = document.getElementById('gallery');
const q = document.getElementById('q');
const qClear = document.getElementById('qClear');

function render(list) {
  gallery.innerHTML = '';
  if (!list.length) { gallery.innerHTML = '<p>No images found.</p>'; return; }
  list.forEach(it => {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <img src="${it.img}" alt="${it.title}" data-id="${it.id}" />
      <div class="meta"><h4>${it.title}</h4><p>${it.cat}</p></div>
    `;
    gallery.appendChild(el);
  });
}

render(items);

// filters
document.querySelectorAll('.controls .btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.controls .btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.getAttribute('data-filter');
    const term = q ? q.value.trim().toLowerCase() : '';
    let out = items.filter(i=> f==='all' ? true : i.cat===f);
    if (term) out = out.filter(i => i.title.toLowerCase().includes(term) || i.cat.toLowerCase().includes(term));
    render(out);
  });
});

// search
if (q) {
  q.addEventListener('input', ()=>{
    const term = q.value.trim().toLowerCase();
    const activeBtn = document.querySelector('.controls .btn.active');
    const active = activeBtn ? activeBtn.dataset.filter : 'all';
    let out = items.filter(i=> active==='all' ? true : i.cat===active);
    if (term) out = out.filter(i => i.title.toLowerCase().includes(term) || i.cat.toLowerCase().includes(term));
    render(out);
  });
}
if (qClear) qClear.addEventListener('click', ()=>{ if(q){ q.value=''; q.dispatchEvent(new Event('input')); } });

// lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');

gallery.addEventListener('click', (e)=>{
  const img = e.target.closest('img');
  if (!img) return;
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
});

if (lbClose) lbClose.addEventListener('click', closeLB);
if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLB(); });
document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeLB(); });

function closeLB() {
  if (lightbox) lightbox.classList.remove('open');
  document.body.style.overflow = '';
  if (lbImg) lbImg.src = '';
}
