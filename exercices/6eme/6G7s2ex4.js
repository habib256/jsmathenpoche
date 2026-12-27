/*
 * 6G7s2ex4.js — « Longueurs manquantes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Dimensions et nombre de longueurs à trouver, question par question, comme dans l'original.
  const DIMENSIONS = [['8', '10', '12'], ['6', '4', '5'], ['9', '12', '13'], ['3,9', '5,4', '5,8'], ['2,3', '1,7', '1,9'], ['2', '3', '2,5'], ['1,9', '1,7', '2,3'], ['4,2', '3,8', '5'], ['4,2', '3,8', '5'], ['4', '6', '5']];
  const TROUS = [1, 1, 1, 2, 2, 2, 3, 3, 4, 4], NOMS = ['a', 'b', 'c', 'd'];
  const CADRE = [640, 500];
  // Dix formes de patrons où toutes les étiquettes tiennent à l'extérieur : [source, rang, variante, couché].
  const MODELES = [['ETUDES', 3], ['ETUDES', 4], ['ETUDES', 5], ['PATRONS', 0, 0, true], ['PATRONS', 2, 1], ['PATRONS', 2, 2, true], ['PATRONS', 4, 2, true], ['PATRONS', 5, 1], ['PATRONS', 7, 1, true], ['PATRONS', 9, 1]];
  const modele = function (rang) {
    const P = MEP.patrons, m = MODELES[rang], r = m[0] === 'ETUDES' ? P.ETUDES[m[1]] : P.PATRONS[m[1]][m[2]];
    return m[3] ? P.tourner(r) : r;
  };
  const dixiemes = function (t) { return Math.round(Number(t.replace(',', '.')) * 10); };

  const exo = {
    id: '6G7s2ex4',
    titre: 'Longueurs manquantes',
    essais: 2,
    modules: ['figures', 'champs', 'nombres', 'exercices/communs/6G7solides', 'exercices/communs/6G7patrons'],
    remarques: { vide: 'Ta réponse est incomplète !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      justes: function (q, r) { const n = exo.nombreJustes(q, r); return n === 1 ? 'Tu as une réponse correcte !' : 'Tu as ' + n + ' réponses correctes !'; },
      faux: 'Faux !'
    },
    preparer: function (alea) { return alea.melange(MODELES.map(function (m, i) { return i; })); },
    patron: function (numero, rang) {
      const P = MEP.patrons, brut = modele(rang), d = DIMENSIONS[numero - 1].map(dixiemes).sort(function (a, b) { return a - b; }), table = {};
      brut.reduce(function (l, r) { return l.concat(r[2], r[3]); }, []).filter(function (v, i, l) { return l.indexOf(v) === i; }).sort(function (a, b) { return a - b; }).forEach(function (v, i) { table[v] = d[i]; });
      const r = P.etirer(brut, table), b = P.bornes(r), k = Math.min((CADRE[0] - 170) / b[2], (CADRE[1] - 110) / b[3]);
      return P.deplacer(r, (CADRE[0] - k * b[2]) / 2, (CADRE[1] - k * b[3]) / 2, k);
    },
    // Longueur de chaque segment, écrite, et place de son étiquette à l'extérieur du patron.
    bords: function (numero, rang) {
      const P = MEP.patrons, rects = exo.patron(numero, rang), d = DIMENSIONS[numero - 1].slice().sort(function (x, y) { return dixiemes(x) - dixiemes(y); });
      const longueurs = P.segments(rects).map(function (s) { return s.longueur; }), tailles = longueurs.slice().sort(function (x, y) { return x - y; }).filter(function (v, i, l) { return !i || v - l[i - 1] > .01; });
      return P.segments(rects).map(function (s) {
        const rang2 = tailles.filter(function (t) { return t < s.longueur - .01; }).length, large = 46, haut = 26;
        return { texte: d[rang2], pli: s.pli, x: (s.a[0] + s.b[0]) / 2 + s.dehors[0] * (large + 4), y: (s.a[1] + s.b[1]) / 2 + s.dehors[1] * (haut + 4), segment: s };
      }).filter(function (s) { // hors du patron, et dans la feuille
        return !s.pli && s.x > 46 && s.x < CADRE[0] - 46 && s.y > 26 && s.y < CADRE[1] - 26
          && !rects.some(function (r) { return s.x + 44 > r[0] && s.x - 44 < r[0] + r[2] && s.y + 24 > r[1] && s.y - 24 < r[1] + r[3]; });
      });
    },
    tirer: function (numero, alea, partie) {
      const rang = partie.serie[numero - 1], tous = exo.bords(numero, rang), loin = function (l, s) { return l.every(function (i) { return Math.abs(tous[i].x - s.x) > 92 || Math.abs(tous[i].y - s.y) > 52; }); };
      for (let essai = 0; essai < 500; essai++) {
        // Une longueur donnée par dimension, puis les longueurs à trouver, sans que les étiquettes se gênent.
        const ordre = alea.melange(tous.map(function (s, i) { return i; })), donnes = [], trous = [];
        ordre.forEach(function (i) { if (!donnes.some(function (j) { return tous[j].texte === tous[i].texte; }) && loin(donnes, tous[i])) donnes.push(i); });
        ordre.forEach(function (i) { if (trous.length < TROUS[numero - 1] && loin(donnes.concat(trous), tous[i])) trous.push(i); });
        if (donnes.length === 3 && trous.length === TROUS[numero - 1]) return { numero: numero, patron: rang, donnes: donnes, trous: trous };
      }
      throw new Error('6G7s2ex4 : pas de place pour les étiquettes, question ' + numero + ', patron ' + rang);
    },
    solution: function (q) {
      const t = exo.bords(q.numero, q.patron), r = {};
      q.trous.forEach(function (i, k) { r[NOMS[k]] = t[i].texte; });
      return r;
    },
    nombreJustes: function (q, r) { const b = exo.solution(q); return Object.keys(b).filter(function (n) { const v = MEP.lireNombre(r[n]).valeur; return v && v.egale(b[n]); }).length; },
    verifier: function (q, r) {
      const lus = Object.keys(exo.solution(q)).map(function (n) { return MEP.lireNombre(r[n]); }), un = function (f) { return lus.some(f); };
      if (un(function (l) { return l.code === 'vide'; })) return 'vide';
      if (un(function (l) { return !l.valeur; })) return 'ecriture';
      if (un(function (l) { return l.code === 'zeros'; })) return 'zeros';
      const n = exo.nombreJustes(q, r);
      return n === lus.length ? 'juste' : n ? 'justes' : 'faux';
    },
    explication: function () { return 'Les côtés opposés d’un rectangle ont la même longueur, et les segments qui se rejoignent au pliage aussi. Chaque longueur manquante est donc l’une des trois dimensions du pavé.'; },
    exemples: function (q) {
      const b = exo.solution(q), noms = Object.keys(b), avec = function (n, v) { const r = Object.assign({}, b); r[n] = v; return r; }, tous = {};
      noms.forEach(function (n) { tous[n] = '99'; });
      return [[avec('a', '0' + b.a), 'zeros'], [avec('a', b.a + (/,/.test(b.a) ? '0' : ',0')), 'zeros'], [avec('a', '1,,2'), 'ecriture'], [tous, 'faux']].concat(noms.length > 1 ? [[avec('a', '99'), 'justes']] : []);
    },
    consigne: function (q) {
      return [MEP.html('p', {}, 'Voici un patron d’un pavé droit. Toutes les dimensions sont exprimées dans la même unité.'), MEP.html('p', {}, q.trous.length > 1 ? 'Écris les longueurs manquantes.' : 'Écris la longueur manquante.')];
    },
    saisie: function (q) {
      const champs = {};
      q.trous.forEach(function (i, k) { champs[NOMS[k]] = { etiquette: 'Longueur manquante ' + (k + 1) }; });
      return { type: 'champs', touches: '1234567890,'.split(''), max: 5, champs: champs };
    },
    figure: function (q, zone, champ) {
      const S = MEP.solides, svg = S.feuille(zone, CADRE[0], CADRE[1], 'Patron d’un pavé droit, avec trois longueurs données'), t = exo.bords(q.numero, q.patron);
      const bouts = function (s, couleur) { [s.a, s.b].forEach(function (p) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 5, style: 'fill:' + couleur }, svg); }); };
      MEP.patrons.dessiner(svg, exo.patron(q.numero, q.patron));
      q.donnes.forEach(function (i) {
        const s = t[i], d = s.segment.dehors;
        S.trait(svg, s.segment.a, s.segment.b, false, 'stroke-width:5');
        bouts(s.segment, '#1c2733');
        MEP.svg('text', { 'class': 'lettre', x: s.x - d[0] * 16, y: s.y - d[1] * 8, dy: '.35em' }, svg, s.texte);
      });
      q.trous.forEach(function (i, k) { S.trait(svg, t[i].segment.a, t[i].segment.b, false, 'stroke:#7f0a0d;stroke-width:5;stroke-dasharray:10 7'); bouts(t[i].segment, '#7f0a0d'); MEP.surFigure(svg, champ(NOMS[k]), t[i].x, t[i].y); });
    },
    aide: function (zone) {
      const S = MEP.solides, P = MEP.patrons, svg = S.feuille(zone, 420, 230, 'Morceau de patron : trois rectangles', 'schema');
      P.dessiner(svg, [[80, 50, 60, 90], [140, 50, 130, 90], [140, 140, 130, 60]]);
      MEP.svg('path', { d: 'M112 150A28 28 0 0 0 130 168', style: 'fill:none;stroke:#1c2733;stroke-width:2' }, svg);
      [[58, 95, '9'], [292, 95, '9'], [110, 30, '6'], [205, 30, '13'], [292, 170, '6']].forEach(function (x) { MEP.svg('text', { 'class': 'lettre', x: x[0], y: x[1], dy: '.35em' }, svg, x[2]); });
      S.puces(zone, ['Chaque face est un rectangle : ses côtés opposés ont la même longueur. Ici, 9 et 9, de part et d’autre.',
        'Quand on plie, les deux côtés reliés par le petit arc se rejoignent : ils ont la même longueur, 6.',
        'Avance de proche en proche, d’une longueur connue à une longueur cherchée. Un pavé droit n’a que trois dimensions.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
