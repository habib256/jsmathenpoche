/*
 * 4G5s5ex3.js — « Cosinus et cône »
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
    id: '4G5s5ex3',
    titre: 'Cosinus et cône',
    questions: 5,
    essais: 2,
    modules: ['solides', 'demonstration', 'nombres', 'nombres-reels', 'formules', 'champs', 'exercices/communs/4G5s3solides', 'exercices/communs/4G5s3mesures'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', '^', 'inverse', '×10^'] },
    brouillon: { avec: ['cos(', 'π', '≈'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', intermediaire: 'Presque ! Tu as sans doute arrondi un résultat avant la fin : garde toutes les décimales jusqu’au bout.' },
    messages: {
      faux: function (q, r) { const t = exo.travail(q); return t.modele ? MEP.direFautes(t.modele.analyser(r).nombre) : 'Faux !'; },
      tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !', tiers: 'Faux ! As-tu bien divisé par 3 ?'
    },
    // n : 1 angle au sommet, 2 angle à la base, 3 hauteur, 4 génératrice, 5 volume. q.haut : l'angle donné est au sommet du cône.
    tirer: function (numero, alea) {
      const K = MEP.mesures4G5, base = { n: numero, l: K.lettres(alea, 3), u: K.unite(alea), haut: numero === 1 || numero === 3 || numero === 5 && alea.un([true, false]) };
      return Object.assign(base, K.jusqua(function () {
        const d = Object.assign({}, alea.un(K.triplets())), c = 'acos(' + (base.haut ? d.h : d.r) + '/' + d.g + ')';
        d.m = K.degres(c);
        const t = exo.travail(Object.assign({}, base, d));
        return K.net(c, 0) && K.net(t.calcul, t.rang) ? d : null;
      }));
    },
    travail: function (q) {
      const K = MEP.mesures4G5, S = q.l[0], O = q.l[1], A = q.l[2], t = S + O + A, v = {}, cos = function (x) { return K.cosinus(Object.assign({ triangle: t, droit: O, unite: q.u, valeurs: v }, x)); };
      if (q.n !== 4) v[S + A] = q.g;
      if (q.n === 1) v[S + O] = q.h;
      if (q.n === 2 || q.n === 4) v[O + A] = q.r;
      if (q.n === 1) return cos({ angle: S, cherche: 'angle' });
      if (q.n === 2) return cos({ angle: A, cherche: 'angle' });
      if (q.n === 3) return cos({ angle: S, cherche: 'adjacent', mesure: q.m });
      if (q.n === 4) return cos({ angle: A, cherche: 'hypotenuse', mesure: q.m });
      // Volume : r et h par le cosinus de chacun des deux angles aigus.
      const g = K.v(q.g), a = q.m, b = 90 - q.m, ch = g + '×cos(' + (q.haut ? a : b) + ')', cr = g + '×cos(' + (q.haut ? b : a) + ')', ar = function (c, n) { return MEP.saisi(MEP.arrondiReel(c, n)); }, vol = function (r, h) { return '((' + r + ')²×π×' + h + ')'; };
      const angleS = q.haut ? a : b, angleA = q.haut ? b : a;
      return K.volume({ calcul: vol(cr, ch) + '/3', sans: vol(cr, ch), unite: q.u, arrondis: [0, 1, 2].map(function (n) { return vol(ar(cr, n), ar(ch, n)) + '/3'; }),
        dit: ['Les angles aigus du triangle ' + t + ' sont complémentaires : l’autre angle mesure 90° − ' + a + '° = ' + b + '°.', S + O + ' = ' + S + A + ' × cos(' + angleS + '°) = ' + g + ' × cos(' + angleS + '°) et ' + O + A + ' = ' + S + A + ' × cos(' + angleA + '°) = ' + g + ' × cos(' + angleA + '°).', 'Volume = (' + O + A + '² × π × ' + S + O + ') ÷ 3.'] });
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
      const K = MEP.mesures4G5, S = q.l[0], O = q.l[1], A = q.l[2], g = K.egal(S + A, q.g, q.u), h = K.egal(S + O, q.h, q.u), r = K.egal(O + A, q.r, q.u), angle = q.haut ? O + S + A : O + A + S, dit = function () { return MEP.formule('ang(' + angle + ')'); };
      const donnees = q.n < 3 ? [r + ', ' + h + ' et ' + g] : [(q.n === 4 ? r : g) + ' et ', dit(), ' = ' + q.m + '°'];
      const but = q.n < 3 ? ['Calcule la mesure de l’angle ', dit(), ', arrondie au degré.'] : q.n === 3 ? ['Calcule la hauteur [' + S + O + '] de ce cône, arrondie au dixième.'] : q.n === 4 ? ['Calcule la longueur de la génératrice [' + S + A + '], arrondie au dixième.'] : ['Calcule le volume de ce cône, arrondi à l’unité. N’arrondis qu’à la fin des calculs.'];
      return [K.presenter(q), K.p(['On précise que '].concat(donnees, ['.'])), K.p(but)].concat(K.fin(exo.travail(q), champ));
    },
    figure: function (q, zone) {
      const K = MEP.mesures4G5, S = q.l[0], O = q.l[1], A = q.l[2], c = {};
      if (q.n !== 4) c.g = K.cm(q.g, q.u);
      if (q.n < 3) c.h = K.cm(q.h, q.u);
      if (q.n < 3 || q.n === 4) c.r = K.cm(q.r, q.u);
      K.cone(zone, q, { cotes: c, angles: [{ points: q.haut ? [O, S, A] : [O, A, S], nom: q.n < 3 ? '?' : q.m + '°' }] });
    },
    aide: function (zone) {
      const K = MEP.mesures4G5;
      K.cone(zone, { l: ['K', 'I', 'J'], r: 60, h: 80, g: 100 }, { cotes: { h: '8 cm', g: '10 cm' }, angles: [{ points: ['I', 'K', 'J'], nom: '?' }] });
      K.exemple(zone, ['La hauteur est perpendiculaire au disque de base : le triangle KIJ est rectangle en I, et son hypoténuse est la génératrice [KJ].', ['Le cosinus d’un angle aigu est le quotient du côté adjacent par l’hypoténuse : ', K.f('cos(ang(IKJ)) = KI/KJ = 8/10'), '. La touche cos⁻¹ donne environ 37°.'],
        'Pour une longueur : KI = KJ × cos(angle de sommet K), et KJ = KI ÷ cos(angle de sommet K).', 'Les deux angles aigus d’un triangle rectangle ont pour somme 90° : on peut donc calculer aussi IJ = KJ × cos(angle de sommet J).', 'Volume d’un cône = (rayon² × π × hauteur) ÷ 3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
