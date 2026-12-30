/*
 * 4G5s5ex5.js — « Thalès »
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
    id: '4G5s5ex5',
    titre: 'Thalès',
    questions: 5,
    essais: 2,
    modules: ['solides', 'demonstration', 'nombres', 'nombres-reels', 'formules', 'champs', 'exercices/communs/4G5s3solides', 'exercices/communs/4G5s3mesures'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['cos', 'sin', 'tan', 'acos', 'asin', 'atan', '^', 'inverse', '×10^'] },
    brouillon: { avec: ['π', '≈'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', intermediaire: 'Presque ! Tu as sans doute arrondi un résultat avant la fin : garde toutes les décimales jusqu’au bout.' },
    messages: {
      faux: function (q, r) { const t = exo.travail(q); return t.modele ? MEP.direFautes(t.modele.analyser(r).nombre) : 'Faux !'; },
      tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !', tiers: 'Faux ! As-tu bien divisé par 3 ?'
    },
    // k dixièmes enlevés : petit = grand × (10 − k) ÷ 10. Longueurs du grand cône en dixièmes, du petit en centièmes.
    tirer: function (numero, alea) {
      const K = MEP.mesures4G5, base = { n: numero, l: K.lettres(alea, 5), u: K.unite(alea) };
      if (numero === 1) base.i = alea.entier(0, 2); // la petite longueur connue
      if (numero === 2 || numero === 3) { const o = alea.melange([0, 1, 2]); base.i = o[0]; base.j = o[1]; } // petite et grande longueurs cherchées
      return K.jusqua(function () {
        const q = Object.assign({}, base, alea.un(K.triplets()), { k: alea.entier(2, 7) });
        return numero < 4 || K.net(exo.travail(q).calcul, 0) ? q : null;
      });
    },
    longueurs: function (q) { // [[petite, valeur], …] et [[grande, valeur], …], dans l'ordre SI, SM, IM ; SO, SA, OA
      const S = q.l[0], O = q.l[1], A = q.l[2], I = q.l[3], M = q.l[4], g = [q.h, q.g, q.r];
      return { petites: [S + I, S + M, I + M].map(function (n, i) { return [n, MEP.saisi(MEP.decimal(g[i] * (10 - q.k), 2))]; }), grandes: [S + O, S + A, O + A].map(function (n, i) { return [n, MEP.saisi(MEP.decimal(g[i], 1))]; }) };
    },
    inconnues: function (q) {
      const l = exo.longueurs(q);
      return q.n === 1 ? l.petites.filter(function (x, i) { return i !== q.i; }) : q.n < 4 ? [l.petites[q.i], l.grandes[q.j]] : q.n === 4 ? [l.petites[2]] : [l.petites[0]];
    },
    connues: function (q) {
      const l = exo.longueurs(q), x = exo.inconnues(q).map(function (y) { return y[0]; });
      if (q.n > 3) return [q.n === 4 ? l.petites[0] : l.petites[2], l.grandes[0], l.grandes[2]];
      return l.petites.concat(l.grandes).filter(function (y) { return x.indexOf(y[0]) < 0; });
    },
    travail: function (q) {
      const K = MEP.mesures4G5, S = q.l[0], O = q.l[1], A = q.l[2], I = q.l[3], M = q.l[4], l = exo.longueurs(q), v = {};
      if (q.n < 4) {
        exo.connues(q).forEach(function (x) { v[x[0]] = x[1]; });
        const m = MEP.modeleThales({ petit: S + I + M, grand: S + O + A, valeurs: v, cherche: exo.inconnues(q).map(function (x) { return x[0]; }), unite: q.u, rang: 2 }, { lignes: ['paralleles', 'rapports', 'nombres', 'resultat'] });
        return { modele: m, dit: [K.p(m.explication)] };
      }
      const si = l.petites[0][1], im = l.petites[2][1], so = l.grandes[0][1], oa = l.grandes[2][1], c = im + '²×π×' + si;
      return K.volume({ calcul: '(' + c + ')/3', sans: c, unite: q.u, dit: ['(' + I + M + ') est parallèle à (' + O + A + '), donc d’après la propriété de Thalès : ' + S + I + ' ÷ ' + S + O + ' = ' + I + M + ' ÷ ' + O + A + '.',
        q.n === 4 ? I + M + ' = (' + oa + ' × ' + si + ') ÷ ' + so + ' = ' + im + ' ' + q.u + '.' : S + I + ' = (' + so + ' × ' + im + ') ÷ ' + oa + ' = ' + si + ' ' + q.u + '.', 'Volume du petit cône = (' + I + M + '² × π × ' + S + I + ') ÷ 3 = (' + im + '² × π × ' + si + ') ÷ 3.'] });
    },
    deduire: function (nom, q, r) { if (!exo.deduites) exo.deduites = MEP.mesures4G5.monter({ travail: exo.travail }); return exo.deduites[nom](q, r); },
    verifier: function (q, r) { return exo.deduire('verifier', q, r); },
    fautes: function (q, r) { return exo.deduire('fautes', q, r); },
    solution: function (q) { return exo.deduire('solution', q); },
    explication: function (q) { return exo.deduire('explication', q); },
    saisie: function (q) { return exo.deduire('saisie', q); },
    autresJustes: function (q) { return exo.deduire('autresJustes', q); },
    exemples: function (q) { return exo.deduire('exemples', q); },
    consigne: function (q, champ) {
      const K = MEP.mesures4G5, S = q.l[0], O = q.l[1], A = q.l[2], I = q.l[3], M = q.l[4], e = function (x) { return x[0] + K.NB + '=' + K.NB + x[1] + K.NB + q.u; }, x = exo.inconnues(q).map(function (y) { return y[0]; });
      return [K.p('Un cône de sommet ' + S + ' a pour base le disque de rayon [' + O + A + ']. On le coupe par un plan parallèle à sa base : la section est le disque de rayon [' + I + M + '].'),
        K.p('Données : (' + I + M + ') // (' + O + A + ') ; ' + K.et(exo.connues(q).map(e)) + '.'),
        K.p(q.n < 4 ? 'Calcule ' + x[0] + ' et ' + x[1] + ' (valeurs exactes).' : 'Calcule le volume du petit cône de sommet ' + S + ' et de rayon [' + I + M + '], arrondi à l’unité. On calculera d’abord ' + x[0] + '.')]
        .concat(K.fin(exo.travail(q), champ));
    },
    figure: function (q, zone) {
      const S = q.l[0], O = q.l[1], A = q.l[2], I = q.l[3], M = q.l[4], points = {}, t = (10 - q.k) / 10;
      points[I] = ['sur', S, O, t]; points[M] = ['sur', S, A, t];
      MEP.mesures4G5.cone(zone, q, { plus: { points: points, segments: [[I, M]], section: { plan: { hauteur: q.h * q.k / 100 } }, droits: [[S, O, A], [S, I, M]] } });
    },
    aide: function (zone) {
      const K = MEP.mesures4G5;
      K.cone(zone, { l: ['K', 'P', 'R'], r: 60, h: 120, g: 134 }, { plus: { points: { T: ['sur', 'K', 'P', .5], U: ['sur', 'K', 'R', .5] }, segments: [['T', 'U']], section: { plan: { hauteur: 6 } } } });
      K.exemple(zone, ['Dans le triangle KPR, T est sur [KP], U est sur [KR] et (TU) est parallèle à (PR).', ['D’après la propriété de Thalès : ', K.f('KT/KP = KU/KR = TU/PR'), '. Les côtés du petit triangle sont tous en haut, ceux du grand triangle tous en bas.'], 'Exemple : KT = 6 cm, KP = 12 cm et PR = 5 cm. Le quotient dont on connaît les deux longueurs est KT ÷ KP = 6 ÷ 12, donc TU = (5 × 6) ÷ 12 = 2,5 cm.', 'Volume d’un cône = (rayon² × π × hauteur) ÷ 3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
