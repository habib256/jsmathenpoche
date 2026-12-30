/*
 * exercices/communs/4G1s5calculs.js — calculer, relever, conjecturer un coefficient (4G1s5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const R = MEP.racines41 = MEP.racines41 || {};
  R.modules = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'figure-dynamique', 'exercices/communs/6G3figures', 'exercices/communs/4G1s4mesures', 'exercices/communs/4G1s5calculs'];
  // « Déplace » garde sa majuscule.
  // Texte écrit avec les noms du modèle (A, B, C, H…), puis avec ceux de la question. Un champ {a} n'est pas touché.
  const N = R.nom = function (q, t) { return t.replace(/[A-H](?![a-zà-ÿ’])/g, function (c) { return q.n[c] || c; }); };
  const F = function () { return MEP.mesures41; };
  const compte = function (n) { return n === 1 ? 'Une erreur !' : ['', '', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'][n] + ' erreurs !'; };

  // d : id, titre, sommets (noms du modèle), consigne1, rectangles [[triangle, sommet de l'angle droit]], calculs [{ intro, lignes, valeurs(n) }],
  // figure(q, zone), dynamique(q), colonnes, intitule, rang (décimales du quotient), carre ('0,75' ou '3'), final, conjecture, aide.
  R.exercice = function (d) {
    const noms = function (q) { return Object.keys(d.calculs[q.numero - 2].valeurs(2)); };
    const dyn = function (q) { return F().renommer(d.dynamique(q), q.n); };
    // Quotients attendus : ceux des relevés de l'élève, arrondis comme demandé (règle de l'original).
    const quotients = function (r) { return MEP.lireReleves(r.releves).slice(0, 4).map(function (l) { return MEP.arrondiReel(MEP.saisi(l[1]) + '÷' + MEP.saisi(l[0]), d.rang); }); };
    const justes = function (q, r) {
      if (q.genre === 'calcul') { const v = d.calculs[q.numero - 2].valeurs(q.c); return noms(q).map(function (c) { const n = F().nb(r[c]); return !!n && n.egale(v[c]); }); }
      return quotients(r).map(function (a, i) { const n = F().nb(r['k' + i]); return !!n && n.egale(a); });
    };
    const exo = {
      id: d.id, titre: d.titre, questions: 5, essais: 2, modules: R.modules,
      outils: ['calculatrice-scientifique', 'brouillon'], calculatrice: { avec: ['√', '²'] },
      remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', arrondi: 'Arrondis au ' + (d.rang === 3 ? 'millième' : 'centième') + ' !', releves: 'Il faut quatre relevés, avec des longueurs différentes !' },
      messages: { faux: 'Faux !', e1: compte(1), e2: compte(2), e3: compte(3), e4: compte(4), e5: compte(5), e6: compte(6) },
      dynamique: dyn, // pour tests/constructions/
      preparer: function (alea) {
        const l = alea.parmi(d.sommets.length, 'BCDGHJKLMRSV'.split('')), n = {};
        d.sommets.split('').forEach(function (c, i) { n[c] = l[i]; });
        return { n: n, c: d.cotes(alea) };
      },
      tirer: function (numero, alea, partie) {
        return { numero: numero, genre: ['triangle', 'calcul', 'calcul', 'releve', 'final'][numero - 1], n: partie.serie.n, c: numero === 3 ? partie.serie.c[1] : partie.serie.c[0], debut: alea.entier(40, 60) };
      },
      consigne: function (q, champ) {
        const p = F().p, f = function (t) { return p(MEP.formule(N(q, t), champ)); };
        if (q.genre === 'triangle') return p([N(q, d.consigne1), champ('triangle'), ' rectangle en ', champ('sommet'), '.']);
        if (q.genre === 'calcul') { const c = d.calculs[q.numero - 2]; return c.intro(q.c).map(function (t) { return p(N(q, t)); }).concat(c.lignes(q.c).map(f)); }
        if (q.genre === 'releve') return [p(N(q, d.consigne4)), p('Calcule ensuite les quatre quotients, arrondis au ' + (d.rang === 3 ? 'millième' : 'centième') + ' :')]
          .concat([0, 1, 2, 3].map(function (i) { return p(['Relevé ' + (i + 1) + ' : ' + N(q, d.quotient) + ' ≈ ', champ('k' + i)]); }));
        return [p(d.conjecture), p(MEP.formule('√(' + d.carre + ')')), p(d.final.replace('#', q.c)), p(MEP.formule(q.c + '×√(' + d.carre + ')≈{reponse}', champ)), MEP.html('p', { 'class': 'mode' }, 'Arrondis au centième.')];
      },
      saisie: function (q) {
        if (q.genre === 'triangle') return { type: 'champs', touches: Object.keys(q.n).map(function (c) { return q.n[c]; }).sort(), champs: { triangle: { max: 3, etiquette: 'Nom du triangle' }, sommet: { max: 1, etiquette: 'Sommet de l’angle droit' } } };
        const champs = {};
        if (q.genre === 'calcul') { noms(q).forEach(function (c, i) { champs[c] = { max: 4, etiquette: 'Nombre ' + (i + 1) }; }); return { type: 'champs', touches: F().DECIMAL, champs: champs }; }
        if (q.genre === 'final') return { type: 'champs', touches: F().DECIMAL, max: 6, champs: { reponse: { etiquette: 'Longueur en centimètres' } } };
        [0, 1, 2, 3].forEach(function (i) { champs['k' + i] = { max: 6, etiquette: 'Quotient du relevé ' + (i + 1) }; });
        return [Object.assign({ type: 'figure-dynamique' }, dyn(q)), { type: 'champs', touches: F().DECIMAL, champs: champs }];
      },
      figure: function (q, zone, champ) { if (q.genre === 'releve') zone.append(champ('figure'), champ('releves')); else d.figure(q, zone); },
      verifier: function (q, r) {
        if (q.genre === 'triangle') {
          const v = F().vides(r, ['triangle', 'sommet']), l = r.triangle.split('').sort().join('');
          if (v || l.length < 3) return v || 'incomplet';
          const bons = d.rectangles.map(function (t) { return [N(q, t[0]).split('').sort().join(''), N(q, t[1])]; });
          if (bons.some(function (t) { return t[0] === l && t[1] === r.sommet; })) return 'juste';
          return bons.some(function (t) { return t[0] === l || t[1] === r.sommet; }) ? 'e1' : 'e2';
        }
        if (q.genre === 'final') {
          const c = MEP.comparerReels(r, q.c + '×√(' + d.carre + ')', { forme: 'arrondie', rang: 2 });
          return ['juste', 'vide', 'ecriture', 'zeros'].indexOf(c) >= 0 ? c : 'faux';
        }
        if (q.genre === 'releve' && MEP.verifierReleves(r.releves, 4) !== 'juste') return 'releves';
        const l = q.genre === 'calcul' ? noms(q) : ['k0', 'k1', 'k2', 'k3'], v = F().vides(r, l);
        if (v) return v;
        if (l.some(function (c) { return !F().nb(r[c]); })) return 'ecriture';
        if (q.genre === 'releve' && l.some(function (c) { return (r[c].split(',')[1] || '').length > d.rang; })) return 'arrondi';
        const f = justes(q, r).filter(function (b) { return !b; }).length;
        return f ? 'e' + f : 'juste';
      },
      fautes: function (q, r) { return q.genre === 'calcul' || q.genre === 'releve' ? justes(q, r).map(function (b, i) { return b ? '' : q.genre === 'calcul' ? noms(q)[i] : 'k' + i; }).filter(Boolean) : []; },
      solution: function (q) {
        if (q.genre === 'triangle') return { triangle: N(q, d.rectangles[0][0]), sommet: N(q, d.rectangles[0][1]) };
        if (q.genre === 'final') return MEP.saisi(MEP.arrondiReel(q.c + '×√(' + d.carre + ')', 2));
        if (q.genre === 'calcul') { const v = d.calculs[q.numero - 2].valeurs(q.c), o = {}; Object.keys(v).forEach(function (c) { o[c] = MEP.saisi(MEP.nb(v[c])); }); return o; }
        const o = { figure: '', releves: MEP.releverFigure(dyn(q), F().places(d.positions, q.n)) };
        quotients(o).forEach(function (n, i) { o['k' + i] = MEP.saisi(n); });
        return o;
      },
      exemples: function (q) {
        if (q.genre === 'calcul') { // cinq erreurs, puis six
          const l = noms(q), tout = l.reduce(function (o, c) { o[c] = '99'; return o; }, {});
          return [[Object.assign({}, tout, l.slice(5).reduce(function (o, c) { o[c] = exo.solution(q)[c]; return o; }, {})), 'e' + Math.min(5, l.length)]].concat(l.length > 5 ? [[tout, 'e6']] : []);
        }
        if (q.genre !== 'triangle') return [];
        const s = exo.solution(q), a = s.triangle.replace(s.sommet, '');
        return [[{ triangle: s.triangle, sommet: a[0] }, 'e1'], [{ triangle: a[0] + a[0] + a[1], sommet: a[1] }, 'e2'], [{ triangle: a, sommet: s.sommet }, 'incomplet']];
      },
      explication: function (q) {
        const f = F().f;
        if (q.genre === 'triangle') return N(q, d.pourquoi);
        if (q.genre === 'calcul') return ['Le carré de ' + q.c + ' est ' + q.c * q.c + '. ', N(q, d.calculs[q.numero - 2].fin)];
        if (q.genre === 'final') return [f(q.c + ' × √(' + d.carre + ') ≈ ' + exo.solution(q)), ' cm, en arrondissant au centième.'];
        return N(q, 'On divise chaque fois ' + d.quotient.replace(' ÷ ', ' par ') + ' : les quotients sont tous proches de ') + (d.rang === 3 ? '0,866' : '1,73') + '. Il semble que ce soit une situation de proportionnalité.';
      },
      aide: d.aide
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
