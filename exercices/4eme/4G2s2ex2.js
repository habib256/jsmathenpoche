/*
 * 4G2s2ex2.js — « Conjecture (2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const T = MEP.t4, G = MEP.g3;
    const NOMS = { milieu: 'le milieu', centre: 'le centre', moitie: 'la moitié' };
    const exo = T.conjecture({
      id: '4G2s2ex2',
      titre: 'Conjecture (2)',
      remarques: {
        vide: function (q) { return !q || q.rang === 1 ? 'Il faut placer le point' + (q ? ' ' + q.n.I : '') + ' et tracer une droite !' : q.vise ? 'Le point ' + T.nom(q, q.mobile) + ' n’a pas été déplacé !' : 'Il faut compléter la phrase !'; },
        absent: function (q) { return 'Il faut placer le point ' + q.n.I + ' !'; },
        aucune: 'Il faut tracer une droite !',
        coche: 'Une case doit être cochée !',
        orthographe: 'Tu y es presque : vérifie l’orthographe !'
      },
      messages: {
        point: function (q) { return 'Faux ! Le point ' + q.n.I + ' n’est pas le milieu de [' + T.nom(q, 'AB') + '].'; },
        parallele: function (q) { return 'Faux ! Ta droite n’est pas parallèle à (' + T.nom(q, 'BC') + ').'; },
        passe: function (q) { return 'Faux ! Ta droite est parallèle à (' + T.nom(q, 'BC') + '), mais elle ne passe pas par ' + q.n.I + '.'; },
        mot: 'Faux ! Pour un segment, on emploie un autre mot !',
        place: function (q) { return 'Le point ' + T.nom(q, q.mobile) + ' est mal placé !'; },
        faux: 'Faux !'
      },
      // I est toujours le milieu de [AB] ; une fois sur deux, la figure est retournée.
      tirer: function (numero, alea) {
        const q = { rang: numero, genre: numero === 1 ? 'plan' : numero === 2 ? 'observer' : 'mobile', n: T.lettres(alea, []), codes: ['I'] }, l = alea.parmi(2, 'IJKL'.split('')), tour = alea.entier(0, 1);
        q.n.I = l[0]; q.n.J = l[1];
        if (numero < 3) {
          const cote = alea.signe();
          q.P = T.centrer(function () { return T.triangleMm(T.pairs(alea, 60, 96), T.pairs(alea, 60, 96), T.pairs(alea, 70, 120), alea.entier(-6, 6), cote); });
          q.P.I = G.arrondi(G.milieu(q.P.A, q.P.B)); q.P.J = G.arrondi(G.milieu(q.P.A, q.P.C));
          if (numero === 2) q.ordre = alea.melange(Object.keys(NOMS));
        } else {
          const libre = numero === 4 ? 'I' : alea.un(['B', 'C']), ax = numero === 4 ? alea.entier(23, 33) : alea.entier(53, 70), bc = numero === 4 ? alea.entier(23, 29) : alea.entier(46, 60);
          Object.assign(q, T.tirerMobile(alea, libre, numero === 4 ? 2 * ax : ax, numero === 4 ? 2 * bc : bc));
          if (numero < 5) { q.vise = {}; q.vise['A' + libre] = ax; q.vise[numero === 4 ? 'IJ' : 'BC'] = bc; }
          q.montrer = Object.keys(q.vise || {}).concat('AJ', 'JC');
        }
        if (tour) { // symétrie par rapport au milieu de la feuille
          Object.keys(q.P).forEach(function (k) { q.P[k] = G.arrondi([720 - q.P[k][0], q.P[k][1]]); });
          if (q.depart) q.depart = G.arrondi([720 - q.depart[0], q.depart[1]]);
        }
        return q;
      },
      plan: function (q) {
        if (q.rang === 1) return { outils: ['crayon', 'gomme', 'regle', 'compas', 'requerre'], modes: ['point', 'droite'], noms: [q.n.I], objets: T.donnees(q, ['A', 'B', 'C'], ['AB', 'AC', 'BC']) };
        return { outils: ['regle'], modes: [], objets: T.observee(q) };
      },
      verifier: function (q, r) {
        if (!r) return 'vide';
        const t = (r.texte || {}).r1, geo = MEP.geo;
        if (q.rang === 1) {
          if (!r.gestes) return 'vide';
          const I = T.place(q, r, 'I'), d = r.objets.filter(function (o) { return o.type === 'droite'; }), bc = { type: 'droite', a: q.P.B, b: q.P.C };
          if (!I) return 'absent';
          if (!d.length) return 'aucune';
          if (G.distance(I, q.P.I) > 4) return 'point';
          const par = d.filter(function (o) { return geo.paralleles(o, bc) && geo.distanceDroite(q.P.A, o.a, o.b) > 6 && geo.distanceDroite(q.P.B, o.a, o.b) > 6; });
          return !par.length ? 'parallele' : par.some(function (o) { return geo.passePar(o, I); }) ? 'juste' : 'passe';
        }
        if (q.vise) {
          if (!r.gestes) return 'vide';
          if (!t) return 'coche';
          if (T.ecarts(q, r, exo).length) return 'place';
          return t === 'oui' ? 'juste' : 'faux';
        }
        if (!t) return 'vide';
        if (q.rang === 2) return t === 'milieu' ? 'juste' : 'mot';
        const j = T.jugerMot(t, ['milieu']);
        return j === 'presque' ? 'orthographe' : j;
      },
      fautes: function (q, r) { return q.rang === 1 || (r.texte || {}).r1 === 'oui' ? [] : ['r1']; },
      solution: function (q) { return q.rang === 1 ? {} : { r1: q.vise ? 'oui' : 'milieu' }; },
      saisie: function (q) {
        if (q.rang === 1) return [];
        if (q.rang === 2) return { type: 'choix', groupes: { r1: { etiquette: 'Nature du point', choix: q.ordre.map(function (k) { return [k, NOMS[k]]; }) } } };
        if (q.vise) return { type: 'choix', colonnes: 2, groupes: { r1: { choix: T.OUI, etiquette: 'Milieu' } } };
        return { type: 'champs', touches: T.LETTRES, max: 11, champs: { r1: { etiquette: 'Mot manquant' } } };
      },
      consigne: function (q, champ) {
        const n = function (r) { return T.nom(q, r); }, h = MEP.html, debut = n('ABC') + ' est un triangle.';
        const situation = n('I') + ' est le milieu de [' + n('AB') + '] et ' + n('J') + ' est le point de [' + n('AC') + '] tel que les droites (' + n('IJ') + ') et (' + n('BC') + ') soient parallèles.';
        if (q.rang === 1) return [T.p(debut), T.p('Place le point ' + n('I') + ', milieu de [' + n('AB') + '], puis trace la parallèle à (' + n('BC') + ') passant par ' + n('I') + '.'), h('p', { 'class': 'mode' }, 'Le premier point que tu marques avec le crayon s’appelle ' + n('I') + '.')];
        if (q.rang === 2) return [T.p(debut + ' ' + situation), T.p('Tu peux mesurer avec la règle graduée. Du segment [' + n('AC') + '], le point ' + n('J') + ' semble être :'), champ('r1')];
        if (q.vise) return [T.p(situation), T.p('Déplace le point ' + n(q.mobile) + ' pour obtenir ' + Object.keys(q.vise).map(function (s) { return T.egal(n(s), T.cm(q.vise[s])); }).join(' et ') + '.'), T.p(n('J') + ' semble-t-il être le milieu de [' + n('AC') + '] ?'), champ('r1')];
        return [T.p('Complète la conjecture. Tu peux encore déplacer le point ' + n(q.mobile) + '.'), h('p', {}, ['Dans un triangle, si une droite passe par le milieu d’un côté et si elle est parallèle à un deuxième côté, alors elle semble couper le troisième côté en son ', champ('r1'), '.'])];
      },
      etapes: function (q) {
        const n = function (r) { return T.nom(q, r); };
        if (q.rang === 1) return [T.etapeMilieu(q, 'A', 'B', 'I')].concat(T.etapesParallele(q.P.I, q.P.B, q.P.C, '(' + n('BC') + ')', n('I')));
        if (q.rang === 2) { const x = q.P.A[0] < q.P.C[0] ? ['A', 'C'] : ['C', 'A'], d = Math.round(G.distance(q.P.A, q.P.C) / 3); return [{ texte: 'La règle graduée donne ' + T.egal(n('AC'), T.cm(d)) + ' et ' + T.egal(n('AJ'), MEP.decimal(d * 5, 2).texte() + String.fromCharCode(160) + 'cm') + '.', instruments: { regle: G.regle(q.P[x[0]], q.P[x[1]]) } }]; }
        return [{ texte: q.vise ? 'Voici une figure qui convient.' : 'Relis les mesures de cette figure.' }];
      },
      explication: function (q) {
        const n = function (r) { return T.nom(q, r); };
        if (q.rang === 1) return n('AI') + ' = ' + n('IB') + ', et la droite a la même direction que (' + n('BC') + ').';
        if (q.rang < 5) return n('J') + ' est sur [' + n('AC') + '] et ' + n('AJ') + ' semble égal à ' + n('JC') + ' : ' + n('J') + ' semble être le milieu de [' + n('AC') + ']' + (q.vise ? ', même quand la figure change.' : '.');
        return 'C’est une conjecture : on l’a observée sur plusieurs figures, il reste à la démontrer.';
      },
      aide: function (zone) {
        G.liseAide(zone, 'Une conjecture est une propriété que l’on observe sur plusieurs figures, avant de la démontrer.', [
          'Pour placer un milieu : mesure le segment, puis divise sa longueur par 2.',
          'Pour tracer une parallèle avec la règle-équerre : pose un côté de l’équerre sur la droite donnée, tiens la règle, fais glisser l’équerre jusqu’au point, puis trace.',
          'Un point d’un segment qui est à égale distance des deux extrémités partage ce segment en deux longueurs égales : compare les deux mesures affichées.',
          'Pour déplacer un point au plus juste, touche-le, puis utilise les flèches. Les longueurs affichées doivent être celles de l’énoncé.']);
      }
    });
    const etapes = exo.etapes;
    exo.etapes = function (q) { return T.suite(etapes(q)); };
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G2figures', '6G2tracer', '4G2', '4G2construire'].reduce(function (avant, f) {
    return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); });
  }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/4G2.js, exercices/communs/4G2construire.js
