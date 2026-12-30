/*
 * 4G5s5ex2.js — « Pythagore et pyramide »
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
    id: '4G5s5ex2',
    titre: 'Pythagore et pyramide',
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
    preparer: function (alea) { return alea.melange([1, 2, 3]).concat(alea.melange([4, 5])); }, // les solides de l'exercice d'origine
    tirer: function (numero, alea, partie) {
      const K = MEP.mesures4G5, n = partie.serie[numero - 1], R = K.racine, but = n === 1 ? alea.un(['AC', 'AD']) : n === 2 ? alea.un(['AC', 'AD', 'CD']) : n === 3 ? 'SH' : 'V';
      return K.jusqua(function () {
        const d = {}, q = { n: n, but: but, d: d };
        if (n === 1) { d.AB = d.BC = alea.entier(100, 150); d.BD = alea.entier(120, 220); }
        if (n === 2) { d.AB = alea.entier(100, 150); d.BC = alea.entier(100, 170); d.BD = alea.entier(120, 220); if (d.BD < d.BC + 15) return null; d.CD = Math.round(Math.sqrt(d.BD * d.BD - d.BC * d.BC)); }
        if (n === 3) { const k = alea.entier(10, 20); d.AB = 8 * k; d.BH = 11 * k; d.AH = 3 * k; d.AD = 6 * k; d.AS = 10 * Math.round(95 * k / 100); d.SH = Math.round(Math.sqrt(d.AS * d.AS - d.AH * d.AH)); }
        if (n === 4) { // AH décimal exact
          d.AB = alea.entier(100, 150); d.BE = 2 * alea.entier(60, 110); d.BC = alea.entier(100, 170);
          if (!(d.AB < d.BC && d.BC < d.BE && d.BE < 2 * d.AB)) return null;
          d.AH = R(d.AB * d.AB - d.BE * d.BE / 4); if (!d.AH) return null;
        }
        if (n === 5) { // BH décimal exact
          d.AC = alea.entier(100, 149); d.AB = alea.entier(101, 150); d.SH = alea.entier(100, 150); d.AH = Math.floor((6 * d.AC + 5) / 10);
          if (!(d.SH > d.AB && d.AB > d.AC)) return null;
          d.BH = R(d.AB * d.AB - d.AH * d.AH); if (!d.BH) return null;
        }
        const t = exo.travail(q);
        return K.net(t.calcul, t.rang) ? q : null;
      });
    },
    travail: function (q) {
      const K = MEP.mesures4G5, d = q.d, w = function (l) { const r = {}; l.forEach(function (x) { r[x] = d[x]; }); return r; }, v = function (x) { return K.v(d[x]); };
      const py = function (triangle, droit, valeurs) { return K.pythagore({ triangle: triangle, droit: droit, cherche: q.but, valeurs: w(valeurs), unite: 'cm' }); };
      if (q.n === 1) return q.but === 'AC' ? py('ABC', 'B', ['AB', 'BC']) : py('ABD', 'B', ['AB', 'BD']);
      if (q.n === 2) return q.but === 'AC' ? py('ABC', 'B', ['AB', 'BC']) : q.but === 'AD' ? py('ABD', 'B', ['AB', 'BD']) : py('BCD', 'C', ['BD', 'BC']);
      if (q.n === 3) { const t = py('SHA', 'H', ['AS', 'AH']); t.dit.unshift(K.p('AH = BH − AB = ' + v('BH') + ' − ' + v('AB') + ' = ' + v('AH') + ' cm.')); return t; }
      if (q.n === 4) { const c = v('AH') + '×' + v('BC') + '×' + v('BE'); return K.volume({ calcul: '(' + c + ')/3', sans: c, dit: ['H est le milieu de [BE] : BH = ' + MEP.decimal(d.BE / 2, 1).texte() + ' cm. Le triangle ABH est rectangle en H : AH² = AB² − BH², donc AH = ' + v('AH') + ' cm.', 'Volume = (BC × BE × AH) ÷ 3 = (' + v('BC') + ' × ' + v('BE') + ' × ' + v('AH') + ') ÷ 3.'] }); }
      const c = v('AC') + '×' + v('BH') + '×' + v('SH');
      return K.volume({ calcul: '(' + c + ')/6', sans: '(' + c + ')/2', dit: ['Le triangle ABH est rectangle en H : BH² = AB² − AH², donc BH = ' + v('BH') + ' cm.', 'Aire de ABC = (AC × BH) ÷ 2, donc volume = (AC × BH ÷ 2) × SH ÷ 3 = (' + v('AC') + ' × ' + v('BH') + ' ÷ 2) × ' + v('SH') + ' ÷ 3.'] });
    },
    deduire: function (nom, q, r) { if (!exo.deduites) exo.deduites = MEP.mesures4G5.monter({ travail: exo.travail }); return exo.deduites[nom](q, r); },
    verifier: function (q, r) { return exo.deduire('verifier', q, r); },
    fautes: function (q, r) { return exo.deduire('fautes', q, r); },
    solution: function (q) { return exo.deduire('solution', q); },
    explication: function (q) { return exo.deduire('explication', q); },
    saisie: function (q) { return exo.deduire('saisie', q); },
    autresJustes: function (q) { return exo.deduire('autresJustes', q); },
    exemples: function (q) { return exo.deduire('exemples', q); },
    donnees: function (q) {
      if (q.n === 1) return q.but === 'AC' ? ['AB', 'BC'] : ['AB', 'BC', 'BD'];
      if (q.n === 2) return ['AB', 'BC', 'BD'];
      return { 3: ['AB', 'BH', 'AS'], 4: ['AB', 'BC', 'BE'], 5: ['SH', 'AB', 'AC', 'AH'] }[q.n];
    },
    consigne: function (q, champ) {
      const K = MEP.mesures4G5;
      return [K.solidePyramide(q.n), K.p('On donne ' + K.et(exo.donnees(q).map(function (x) { return K.egal(x, q.d[x]); })) + '.'),
        K.p(q.n < 3 ? 'Calcule la longueur ' + q.but + ', arrondie au dixième.' : q.n === 3 ? 'Calcule la hauteur SH, arrondie au dixième. On calculera d’abord AH.' : 'Calcule le volume de cette pyramide, arrondi à l’unité. Tu devras d’abord calculer ' + (q.n === 4 ? 'la hauteur AH.' : 'BH.'))]
        .concat(K.fin(exo.travail(q), champ));
    },
    figure: function (q, zone) { const K = MEP.mesures4G5, c = {}; exo.donnees(q).forEach(function (x) { if (!(q.n === 3 && x === 'BH')) c[x] = K.cm(q.d[x]); }); K.pyramide(zone, q.n, q.d, { cotes: c }); },
    aide: function (zone) {
      const K = MEP.mesures4G5;
      K.pyramide(zone, 2, { AB: 60, BC: 80, BD: 100, CD: 60 }, { cotes: { AB: '6 cm', BC: '8 cm' } });
      K.exemple(zone, ['Cherche un triangle rectangle qui a pour côté la longueur cherchée et dont tu connais les deux autres côtés.', 'Exemple : AB = 6 cm et BC = 8 cm. Le triangle ABC est rectangle en B, donc d’après la propriété de Pythagore : AC² = AB² + BC² = 36 + 64 = 100, et AC = 10 cm.', 'Pour un côté de l’angle droit, on soustrait : AB² = AC² − BC².', 'Volume d’une pyramide = (aire de la base × hauteur) ÷ 3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
