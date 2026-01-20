function qs(sel, ctx){ return (ctx||document).querySelector(sel); }
function qsa(sel, ctx){ return Array.from((ctx||document).querySelectorAll(sel)); }




function qs(sel, ctx){ return (ctx||document).querySelector(sel); }
function qsa(sel, ctx){ return Array.from((ctx||document).querySelectorAll(sel)); }

function fetchAppointments() {
  fetch('https://klinik-backend-production-0d48.up.railway.app/api/appointments')
    .then(res => res.json())
    .then(data => render(data));
}

function render(appts) {
  const listEl = qs('#list');
  const emptyEl = qs('#empty');
  listEl.innerHTML = '';
  if(!appts || appts.length===0){ emptyEl.style.display='block'; return }
  emptyEl.style.display='none';
  appts.forEach(a=>{
    const wrap = document.createElement('div'); wrap.className='appt';
    const left = document.createElement('div');
    left.innerHTML = `<div><strong>${escapeHtml(a.name)}</strong> — <span class="meta">${escapeHtml(a.phone)}</span></div>
      <div class="meta">Tanggal: ${a.date||'-'} • Dibuat: ${a.created}</div>
      <div class="meta">Status: ${a.status||'pending'}</div>`;
    wrap.appendChild(left);
    listEl.appendChild(wrap);
  });
}

function escapeHtml(s){ if(!s) return ''; return s.replace(/[&<>"']/g, function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c]}) }

document.addEventListener('DOMContentLoaded', function(){ fetchAppointments(); });
