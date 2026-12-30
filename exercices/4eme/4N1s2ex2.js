/*
 * 4N1s2ex2.js — « Produits et nombres négatifs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  const exo = {
    id: '4N1s2ex2',
    titre: 'Produits et nombres négatifs',
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N1s1relatifs'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', incomplet: 'Il faut tout compléter !', accent: 'Vérifie les accents !',
      autre: function (q) { return q.etape === 1 ? 'Cette égalité est vraie, mais mets en facteur le nombre commun aux deux produits, et garde les deux autres nombres dans la parenthèse !' : 'Cette égalité est vraie, mais calcule seulement la parenthèse, sans changer l’autre facteur !'; } },
    messages: { faux: 'Faux !' },
    // Deux calculs, cinq questions chacun : a × b + a × (−b), puis a × (−b) + (−a) × (−b).
    preparer: function (alea) {
      const suite = function () { return alea.parmi(2, [3, 4, 5, 6, 7, 8]); }, e = suite(), f = suite();
      return e.map(function (a, i) { return { a: a, b: f[i] === a ? a - 1 : f[i] }; });
    },
    tirer: function (numero, alea, partie) { const c = partie.serie[numero < 6 ? 0 : 1]; return { a: c.a, b: c.b, suite: numero > 5, etape: (numero - 1) % 5 + 1 }; },
    // Le facteur commun k et les deux nombres opposés x et −x de la parenthèse.
    parts: function (q) { return q.suite ? { k: -q.b, x: q.a } : { k: q.a, x: q.b }; },
    modele: function (q) {
      const R = MEP.relatifs4N1, a = q.a, b = q.b, f = R.op('×'), p = exo.parts(q), k = MEP.nb(p.k).texte();
      const p1 = q.suite ? a + f + '(−' + b + ')' : a + f + b, p2 = q.suite ? '(−' + a + ')' + f + '(−' + b + ')' : a + f + '(−' + b + ')', q2 = q.suite ? '−' + a + f + '(−' + b + ')' : p2;
      const somme = p1 + R.op('+') + p2, facteur = k + f + '(' + p.x + ' + (−' + p.x + '))', m = { simple: true, titre: 'Complète cette égalité.', lignes: [[somme]] }, l = m.lignes;
      const mot = q.suite ? 'positif' : 'négatif';
      if (q.etape === 1) {
        l.push(['= ', [R.nombre('k', p.k, 'Facteur commun'), f + '( ', R.nombre('x', p.x, 'Premier nombre de la parenthèse')], [' + ( ', R.nombre('y', -p.x, 'Deuxième nombre de la parenthèse'), ' ) )']]);
        l.push(['§', 'Rappel : ka + kb = k(a + b), pour tous nombres k, a et b. Ne calcule pas encore la parenthèse.']);
        return m;
      }
      l.push(['= ' + facteur]);
      if (q.etape === 2) { l.push([['= ', R.nombre('k', p.k, 'Premier facteur'), f, R.nombre('x', 0, 'Deuxième facteur')]]); return m; }
      l.push(['= ' + k + f + '0']);
      if (q.etape === 3) { l.push([['= ', R.nombre('reponse', 0)]]); return m; }
      l.push(['= 0']);
      if (q.etape === 4) {
        m.titre = 'Complète la phrase par un mot.';
        l.push(['§', 'La somme de ces deux nombres est égale à 0. Donc le nombre ' + p1 + ' et le nombre ' + q2 + ' sont ', R.mot('reponse', ['opposés', 'opposé', 'oposés', 'oposé'])]);
        return m;
      }
      m.titre = 'Complète.';
      l.push(['§', 'Donc le nombre ' + p1 + ' et le nombre ' + q2 + ' sont opposés.']);
      l.push(['§', 'On sait que ', [p1 + ' = ', R.nombre('p1', q.suite ? -a * b : a * b, 'Premier produit')], ' donc ', [q2 + ' = ', R.nombre('p2', q.suite ? a * b : -a * b, 'Deuxième produit')]]);
      l.push(['§', 'On remarque que le produit de deux nombres ' + (q.suite ? 'négatifs' : 'de signes contraires') + ' est un nombre ', R.mot('mot', [mot, mot + 's'])]);
      return m;
    },
    verifier: function (q, r) {
      const R = MEP.relatifs4N1, m = exo.modele(q), code = R.lecture(m, r);
      if (code || q.etape > 2) return code || R.verifier(m, r);
      const p = exo.parts(q), v = function (n) { return MEP.sommesRelatifs.lire(r[n]).valeur; }, k = v('k'), x = v('x'), a = q.etape === 1 ? p.x : p.k, b = q.etape === 1 ? -p.x : 0, y = q.etape === 1 ? v('y') : k, z = x;
      const paire = z.egale(a) && y.egale(b) || z.egale(b) && y.egale(a);
      if (paire && (q.etape === 2 || k.egale(p.k))) return 'juste';
      return !k.signe() || !(q.etape === 1 ? x.plus(y) : x).signe() ? 'autre' : 'faux';
    },
    solution: function (q) { return MEP.relatifs4N1.solution(exo.modele(q)); },
    consigne: function (q, champ) { return MEP.relatifs4N1.consigne(exo.modele(q), champ); },
    saisie: function (q) { return MEP.relatifs4N1.saisie(exo.modele(q)); },
    autresJustes: function (q) { const s = exo.solution(q); return q.etape === 1 ? [{ k: s.k, x: s.y, y: s.x }] : q.etape === 2 ? [{ k: s.x, x: s.k }] : []; },
    exemples: function (q) {
      const s = exo.solution(q), change = function (o) { return Object.assign({}, s, o); };
      if (q.etape === 1) return [[change({ k: '99' }), 'autre'], [change({ y: s.x }), 'faux'], [{ k: s.x, x: s.k, y: s.k }, 'faux'], [change({ x: '' }), 'incomplet'], [change({ x: '−−3' }), 'ecriture'], [change({ x: '03' }), 'zeros']];
      if (q.etape === 2) return [[change({ k: '99' }), 'autre'], [change({ x: '1' }), 'faux'], [change({ x: '' }), 'incomplet']];
      return MEP.relatifs4N1.exemples(exo.modele(q)).concat(q.etape === 5 ? [[change({ mot: s.mot + 's' }), 'juste']] : []);
    },
    explication: function (q) {
      const p = exo.parts(q), t = function (n) { return MEP.nb(n).texte(); };
      return ['Le nombre ' + t(p.k) + ' est un facteur des deux produits : on le met en facteur. Il reste ' + p.x + ' et −' + p.x + ' dans la parenthèse.', 'On calcule la parenthèse : ' + p.x + ' + (−' + p.x + ') = 0, car ces deux nombres sont opposés.',
        'Le produit d’un nombre par 0 est égal à 0.', 'Deux nombres dont la somme est égale à 0 sont opposés.', 'Deux nombres opposés ont la même distance à zéro, ici ' + q.a * q.b + ', et des signes contraires.'][q.etape - 1];
    },
    aide: function (zone) {
      MEP.relatifs4N1.aide(zone, ['Mettre en facteur : on cherche le nombre commun aux deux produits.', ['12 × 9 + 12 × (−2) = 12 × (9 + (−2)) : le nombre commun est 12.', '10 × (−20) + (−3) × (−20) = −20 × (10 + (−3)) : le nombre commun est −20.'],
        'Opposés : +15 et −15 ont pour somme 0. Ils ont la même distance à zéro, mais pas le même signe.', 'Un nombre plus petit que 0 est négatif ; un nombre plus grand que 0 est positif.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
