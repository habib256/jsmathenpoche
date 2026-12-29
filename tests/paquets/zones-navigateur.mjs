/*
 * tests/paquets/zones-navigateur.mjs — ce qu'une partie jouée ne vérifie pas : aides non notées, clavier, tracé qui suit le choix
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/zones-navigateur.mjs   (captures/zones-planche-….png : à regarder)
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause } from '../chrome.mjs';
let echec = 0;
try {
  for (const format of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
    const o = await ouvrir('tests/demo.html', format, true), nom = format[0] + 'x' + format[1];
    const r = await o.eval('(' + (async () => {
      let noms = ['zones'];
      for (let i = 0; i < noms.length; i++) { await MEP.charger(noms[i] + '.js'); noms = MEP.modulesDeclares(noms); }
      for (const s of ['zones', 'formules']) await new Promise(ok => { const l = MEP.html('link', { rel: 'stylesheet', href: s + '.css' }); l.onload = ok; document.head.append(l); });
      const page = MEP.html('main', { 'class': 'consigne panneau' }), r = {}, clic = (n, id) => n.querySelector('[data-zone="' + id + '"]').click(), vu = e => getComputedStyle(e).visibility === 'visible';
      document.body.append(page);
      const creer = (o, changer) => { const c = MEP.saisies[o.type](o, {}, changer || (() => {})); page.append(MEP.html('p', {}, c.elements[o.nom])); if (c.bloc) page.append(c.bloc); return c; };
      // Facteurs barrés, avec ce qui reste.
      const b = creer({ type: 'zones:barrer', nom: 'aide', produit: '(4×15)/(9×8)', restes: true, note: false, avant: 'A=' }), n = b.elements.aide, reste = n.querySelectorAll('.zone-reste');
      r.avant = [].map.call(reste, vu);
      clic(n, 'n0'); clic(n, 'd1');
      r.apres = [].map.call(reste, vu);
      const champ = reste[0].querySelector('.champ');
      champ.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); champ.click();
      b.clavier({ key: '1', preventDefault() {}, stopPropagation() {} });
      r.ecrit = champ.textContent; r.note = b.lire(); r.valeur = n.getAttribute('data-valeur');
      clic(n, 'n0');
      r.vide = champ.textContent; r.cache = vu(reste[0]);
      clic(n, 'n0');
      const y = x => { const c = x.getBoundingClientRect(); return (c.top + c.bottom) / 2; }, fois = [].filter.call(n.querySelectorAll('.formule *'), x => !x.children.length && x.textContent === '×').map(y);
      r.fois = [Math.abs(fois[0] - y(n.querySelector('[data-zone=n0]'))) < 8, Math.abs(fois[1] - y(n.querySelector('[data-zone=d0]'))) < 8];
      page.append(MEP.html('p', {}, MEP.produitBarre('(3×7×10)/(7×4×9)', [['n0', 'd2'], ['n1', 'd0'], ['n2', 'd1']], { restes: { n0: '1', d2: '3', n2: '5', d1: '2' } })));
      // Liste : barrer, enlever, tout rétablir.
      const l = creer({ type: 'zones:liste', nom: 'liste', valeurs: [5, 12, 7, 12, 9] }), m = l.elements.liste, barres = () => m.querySelectorAll('.barre-ici').length;
      clic(m, '1'); clic(m, '3'); r.liste = [barres()]; clic(m, '1'); r.liste.push(barres(), JSON.stringify(l.lire()));
      m.querySelector('.touche.mot').click(); r.liste.push(barres()); clic(m, '0'); clic(m, '3');
      // Figure : le tracé suit le choix ; clavier seul.
      const vus = [], P = { A: [120, 300], B: [560, 330], C: [380, 80] };
      const f = creer({ type: 'zones', nom: 'zones', nombre: 'libre', zones: Object.keys(P).map(k => ({ id: k, forme: ['point', P[k]], etiquette: 'point ' + k })),
        suivre: (ids, g) => { vus.push(ids.join('')); if (ids.length > 1) MEP.svg('path', { 'class': 'trait', d: 'M' + ids.map(k => P[k].join(' ')).join('L') + 'Z' }, g); } });
      const touche = k => (document.activeElement === document.body ? f.elements.zones.querySelector('.zone') : document.activeElement).dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
      f.elements.zones.querySelector('.zone[tabindex="0"]').focus();
      touche(' '); touche('ArrowRight'); touche('ArrowRight'); touche(' '); touche('ArrowRight'); touche('ArrowRight'); touche(' ');
      r.suivi = vus; r.clavier = f.lire().zones; r.trace = f.elements.zones.querySelectorAll('.zone-suivi path').length;
      document.activeElement.blur();
      // Échelle : du bout à l'autre au clavier, sans dépasser.
      const e = creer({ type: 'zones:echelle', nom: 'niveau', min: '-1', max: '1', pas: '0.5', ecrire: 1, afficher: true, habit: 'axe' }), va = k => { e.clavier({ key: k }); return e.lire().niveau; };
      r.garde = va('ArrowUp'); // le champ de l'aide est actif : il garde ses flèches
      e.elements.niveau.querySelector('button').focus();
      r.echelle = [e.lire().niveau, va('ArrowUp'), va('ArrowUp'), va('ArrowUp'), va('ArrowUp'), va('ArrowDown')];
      e.remplir({ niveau: '-0.5' }); r.echelle.push(e.lire().niveau); e.remplir({ niveau: '' }); r.echelle.push(e.lire().niveau);
      e.remplir({ niveau: '-0.5' });
      return r;
    }) + ')()');
    await pause(100);
    assert.deepStrictEqual(r, { avant: [false, false, false, false], apres: [true, false, false, true], ecrit: '1', fois: [true, true], note: {}, valeur: 'n0 d1', vide: '', cache: false,
      liste: [2, 1, '{}', 0], suivi: r.suivi, clavier: 'A B C', trace: 1, garde: '', echelle: ['', '0', '0.5', '1', '1', '0.5', '-0.5', ''] }, nom);
    assert.deepStrictEqual(r.suivi.filter((x, i, t) => x !== t[i - 1]), ['', 'A', 'AC', 'ABC'], nom);
    await miseEnPage(o, nom);
    await o.eval('scrollTo(0, 0)');
    await o.photo('zones-planche-' + nom + '-1');
    await o.eval('scrollTo(0, 99999)');
    await o.photo('zones-planche-' + nom + '-2');
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();
    console.log('Zones, ' + nom + ' : OK');
  }
} catch (e) { echec = 1; console.error('ÉCHEC ' + e.stack); } finally { await arreter(); }
process.exit(echec);
