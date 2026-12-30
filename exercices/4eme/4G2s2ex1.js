/*
 * 4G2s2ex1.js — « Conjecture (1) »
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
    const RELATIONS = [['paralleles', 'parallèles'], ['perpendiculaires', 'perpendiculaires'], ['secantes', 'sécantes'], ['confondues', 'confondues']];
    const MOTS = { w1: ['parallèles', 'parallèle'], w2: ['moitié'] };
    const exo = T.conjecture({
      id: '4G2s2ex1',
      titre: 'Conjecture (1)',
      remarques: {
        vide: function (q) { return !q || q.rang === 1 ? 'Les deux points doivent être placés !' : q.rang === 2 ? 'Les trois réponses doivent être complétées !' : q.rang === 5 ? 'Les deux réponses doivent être complétées !' : 'Le point ' + T.nom(q, q.mobile) + ' n’a pas été déplacé !'; },
        absent: function (q, r) { return G.direManque(T.manque(q, r, ['I', 'J'])) + ' Les deux points doivent être placés !'; },
        echange: 'Tes points sont bien placés, mais leurs noms sont échangés ! Efface-les et place-les dans l’ordre demandé.',
        incomplet: 'Toutes les réponses doivent être complétées !',
        coche: 'Deux cases doivent être cochées !',
        ecriture: 'La mesure est mal écrite !',
        orthographe: 'Tu y es presque : vérifie l’orthographe !'
      },
      messages: {
        un: 'Faux ! Un seul point est bien placé !',
        aucun: 'Faux ! Les deux points sont mal placés !',
        place: function (q) { return 'Le point ' + T.nom(q, q.mobile) + ' est mal placé !'; },
        une: 'Faux ! Une erreur !', deux: 'Faux ! Deux erreurs !', trois: 'Faux ! Trois erreurs !',
        premiere: 'Faux ! Seule la première réponse est correcte !', deuxieme: 'Faux ! Seule la deuxième réponse est correcte !', reponses: 'Les deux réponses sont fausses !'
      },
      tirer: function (numero, alea) {
        const q = { rang: numero, genre: numero === 1 ? 'plan' : numero === 2 ? 'observer' : 'mobile', n: T.lettres(alea, []) }, l = alea.parmi(2, 'IJKL'.split('')).sort();
        q.n.I = l[0]; q.n.J = l[1];
        if (numero < 3) {
          const cote = alea.signe();
          q.P = T.centrer(function () { return T.triangleMm(T.pairs(alea, 60, 96), T.pairs(alea, 60, 96), T.pairs(alea, 70, 120), alea.entier(-6, 6), cote); });
          q.P.I = G.arrondi(G.milieu(q.P.A, q.P.B)); q.P.J = G.arrondi(G.milieu(q.P.A, q.P.C));
          if (numero === 2) { q.ordre = alea.melange(RELATIONS.map(function (r) { return r[0]; })); q.ij = Math.round(G.distance(q.P.B, q.P.C) / 6); }
          return q;
        }
        const libre = alea.un(numero === 4 ? ['I', 'J'] : ['B', 'C']), ax = numero === 4 ? alea.entier(23, 32) : alea.entier(53, 70), bc = numero === 4 ? alea.entier(23, 29) : alea.entier(46, 60), X = libre === 'I' ? 'B' : libre === 'J' ? 'C' : libre;
        Object.assign(q, T.tirerMobile(alea, libre, numero === 4 ? 2 * ax : ax, numero === 4 ? 2 * bc : bc));
        if (numero === 5) { q.montrer = ['BC', 'IJ']; return q; }
        q.vise = {};
        q.vise['A' + (numero === 4 ? libre : X)] = ax;
        q.vise[numero === 4 ? 'IJ' : 'BC'] = bc;
        q.montrer = Object.keys(q.vise).concat(numero === 4 ? 'BC' : 'IJ');
        return q;
      },
      plan: function (q) {
        if (q.rang === 1) return { outils: ['crayon', 'gomme', 'regle', 'compas', 'requerre'], modes: ['point', 'segment', 'droite'], noms: [q.n.I, q.n.J], objets: T.donnees(q, ['A', 'B', 'C'], ['AB', 'AC', 'BC']) };
        return { outils: ['regle'], modes: [], objets: T.observee(q) };
      },
      fautes: function (q, r) {
        const t = r.texte || {}, s = exo.solution(q);
        return Object.keys(s).filter(function (c) {
          if (c === 'ij') { const v = MEP.lireNombre(t.ij || '').valeur; return !v || v.compare(MEP.decimal(q.ij - 1, 1)) < 0 || v.compare(MEP.decimal(q.ij + 1, 1)) > 0; } // lecture à 1 mm près
          return MOTS[c] ? T.jugerMot(t[c] || '', MOTS[c]) === 'faux' : t[c] !== s[c];
        });
      },
      verifier: function (q, r) {
        if (!r) return 'vide';
        const t = r.texte || {}, s = Object.keys(exo.solution(q)), vides = s.filter(function (c) { return !t[c]; }).length;
        if (q.rang === 1) {
          if (!r.gestes) return 'vide';
          if (T.manque(q, r, ['I', 'J']).length) return 'absent';
          const p = { I: T.place(q, r, 'I'), J: T.place(q, r, 'J') }, bien = function (a, b) { return G.distance(p[a], q.P[b]) <= 4; }, n = bien('I', 'I') + bien('J', 'J');
          return n === 2 ? 'juste' : bien('I', 'J') && bien('J', 'I') ? 'echange' : n ? 'un' : 'aucun';
        }
        if (q.vise) {
          if (!r.gestes) return 'vide';
          if (vides) return 'coche';
          if (T.ecarts(q, r, exo).length) return 'place';
          const f = exo.fautes(q, r);
          return !f.length ? 'juste' : f.length > 1 ? 'reponses' : f[0] === 'r2' ? 'premiere' : 'deuxieme';
        }
        if (vides) return vides === s.length ? 'vide' : 'incomplet';
        if (t.ij && !MEP.lireNombre(t.ij).valeur) return 'ecriture';
        const n = exo.fautes(q, r).length;
        if (n) return ['', 'une', 'deux', 'trois'][n];
        return q.rang === 5 && ['w1', 'w2'].some(function (c) { return T.jugerMot(t[c], MOTS[c]) === 'presque'; }) ? 'orthographe' : 'juste';
      },
      solution: function (q) { return q.rang === 1 ? {} : q.rang === 2 ? { rel: 'paralleles', ij: MEP.saisi(MEP.decimal(q.ij, 1)), nom: 'BC' } : q.vise ? { r1: 'oui', r2: 'oui' } : { w1: 'parallèles', w2: 'moitié' }; },
      saisie: function (q) {
        if (q.rang === 1) return [];
        if (q.rang === 2) return { type: 'champs', touches: '1234567890'.split('').concat(','), max: 4, champs: {
          rel: { choix: q.ordre.map(function (r) { return RELATIONS.filter(function (x) { return x[0] === r; })[0]; }), etiquette: 'Position des droites' }, ij: { etiquette: 'Mesure' },
          nom: { choix: ['AB', 'AC', 'BC'].map(function (c) { return [c, T.nom(q, c)]; }), etiquette: 'Longueur' } } };
        if (q.vise) return { type: 'choix', colonnes: 2, groupes: { r1: { choix: T.OUI, etiquette: 'Droites parallèles' }, r2: { choix: T.OUI, etiquette: 'Moitié' } } };
        return { type: 'champs', touches: T.LETTRES, max: 11, champs: { w1: { etiquette: 'Premier mot' }, w2: { etiquette: 'Deuxième mot' } } };
      },
      consigne: function (q, champ) {
        const n = function (r) { return T.nom(q, r); }, h = MEP.html, milieux = n('I') + ' est le milieu de [' + n('AB') + '] et ' + n('J') + ' est le milieu de [' + n('AC') + '].';
        if (q.rang === 1) return [T.p(n('ABC') + ' est un triangle.'), T.p('Place les points ' + n('I') + ' et ' + n('J') + ' tels que ' + n('I') + ' soit le milieu de [' + n('AB') + '] et ' + n('J') + ' le milieu de [' + n('AC') + '].'), h('p', { 'class': 'mode' }, G.ordre([n('I'), n('J')]))];
        if (q.rang === 2) return [T.p(n('ABC') + ' est un triangle. ' + milieux), h('p', {}, ['Les droites (' + n('BC') + ') et (' + n('IJ') + ') semblent ', champ('rel')]),
          T.p('On donne ' + T.egal(n('BC'), T.cm(2 * q.ij)) + '. Mesure [' + n('IJ') + '] avec la règle graduée.'), h('p', {}, ['Une mesure donne : ' + n('IJ') + ' = ', T.unite(champ('ij'))]), h('p', {}, ['On remarque que 2 × ' + n('IJ') + ' = ', champ('nom')])];
        if (q.vise) return [T.p(milieux), T.p('Déplace le point ' + n(q.mobile) + ' pour obtenir ' + Object.keys(q.vise).map(function (s) { return T.egal(n(s), T.cm(q.vise[s])); }).join(' et ') + '.'),
          T.p('Les droites (' + n('IJ') + ') et (' + n('BC') + ') semblent-elles rester parallèles ?'), champ('r1'), T.p('Le segment [' + n('IJ') + '] semble-t-il mesurer la moitié du segment [' + n('BC') + '] ?'), champ('r2')];
        return [T.p('Complète la conjecture. Tu peux encore déplacer le point ' + n(q.mobile) + '.'), h('p', {}, ['Dans un triangle, si une droite passe par les milieux de deux côtés, alors cette droite et le troisième côté semblent ', champ('w1'), '.']),
          h('p', {}, ['Le segment qui joint les milieux de deux côtés semble mesurer la ', champ('w2'), ' du troisième côté.'])];
      },
      etapes: function (q) {
        if (q.rang === 1) return [T.etapeMilieu(q, 'A', 'B', 'I'), T.etapeMilieu(q, 'A', 'C', 'J')];
        if (q.rang === 2) { const x = q.P.I[0] < q.P.J[0] ? ['I', 'J'] : ['J', 'I']; return [{ texte: 'La règle graduée, posée le long de [' + T.nom(q, 'IJ') + '], donne ' + T.egal(T.nom(q, 'IJ'), T.cm(q.ij)) + '.', instruments: { regle: G.regle(q.P[x[0]], q.P[x[1]]) } }]; }
        return [{ texte: q.vise ? 'Voici une figure qui convient.' : 'Relis les mesures de cette figure.' }];
      },
      explication: function (q) {
        const n = function (r) { return T.nom(q, r); };
        if (q.rang === 1) return n('A' + 'I') + ' = ' + n('IB') + ' et ' + n('AJ') + ' = ' + n('JC') + '.';
        if (q.rang === 2) return 'Les droites semblent parallèles, et ' + n('IJ') + ' semble égal à la moitié de ' + n('BC') + ' : 2 × ' + T.cm(q.ij) + ' = ' + T.cm(2 * q.ij) + '.';
        if (q.vise) return 'Quand on déplace le point, les droites semblent rester parallèles, et ' + n('IJ') + ' semble rester égal à la moitié de ' + n('BC') + '.';
        return 'C’est une conjecture : on l’a observée sur plusieurs figures, il reste à la démontrer.';
      },
      aide: function (zone) {
        G.liseAide(zone, 'Une conjecture est une propriété que l’on observe sur plusieurs figures, avant de la démontrer.', [
          'Le milieu d’un segment est à égale distance de ses extrémités : mesure le segment, puis divise sa longueur par 2.',
          'Pour savoir si deux droites semblent parallèles, regarde si l’écart entre elles reste le même.',
          'Pour comparer deux longueurs, mesure-les ou lis les mesures affichées, puis calcule le double ou la moitié.',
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
