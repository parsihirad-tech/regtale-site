document.addEventListener('click', async e => {
  if (e.target.closest('[data-print]')) return window.print();
  const c = e.target.closest('[data-copy]');
  if (c) { const f = document.getElementById(c.dataset.copy); f.select(); try { await navigator.clipboard.writeText(f.value); c.textContent = 'Copied'; } catch { c.textContent = 'Press copy'; } }
});
// a second click on the same form does nothing; the server also refuses doubles
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-once]')) return;
  if (e.target.dataset.sent) return e.preventDefault();
  e.target.dataset.sent = 1; e.target.classList.add('sending');
});
addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('[data-sent]').forEach(f => { delete f.dataset.sent; f.classList.remove('sending'); }); });
const wait = document.querySelector('[data-wait]');
if (wait) {
  let n = 0;
  const look = async () => {
    try { const r = await fetch(wait.dataset.wait, {headers: {Accept: 'application/json'}}); if (r.ok && (await r.json()).status !== wait.dataset.status) return location.reload(); } catch {}
    if (++n < 400) setTimeout(look, n < 30 ? 1500 : 6000);
  };
  setTimeout(look, 1000);
}
if (document.querySelector('[data-reload]')) setTimeout(() => location.reload(), 4000);
