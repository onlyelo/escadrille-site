// Le haut de page : un mod choisi, son image. L'état de chaque mod et la version viennent du catalogue du serveur : un verrou ouvert ou fermé se voit ici sans refaire la page.
const $ = s => [...document.querySelectorAll(s)];
function montrer(id) {
	for (const b of $('[data-mod]')) b.setAttribute('aria-pressed', b.dataset.mod === id);
	for (const i of $('[data-fond]')) { const la = i.dataset.fond === id; if (la && !i.src) i.src = i.dataset.src; i.classList.toggle('la', la); }
}
for (const b of $('[data-mod]')) b.addEventListener('click', () => montrer(b.dataset.mod));
addEventListener('load', () => { for (const i of $('[data-src]')) if (!i.src) i.src = i.dataset.src; });
fetch('https://api.fleet-commander.space/escadrille/catalogue.json').then(r => r.ok ? r.json() : Promise.reject(r.status)).then(c => {
	for (const m of c.mods) for (const e of $(`[data-etat="${CSS.escape(m.id)}"]`)) e.textContent = m.adresse ? 'Disponible' : 'Bientôt';
	if (c.appli) { document.getElementById('poids').textContent = (c.appli.taille / 1e6).toFixed(1).replace('.', ',') + ' Mo'; document.getElementById('version').textContent = ', version ' + c.appli.version.replace(/(\.0)+$/, ''); }
}).catch(() => {});   // serveur injoignable : les textes de la page suffisent
