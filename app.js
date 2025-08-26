// App JS: carrega specs, busca, e gerencia histórico em localStorage
const SPEC_URL = 'data/specs.json';
const SPEC_LIST = document.getElementById('spec-list');
const SEARCH = document.getElementById('search');
const HISTORY_LIST = document.getElementById('history-list');

async function loadSpecs(){
  try{
    const res = await fetch(SPEC_URL);
    const data = await res.json();
    window.SPECS = data;
    renderSpecList(data);
  }catch(e){
    SPEC_LIST.innerHTML = '<p>Não foi possível carregar specs. Se estiver abrindo localmente, rode um servidor HTTP.</p>';
    console.error(e);
  }
}

function renderSpecList(data){
  SPEC_LIST.innerHTML = '';
  data.forEach(item=>{
    const el = document.createElement('div');
    el.className = 'spec-item';
    el.innerHTML = `<h3>${item.title}</h3><div>${item.content}</div>`;
    SPEC_LIST.appendChild(el);
  });
}

SEARCH.addEventListener('input', ()=> {
  const q = SEARCH.value.trim().toLowerCase();
  const filtered = window.SPECS.filter(s=> (s.title+s.content).toLowerCase().includes(q));
  renderSpecList(filtered);
});

// ---------- Histórico (localStorage) ----------
const KEY = 'nc750x_maintenance_history';

function loadHistory(){
  const raw = localStorage.getItem(KEY);
  if(!raw) return [];
  try { return JSON.parse(raw); } catch(e){ return []; }
}

function saveHistory(arr){
  localStorage.setItem(KEY, JSON.stringify(arr));
  renderHistory();
}

function renderHistory(){
  const items = loadHistory();
  if(items.length===0){
    HISTORY_LIST.innerHTML = '<p>Nenhum registro.</p>'; return;
  }
  HISTORY_LIST.innerHTML = '';
  items.forEach((m, idx)=>{
    const d = document.createElement('div');
    d.className='spec-item';
    d.innerHTML = `<strong>${m.date} — ${m.km} km</strong><div>${m.desc}</div><div>R$ ${m.cost || '0.00'}</div>
      <div style="margin-top:8px"><button data-idx="${idx}" class="del">Remover</button></div>`;
    HISTORY_LIST.appendChild(d);
  });
  HISTORY_LIST.querySelectorAll('.del').forEach(b=>{
    b.addEventListener('click', e=>{
      const i = Number(e.target.dataset.idx);
      const arr = loadHistory(); arr.splice(i,1); saveHistory(arr);
    });
  });
}

// Form handling
document.getElementById('form-maint').addEventListener('submit', e=>{
  e.preventDefault();
  const date = document.getElementById('m-date').value;
  const km = document.getElementById('m-km').value;
  const desc = document.getElementById('m-desc').value;
  const cost = document.getElementById('m-cost').value;
  const arr = loadHistory();
  arr.unshift({date,km,desc,cost});
  saveHistory(arr);
  e.target.reset();
});

// Export / Import / Clear
document.getElementById('export-json').addEventListener('click', ()=>{
  const data = loadHistory();
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'nc750x_history_export.json'; a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('import-file').addEventListener('change', async (e)=>{
  const f = e.target.files[0];
  if(!f) return;
  const txt = await f.text();
  try{
    const parsed = JSON.parse(txt);
    if(!Array.isArray(parsed)) throw new Error('Formato inválido');
    localStorage.setItem(KEY, JSON.stringify(parsed));
    renderHistory();
    alert('Importado com sucesso.');
  }catch(err){
    alert('Erro ao importar: '+err.message);
  }
});

document.getElementById('clear-history').addEventListener('click', ()=>{
  if(confirm('Limpar todo o histórico?')){ localStorage.removeItem(KEY); renderHistory(); }
});

window.addEventListener('load', ()=>{
  loadSpecs();
  renderHistory();
});
