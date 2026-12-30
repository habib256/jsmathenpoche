/*
 * 4G5s5ex4.js — « Cosinus et pyramide »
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
    id: '4G5s5ex4',
    titre: 'Cosinus et pyramide',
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
    preparer: function (alea) {
      const l = alea.parmi(3, [1, 2, 3, 4, 5]), sens = alea.un(['adjacent', 'hypotenuse']);
      return [[l[0], 'angle'], [l[1], 'angle'], [l[2], sens], [2, sens === 'adjacent' ? 'hypotenuse' : 'adjacent', 'BDC'], [alea.un([2, 3, 4, 5]), 'volume']];
    },
    // Angles que l'on peut demander, par solide : [angle, triangle, sommet de l'angle droit].
    ANGLES: { 1: [['BDA', 'ABD', 'B'], ['BAD', 'ABD', 'B']], 2: [['ADB', 'ABD', 'B'], ['BDC', 'BCD', 'C'], ['BAC', 'ABC', 'B']], 3: [['ASH', 'SHA', 'H'], ['SAH', 'SHA', 'H'], ['BSH', 'SHB', 'H'], ['SBH', 'SHB', 'H']], 4: [['ACB', 'ABC', 'B'], ['DAE', 'AED', 'E']], 5: [['BSH', 'SHB', 'H'], ['BAH', 'AHB', 'H']] },
    LONGUEURS: { 1: ['BDA', 'ABD', 'B'], 2: ['BAC', 'ABC', 'B'], 3: ['SBH', 'SHB', 'H'], 4: ['ADE', 'AED', 'E'], 5: ['BSH', 'SHB', 'H'] },
    tirer: function (numero, alea, partie) {
      const K = MEP.mesures4G5, s = partie.serie[numero - 1], n = s[0], but = s[1];
      const a = but === 'volume' ? null : s[2] ? exo.ANGLES[n].filter(function (x) { return x[0] === s[2]; })[0] : but === 'angle' ? alea.un(exo.ANGLES[n]) : exo.LONGUEURS[n], variante = but === 'volume' ? alea.un(['a', 'b']) : '';
      return K.jusqua(function () {
        const q = { n: n, but: but, a: a, d: exo.dimensions(alea, n, a ? a[1] : ''), variante: variante };
        if (!q.d) return null;
        if (a) { // les trois longueurs du triangle rectangle sont décimales
          const c = exo.cotes(q);
          if (!c.adj || !c.opp || !c.hyp) return null;
          const angle = 'acos(' + c.adj + '/' + c.hyp + ')';
          if (!K.net(angle, 0)) return null;
          if (but !== 'angle') q.m = K.degres(angle);
        } else q.m = exo.angleVolume(q);
        const t = q.m === null ? null : exo.travail(q);
        return t && K.net(t.calcul, t.rang) ? q : null;
      });
    },
    dimensions: function (alea, n, t) { // en dixièmes ; triangle t : côtés exacts
      const R = MEP.mesures4G5.racine, e = alea.entier, d = {}, pres = function (x) { return Math.round(Math.sqrt(x)); };
      if (n === 1) { d.AB = d.BC = e(100, 150); d.BD = e(120, 220); d.AD = R(d.AB * d.AB + d.BD * d.BD); return d; }
      if (n === 2) { d.AB = e(100, 150); d.BC = e(100, 170); d.BD = e(120, 220); if (d.BD < d.BC + 15) return null; d.CD = (t === 'BCD' ? R : pres)(d.BD * d.BD - d.BC * d.BC); d.AD = (t === 'ABD' ? R : pres)(d.AB * d.AB + d.BD * d.BD); d.AC = (t === 'ABC' ? R : pres)(d.AB * d.AB + d.BC * d.BC); return d; }
      if (n === 3) {
        if (t === 'SHB') { d.BH = e(100, 150); d.SH = e(100, 150); d.BS = R(d.BH * d.BH + d.SH * d.SH); if (!d.BS || 100 * d.BH <= 69 * d.BS || 100 * d.BH >= 81 * d.BS) return null; d.AH = Math.round(3 * d.BH / 11); }
        else if (t) { d.AH = e(40, 60); d.SH = e(100, 150); if (2 * d.SH <= 3 * d.AH) return null; d.AS = R(d.AH * d.AH + d.SH * d.SH); d.BH = Math.round(11 * d.AH / 3); }
        else { const k = e(10, 20); d.AB = 8 * k; d.AH = 3 * k; d.BH = 11 * k; d.AD = 6 * k; d.AS = 10 * Math.round(95 * k / 100); d.SH = pres(d.AS * d.AS - d.AH * d.AH); }
        d.AB = d.BH - d.AH; d.AD = d.AD || Math.round(3 * d.AB / 4);
        return d;
      }
      if (n === 4) { d.AB = d.AE = e(100, 150); d.BC = d.ED = e(100, 170); d.BE = 2 * e(60, 110); if (!(d.AB < d.BC && d.BC < d.BE && d.BE < 2 * d.AB)) return null; d.AC = d.AD = (t ? R : pres)(d.AB * d.AB + d.BC * d.BC); d.AH = pres(d.AB * d.AB - d.BE * d.BE / 4); return d; }
      d.AC = e(100, 149); d.AB = e(101, 150); d.SH = e(100, 150); d.AH = Math.floor((6 * d.AC + 5) / 10);
      if (t !== 'SHB' && !(d.SH > d.AB && d.AB > d.AC) || d.AB <= d.AH + 20) return null;
      if (t === 'SHB') { d.BH = e(80, 130); d.AB = pres(d.AH * d.AH + d.BH * d.BH); } else d.BH = (t ? R : pres)(d.AB * d.AB - d.AH * d.AH);
      d.BS = (t === 'SHB' ? R : pres)(d.BH * d.BH + d.SH * d.SH); d.AS = pres(d.AH * d.AH + d.SH * d.SH);
      return d;
    },
    cotes: function (q) { // noms et valeurs des côtés du triangle rectangle étudié
      const s = q.a[0][1], o = q.a[2], x = q.a[1].split('').filter(function (y) { return y !== s && y !== o; })[0], de = function (a, b) { return q.d[a + b] || q.d[b + a]; };
      return { s: s, adj: de(s, o), opp: de(x, o), hyp: de(s, x), noms: [s + o, x + o, s + x] };
    },
    // Volume : longueurs données, angle donné [nom, adjacent, hypoténuse].
    DONNEES: { '2': [['AB', 'BD'], 'BDC', 'CD', 'BD'], '3': [['AB', 'AD', 'AS'], 'ASH', 'SH', 'AS'], '4a': [['BE', 'AH', 'AC'], 'ACB', 'BC', 'AC'], '4b': [['BC', 'AB'], 'ABE', 'BE', 'AB'], '5a': [['BH', 'AC', 'AS'], 'ASH', 'SH', 'AS'], '5b': [['SH', 'AC', 'AB'], 'ABH', 'BH', 'AB'] },
    donneesVolume: function (q) { return exo.DONNEES[q.n > 3 ? q.n + q.variante : q.n]; },
    angleVolume: function (q) { const x = exo.donneesVolume(q); return MEP.mesures4G5.degres('acos(' + q.d[x[2]] + '/' + (x[1] === 'ABE' ? 2 * q.d.AB : q.d[x[3]]) + ')'); },
    travail: function (q) {
      const K = MEP.mesures4G5, d = q.d, v = function (n) { return K.v(d[n]); };
      if (q.a) {
        const c = exo.cotes(q), w = {};
        if (q.but !== 'adjacent') w[c.noms[0]] = c.adj;
        if (q.but !== 'hypotenuse') w[c.noms[2]] = c.hyp;
        return K.cosinus({ triangle: q.a[1], droit: q.a[2], angle: c.s, cherche: q.but, mesure: q.m, valeurs: w, unite: 'cm' });
      }
      const m = q.m, n = 90 - m, ar = function (c, r) { return MEP.saisi(MEP.arrondiReel(c, r)); }, P = function (l) { return '(' + l.join('×') + ')'; };
      const vol = function (longueurs, facteur, diviseur, dit) { // longueurs calculées ; facteur : produit des longueurs données
        return K.volume({ calcul: P(longueurs.concat(facteur)) + '/' + diviseur, sans: P(longueurs.concat(facteur)) + '/' + diviseur / 3, arrondis: [0, 1, 2].map(function (r) { return P(longueurs.map(function (x) { return ar(x, r); }).concat(facteur)) + '/' + diviseur; }), dit: dit });
      };
      const de = function (l, a) { return v(l) + '×cos(' + a + ')'; }, dit = function (nom, l, a) { return nom + ' = ' + l + ' × cos(' + a + '°) = ' + v(l) + ' × cos(' + a + '°)'; }, comp = 'Les angles aigus d’un triangle rectangle sont complémentaires : 90° − ' + m + '° = ' + n + '°.';
      if (q.n === 2) return vol([de('BD', m), de('BD', n)], [v('AB')], 6, ['Dans le triangle BCD rectangle en C : ' + dit('CD', 'BD', m) + '. ' + comp + ' ' + dit('BC', 'BD', n) + '.', 'La base BCD est un triangle rectangle et [AB] est la hauteur : volume = (BC × CD ÷ 2) × AB ÷ 3.']);
      if (q.n === 3) return vol([de('AS', m)], [v('AB'), v('AD')], 3, ['Dans le triangle SHA rectangle en H : ' + dit('SH', 'AS', m) + '.', 'Volume = AB × AD × SH ÷ 3 = ' + v('AB') + ' × ' + v('AD') + ' × SH ÷ 3.']);
      if (q.n === 4 && q.variante === 'a') return vol([de('AC', m)], [v('BE'), v('AH')], 3, ['Dans le triangle ABC rectangle en B : ' + dit('BC', 'AC', m) + '.', 'Volume = BC × BE × AH ÷ 3 = BC × ' + v('BE') + ' × ' + v('AH') + ' ÷ 3.']);
      if (q.n === 4) return vol([de('AB', m), de('AB', n)], ['2', v('BC')], 3, ['Dans le triangle ABH rectangle en H : ' + dit('BH', 'AB', m) + ', et BE = 2 × BH. ' + comp + ' ' + dit('AH', 'AB', n) + '.', 'Volume = BC × BE × AH ÷ 3 = ' + v('BC') + ' × BE × AH ÷ 3.']);
      if (q.variante === 'a') return vol([de('AS', m)], [v('BH'), v('AC')], 6, ['Dans le triangle SHA rectangle en H : ' + dit('SH', 'AS', m) + '.', 'Volume = (AC × BH ÷ 2) × SH ÷ 3 = (' + v('AC') + ' × ' + v('BH') + ' ÷ 2) × SH ÷ 3.']);
      return vol([de('AB', m)], [v('SH'), v('AC')], 6, ['Dans le triangle ABH rectangle en H : ' + dit('BH', 'AB', m) + '.', 'Volume = (AC × BH ÷ 2) × SH ÷ 3 = (' + v('AC') + ' × BH ÷ 2) × ' + v('SH') + ' ÷ 3.']);
    },
    deduire: function (nom, q, r) { if (!exo.deduites) exo.deduites = MEP.mesures4G5.monter({ travail: exo.travail }); return exo.deduites[nom](q, r); },
    verifier: function (q, r) { return exo.deduire('verifier', q, r); },
    fautes: function (q, r) { return exo.deduire('fautes', q, r); },
    solution: function (q) { return exo.deduire('solution', q); },
    explication: function (q) { return exo.deduire('explication', q); },
    saisie: function (q) { return exo.deduire('saisie', q); },
    autresJustes: function (q) { return exo.deduire('autresJustes', q); },
    exemples: function (q) { return exo.deduire('exemples', q); },
    connues: function (q) { // longueurs écrites dans l'énoncé
      if (!q.a) return exo.donneesVolume(q)[0];
      const n = exo.cotes(q).noms.map(function (x) { return q.d[x] ? x : x[1] + x[0]; });
      return q.but === 'angle' ? n : [q.but === 'adjacent' ? n[2] : n[0]];
    },
    consigne: function (q, champ) {
      const K = MEP.mesures4G5, l = exo.connues(q).map(function (x) { return K.egal(x, q.d[x]); }), angle = q.a ? q.a[0] : exo.donneesVolume(q)[1], dit = MEP.formule('ang(' + angle + ')'), noms = q.a ? exo.cotes(q).noms : [];
      return [K.solidePyramide(q.n), K.p(q.but === 'angle' ? 'On donne ' + K.et(l) + '.' : ['On donne ' + l.join(', ') + ' et ', dit, ' = ' + q.m + '°.']),
        K.p(q.but === 'angle' ? ['Calcule la mesure de l’angle ', dit, ', arrondie au degré.'] : q.but === 'volume' ? 'Calcule le volume de cette pyramide, arrondi à l’unité. N’arrondis qu’à la fin des calculs.' : 'Calcule la longueur ' + noms[q.but === 'adjacent' ? 0 : 2] + ', arrondie au dixième.')]
        .concat(K.fin(exo.travail(q), champ));
    },
    figure: function (q, zone) {
      const K = MEP.mesures4G5, c = {}, angle = (q.a ? q.a[0] : exo.donneesVolume(q)[1]).split('');
      exo.connues(q).forEach(function (x) { c[x] = K.cm(q.d[x]); });
      K.pyramide(zone, q.n, q.d, { cotes: c, angles: [{ points: angle, nom: q.but === 'angle' ? '?' : q.m + '°' }] });
    },
    aide: function (zone) {
      const K = MEP.mesures4G5;
      K.pyramide(zone, 1, { AB: 60, BC: 60, BD: 80 }, { cotes: { AB: '6 cm' }, angles: [{ points: ['B', 'A', 'C'], nom: '45°' }] });
      K.exemple(zone, ['Cherche le triangle rectangle qui contient l’angle et la longueur de l’énoncé. Le cosinus d’un angle aigu est le quotient du côté adjacent par l’hypoténuse.', ['Exemple : dans le triangle ABC rectangle en B, ', K.f('cos(ang(BAC)) = AB/AC'), '. Avec AB = 6 cm et un angle de 45° : AC = 6 ÷ cos(45°) ≈ 8,5 cm.'], 'Si on connaît l’hypoténuse : AB = AC × cos(angle de sommet A).', 'Si on cherche l’angle, on utilise la touche cos⁻¹ avec le quotient.', 'Volume d’une pyramide = (aire de la base × hauteur) ÷ 3.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
