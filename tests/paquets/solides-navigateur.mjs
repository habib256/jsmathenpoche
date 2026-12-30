/*
 * tests/paquets/solides-navigateur.mjs — animations, mouvement réduit et clavier des solides
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/solides-navigateur.mjs
import assert from 'node:assert';
import { ouvrir, arreter } from '../chrome.mjs';
const pause = ms => new Promise(r => setTimeout(r, ms));
let code = 0;
try {
  for (const format of [[1280, 800, 1], [800, 1280, 1]]) {
    let o = await ouvrir('tests/demo.html?id=demo109&graine=3', format, true);
    for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('.anim-bouton')"); i++) await pause(30);
    const bouton = () => o.eval("document.querySelector('.anim-bouton').textContent"), curseur = () => o.eval("Number(document.querySelector('.anim-curseur').value)");
    assert.strictEqual(await bouton(), 'Continuer');
    await o.appuyer('.anim-bouton');
    await pause(300);
    assert.strictEqual(await bouton(), 'Pause');
    await o.appuyer('.anim-bouton');
    const arret = await curseur();
    await pause(200);
    assert(arret > 500 && arret < 1000 && await curseur() === arret, 'la pause arrête l’animation');
    await o.appuyer('.anim-bouton');
    for (let i = 0; i < 60 && await bouton() !== 'Revoir'; i++) await pause(60);
    assert.strictEqual(await bouton(), 'Revoir');
    assert.strictEqual(await o.eval("document.querySelector('.anim-texte').textContent"), 'Voici son patron.');
    // Mouvement réduit : l'état final d'un coup.
    const reduit = await o.eval("(()=>{const m=window.matchMedia;window.matchMedia=()=>({matches:true});const z=document.createElement('div');document.body.append(z);let n=0,fin=0;const a=MEP.animer(z,{duree:9,image:()=>{n++},fin:()=>{fin++}});a.lancer();window.matchMedia=m;const r=[a.avancement(),a.vu(),n,fin];z.remove();return r;})()");
    assert.deepStrictEqual(reduit, [1, true, 2, 1]);
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();
    // Solide dans la figure : flèches, puis vue de départ ; les chiffres vont toujours dans le champ.
    o = await ouvrir('tests/demo.html?id=demo103&graine=3', format, true);
    for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('.sol-tourne .sol-trait')"); i++) await pause(30);
    const dessin = () => o.eval("[...document.querySelectorAll('.sol-tourne .sol-trait')].map(p=>p.getAttribute('d')).join()"), avant = await dessin();
    await o.eval("document.querySelector('.sol-tourne').focus()");
    await o.touche('ArrowRight'); await pause(80);
    const apres = await dessin();
    assert.notStrictEqual(apres, avant, 'la flèche tourne le solide');
    await o.touche('5');
    assert.strictEqual(await o.eval("document.querySelector('[data-champ=f]').getAttribute('data-valeur')"), '5');
    await o.appuyer('.commandes .touche', 'Vue de départ'); await pause(80);
    assert.strictEqual(await dessin(), avant);
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();
    // Patron réglé : après de grandes longueurs, l'échelle remonte et les poignées restent séparées ; elle ne change pas pendant que l'on tire.
    o = await ouvrir('tests/demo.html?id=demo106&graine=3', format, true);
    for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('.pat-prise')"); i++) await pause(30);
    await o.eval("(()=>{const h=document.querySelector('.surface').parentNode,c={min:1,max:11.5,pas:.1,depart:3};h.innerHTML='';window.S=MEP.saisies['solides:patron']({solide:'prisme',hauteurDessin:300,reglages:{AB:c,BC:c,CA:c,hauteur:{min:1,max:13,pas:.1,depart:3}}},{},()=>{});h.append(S.elements.patron);S.elements.patron.scrollIntoView({block:'center'})})()");
    await pause(80);
    const lieux = () => o.eval("['AB','BC','CA','hauteur'].map(n=>S.elements.patron.prise(n))"), regle = v => o.eval('S.remplir(' + JSON.stringify(v) + ')');
    for (const l of [[7.9, 5.6, 9.1, 3.1], [4, 5, 6, 4.2], [10.9, 5, 7.8, 4.2]]) {
      await regle({ AB: '11.5', BC: '11.5', CA: '11.5', hauteur: '13' });
      await regle({ AB: String(l[0]), BC: String(l[1]), CA: String(l[2]), hauteur: String(l[3]) });
      const p = await lieux();
      p.forEach((a, i) => p.slice(0, i).forEach(b => assert(Math.hypot(a[0] - b[0], a[1] - b[1]) >= 44, 'poignées trop proches : ' + l)));
      const large = q => q[1][0] - q[0][0];
      await o.geste([p[3], [p[3][0], p[3][1] - 20], [p[3][0], p[3][1] - 60]], async () => assert(Math.abs(large(await lieux()) - large(p)) < .5, 'échelle changée pendant le geste : ' + l));
      assert(Number(await o.eval('S.lire().hauteur')) > l[3] + 2, 'hauteur tirée');
    }
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();
  }
  console.log('Solides, navigateur : OK');
} catch (e) { code = 1; console.error(e.stack); } finally { await arreter(); }
process.exit(code);
