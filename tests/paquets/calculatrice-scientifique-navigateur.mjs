/*
 * tests/paquets/calculatrice-scientifique-navigateur.mjs — gestes sur la calculatrice et le brouillon : node tests/paquets/calculatrice-scientifique-navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// [brouillon | calculatrice] pour une seule partie. Captures : captures/calculatrice-scientifique-*.png
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause, effacerCaptures, BASE } from '../chrome.mjs';
const FORMATS = [[1280, 800, 1.5], [800, 1280, 1.5], [360, 640, 2]];
const veut = n => !process.argv.slice(2).length || process.argv.includes(n);
const net = t => t.replace(/\s/g, ' ');
const commencer = async (id, f, outil) => {
  const o = await ouvrir('tests/demo.html?id=' + id + '&graine=5', f, true);
  for (let i = 0; i < 200 && !await o.eval("!!document.querySelector('.consigne') && document.querySelector('.consigne').textContent.length > 5"); i++) await pause(30);
  await o.appuyer('.barre-outils button', outil);
  o.t = async (...l) => { for (const t of l) await o.appuyer('.outil [data-touche="' + t + '"]'); };
  return o;
};
const finir = async o => { assert.deepStrictEqual(o.erreurs, []); assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), []); await o.fermer(); };

async function brouillon(f) {
  const o = await commencer('demo62', f, 'Brouillon'), nom = 'calculatrice-scientifique-brouillon-' + f[0] + 'x' + f[1];
  const lignes = () => o.eval("[...document.querySelectorAll('.outil .ligne-formule')].map(e=>e.getAttribute('data-valeur'))");
  await o.t('fraction', '3', '►', '4', '►', '+', 'fraction', '5', '►', '1', '2', '►', '=');
  await o.t('ligne', 'fraction', '9', '+', '5', '►', '1', '2', '►', '=', '(', 'x', '+', '1', ')', '²');
  assert.deepStrictEqual(await lignes(), ['(3)/(4)+(5)/(12)=', '(9+5)/(12)=(x+1)²']);
  await miseEnPage(o, nom);
  await o.photo(nom + '-1');
  // Fermer, puis rouvrir pendant la même question : rien n'est perdu.
  await o.appuyer('.outil button', 'Fermer');
  await o.appuyer('.barre-outils button', 'Brouillon');
  assert.deepStrictEqual(await lignes(), ['(3)/(4)+(5)/(12)=', '(9+5)/(12)=(x+1)²']);
  // Curseur au doigt sur le numérateur de la première fraction, puis effacer.
  const p = await o.eval("(()=>{const l=document.querySelector('.outil .ligne-formule'),j=[...l.querySelectorAll('.jeton')].find(e=>/^3$/.test(e.textContent.replace(/[^\\d]/g,''))),r=j.getBoundingClientRect();return [r.right-1,r.top+r.height/2];})()");
  await o.geste([p]);
  await o.t('⌫', '7');
  assert.strictEqual((await lignes())[0], '(7)/(4)+(5)/(12)=');
  // Clavier : Entrée ouvre une ligne sans valider l'exercice, « / » prend le nombre au numérateur.
  await o.touche('Enter');
  for (const t of ['1', '2', '/', '5', 'ArrowRight', '*', '2', '-', 'x']) await o.touche(t);
  assert.strictEqual((await lignes())[1], '(12)/(5)×2−x');
  assert.strictEqual(await o.message(), '');
  await o.touche('r'); await o.touche('&');
  assert.strictEqual((await lignes())[1], '(12)/(5)×2−x'); // signes sans touche : ni dans le brouillon, ni dans la réponse
  await o.touche('ArrowUp');
  await o.touche('4');
  assert.strictEqual((await lignes())[0].includes('4'), true);
  await o.t('tout');
  assert.deepStrictEqual(await lignes(), ['']);
  for (let i = 0; i < 11; i++) await o.t('8', 'ligne');
  assert.strictEqual(await o.eval("document.querySelector('[data-touche=ligne]').disabled"), true);
  await miseEnPage(o, nom + ' plein');
  await o.photo(nom + '-2-plein');
  // La réponse de l'exercice n'a pas bougé et s'écrit toujours après un appui dans le panneau.
  await o.appuyer('[data-champ="num"]');
  await o.touche('3');
  assert.deepStrictEqual([await o.eval("document.querySelector('[data-champ=num]').getAttribute('data-valeur')"), (await lignes())[11]], ['3', '']);
  // Question suivante : le brouillon est vide.
  await o.appuyer('[data-champ="den"]');
  await o.touche('7');
  for (let i = 0; i < 2; i++) await o.appuyer('.actions button', 'Valider');
  await o.appuyer('.actions button', 'Suite');
  await o.appuyer('.barre-outils button', 'Brouillon');
  assert.deepStrictEqual(await lignes(), ['']);
  await finir(o);
  console.log('Brouillon ' + f[0] + 'x' + f[1] + ' : OK');
}

async function calculatrice(f) {
  const o = await commencer('demo60', f, 'Calculatrice scientifique'), nom = 'calculatrice-scientifique-calcul-' + f[0] + 'x' + f[1];
  const calcul = () => o.eval("document.querySelector('.outil .calcul').getAttribute('data-valeur')");
  const resultat = async () => net(await o.eval("(()=>{const e=document.querySelector('.outil [data-resultat]');return e?e.getAttribute('data-resultat'):document.querySelector('.outil .resultat').textContent;})()"));
  await miseEnPage(o, nom);
  await o.photo(nom + '-1-vide');
  await o.t('2', '5', 'sin', '3', '4', '=');
  assert.deepStrictEqual([await calcul(), await resultat()], ['25×sin(34)', '≈13,979 822 59']);
  assert(/parenthèse a été fermée/.test(await o.eval("document.querySelector('.outil .resultat').textContent")));
  await o.photo(nom + '-2-sinus');
  await o.t('×', '2', '=');
  assert.strictEqual(await calcul(), '"Rép"×2');
  assert.strictEqual((await resultat()).slice(0, 7), '≈27,959');
  await o.t('√', '(', '3', '²', '+', '4', '²', ')', '=');
  assert.deepStrictEqual([await calcul(), await resultat()], ['√(3²+4²)', '=5']);
  await o.photo(nom + '-3-racine');
  await o.t('fraction', '3', '►', '4', '►', '+', 'fraction', '1', '►', '6', '=');
  assert.deepStrictEqual([await calcul(), await resultat()], ['(3)/(4)+(1)/(6)', '≈0,916 666 667']);
  await o.t('1', ',', '5', '×10^', '1', '1', '×', '2', '=');
  assert.strictEqual(await resultat(), '=3×10^(11)');
  await o.photo(nom + '-4-puissance');
  await o.t('5', '÷', '(', '3', '−', '3', '=');
  assert(/diviser par zéro/.test(await resultat()));
  await miseEnPage(o, nom + ' erreur');
  await o.photo(nom + '-5-erreur');
  await o.t('C', '5', '×', '−', '3', '=');
  assert(/entre parenthèses/.test(await resultat()));
  await o.t('(', '►', '►', ')', '=');
  assert.deepStrictEqual([await calcul(), await resultat()], ['5×(−3)', '=−15']);
  await o.t('C', '1', '÷', 'π', '◄', '2', '=');
  assert.deepStrictEqual([await calcul(), (await resultat()).slice(0, 6)], ['1÷2×π', '≈1,570']);
  await o.t('acos', '0', ',', '5', '=');
  assert.strictEqual(await resultat(), '=60');
  // Clavier, puis fermeture et réouverture : le dernier résultat est gardé.
  await o.touche('Escape');
  for (const t of ['2', 'p', '^', '3', 'Enter']) await o.touche(t);
  assert.deepStrictEqual([await calcul(), (await resultat()).slice(0, 5)], ['2×π^3', '≈62,0']);
  assert.strictEqual(await o.message(), '');
  await o.appuyer('.outil button', 'Fermer');
  await o.appuyer('.barre-outils button', 'Calculatrice scientifique');
  await o.t('−', '1', '=');
  assert.strictEqual((await resultat()).slice(0, 5), '≈61,0');
  // Un très long calcul ne déborde pas de l'écran.
  await o.t('C'); for (let i = 0; i < 30; i++) await o.t('9', '+');
  await miseEnPage(o, nom + ' long');
  assert(await o.eval("(()=>{const z=document.querySelector('.outil .calcul'),c=z.querySelector('.curseur').getBoundingClientRect(),r=z.getBoundingClientRect();return c.right<=r.right&&c.left>=r.left&&c.bottom<=r.bottom+1;})()"), 'curseur hors de l\'écran');
  await o.photo(nom + '-6-long');
  await finir(o);
  for (const [id, absentes, presentes] of [['demo61', ['cos', 'fraction', '√'], ['π', '²', '÷', 'Rép']], ['demo63', ['÷', 'fraction', 'π'], ['²', '^', '×']]]) {
    const d = await commencer(id, f, 'Calculatrice scientifique');
    for (const t of absentes) assert(!await d.eval("!!document.querySelector('.outil [data-touche=\"" + t + "\"]')"), id + ' ' + t);
    for (const t of presentes) assert(await d.eval("!!document.querySelector('.outil [data-touche=\"" + t + "\"]')"), id + ' ' + t);
    await d.touche('7');
    await d.touche('/');
    assert.strictEqual(await d.eval("document.querySelector('.outil .calcul').getAttribute('data-valeur')"), id === 'demo63' ? '7' : '7÷');
    await d.touche('x');
    assert(!/x/.test(await d.eval("[...document.querySelectorAll('.panneau [data-champ]')].map(e=>e.getAttribute('data-valeur')).join()")), 'lettre partie dans la réponse');
    await miseEnPage(d, id);
    await d.photo('calculatrice-scientifique-' + id + '-' + f[0] + 'x' + f[1]);
    await finir(d);
  }
  console.log('Calculatrice scientifique ' + f[0] + 'x' + f[1] + ' : OK');
}

let echecs = 0;
if (veut('brouillon')) effacerCaptures('calculatrice-scientifique-brouillon-');
if (veut('calculatrice')) { effacerCaptures('calculatrice-scientifique-calcul-'); effacerCaptures('calculatrice-scientifique-demo'); }
try {
  for (const f of FORMATS) for (const [n, essai] of [['brouillon', brouillon], ['calculatrice', calculatrice]]) {
    if (veut(n)) try { await essai(f); } catch (e) { echecs++; console.error('ÉCHEC ' + n + ' ' + f.slice(0, 2).join('x') + ' : ' + e.stack); }
  }
} finally { await arreter(); }
process.exit(echecs ? 1 : 0);
