/*
 * tests/composants-navigateur.mjs — gomme, annuler, curseur, clavier, glissé de coloriage, retour des pièces : node tests/composants-navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Ce que la partie jouée par navigateur.mjs n'utilise pas.
import { createRequire } from 'node:module';
import assert from 'node:assert';
import { ouvrir, arreter, pause } from './chrome.mjs';
import { repondreAuDoigt } from './manipuler.mjs';
const { MEP, charger, definitions, bonne } = createRequire(import.meta.url)('./commun.js');
const lire = (o, n) => o.eval('document.querySelector(' + JSON.stringify('[data-champ="' + n + '"]') + ').getAttribute("data-valeur")');
const lieu = (o, ...a) => o.eval('document.querySelector("[data-manipuler]").position(' + a.map(x => JSON.stringify(x)).join() + ')');
const bouton = (o, t) => o.appuyer('.commandes .touche', t);

// Ouvre une démonstration à la question n, en répondant juste aux précédentes ; la même graine redonne les mêmes questions.
async function aLaQuestion(id, n, format) {
  const exo = charger(id), o = await ouvrir('tests/demo.html?id=' + id + '&graine=5', format, true), p = MEP.creerPartie(exo, MEP.creerAlea(5));
  for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('.consigne *')||!!(document.querySelector('.consigne')||{}).textContent"); i++) await pause(30);
  await pause(100);
  let q;
  while ((q = p.suivante()) && p.numero < n) {
    const defs = definitions(exo, q);
    const juste = bonne(exo, q);
    if (typeof juste === 'string') for (const c of juste) await o.touche(c);
    else { assert(defs.every(d => MEP.saisies[d.type].manipulable), 'question ' + p.numero); await repondreAuDoigt(o, defs, juste); }
    await o.appuyer('.actions button', 'Valider');
    await o.appuyer('.actions button', 'Suite');
  }
  return [o, q];
}
let code = 0;
try {
  for (const format of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
    /* Quadrillage, segments : annuler, gomme, tout effacer, deux morceaux réunis. */
    let [o, q] = await aLaQuestion('demo8', 2, format);
    const relier = async (a, b) => { const p = await lieu(o, ...a), r = await lieu(o, ...b); await o.geste([p, [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2], r]); };
    await relier([6, 1], [6, 3]); await relier([6, 3], [6, 5]);
    assert.strictEqual(await lire(o, 'figure'), '6;1_6;5', 'morceaux alignés réunis');
    await bouton(o, 'Annuler');
    assert.strictEqual(await lire(o, 'figure'), '6;1_6;3');
    await relier([7, 2], [9, 4]);
    await bouton(o, 'Gomme');
    const m = await lieu(o, 8, 3); await o.geste([[m[0] + 5, m[1] - 4]]);
    assert.strictEqual(await lire(o, 'figure'), '6;1_6;3', 'gomme');
    await bouton(o, 'Annuler');
    assert.strictEqual(await lire(o, 'figure'), '6;1_6;3 7;2_9;4', 'gomme annulée');
    await bouton(o, 'Tout effacer');
    assert.strictEqual(await lire(o, 'figure'), '');
    await o.geste([await lieu(o, 1, 1)]);
    await bouton(o, 'Annuler'); // le premier nœud touché est oublié
    await o.geste([await lieu(o, 2, 2)]); await o.geste([await lieu(o, 4, 2)]);
    assert.strictEqual(await lire(o, 'figure'), '2;2_4;2');
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();

    /* Cases : un glissé colorie, puis efface, toutes les cases traversées. */
    [o, q] = await aLaQuestion('demo8', 3, format);
    const suite = []; for (const x of [5.5, 6.5, 7.5, 8.5]) suite.push(await lieu(o, x, 7.5));
    await o.geste(suite);
    assert.strictEqual(await lire(o, 'figure'), '5;7 6;7 7;7 8;7', 'coloriage en glissant');
    await o.geste(suite.slice(0, 2));
    assert.strictEqual(await lire(o, 'figure'), '7;7 8;7', 'effacement en glissant');
    await o.fermer();

    /* Repère : un point par colonne, curseur aux boutons et au clavier. */
    [o, q] = await aLaQuestion('demo8', 7, format);
    await o.geste([await lieu(o, 2, 9)]); await o.geste([await lieu(o, 2, 4)]);
    assert.strictEqual(await lire(o, 'points'), '2;4', 'un seul point par colonne');
    await o.geste([await lieu(o, 2, 4)]);
    assert.strictEqual(await lire(o, 'points'), '', 'point retiré');
    await bouton(o, '►'); await bouton(o, '►'); await bouton(o, '▲'); await bouton(o, 'Placer');
    assert.strictEqual(await lire(o, 'points'), '4;8', 'curseur aux boutons');
    await o.eval('document.activeElement.blur()');
    await o.touche('ArrowLeft'); await o.touche('ArrowDown'); await o.touche(' ');
    assert.strictEqual(await lire(o, 'points'), '3;7 4;8', 'curseur au clavier');
    await o.fermer();

    /* Points nommés : un point placé se reprend au doigt. */
    [o, q] = await aLaQuestion('demo8', 1, format);
    await o.geste([await lieu(o, 6, 2)]); await o.geste([await lieu(o, 7, 5)]);
    await relier([6, 2], [8, 3]);
    assert.deepStrictEqual([await lire(o, 'A'), await lire(o, 'B')], ['8;3', '7;5'], 'point repris');
    await o.fermer();

    /* Barres : clavier, bornes. */
    [o, q] = await aLaQuestion('demo7', 1, format);
    await o.touche('ArrowUp'); await o.touche('ArrowUp'); await o.touche('ArrowRight'); await o.touche('ArrowDown');
    assert.deepStrictEqual([await lire(o, 'velo'), await lire(o, 'pied')], ['2', '0'], 'barres au clavier');
    const h = await lieu(o, 'velo', 2), haut = await lieu(o, 'velo', 15);
    await o.geste([h, [h[0], (h[1] + haut[1]) / 2], [haut[0], haut[1] - 30]]);
    assert.strictEqual(await lire(o, 'velo'), '15', 'barre arrêtée au maximum');
    await o.fermer();

    /* Demi-cases : un glissé colorie les moitiés traversées ; clavier : rien, une moitié, l'autre, la case. */
    [o, q] = await aLaQuestion('demo11', 3, format);
    const da = await lieu(o, 2.2, 2.2), db = await lieu(o, 3.2, 2.2);
    await o.geste([da, [(da[0] + db[0]) / 2, da[1]], db]);
    assert.strictEqual(await lire(o, 'figure'), '2;2 3;2;hg', 'moitiés coloriées en glissant');
    await bouton(o, 'Tout effacer');
    await o.eval('document.activeElement.blur()');
    await o.touche(' '); // le curseur apparaît
    const suiteClavier = [];
    for (let i = 0; i < 4; i++) { await o.touche(' '); suiteClavier.push(await lire(o, 'figure')); }
    assert.deepStrictEqual(suiteClavier, ['5;2;hg', '5;2;bd', '5;2', ''], 'demi-cases au clavier');
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();

    /* Pièces : clavier, retrait, pièce lâchée hors du plan ; tangram : aimantation et autre solution. */
    [o, q] = await aLaQuestion('demo12', 2, format);
    await o.touche('ArrowLeft'); await o.touche('ArrowLeft'); await o.touche('ArrowUp');
    assert.strictEqual(await lire(o, 'fleur'), '5;3;0;0', 'pièce au clavier');
    await bouton(o, 'Tourner à droite'); await bouton(o, 'Retourner');
    assert.strictEqual(await lire(o, 'fleur'), '5;3;6;1');
    const pf = await o.eval('document.querySelector("[data-manipuler]").prise("fleur")'), hors = await lieu(o, 14, 7);
    await o.geste([pf, [(pf[0] + hors[0]) / 2, (pf[1] + hors[1]) / 2], hors]);
    assert.strictEqual(await lire(o, 'fleur'), '', 'pièce ramenée dans la réserve');
    await o.fermer();
    [o, q] = await aLaQuestion('demo12', 4, format);
    const tangram = MEP.saisies.pieces && MEP.tangram.saisie(q.figure), autre = Object.assign({}, q.figure.solution, { g1: q.figure.solution.g2, g2: q.figure.solution.g1, p1: q.figure.solution.p2, p2: q.figure.solution.p1 });
    const but = autre.g1.split(';').map(Number);
    await repondreAuDoigt(o, [tangram], autre);
    // Une pièce lâchée à un quart d'unité de sa place y est attirée.
    const g = await o.eval('document.querySelector("[data-manipuler]").prise("g1")'), pres = await lieu(o, but[0] + .15, but[1] - .12);
    await o.geste([g, [g[0] + 40, g[1] + 40], pres]);
    const lu = (await lire(o, 'g1')).split(';').map(Number);
    assert(Math.hypot(lu[0] - but[0], lu[1] - but[1]) < .01, 'aimantation : ' + lu + ' au lieu de ' + but);
    await o.appuyer('.actions button', 'Valider');
    assert(/^Bravo/.test(await o.message()), 'autre solution du tangram : ' + await o.message());
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();

    /* Dominos : un domino lâché à côté reste dans la réserve ; « Retirer » et le glissé l'y ramènent. */
    [o, q] = await aLaQuestion('demo9', 1, format);
    const id = q.jeu.pieces[1].id, piece = async () => o.eval('(()=>{const r=document.querySelector(' + JSON.stringify('[data-piece="' + id + '"]') + ').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];})()');
    const nombre = () => o.eval("document.querySelectorAll('.jeton-piece').length");
    let a = await piece();
    await o.geste([a, [a[0] + 20, a[1] + 10], [a[0] + 40, a[1] + 60]]);
    assert.strictEqual(await nombre(), 2, 'domino perdu');
    const b = await lieu(o, 'place1');
    a = await piece();
    await o.geste([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]);
    assert.strictEqual((await lire(o, 'place1')).split(':')[0], id);
    await bouton(o, 'Retirer');
    assert.deepStrictEqual([await lire(o, 'place1'), await nombre()], ['', 2], 'Retirer');
    a = await piece();
    await o.geste([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]);
    const r = await o.eval("(()=>{const r=document.querySelector('.reserve').getBoundingClientRect();return [r.right-20,r.top+20];})()");
    await o.geste([b, [(r[0] + b[0]) / 2, (r[1] + b[1]) / 2], r]);
    assert.deepStrictEqual([await lire(o, 'place1'), await nombre()], ['', 2], 'domino ramené dans la réserve');
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();

    /* Dominos au clavier : Entrée et Espace posent sur une place libre ; Espace échange ; réponse complète : Entrée valide. */
    [o, q] = await aLaQuestion('demo9', 1, format);
    const viser = s => o.eval('document.querySelector(' + JSON.stringify(s) + ').focus()'), ids = q.jeu.pieces.slice(1).map(x => x.id);
    const poses = async () => [(await lire(o, 'place1')).split(':')[0], (await lire(o, 'place2')).split(':')[0]];
    await viser('[data-piece="' + ids[0] + '"]'); await o.touche(' ');
    await viser('[data-champ="place1"]'); await o.touche('Enter');
    assert.deepStrictEqual([await poses(), await o.message()], [[ids[0], ''], ''], 'Entrée pose sur une place libre, sans valider');
    await viser('[data-piece="' + ids[1] + '"]'); await o.touche(' ');
    await viser('[data-champ="place2"]'); await o.touche(' ');
    assert.deepStrictEqual(await poses(), ids, 'Espace pose');
    await viser('[data-champ="place1"]'); await o.touche(' ');
    assert.deepStrictEqual([await poses(), await o.message()], [[ids[1], ids[0]], ''], 'Espace échange');
    await viser('[data-champ="place2"]');
    assert(await o.eval("!!document.querySelector('.piece.choisi')"), 'une pièce reste choisie');
    await o.touche('Enter');
    assert.deepStrictEqual(await poses(), [ids[1], ids[0]], 'Entrée ne déplace plus rien quand tout est placé');
    assert.notStrictEqual(await o.message(), '', 'Entrée valide quand tout est placé');
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();
  }
  console.log('Composants, navigateur : OK');
} catch (e) { code = 1; console.error(e); }
await arreter();
process.exit(code);
