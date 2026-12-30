// Gestes de test de la figure dynamique (chargés par tests/manipuler.mjs) : glisser, boutons et clavier alternent. GNU GPL v3 ou ultérieure.
import assert from 'node:assert';
const js = v => JSON.stringify(v), noeud = n => 'document.querySelector(' + js('.figure-dynamique[data-champ="' + n + '"]') + ')';
const loin = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const cadrer = (o, s) => o.eval('(()=>{const e=' + s + ',r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)e.scrollIntoView({block:"center"});})()');
const point = (o, nom, p) => o.eval(noeud(nom) + '.position(' + p[0] + ',' + p[1] + ')');

// Amène le point n à la place p de la feuille : au doigt, puis aux flèches (boutons ou clavier).
async function amener(o, nom, n, p, { suivant, glisser }) {
  const ici = () => o.eval(noeud(nom) + '.point(' + js(n) + ')');
  await cadrer(o, noeud(nom) + '.querySelector("svg")');
  let a = await ici();
  for (let i = 0; i < 3 && loin(a, p) > 12; i++) { // un autre point peut être plus près du doigt : le choisir d'abord
    const s = '.figure-dynamique [aria-label="Choisir le point ' + n + '"]';
    if (await o.eval('!!document.querySelector(' + js(s) + ')')) { await o.appuyer(s); await cadrer(o, noeud(nom) + '.querySelector("svg")'); }
    await glisser(o, await point(o, nom, a), await point(o, nom, p));
    a = await ici();
  }
  const clavier = suivant(2), sens = [['◄', '►', 'ArrowLeft', 'ArrowRight'], ['▲', '▼', 'ArrowUp', 'ArrowDown']];
  if (clavier) await o.eval(noeud(nom) + '.querySelector(' + js('[data-mobile="' + n + '"]') + ').focus()');
  for (let i = 0; i < 60 && loin(a, p) > 1.2; i++) {
    const axe = Math.abs(p[0] - a[0]) >= Math.abs(p[1] - a[1]) ? 0 : 1, plus = p[axe] > a[axe] ? 1 : 0, bouton = '[data-fleche="' + sens[axe][plus] + '"]', la = await o.eval('!!document.querySelector(' + js(bouton) + ')');
    if (clavier || !la) await o.touche(sens[axe][2 + plus]); else await o.appuyer(bouton);
    const b = await ici();
    if (loin(a, b) < .01) break;
    if (loin(b, p) >= loin(a, p)) break;
    a = b;
  }
  a = await ici();
  assert(loin(a, p) <= 2.5, 'figure dynamique, point ' + n + ' : ' + a + ' au lieu de ' + p);
}
async function relever(o, r, bouger) {
  const lus = async () => ((await o.eval('document.querySelector(\'[data-champ="releves"]\').getAttribute("data-valeur")')) || '').split(' ; ').filter(t => t).length;
  const voulus = (r.releves || '').split(' ; ').filter(t => t).length;
  while (await lus() > voulus) await o.appuyer('.commandes .touche', 'Effacer le relevé');
  for (let i = 0; i < 40 && await lus() < voulus; i++) {
    const n = await lus();
    await bouger(i);
    await o.appuyer('.commandes .touche', 'Relever');
    if (i === 0 && await lus() === n + 1) { await o.appuyer('.commandes .touche', 'Relever'); assert.strictEqual(await lus(), n + 1, 'un relevé déjà fait doit être refusé'); }
  }
  assert.strictEqual(await lus(), voulus, 'nombre de relevés');
}

export const gestes = {
  'figure-dynamique': async (o, r, d, outils) => {
    const nom = d.nom || 'figure', { MEP } = outils;
    if (r[nom] && await o.eval(noeud(nom) + '.getAttribute("data-valeur")') !== r[nom]) {
      const g = MEP.figureDe(d, r[nom]), mobiles = d.mobiles || Object.keys(MEP.figureInterne.lireReponse(r[nom]).positions);
      for (const n of mobiles) await amener(o, nom, n, g.point(n), outils);
      if (!await o.eval(noeud(nom) + '.getAttribute("data-valeur")')) for (const t of ['◄', '►', '►', '◄']) await o.appuyer('[data-fleche="' + t + '"]'); // déjà en place : toucher quand même
    }
    if (d.releves) {
      const n = (d.mobiles || [])[0], p = d.pas ? 3 : 14, tours = async f => { for (let k = 0; k < p; k++) await o.appuyer('[data-fleche="' + f + '"]'); };
      let sens = '►';
      await relever(o, r, async () => {
        const la = () => o.eval(noeud(nom) + '.point(' + js(n) + ')'), a = await la();
        await tours(sens);
        if (loin(a, await la()) < 5) { sens = sens === '►' ? '◄' : '►'; for (let k = 0; k < 5; k++) await tours(sens); }
      });
    }
  },
  'figure-dynamique:reglage': async (o, r, d, { suivant }) => {
    const lu = n => o.eval('document.querySelector(' + js('.fd-grandeur[data-champ="' + n + '"]') + ').getAttribute("data-valeur")'), sel = n => '.fd-grandeur[data-champ="' + n + '"]';
    const nb = v => Number(String(v).replace(',', '.').replace('−', '-')); // min, max, pas : 0.5 ou '0,5'
    const regler = async (n, but) => {
      const e = d.grandeurs[n], g = Object.assign({}, e, { min: nb(e.min), max: nb(e.max) }, e.initial === undefined ? {} : { initial: nb(e.initial) }), vu = async () => Number(await lu(n) || (g.initial === undefined ? g.min : g.initial)), pas = nb(g.pas || 1);
      if (Math.abs(await vu() - but) / pas > 6 && suivant(2) && g.curseur !== false) { // au curseur, puis aux boutons
        await cadrer(o, 'document.querySelector(' + js(sel(n) + ' input') + ')');
        const b = await o.eval('(()=>{const q=document.querySelector(' + js(sel(n) + ' input') + ').getBoundingClientRect();return [q.left,q.top+q.height/2,q.width];})()');
        await o.geste([[b[0] + 8 + (b[2] - 16) * (but - g.min) / (g.max - g.min), b[1]]]);
      }
      for (let i = 0; i < 150 && Math.abs(await vu() - but) > pas / 3; i++) await o.appuyer(sel(n) + ' .touche', await vu() < but ? '+' : '−');
      if (await lu(n) === '') { const haut = await vu() + pas <= g.max; for (const t of haut ? ['+', '−'] : ['−', '+']) await o.appuyer(sel(n) + ' .touche', t); }
      assert(Math.abs(Number(await lu(n)) - but) < pas / 3, 'réglage de ' + n + ' : ' + await lu(n) + ' au lieu de ' + but);
    };
    const noms = Object.keys(d.grandeurs);
    if (d.releves) { let sens = '+'; await relever(o, r, async () => { const n = noms[0], a = await lu(n); await o.appuyer(sel(n) + ' .touche', sens); if (await lu(n) === a) { sens = '−'; await o.appuyer(sel(n) + ' .touche', sens); } }); }
    for (const n of noms) if (r[n]) await regler(n, Number(r[n])); // après les relevés, qui changent la grandeur
  },
  'figure-dynamique:outils': async (o, r, d, outils) => { // outil, puis objets : au doigt et par la liste, à tour de rôle
    const { MEP, suivant } = outils, nom = d.nom || 'figure', lu = () => o.eval(noeud(nom) + '.getAttribute("data-valeur")'), voulu = MEP.figureInterne.lireReponse(r[nom] || '');
    if (await lu() === (r[nom] || '')) return;
    if (await lu()) { await o.appuyer('.commandes .touche', 'Recommencer la figure'); assert.strictEqual(await lu(), '', 'recommencer'); }
    const outil = n => o.appuyer('[data-outil="' + n + '"]'), vrai = {}, g = MEP.figureDe(d.depart, r[nom]);
    for (const n of Object.keys(voulu.positions)) { await outil('deplacer'); await amener(o, nom, n, g.point(n), outils); }
    const nommer = d.outils.includes('nommer');
    for (const [n, def] of Object.entries(voulu.objets)) {
      let nomOutil = def[0], a = def.slice(1);
      if (def[0] === 'image') { nomOutil = def[2]; a = [def[1]].concat(def.slice(3).filter(x => typeof x === 'string' && x !== 'direct' && x !== 'indirect')); }
      if (def[0] === 'cercle' && a.length === 3) nomOutil = 'compas';
      if (def[0] === 'point' || def[0] === 'sur') nomOutil = 'point';
      const avant = await lu();
      // Second point d'une intersection : l'outil a construit les deux d'un coup.
      const deja = nomOutil === 'intersection' && avant ? (f => f.eleve.find(k => f.objet(k) && f.objet(k).type === 'point' && loin(f.point(k), g.point(n)) < 1))(MEP.figureDe(d.depart, avant)) : null;
      if (deja) vrai[n] = deja;
      else {
      await outil(nomOutil);
      if (nomOutil === 'point') await o.geste([await point(o, nom, g.point(n))]);
      else for (const x of a.filter((x, i) => typeof x === 'string' && !(nomOutil === 'intersection' && i > 1))) { // intersection : ce qui suit (1, 2 ou le point à éviter) n'est pas à toucher
        const k = vrai[x] || (/^[A-Z]{2}$/.test(x) ? [...x].sort().join('') : x), ob = g.objet(x), puce = '.fd-noms [data-objet="' + k + '"]';
        if (ob.type === 'point' && g.dans(x) && suivant(2)) { await cadrer(o, noeud(nom) + '.querySelector("svg")'); await o.geste([await point(o, nom, ob.p)]); }
        else await o.appuyer(puce);
      }
      assert.notStrictEqual(await lu(), avant, 'figure dynamique : rien de construit pour ' + n);
      vrai[n] = await o.eval(noeud(nom) + '.dernier()');
      if (a[2] !== undefined && nomOutil === 'intersection') { // deux points construits : celui qui est à la bonne place
        const f = MEP.figureDe(d.depart, await lu());
        vrai[n] = f.eleve.find(k => f.objet(k) && f.objet(k).type === 'point' && loin(f.point(k), g.point(n)) < 1) || vrai[n];
      }
      }
      if (nommer && (d.noms || []).includes(n) && vrai[n] !== n) { await outil('nommer'); await o.appuyer('.fd-noms [data-objet="' + vrai[n] + '"]'); await o.appuyer('.fd-noms [data-nommer="' + n + '"]'); vrai[n] = n; }
      if (/^[A-Z]/.test(n)) assert.strictEqual(vrai[n], n, 'nom du point construit');
    }
    const fin = await lu(); // annuler remet la figure d'avant ; tout refaire serait long : on vérifie sur un objet de trop
    if (suivant(2) && d.outils.includes('milieu') && !/milieu/.test(fin)) {
      await outil('milieu');
      const points = (await o.eval('[...document.querySelectorAll(".fd-noms [data-objet]")].map(e=>e.getAttribute("data-objet"))')).filter(x => /^[A-Z][’'′]?$/.test(x)), f = MEP.figureDe(d.depart, fin);
      const x = points[0], y = points.slice(1).reverse().find(p => loin(f.point(p), f.point(x)) > 5); // deux points distincts, quels que soient leurs noms
      for (const p of [x, y]) await o.appuyer('.fd-noms [data-objet="' + p + '"]');
      assert.notStrictEqual(await lu(), fin, 'milieu ajouté');
      await o.appuyer('.commandes .touche', 'Annuler');
      assert.strictEqual(await lu(), fin, 'annuler');
    }
  }
};
