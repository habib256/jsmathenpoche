// Gestes de test des transformations (chargés par tests/manipuler.mjs). GNU GPL v3 ou ultérieure.
import assert from 'node:assert';
const js = JSON.stringify;
export const gestes = {
  'transformations:calque': async (o, r, d, { lire, place, prise, glisser, cadrer, suivant }) => {
    const nom = d.nom || 'calque', T = 'transformations:calque', but = r[nom];
    if (await lire(o, nom) === but) return;
    if (!but) { await o.appuyer('.commandes .touche', 'Remettre au départ'); return; }
    await cadrer(o, T);
    if (d.glisser) {
      if (suivant(3)) await glisser(o, await prise(o, T), await place(o, T, but));
      for (let k = 0; k < 60 && await lire(o, nom) !== but; k++) {
        const v = ((await lire(o, nom)) || '0;0').split(';').map(Number), b = but.split(';').map(Number);
        await o.appuyer('.commandes .touche', v[0] < b[0] ? '►' : v[0] > b[0] ? '◄' : v[1] < b[1] ? '▲' : '▼');
      }
    } else {
      if (suivant(3)) { // sur le cercle, en plusieurs points
        const a = Number((await lire(o, nom)) || 0), e = Number(but) - a, points = [await prise(o, T)];
        for (let k = 1; k <= 6; k++) points.push(await place(o, T, String(a + e * k / 6)));
        await o.geste(points);
      }
      for (let k = 0; k < 80 && await lire(o, nom) !== but; k++) {
        const e = Number(but) - Number((await lire(o, nom)) || 0), pas = (await o.eval("[...document.querySelectorAll('[data-tour]')].map(b=>Number(b.getAttribute('data-tour')))")).filter(t => t * e > 0).sort((a, b) => Math.abs(b) - Math.abs(a));
        await o.appuyer('[data-tour="' + (e ? pas.find(t => Math.abs(t) <= Math.abs(e)) || pas[pas.length - 1] : await o.eval("document.querySelector('[data-tour]').getAttribute('data-tour')")) + '"]');
      }
    }
    assert.strictEqual(await lire(o, nom), but, 'calque');
  },
  'transformations:vecteur': async (o, r, d, { lire, place, glisser, cadrer, suivant }) => {
    const nom = d.nom || 'vecteur', T = 'transformations:vecteur', but = r[nom];
    if (await lire(o, nom) === but) return;
    if (await lire(o, nom)) await o.appuyer('.commandes .touche', 'Tout effacer');
    if (!but) return;
    await cadrer(o, T);
    const [a, b] = but.split(' ').map(p => p.split(';').map(Number)), A = await place(o, T, ...a), B = await place(o, T, ...b), q = await o.eval('partie.question'), papier = (typeof d.quadrillage === 'function' ? d.quadrillage(q) : d.quadrillage || {}).papier, facon = papier === 'blanc' ? 3 : suivant(3);
    if (facon === 3) { // feuille blanche : au doigt, puis au dixième avec les boutons
      await glisser(o, A, B);
      for (const i of [1, 0]) {
        for (let k = 0; k < 20; k++) {
          const e = (await lire(o, nom)).split(' ')[i].split(';').map(Number), p = i ? b : a, x = Math.round(10 * (p[0] - e[0])), y = Math.round(10 * (p[1] - e[1]));
          if (!x && !y) break;
          await o.appuyer('.commandes .touche', x > 0 ? '►' : x < 0 ? '◄' : y > 0 ? '▼' : '▲');
        }
        await o.appuyer('.commandes .touche', 'Autre bout');
      }
    } else if (facon === 0) await glisser(o, [A[0] + 4, A[1] - 3], [B[0] - 4, B[1] + 3]);
    else if (facon === 1) { await o.geste([A]); assert.strictEqual(await lire(o, nom), '', 'un seul appui ne fait pas une flèche'); await o.geste([B]); }
    else { // l'extrémité à côté, puis corrigée au bouton
      const c = [b[0] > 0 && !(b[0] - 1 === a[0] && b[1] === a[1]) ? b[0] - 1 : b[0] + 1, b[1]];
      await glisser(o, A, await place(o, T, ...c));
      await o.appuyer('.commandes .touche', c[0] < b[0] ? '►' : '◄');
    }
    assert.strictEqual(await lire(o, nom), but, 'vecteur, façon ' + facon);
  },
  'transformations:compas-de-proportion': async (o, r, d, { lire, place, prise, glisser, cadrer }) => {
    const nom = d.nom || 'compas', T = 'transformations:compas-de-proportion', but = r[nom];
    if (await lire(o, nom) === but) return;
    if (!but) { await o.appuyer('.commandes .touche', 'Tout effacer'); return; }
    await cadrer(o, T);
    const v = but.split(';').map(Number), ici = async () => ((await lire(o, nom)) || '4;100;').split(';').map(Number);
    if (Math.abs((await ici())[0] - v[0]) > 0.5) await glisser(o, await prise(o, T), await place(o, T, v[0]));
    for (const [i, k] of [[0, 'o'], [1, 'ref'], [2, 'g']]) for (let t = 0; t < 40; t++) {
      const x = await ici();
      if (x[i] === v[i] && await lire(o, nom)) break;
      await o.appuyer('[data-reglage="' + k + '"] .touche', x[i] < v[i] ? (i ? '▲' : '+') : i ? '▼' : '−');
    }
    assert.strictEqual(await lire(o, nom), but, 'compas');
  }
};
