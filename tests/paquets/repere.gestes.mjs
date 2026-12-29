// Gestes de test du repère (chargés par tests/manipuler.mjs) : glisser, toucher, boutons et clavier alternent. GNU GPL v3 ou ultérieure.
import assert from 'node:assert';
const js = v => JSON.stringify(v), couples = t => t ? t.split(' ').map(p => p.split(';').map(Number)) : [];
const val = (d, n, defaut) => d[n] === undefined ? defaut : d[n];
const existe = (o, texte) => o.eval('[...document.querySelectorAll(".repere .touche")].some(b=>b.getClientRects().length&&b.textContent===' + js(texte) + ')');
const SENS = [['◄', '►', 'ArrowLeft', 'ArrowRight'], ['▼', '▲', 'ArrowDown', 'ArrowUp']];

// Un pas à la fois jusqu'à la valeur voulue, aux boutons s'ils sont là, sinon au clavier.
async function ajuster(o, axe, actuel, but, outils, ou) {
  const clavier = outils.suivant(2) === 1 || !await existe(o, SENS[axe][0]);
  let v = await actuel();
  for (let i = 0; i < 80 && Math.abs(v - but) > 1e-7; i++) {
    const plus = v < but ? 1 : 0;
    if (clavier) await o.touche(SENS[axe][2 + plus]); else await o.appuyer('.commandes .touche', SENS[axe][plus]);
    const w = await actuel();
    assert(plus ? w > v : w < v, ou + ' : la flèche ne déplace pas (' + v + ' vers ' + but + ')');
    v = w;
  }
  assert(Math.abs(v - but) < 1e-7, ou + ' : ' + v + ' au lieu de ' + but);
}
const deuxPoints = async (o, type, a, b, { place, suivant }) => {
  if (await o.eval('!!document.querySelector(".repere .marque")')) await o.appuyer('.commandes .touche', 'Effacer');
  const p = await place(o, type, ...a), q = await place(o, type, ...b);
  if (suivant(2)) { await o.geste([p]); await o.geste([q]); }
  else await o.geste([[p[0] + 2, p[1] - 2], [(p[0] + q[0]) / 2 + 9, (p[1] + q[1]) / 2 - 9], [q[0] - 1, q[1] + 2]]);
};
const noeudsDe = (droite, x, y, pas) => { // deux nœuds éloignés de la droite, dans le repère
  const l = [], [a, b] = droite.split(';').map(t => t.split('/')).map(t => [Number(t[0].replace('x=', '')), Number(t[1] || 1)]);
  for (let i = Math.ceil(x.min / pas[0]); i <= x.max / pas[0] + 1e-9; i++) {
    if (!/^x=/.test(droite)) { const v = i * pas[0], w = a[0] * v / a[1] + b[0] / b[1]; if (w >= y.min - 1e-9 && w <= y.max + 1e-9 && Math.abs(w / pas[1] - Math.round(w / pas[1])) < 1e-7) l.push([v, w]); }
  }
  if (/^x=/.test(droite)) l.push([a[0] / a[1], y.min], [a[0] / a[1], y.max]);
  assert(l.length > 1, 'droite sans deux nœuds : ' + droite);
  return [l[0], l[l.length - 1]];
};
const pasDe = d => { const f = val(d, 'finesse', null), r = d.repere, l = Array.isArray(f) ? f : [f, f]; return [l[0] || r.x.pas || 1, l[1] || r.y.pas || 1].map(Number); };

export const gestes = {
  'repere:points': async (o, r, d, outils) => {
    const { lire, place, suivant, glisser } = outils, type = 'repere:points';
    for (const n of Object.keys(r).filter(k => r[k] && k !== (d.nom || 'repere'))) {
      if (await lire(o, n) === r[n]) continue;
      if (d.colonnes) await o.appuyer('.rep-colonnes .touche[aria-label=' + js('Point ' + d.colonnes[n].join(' ; ')) + ']');
      else if (await existe(o, n)) await o.appuyer('.commandes .touche', n);
      const [x, y] = couples(r[n])[0], but = await place(o, type, x, y), avant = await lire(o, n) || d.depart && d.depart[n] && d.depart[n].join(';');
      if (avant && suivant(2)) await glisser(o, await place(o, type, ...couples(avant)[0]), [but[0] + 1, but[1] - 1]);
      else await o.geste([[but[0] + 1, but[1] + 1]]);
      if (d.colonnes || Object.keys(r).length > 1) { // un appui passe au point suivant : revenir à celui-ci
        if (d.colonnes) await o.appuyer('.rep-colonnes .touche[aria-label=' + js('Point ' + d.colonnes[n].join(' ; ')) + ']');
        else if (await existe(o, n)) await o.appuyer('.commandes .touche', n);
      }
      for (const axe of [0, 1]) if (await lire(o, n) !== r[n]) await ajuster(o, axe, async () => couples(await lire(o, n))[0][axe], [x, y][axe], outils, 'repère, ' + n);
      assert.strictEqual(await lire(o, n), r[n], 'repère, point ' + n);
    }
  },
  'repere:vecteur': async (o, r, d, outils) => {
    const c = d.champ || 'vecteur', [a, b] = couples(r[c]);
    if (!r[c] || await outils.lire(o, c) === r[c]) return;
    if (d.origine) await o.geste([await outils.place(o, 'repere:vecteur', ...b)]); else await deuxPoints(o, 'repere:vecteur', a, b, outils);
    assert.strictEqual(await outils.lire(o, c), r[c], 'vecteur');
  },
  'repere:droite': async (o, r, d, outils) => {
    const c = d.champ || 'droite', { lire, suivant, glisser } = outils;
    if (!r[c] || await lire(o, c) === r[c]) return;
    if (d.par !== 'reglage') {
      await deuxPoints(o, 'repere:droite', ...noeudsDe(r[c], d.repere.x, d.repere.y, pasDe(d)), outils);
      assert.strictEqual(await lire(o, c), r[c], 'droite');
      return;
    }
    const but = r[c].split(';').map(Number);
    if (suivant(2)) { // un des ronds, au doigt, avant d'ajuster aux boutons
      const p = await o.eval('(()=>{const b=document.querySelector(".repere .rond").getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];})()');
      await glisser(o, p, [p[0], p[1] - 24]);
    }
    if (!await lire(o, c)) await o.appuyer('.commandes .touche', (d.fixe === 'a' ? 'b' : 'a') + ' +');
    for (const i of [0, 1]) for (let k = 0; k < 120; k++) {
      const v = Number((await lire(o, c)).split(';')[i]), n = 'ab'[i];
      if (Math.abs(v - but[i]) < 1e-7) break;
      await o.appuyer('.commandes .touche', n + (v < but[i] ? ' +' : ' −'));
    }
    assert.strictEqual(await lire(o, c), r[c], 'droite réglée');
  },
  'repere:lecture': async (o, r, d, outils) => {
    const c = d.champ || 'lecture', { lire, place, suivant } = outils, h = d.mode === 'horizontale';
    if (!r[c] || await lire(o, c) === r[c]) return;
    const x = d.repere.x, y = d.repere.y, but = Number(r[c]);
    if (d.lire === 'y' && !h) { // la valeur est une ordonnée : balayer la courbe
      for (let v = x.min; v <= x.max + 1e-9; v += pasDe(d)[0]) { await o.geste([await place(o, 'repere:lecture', v, (y.min + y.max) / 2)]); if (await lire(o, c) === r[c]) return; }
      assert.fail('aucun point d’ordonnée ' + r[c]);
    }
    const p = h ? await place(o, 'repere:lecture', x.min + (x.max - x.min) * .3, but) : await place(o, 'repere:lecture', but, y.min + (y.max - y.min) * .2);
    if (suivant(2)) await o.geste([p]);
    else { const a = await o.eval('document.querySelector(\'[data-manipuler="repere:lecture"]\').prise()'); await o.geste([a, [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2], h ? [a[0], p[1]] : [p[0], a[1]]]); }
    if (!await lire(o, c)) await o.touche(h ? 'ArrowUp' : 'ArrowRight');
    if (await lire(o, c) !== r[c]) await ajuster(o, h ? 1 : 0, async () => Number(await lire(o, c)), but, outils, 'lecture');
    assert.strictEqual(await lire(o, c), r[c], 'lecture');
  },
  'repere:courbe': async (o, r, d, outils) => {
    const c = d.champ || 'courbe', { lire, place, prise } = outils, but = couples(r[c]), type = 'repere:courbe';
    if (!r[c] || await lire(o, c) === r[c]) return;
    for (let i = 0; i < 9 && couples(await lire(o, c)).length < but.length && d.nombre; i++) await o.appuyer('.commandes .touche', '+ point');
    for (let i = 0; i < 9 && couples(await lire(o, c)).length > but.length && d.nombre; i++) await o.appuyer('.commandes .touche', '− point');
    const ici = async i => o.eval('document.querySelector(' + js('[data-manipuler="' + type + '"]') + ').lieuPoint(' + i + ')');
    const vises = [], bouges = async i => { const a = await ici(i), b = await place(o, type, ...but[i]); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1.5) { vises.push(i); await o.geste([a, [a[0] + 12, a[1] - 12], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]); } };
    for (let tour = 0; tour < 3 && await lire(o, c) !== r[c]; tour++) for (let i = 0; i < but.length; i++) await bouges(tour % 2 ? but.length - 1 - i : i);
    assert.strictEqual(await lire(o, c), r[c], 'courbe, points déplacés : ' + vises.join());
  },
  'repere:regions': async (o, r, d, { lire, prise }) => {
    const c = d.champ || 'regions', vu = (await lire(o, c)).split(' ').filter(Boolean), but = r[c].split(' ').filter(Boolean), un = val(d, 'nombre', 1) === 1;
    for (const id of un ? but.filter(i => !vu.includes(i)) : vu.filter(i => !but.includes(i)).concat(but.filter(i => !vu.includes(i)))) await o.geste([await prise(o, 'repere:regions', id)]);
    assert.strictEqual(await lire(o, c), r[c], 'régions');
  }
};
