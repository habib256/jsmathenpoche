/*
 * 4G5s5ex1.js — « Pythagore et cône »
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
    id: '4G5s5ex1',
    titre: 'Pythagore et cône',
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
    // Longueurs en dixièmes. n : 1 génératrice, 2 rayon, 3 hauteur, 4 volume (rayon à trouver), 5 volume (hauteur à trouver).
    tirer: function (numero, alea) {
      const K = MEP.mesures4G5, base = { n: numero, l: K.lettres(alea, 3), u: K.unite(alea) };
      return Object.assign(base, K.jusqua(function () {
        let d;
        if (numero > 3) d = alea.un(K.triplets());
        else { d = { r: alea.entier(100, 150), h: alea.entier(120, 220) }; d.g = Number(MEP.arrondiReel('√(' + (d.r * d.r + d.h * d.h) + ')', 0).texte()); }
        return K.net(exo.travail(Object.assign({}, base, d)).calcul, numero > 3 ? 0 : 1) ? d : null;
      }));
    },
    travail: function (q) {
      const K = MEP.mesures4G5, S = q.l[0], O = q.l[1], A = q.l[2], t = S + O + A, v = {};
      if (q.n !== 1) v[S + A] = q.g;
      if (q.n === 1 || q.n === 2 || q.n === 4) v[S + O] = q.h;
      if (q.n === 1 || q.n === 3 || q.n === 5) v[O + A] = q.r;
      if (q.n < 4) return K.pythagore({ triangle: t, droit: O, cherche: [S + A, O + A, S + O][q.n - 1], valeurs: v, unite: q.u });
      const r = K.v(q.r), h = K.v(q.h), g = K.v(q.g), c = r + '²×π×' + h;
      return K.volume({ calcul: '(' + c + ')/3', sans: c, unite: q.u, dit: [q.n === 4 ? 'Le triangle ' + t + ' est rectangle en ' + O + ' : ' + O + A + '² = ' + g + '² − ' + h + '², donc ' + O + A + ' = ' + r + ' ' + q.u + '.' : 'Le triangle ' + t + ' est rectangle en ' + O + ' : ' + S + O + '² = ' + g + '² − ' + r + '², donc ' + S + O + ' = ' + h + ' ' + q.u + '.', 'Volume = (' + O + A + '² × π × ' + S + O + ') ÷ 3 = (' + r + '² × π × ' + h + ') ÷ 3.'] });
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
      const K = MEP.mesures4G5, S = q.l[0], O = q.l[1], A = q.l[2], g = K.egal(S + A, q.g, q.u), h = K.egal(S + O, q.h, q.u), r = K.egal(O + A, q.r, q.u);
      return [K.presenter(q), K.p('On précise que ' + { 1: h + ' et ' + r, 2: h + ' et ' + g, 3: r + ' et ' + g, 4: h + ' et ' + g, 5: r + ' et ' + g }[q.n] + '.'),
        K.p({ 1: 'Trouve la longueur de la génératrice [' + S + A + '], arrondie au dixième.', 2: 'Trouve le rayon [' + O + A + '] du disque de base, arrondi au dixième.', 3: 'Trouve la hauteur [' + S + O + '] de ce cône, arrondie au dixième.', 4: 'Calcule le volume de ce cône, arrondi à l’unité. Tu devras d’abord calculer le rayon.', 5: 'Calcule le volume de ce cône, arrondi à l’unité. Tu devras d’abord calculer la hauteur.' }[q.n])]
        .concat(K.fin(exo.travail(q), champ));
    },
    figure: function (q, zone) {
      const K = MEP.mesures4G5, c = {};
      if (q.n !== 1) c.g = K.cm(q.g, q.u);
      if (q.n === 1 || q.n === 2 || q.n === 4) c.h = K.cm(q.h, q.u);
      if (q.n === 1 || q.n === 3 || q.n === 5) c.r = K.cm(q.r, q.u);
      K.cone(zone, q, { cotes: c });
    },
    aide: function (zone) {
      const K = MEP.mesures4G5;
      K.cone(zone, { l: ['K', 'I', 'J'], r: 60, h: 80, g: 100 }, { cotes: { h: '8 cm', r: '6 cm' } });
      K.exemple(zone, ['La hauteur d’un cône est perpendiculaire au disque de base : le triangle KIJ est rectangle en I.', 'Propriété de Pythagore : KJ² = KI² + IJ². Avec KI = 8 cm et IJ = 6 cm : KJ² = 64 + 36 = 100, donc KJ = 10 cm.', 'Si on connaît la génératrice [KJ], on trouve un autre côté par une soustraction : IJ² = KJ² − KI².', 'Volume d’un cône = (rayon² × π × hauteur) ÷ 3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
