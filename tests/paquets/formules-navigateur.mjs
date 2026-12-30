/*
 * tests/paquets/formules-navigateur.mjs — mesures à l’écran : trait de fraction, racine, parenthèses, champs, curseur, boîte SVG
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/formules-navigateur.mjs   (captures/formules-planche-….png : à regarder)
import assert from 'node:assert';
import { ouvrir, arreter, miseEnPage, pause } from '../chrome.mjs';

const FORMULES = ['3x²+2(x−1) = 5', '(x+1)/(x−2) = √(x²+1)+10^(−3)', '1+1/(1+1/(1+1/2)) = 8/5', '((3)/(4))²−(1/2+x)^(n+1)', '(1+3/4)/5−3/((2/7)/(3)) = A', '2^((3)^(4))+(a^m)^n', 'vec(AB)+vec(BC) = vec(AC)+2vec(u)+vec(0)',
  'ang(ABC) = cos⁻¹(5÷8)', '√(12)+√(1/2)+√(√(5)+1)+(√3)/2', '[2x−(1/2)]²×[x+1]', 'A’B’ = (A’C’)/2 "cm"', '√((x_B−x_A)²+(y_B−y_A)²) = x_1/2'];
let echec = 0;
try {
  for (const format of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
    const o = await ouvrir('tests/demo.html', format, true), nom = format[0] + 'x' + format[1];
    const r = await o.eval('(' + (async FORMULES => {
      for (const m of ['syntaxe', 'figures', 'champs', 'formules']) await MEP.charger(m + '.js');
      await new Promise(ok => { const l = MEP.html('link', { rel: 'stylesheet', href: 'formules.css' }); l.onload = ok; document.head.append(l); });
      const page = MEP.html('main', { 'class': 'consigne panneau' }), grille = MEP.html('div', { style: 'display:grid;grid-template-columns:1fr 1fr' });
      document.body.append(page);
      page.append(grille);
      const boite = e => e.getBoundingClientRect(), r = { svg: [], traits: [], racines: [], cotes: [] };
      FORMULES.forEach(t => {
        const p = MEP.html('p', { style: 'margin:4px' }, MEP.formule(t)), svg = MEP.svg('svg', { viewBox: '0 0 360 120', width: 360, height: 120 }), g = MEP.formuleSvg(t, { x: 10, y: 55, taille: 20 });
        svg.append(g);
        grille.append(p, svg);
        const b = g.getBBox();
        r.svg.push([t, b.x >= 6, b.x + b.width <= 14 + g.largeur, b.y >= 55 - g.haut - 6, b.y + b.height <= 55 + g.bas + 6]); // le texte SVG compte aussi l'interligne de la police
      });
      const s = MEP.saisies.champs({ champs: { num: {}, den: {}, n: {}, r: {}, v: {}, a: {}, b: {} } }, {}, () => {});
      page.append(MEP.html('p', {}, MEP.formule('({num}+1)/{den} = 2^({n})+√({r}×3) = vec({v})−(3/{a})²+vec(A{b})', n => s.elements[n])));
      page.append(MEP.html('p', {}, [MEP.systeme(['3x+2y = 5', 'x−y = −1/2']), ' ou ', MEP.systeme(['x ≤ 3', 'y > √(2)'])]), MEP.lignesFormules([['A', '3(x+2)−5'], ['', '3x+6−5', 'on développe'], ['A ≈', '(3x)/2', 'on réduit']]));
      // Trait de chaque fraction du premier niveau, comparé au milieu du signe = de sa ligne : une fraction inégale ne descend pas.
      page.querySelectorAll('p .formule').forEach(f => [].forEach.call(f.querySelectorAll('.terme > .etagee > .rang > .barre'), t => r.traits.push(boite(t).top)
        && f.querySelectorAll('.terme > .etagee').length > 1 && r.cotes.push(Math.max(...[].map.call(f.querySelectorAll('.terme > .etagee > .rang > .barre'), x => boite(x).top)) - Math.min(...[].map.call(f.querySelectorAll('.terme > .etagee > .rang > .barre'), x => boite(x).top)))));
      page.querySelectorAll('.racine').forEach(e => { const d = boite(e.querySelector('.radicande')), s = boite(e.querySelector('.radical')); r.racines.push([Math.abs(s.top - d.top) < 2, Math.abs(s.bottom - d.bottom) < 3, Math.abs(s.right - d.left) < 1.5]); });
      // Curseur : on touche chaque signe, à gauche puis à droite de son milieu.
      const c = MEP.html('span', { 'class': 'champ actif' }, MEP.montrerFormule('(x+1)/3+2^(5)x', 0));
      page.append(c);
      r.rangs = [].map.call(c.querySelectorAll('.jeton'), (j, i) => { const b = boite(j); return b.width ? [i, MEP.rangFormule(c, b.left + 1, b.top + b.height / 2), MEP.rangFormule(c, b.right - 1, b.top + b.height / 2)] : null; }).filter(x => x);
      const v = MEP.svg('svg', { viewBox: '0 0 700 140', width: 700, height: 140, style: 'max-width:100%' }, page);
      MEP.flecheVecteur(v, [20, 130], [150, 40], { nom: 'u' }); MEP.flecheVecteur(v, [200, 40], [330, 130], { nom: 'AB', couleur: '#0b4f9e' }); MEP.flecheVecteur(v, [400, 40], [400, 130], { nom: 'v' }); MEP.flecheVecteur(v, [620, 90], [480, 90], { nom: 'CD', cote: -1 });
      return r;
    }) + ')(' + JSON.stringify(FORMULES) + ')');
    await pause(100);
    r.svg.forEach(x => assert(x.slice(1).every(Boolean), nom + ' : hors de sa boîte dans la figure : ' + JSON.stringify(x)));
    assert(r.cotes.length && r.cotes.every(e => e < 1.5), nom + ' : traits de fraction décalés : ' + r.cotes);
    assert(r.racines.length > 5 && r.racines.every(x => x.every(Boolean)), nom + ' : racine qui ne suit pas son contenu ' + JSON.stringify(r.racines));
    assert(r.rangs.length > 7 && r.rangs.every(x => x[1] === x[0] && x[2] === x[0] + 1), nom + ' : curseur au doigt ' + JSON.stringify(r.rangs));
    await miseEnPage(o, nom);
    await o.eval('scrollTo(0, 0)');
    await o.photo('formules-planche-' + nom + '-1');
    await o.eval('scrollTo(0, 99999)');
    await o.photo('formules-planche-' + nom + '-2');
    assert.deepStrictEqual(o.erreurs, []);
    await o.fermer();
    console.log('Formules, ' + nom + ' : OK');
  }
} catch (e) { echec = 1; console.error('ÉCHEC ' + (e.code === 'ERR_ASSERTION' ? e.message : e.stack)); } finally { await arreter(); }
process.exit(echec);
