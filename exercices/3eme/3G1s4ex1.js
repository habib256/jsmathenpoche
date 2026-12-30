/*
 * 3G1s4ex1.js — « Situations concrètes »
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
    id: '3G1s4ex1',
    titre: 'Situations concrètes',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'solides', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs', 'exercices/communs/3G1s3espace'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux ! Repère la configuration de Thalès, puis vérifie tes calculs.', unite: 'Faux ! Attention aux unités.' },
    preparer: function (alea) { return alea.melange(['puits', 'table', 'pyramide', 'diapositive', 'photo']); },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, s = partie.serie[numero - 1], e = function (a, b) { return alea.entier(a, b); }; // e(a, b) : entier de a à b
      let q;
      do {
        q = { s: s };
        if (s === 'puits') { q.oeil = e(15, 20); q.bord = e(8, 12); q.large = e(11, 15); } // dixièmes de mètre
        else if (s === 'table') {
          const l = alea.parmi(6, 'ABCDEFGHLNP'.split(''));
          q.n = {}; 'ACDBEO'.split('').forEach(function (r, i) { q.n[r] = l[i]; });
          q.AD = e(120, 125); q.AC = e(90, 95); q.OA = e(60, 65); q.OC = e(50, 55); q.OB = q.OA + e(5, 7);
        } else if (s === 'pyramide') { q.AB = e(220, 250); q.KM = e(40, 60); }
        else if (s === 'diapositive') { q.AB = e(20, 25); q.OC = e(80, 100); q.DE = e(11, 16); }  // mm, mm, dm
        else { q.PS = e(7, 9); q.OP = e(7, 17); q.CT = e(11, 16); } // mm, cm, dm
      } while ((s === 'puits' && q.large <= q.bord) || (s === 'table' && q.OA - q.OC <= 5) || (s !== 'pyramide' && T.tombeJuste(exo.valeur(q), exo.rang(q) + (s === 'puits' ? 1 : 0))));
      return q;
    },
    rang: function (q) { return q.s === 'table' || q.s === 'pyramide' ? 1 : 2; },
    // Valeur exacte, en mètres (table à repasser : en centimètres).
    valeur: function (q) {
      const f = MEP.quotient;
      return q.s === 'puits' ? f(q.oeil * q.large, 10 * q.bord) : q.s === 'table' ? f(q.AC * q.OB, q.OA) : q.s === 'pyramide' ? f(q.AB + 2 * q.KM, 2)
        : q.s === 'diapositive' ? f(q.OC * q.DE, 10 * q.AB) : f(q.OP * q.CT, q.PS);
    },
    solution: function (q) { return MEP.saisi(MEP.t4.arrondir(exo.valeur(q), exo.rang(q))); },
    verifier: function (q, r) {
      if (!r) return 'vide';
      const T = MEP.t4, x = MEP.lireNombre(r).valeur, v = exo.valeur(q), rang = exo.rang(q);
      if (!x) return 'ecriture';
      if (q.s === 'pyramide' ? MEP.quotient(x, 1).compare(v) === 0 : T.proche(x, v, rang)) return 'juste';
      if (q.s !== 'diapositive' && q.s !== 'photo') return 'faux';
      return [10, 100, 1000, 10000].some(function (d) { return T.proche(x.fois(MEP.decimal(1, String(d).length - 1)), v, rang) || T.proche(x.fois(d), v, rang); }) ? 'unite' : 'faux';
    },
    // Valeurs approchées voisines, encore à moins d'une unité du rang.
    autresJustes: function (q) { const s = exo.solution(q); return MEP.espace3G1s3.voisines(s).filter(function (x) { return q.s !== 'pyramide' && MEP.t4.proche(MEP.lireNombre(x).valeur, exo.valeur(q), exo.rang(q)); }); },
    exemples: function (q) {
      const b = MEP.t4.arrondir(exo.valeur(q), exo.rang(q)), l = [['', 'vide'], [',', 'ecriture'], [MEP.saisi(b.plus(MEP.decimal(3, 1))), 'faux'], [MEP.saisi(b.plus(2)), 'faux']];
      if (q.s === 'diapositive' || q.s === 'photo') l.push([MEP.saisi(b.fois(100)), 'unite']);
      return l;
    },
    consigne: function (q, champ) {
      const E = MEP.espace3G1s3, K = MEP.thales3G1s3, d = function (n) { return MEP.decimal(n, 1).texte(); }, n = function (r) { return MEP.t4.nom(q, r); };
      const fin = function (texte, u) { return K.p([texte + ' ', K.serre([champ('reponse'), ' ' + u + '.'])]); }, pres = function (t) { return K.p('(On donnera une valeur approchée à ' + t + ' près.)'); };
      if (q.s === 'puits') return [K.p('Voici une technique, décrite par Euclide, pour mesurer la profondeur d’un puits. On place son œil à ' + d(q.oeil) + ' m de hauteur et à ' + d(q.bord) + ' m du bord d’un puits de ' + d(q.large) + ' m de diamètre : le bord du puits cache juste la ligne du fond.'), fin('La profondeur du puits est alors environ égale à', 'm'), pres('0,01 m')];
      if (q.s === 'table') return [K.p('La figure est le schéma d’une table à repasser. Le segment [' + n('AD') + '] représente la planche. Les segments [' + n('AB') + '] et [' + n('EC') + '] représentent les pieds. Les droites (' + n('AB') + ') et (' + n('EC') + ') se coupent en ' + n('O') + '.'),
        K.p('On donne : ' + MEP.t4.liste(['AD', 'AC', 'OA', 'OB', 'OC'].map(function (r) { return MEP.t4.egal(n(r), MEP.t4.mesure(q[r], 0, 'cm')); })) + '. De plus, les droites (' + n('AC') + ') et (' + n('EB') + ') sont parallèles.'), fin('L’écartement ' + n('EB') + ' est alors environ égal à', 'cm'), pres('0,1 cm')];
      if (q.s === 'pyramide') return [K.p('On veut mesurer la hauteur [SH] d’une pyramide régulière à base carrée ABCD, comme Thalès l’aurait fait pour la pyramide de Khéops. On plante un bâton vertical [PQ] et on attend que son ombre [PN] ait la même longueur que lui : PN = PQ. L’ombre de la pyramide est alors le triangle BCM.'),
        K.p('K est le milieu de [BC], et les points H, K et M sont alignés dans cet ordre. On sait que ' + MEP.t4.egal('AB', MEP.t4.mesure(q.AB, 0, 'm')) + ' et ' + MEP.t4.egal('KM', MEP.t4.mesure(q.KM, 0, 'm')) + '.'), fin('La hauteur de la pyramide est alors égale à', 'm')];
      if (q.s === 'diapositive') return [K.p('La lentille d’un projecteur de diapositives est convergente : l’image est inversée sur l’écran. La diapositive [AB] mesure ' + d(q.AB) + ' cm et elle est placée à ' + d(q.OC) + ' cm de la lentille (OC = ' + d(q.OC) + ' cm). Les droites (AB) et (DE) sont parallèles.'), fin('Pour que l’image [DE] mesure ' + d(q.DE) + ' m, la distance OF entre la lentille et l’écran doit être environ égale à', 'm'), pres('0,01 m')];
      return [K.p('Dans un appareil photo, l’image d’un tableau se forme à l’envers sur la pellicule, car la lentille de l’objectif est convergente. L’image [PS] mesure ' + q.PS + ' mm et la distance OP est égale à ' + q.OP + ' cm. Les droites (CT) et (PS) sont parallèles.'), fin('Le tableau [CT] mesure ' + d(q.CT) + ' m. Il est donc à une distance OC du centre optique O environ égale à', 'm'), pres('0,01 m')];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, etiquette: 'Réponse' },
    explication: function (q) {
      const K = MEP.thales3G1s3, T = MEP.t4, f = MEP.fraction, d = function (n) { return MEP.decimal(n, 1).texte(); }, n = function (r) { return T.nom(q, r); }, v = T.valeur(exo.valeur(q), exo.rang(q));
      const rap = function (a, b, c, e) { return K.serre([f(a, b), ' = ', f(c, e)]); };
      if (q.s === 'puits') return [K.p('L’œil, le bord du puits et le fond sont alignés ; l’œil et le puits sont mesurés à la verticale : on a une configuration de Thalès.'), K.p(['Si p est la profondeur du puits en mètres : ', rap('p', d(q.oeil), d(q.large), d(q.bord)), ', donc p = ' + d(q.oeil) + ' × ' + d(q.large) + ' ÷ ' + d(q.bord) + ' ' + v + ' m.'])];
      if (q.s === 'table') return [K.p('Les points ' + n('A') + ', ' + n('O') + ', ' + n('B') + ' et les points ' + n('C') + ', ' + n('O') + ', ' + n('E') + ' sont alignés dans le même ordre, et (' + n('AC') + ') est parallèle à (' + n('EB') + ').'), K.p(['D’après la propriété de Thalès, ', rap(n('EB'), n('AC'), n('OB'), n('OA')), ', donc ' + n('EB') + ' = ' + q.AC + ' × ' + q.OB + ' ÷ ' + q.OA + ' ' + v + ' cm.'])];
      if (q.s === 'pyramide') return [K.p(['Les rayons du soleil sont parallèles : (QN) est parallèle à (SM). Les triangles PQN et HSM ont des côtés parallèles, donc ', rap('SH', 'QP', 'HM', 'PN'), '. Comme PN = PQ, on obtient SH = HM.']), K.p('H est le centre du carré, donc HK = AB ÷ 2 = ' + d(5 * q.AB) + ' m. Ainsi SH = HK + KM = ' + d(5 * q.AB) + ' + ' + q.KM + ' ' + v + ' m.')];
      if (q.s === 'diapositive') return [K.p(['On convertit : AB = ' + d(q.AB) + ' cm = ' + MEP.decimal(q.AB, 3).texte() + ' m et OC = ' + d(q.OC) + ' cm = ' + MEP.decimal(q.OC, 3).texte() + ' m. D’après la propriété de Thalès, ', rap('OF', 'OC', 'DE', 'AB'), ', donc OF = ' + MEP.decimal(q.OC, 3).texte() + ' × ' + d(q.DE) + ' ÷ ' + MEP.decimal(q.AB, 3).texte() + ' ' + v + ' m.'])];
      return [K.p(['On convertit : PS = ' + q.PS + ' mm = ' + MEP.decimal(q.PS, 3).texte() + ' m et OP = ' + q.OP + ' cm = ' + MEP.decimal(q.OP, 2).texte() + ' m. D’après la propriété de Thalès, ', rap('OC', 'OP', 'CT', 'PS'), ', donc OC = ' + MEP.decimal(q.OP, 2).texte() + ' × ' + d(q.CT) + ' ÷ ' + MEP.decimal(q.PS, 3).texte() + ' ' + v + ' m.'])];
    },
    figure: function (q, zone) {
      const T = MEP.t4, F = MEP.preuves4G2, d = function (n) { return MEP.decimal(n, 1).texte(); }, note = function (t) { zone.append(MEP.html('p', { 'class': 'note' }, t)); };
      if (q.s === 'puits') {
        const svg = MEP.svg('svg', { viewBox: '0 0 420 420', role: 'img', 'aria-label': 'Coupe du puits : l’œil, le bord du puits et le fond sont alignés' }, zone);
        const m = 6, sol = 150, x = 150, p = q.oeil * q.large / q.bord, X = function (n) { return x + n * m; }, Y = function (n) { return sol + n * m; }, ligne = function (c, t) { MEP.svg('path', { 'class': 'trait', d: c, fill: 'none', 'stroke-dasharray': t || 'none' }, svg); };
        const o = [X(-q.bord), Y(-q.oeil)];
        ligne('M20 150H' + x + 'V' + Y(p) + 'H' + X(q.large) + 'V150H400');
        ligne('M' + o.join(' ') + 'L' + X(q.large) + ' ' + Y(p), '7 5');
        MEP.svg('path', { 'class': 'trait', fill: '#fff', d: 'M' + (o[0] - 14) + ' ' + o[1] + 'q14 -14 28 0q-14 14 -28 0z' }, svg);
        MEP.svg('circle', { cx: o[0], cy: o[1], r: 4 }, svg);
        T.fleche(svg, [o[0] - 22, o[1]], [o[0] - 22, sol], d(q.oeil) + ' m', -32, 0);
        T.fleche(svg, [o[0], sol + 16], [x, sol + 16], d(q.bord) + ' m', 0, 22);
        T.fleche(svg, [x, sol - 16], [X(q.large), sol - 16], d(q.large) + ' m', 14, -16);
        T.fleche(svg, [X(q.large) + 22, sol], [X(q.large) + 22, Y(p)], '?', 20, 0);
      } else if (q.s === 'table') {
        const e = 3.4, x = (q.AC * q.AC + q.OA * q.OA - q.OC * q.OC) / (2 * q.AC), y = Math.sqrt(q.OA * q.OA - x * x), k = q.OB / q.OA, P = { A: [0, 0], C: [q.AC, 0], D: [q.AD, 0], O: [x, y], B: [x * (1 + k), y * (1 + k)], E: [q.AC + (x - q.AC) * (1 + k), y * (1 + k)] };
        Object.keys(P).forEach(function (r) { P[r] = T.arrondi([P[r][0] * e, P[r][1] * e]); });
        F.figure(zone, { points: T.renommer(q, P), segments: ['AD', 'AB', 'EC', 'EB'].map(function (s) { return T.nom(q, s); }), titre: 'Schéma de la table à repasser' });
      } else if (q.s === 'pyramide') {
        const svg = MEP.svg('svg', { viewBox: '0 0 560 330', role: 'img', 'aria-label': 'Pyramide SABCD, son ombre BCM et un bâton [PQ] avec son ombre [PN]' }, zone), k = 4 * q.KM / q.AB, h = 2 + k, M = 2 + k;
        MEP.dessinerSolide(svg, MEP.solide('polyedre', { sommets: [[-2, -2, 0], [2, -2, 0], [2, 2, 0], [-2, 2, 0], [0, 0, h]], noms: 'ABCDS' }), {
          vue: [22, 14], noms: 'ABCDS'.split(''), points: { H: [0, 0, 0], K: [2, 0, 0], M: [M, 0, 0], P: [M + 1.2, -1.2, 0], Q: [M + 1.2, -1.2, 0.8], N: [M + 2, -1.2, 0] },
          segments: [['S', 'H', 'fin'], ['H', 'M', 'fin'], ['S', 'M', 'fin'], 'PQ', ['P', 'N', 'fin'], ['Q', 'N', 'fin'], ['B', 'M', 'fin'], ['C', 'M', 'fin']], cadre: [30, 44, 380, 240] });
        note('Le bâton est dessiné bien plus grand qu’en réalité.');
      } else if (q.s === 'diapositive') {
        F.figure(zone, { points: { A: [60, 88], B: [60, 132], C: [60, 110], O: [148, 110], F: [430, 110], D: [430, 180.5], E: [430, 39.5] }, segments: ['AB', 'DE', 'AD', 'BE', 'CF'], titre: 'Diapositive [AB], lentille en O, écran [DE]' });
        note('Le schéma n’est pas à l’échelle.');
      } else {
        F.figure(zone, { points: { C: [40, 160], T: [40, 40], O: [320, 160], P: [430, 160], S: [430, 207.1] }, segments: ['CT', 'PS', 'TS', 'CP'], titre: 'Tableau [CT], centre optique O, image [PS]' });
        note('Le schéma n’est pas à l’échelle.');
      }
    },
    aide: function (zone) {
      const K = MEP.thales3G1s3;
      zone.append(K.p('Cherche sur le dessin deux droites qui se coupent et deux droites parallèles : c’est une configuration de Thalès.'));
      K.dessinAide(zone, true);
      zone.append(K.p(['Si (UV) et (ST) sont parallèles, alors ', K.serre([MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT'), ' = ', MEP.fraction('UV', 'ST')]), '.']), K.p('Exemple : si UV = 3 cm, ST = 1,2 m et RU = 5 cm, on convertit ST = 120 cm, puis RS = 5 × 120 ÷ 3 = 200 cm = 2 m.'),
        K.p('Deux droites verticales sont parallèles. Des rayons de soleil sont aussi parallèles entre eux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
