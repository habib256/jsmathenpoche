/*
 * tests/paquets/repere-navigateur.mjs — loupe, boutons, clavier et annulation du repère : node tests/paquets/repere-navigateur.mjs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Captures : captures/repere-*.png
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause, effacerCaptures, BASE } from '../chrome.mjs';
const FORMATS = [[1280, 800, 1.5], [800, 1280, 1.5], [360, 640, 2]];
const commencer = async (n, f) => {
  const o = await ouvrir('tests/demo.html?id=demo' + n + '&graine=5', f, true);
  for (let i = 0; i < 200 && !await o.eval("!!document.querySelector('.repere svg')"); i++) await pause(30);
  o.lire = champ => o.eval('document.querySelector(\'[data-champ="' + champ + '"]\').getAttribute("data-valeur")');
  o.lieu = (x, y) => o.eval('document.querySelector(".repere").position(' + x + ',' + y + ')');
  o.loupe = () => o.eval('document.querySelector(".rep-loupe").getAttribute("visibility")==="visible"');
  await o.eval("document.querySelector('.repere').scrollIntoView({block:'nearest'})");
  return o;
};
const finir = async o => { assert.deepStrictEqual(o.erreurs, []); assert.deepStrictEqual(o.requetes.filter(u => !u.startsWith(BASE) && !u.startsWith('data:')), []); await o.fermer(); };
effacerCaptures('repere-');
for (const f of FORMATS) {
  const nom = f[0] + 'x' + f[1];
  let o = await commencer(74, f); // point qui glisse sur la courbe
  await miseEnPage(o, 'repere ' + nom);
  assert.strictEqual(await o.lire('lecture'), '');
  const prise = await o.eval('document.querySelector(".repere").prise()'); // là où est le point
  await o.geste([prise, await o.lieu(-1, .5), await o.lieu(1, -1)], async () => { assert(await o.loupe(), 'loupe pendant le geste'); await o.photo('repere-' + nom + '-1-loupe'); });
  assert(!await o.loupe(), 'loupe refermée');
  const v = Number(await o.lire('lecture'));
  assert(Math.abs(v - 1) < .15, 'point lâché en ' + v);
  await o.appuyer('.repere .touche', '►');
  assert.strictEqual(Number(await o.lire('lecture')), Math.round(10 * v + 1) / 10);
  await o.touche('ArrowLeft');
  assert.strictEqual(Number(await o.lire('lecture')), v);
  await o.appuyer('.repere .touche', 'Loupe');
  assert(await o.loupe());
  await o.photo('repere-' + nom + '-2-loupe-fixe');
  await finir(o);
  o = await commencer(72, f); // droite : deux touchers, reprise d'un point, annuler, effacer
  await o.geste([await o.lieu(0, 1)]);
  assert.strictEqual(await o.lire('droite'), '');
  await o.geste([await o.lieu(2, 3)]);
  assert.strictEqual(await o.lire('droite'), '1;1');
  await o.geste([await o.lieu(2, 3), await o.lieu(2, 4), await o.lieu(2, 5)]);
  assert.strictEqual(await o.lire('droite'), '2;1');
  await o.photo('repere-' + nom + '-3-droite');
  await o.touche('ArrowDown');
  assert.strictEqual(await o.lire('droite'), '1.5;1');
  await o.appuyer('.repere .touche', 'Annuler');
  await o.appuyer('.repere .touche', 'Annuler');
  assert.strictEqual(await o.lire('droite'), '1;1');
  await o.appuyer('.repere .touche', 'Effacer');
  assert.strictEqual(await o.lire('droite'), '');
  await o.geste([await o.lieu(-1, -2), await o.lieu(0, 0), await o.lieu(1, 2)]);
  assert.strictEqual(await o.lire('droite'), '2;0');
  await finir(o);
  o = await commencer(76, f); // régions au clavier : le quart choisi, puis enlevé
  await o.eval("document.activeElement&&document.activeElement.blur()");
  await o.touche('ArrowRight');
  await o.touche(' ');
  assert.strictEqual(await o.lire('regions'), '1');
  await o.touche('ArrowRight');
  await o.touche(' ');
  assert.strictEqual(await o.lire('regions'), '2');
  await o.photo('repere-' + nom + '-4-region');
  await o.touche(' ');
  assert.strictEqual(await o.lire('regions'), '');
  await finir(o);
  // Repères montés seuls : point posé en glissant puis point suivant, geste interrompu, changement de droite de lecture, réglage borné.
  const monter = async (type, options) => {
    o = await commencer(72, f);
    await o.eval("(()=>{const h=document.querySelector('.repere').parentNode;h.innerHTML='';window.S=MEP.saisies['" + type + "'](" + options + ",{},()=>{});h.append(S.elements.repere);S.elements.repere.scrollIntoView({block:'nearest'})})()");
    await pause(80);
  };
  const lu = async attendu => assert.strictEqual(await o.eval('JSON.stringify(S.lire())'), JSON.stringify(attendu));
  const interrompre = (a, b) => o.eval("(()=>{const s=document.querySelector('.repere .toucher'),g=(t,p)=>s.dispatchEvent(new PointerEvent(t,{pointerId:9,pointerType:'touch',isPrimary:true,clientX:p[0],clientY:p[1],bubbles:true}));s.setPointerCapture=()=>{};g('pointerdown'," + JSON.stringify(a) + ");g('pointermove'," + JSON.stringify(b) + ");const m=JSON.stringify(S.lire());g('pointercancel'," + JSON.stringify(b) + ");delete s.setPointerCapture;return m})()");
  const R = 'x:{min:-6,max:6},y:{min:-5,max:5}';
  await monter('repere:points', "{points:['A','B'],repere:{" + R + "}}");
  await o.geste([await o.lieu(-3, 2), await o.lieu(-1, 1), await o.lieu(1, 1)]);
  await o.geste([await o.lieu(4, -3)]);
  await lu({ A: '1;1', B: '4;-3' });
  assert(/5;2/.test(await interrompre(await o.lieu(4, -3), await o.lieu(5, 2))));
  await lu({ A: '1;1', B: '4;-3' });
  await finir(o);
  await monter('repere:lecture', "{mode:['point','horizontale'],finesse:.1,repere:{" + R + ",objets:[['courbe',x=>x*x/4-2,'f']]}}");
  const depuis = await o.eval('S.elements.repere.prise()');
  assert(!/""/.test(await interrompre(depuis, await o.lieu(1, 0))));
  await lu({ lecture: '' });
  await o.geste([depuis, [depuis[0] + 30, depuis[1]], await o.lieu(2, -1)]);
  await o.appuyer('.repere .touche', 'Droite horizontale');
  await lu({ lecture: '' });
  await finir(o);
  await monter('repere:droite', "{par:'reglage',fixe:'b',depart:[1,0],limites:{a:[-3,3]},repere:{" + R + "}}");
  await o.geste([await o.lieu(3, 3), await o.lieu(2, 4), await o.lieu(.5, 5)]);
  await lu({ droite: '3;0' });
  await finir(o);
  // Toutes les graduations écrites : « −1 » et le « O » de l'origine ne se lisent pas « −10 ».
  await monter('repere:points', "{points:['A'],repere:{x:{min:-5,max:5,unite:34,ecrire:1},y:{min:-3,max:3,unite:34,ecrire:1},origine:'O'}}");
  const vide = await o.eval("(()=>{const s=document.querySelector('.repere svg'),t=[...s.querySelectorAll('.rep-nombre')],a=t.find(x=>x.textContent==='−1').getBBox(),b=t.find(x=>x.textContent==='O').getBBox();return b.x-a.x-a.width})()");
  assert(vide >= 6, '−1 et O trop proches : ' + vide);
  await finir(o);
  console.log('repere ' + nom + ' : OK');
}
await arreter();
