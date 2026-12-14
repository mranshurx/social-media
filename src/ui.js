export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const page = (title, body, opts = {}) => `<!doctype html><html><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#08090c;--panel:#101218;--panel2:#151821;--line:#22262f;--line2:#2e333e;
--txt:#e9ecf1;--mut:#8b93a3;--acc:#5b8cff;--acc2:#8f6bff;--ok:#2fd18b;--warn:#ffb340;--bad:#ff5c5c}
body{background:var(--bg);color:var(--txt);font:14px/1.55 Inter,-apple-system,Segoe UI,sans-serif;
min-height:100vh;-webkit-font-smoothing:antialiased}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;
background:radial-gradient(900px 500px at 12% -10%,rgba(91,140,255,.16),transparent 60%),
radial-gradient(700px 420px at 88% 0%,rgba(143,107,255,.14),transparent 60%)}
a{color:var(--acc);text-decoration:none}
.mono{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-size:12px}
.wrap{position:relative;z-index:1;max-width:1240px;margin:0 auto;padding:0 22px 80px}
header.top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:16px;
padding:14px 22px;background:rgba(8,9,12,.82);backdrop-filter:blur(14px);
border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;letter-spacing:-.4px;font-size:16px}
.dot{width:26px;height:26px;border-radius:8px;background:linear-gradient(135deg,var(--acc),var(--acc2));
box-shadow:0 0 22px rgba(91,140,255,.5)}
header.top nav{margin-left:auto;display:flex;gap:6px;align-items:center}
header.top nav a{padding:7px 12px;border-radius:8px;color:var(--mut);font-size:13px;font-weight:500}
header.top nav a:hover{background:var(--panel2);color:var(--txt)}
h1{font-size:26px;letter-spacing:-.7px;font-weight:800;margin:30px 0 4px}
h2{font-size:17px;letter-spacing:-.3px;margin:0 0 12px}
p.lead{color:var(--mut);margin-bottom:22px;font-size:13.5px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:26px}
.tile{background:linear-gradient(180deg,var(--panel2),var(--panel));border:1px solid var(--line);
border-radius:14px;padding:16px 18px}
.tile .k{font-size:11px;text-transform:uppercase;letter-spacing:1.1px;color:var(--mut);font-weight:600}
.tile .v{font-size:28px;font-weight:800;letter-spacing:-1px;margin-top:6px;
background:linear-gradient(135deg,#fff,#9fb4e0);-webkit-background-clip:text;background-clip:text;color:transparent}
.card{background:linear-gradient(180deg,var(--panel2),var(--panel));border:1px solid var(--line);
border-radius:14px;padding:18px;margin-bottom:14px}
.card.soft{background:var(--panel)}
label.f{display:block;font-size:11px;text-transform:uppercase;letter-spacing:1px;
color:var(--mut);font-weight:600;margin-bottom:6px}
input,select,textarea,button{font:inherit;color:var(--txt)}
input,select,textarea{background:#0b0d12;border:1px solid var(--line2);border-radius:9px;
padding:10px 12px;width:100%;outline:none;transition:border .15s,box-shadow .15s}
input:focus,select:focus,textarea:focus{border-color:var(--acc);box-shadow:0 0 0 3px rgba(91,140,255,.16)}
button{cursor:pointer;border:1px solid var(--line2);background:var(--panel2);border-radius:9px;
padding:9px 14px;font-weight:600;font-size:13px;transition:.15s}
button:hover{border-color:#3b4453}
button.go{background:linear-gradient(135deg,var(--acc),var(--acc2));border:0;color:#fff;
box-shadow:0 6px 18px rgba(91,140,255,.3)}
button.go:hover{filter:brightness(1.08)}
button.ghost{background:transparent}
button.danger:hover{border-color:var(--bad);color:var(--bad)}
.grid{display:grid;gap:12px}
.g3{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
table{width:100%;border-collapse:collapse;font-size:13.5px}
th{font-size:10.5px;text-transform:uppercase;letter-spacing:1.1px;color:var(--mut);
text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);font-weight:700}
td{padding:12px;border-bottom:1px solid var(--line);vertical-align:middle}
tr:hover td{background:rgba(255,255,255,.018)}
.pill{display:inline-flex;align-items:center;gap:5px;background:var(--panel2);
border:1px solid var(--line2);padding:2px 9px;border-radius:99px;font-size:11px;
font-weight:600;color:var(--mut)}
.pill.on{color:var(--ok);border-color:rgba(47,209,139,.4);background:rgba(47,209,139,.09)}
.pill.off{color:var(--warn);border-color:rgba(255,179,64,.35);background:rgba(255,179,64,.08)}
.tag{font-family:"JetBrains Mono",monospace;font-size:11.5px;background:#0b0d12;
border:1px solid var(--line2);border-radius:6px;padding:1px 7px;color:#c9d4e8}
.shot{width:100%;max-width:230px;border-radius:10px;border:1px solid var(--line2);display:block;margin-top:10px}
.muted{color:var(--mut);font-size:12px}
.kv{display:grid;grid-template-columns:120px 1fr;gap:6px 14px;font-size:12.5px}
.kv dt{color:var(--mut)}
.kv dd{word-break:break-word}
.empty{text-align:center;padding:52px 20px;color:var(--mut)}
.login{min-height:100vh;display:grid;place-items:center;padding:20px}
.login form{width:340px;background:linear-gradient(180deg,var(--panel2),var(--panel));
border:1px solid var(--line);border-radius:16px;padding:28px;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.err{background:rgba(255,92,92,.1);border:1px solid rgba(255,92,92,.35);color:#ff9b9b;
font-size:12.5px;padding:9px 11px;border-radius:8px;margin-bottom:12px}
.toast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,20px);z-index:99;
background:#1b2030;border:1px solid var(--line2);padding:10px 18px;border-radius:10px;
font-size:13px;opacity:0;transition:.22s;pointer-events:none}
.toast.show{opacity:1;transform:translate(-50%,0)}
.search{max-width:320px}
@media(max-width:640px){.kv{grid-template-columns:1fr}h1{font-size:22px}}
</style></head><body>
<header class="top"><div class="brand"><span class="dot"></span>PhishLab</div>
<nav>${opts.nav || ''}</nav></header>
<div class="wrap">${body}</div>
<div class="toast" id="toast"></div>
<script>
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');
setTimeout(function(){t.classList.remove('show')},1600)}
function copy(v){navigator.clipboard.writeText(v).then(function(){toast('Copied')}).catch(function(){})}
document.addEventListener('click',function(e){
var b=e.target.closest('[data-copy]');if(b)copy(b.getAttribute('data-copy'))});
var s=document.getElementById('q');
if(s)s.addEventListener('input',function(){var v=s.value.toLowerCase();
document.querySelectorAll('[data-row]').forEach(function(r){
r.style.display=r.dataset.row.toLowerCase().indexOf(v)>-1?'':'none'})});
</script></body></html>`;
