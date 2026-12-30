/*
 * 3G1s2ex6.js — « Synthèse »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; }, U = function () { return MEP.thales3G1; };
  const C = function () { return MEP.configurations3G1; };
  // Un cas : p, paires de côtés [petit, grand] ; s, sommes [tout, partie, partie] ; e, longueurs égales [utile, donnée, raison] ;
  // d, données ; c, longueurs cherchées ; x : [droite, droite, sommet, parallèle, parallèle] ; t : triangle dessiné à l'échelle [sommet, b, c].
  const FIGURES = {
    1: { texte: 'Les droites (#23#) et (#56#) sont parallèles.', segments: ['12', '23', '31', '14', '56'], alignes: ['152', '163', '174', '243', '576'], cas: [
      { t: '143', p: [['17', '14'], ['16', '13'], ['67', '34']], s: [['14', '17', '74']], d: ['13', '17', '74', '67'], c: ['16', '43'], x: ['14', '13', '1', '67', '34'] },
      { t: '123', p: [['15', '12'], ['16', '13'], ['56', '23']], s: [['13', '16', '63']], d: ['15', '13', '63', '23'], c: ['12', '56'], x: ['12', '13', '1', '56', '23'] },
      { t: '124', p: [['15', '12'], ['17', '14'], ['57', '24']], s: [['12', '15', '52']], d: ['17', '12', '52', '24'], c: ['14', '57'], x: ['12', '14', '1', '57', '24'] }] },
    2: { texte: '#1234# est un parallélogramme.', raison: ', car les côtés opposés d’un parallélogramme sont parallèles', segments: ['12', '23', '34', '15', '25'], alignes: ['145', '265', '463'], cas: [
      { t: '512', p: [['54', '51'], ['56', '52'], ['46', '12']], s: [['51', '54', '41']], d: ['45', '14', '46', '25'], c: ['12', '56'], x: ['15', '25', '5', '46', '12'] },
      { t: '512', p: [['56', '62'], ['46', '63'], ['45', '23']], s: [['25', '56', '62']], d: ['56', '25', '46', '23'], c: ['36', '45'], x: ['25', '34', '6', '45', '23'] }] },
    3: { texte: '#1234# est un parallélogramme.', raison: ', car les côtés opposés d’un parallélogramme sont parallèles', segments: ['12', '23', '34', '41', '24', '36'], alignes: ['162', '254', '356'], cas: [
      { t: '543', p: [['52', '54'], ['56', '53'], ['26', '43']], s: [['24', '25', '54']], d: ['24', '25', '26', '35'], c: ['34', '56'], x: ['24', '36', '5', '26', '34'] }] },
    4: { texte: 'Les droites (#45#) et (#12#) sont parallèles.', segments: ['12', '23', '31', '14', '45', '25'], alignes: ['153', '243', '164', '265'], cas: [
      { t: '312', p: [['35', '31'], ['34', '32'], ['45', '12']], s: [['31', '35', '51']], d: ['35', '15', '54', '23'], c: ['12', '43'], x: ['13', '23', '3', '45', '12'] },
      { t: '612', p: [['64', '61'], ['65', '62'], ['45', '12']], s: [], d: ['54', '12', '56', '16'], c: ['26', '46'], x: ['14', '25', '6', '45', '12'] }] },
    5: { texte: '#123# est rectangle en #3# et (#45#) est la médiatrice de [#17#].', raison: ', car elles sont perpendiculaires à la même droite (#13#)', segments: ['12', '23', '31', '24'], droites: ['45'], droits: ['132', '165'], marques: { 16: 2, 67: 2 }, alignes: ['152', '1673', '274', '456'], cas: [
      { t: '132', p: [['15', '12'], ['16', '13'], ['56', '23']], s: [['12', '15', '52']], d: ['15', '25', '16', '23'], c: ['13', '56'], x: ['12', '13', '1', '56', '23'] },
      { t: '732', p: [['74', '72'], ['67', '73'], ['46', '23']], s: [['42', '47', '72']], e: ['67', '16', '(#45#) est la médiatrice de [#17#]'], d: ['47', '42', '16', '23'], c: ['37', '46'], x: ['24', '13', '7', '46', '23'] }] },
    6: { texte: '#2456# est un parallélogramme.', raison: ', car les côtés opposés d’un parallélogramme sont parallèles', segments: ['12', '23', '31', '45', '56'], alignes: ['142', '153', '263'], cas: [
      { t: '123', p: [['14', '12'], ['15', '13'], ['45', '23']], s: [['13', '15', '53']], d: ['15', '53', '14', '23'], c: ['12', '45'], x: ['12', '13', '1', '45', '23'] },
      { t: '123', p: [['35', '31'], ['36', '32'], ['56', '12']], s: [['32', '36', '62']], d: ['36', '26', '13', '56'], c: ['35', '12'], x: ['13', '23', '3', '56', '12'] }] },
    7: { texte: 'Le cercle a pour centre #1# et pour diamètre [#23#]. (#56#) est perpendiculaire à (#12#) en #4#. (#27#) est la tangente au cercle en #2#.', raison: ', car elles sont perpendiculaires à la même droite (#12#)', segments: ['23', '57'], droites: ['56', '27'], droits: ['542'], cercle: '12', alignes: ['3412', '517', '456'], cas: [
      { p: [['14', '12'], ['15', '17'], ['45', '27']], s: [['24', '12', '14']], d: ['12', '24', '15', '27'], c: ['17', '45'], x: ['24', '57', '1', '45', '27'] }] }
  };
  const TRIPLETS = [[3, 4, 5], [4, 3, 5], [8, 15, 17], [15, 8, 17], [20, 21, 29], [21, 20, 29]];
  // Points de chaque figure à partir du triangle à l'échelle (a sommet, b, c) et du rapport k.
  const PLACER = {
    1: function (P, k, i, alea) {
      const s = C().sur, t = alea.entier(6, 12) / 10;
      if (i === 0) P[2] = s(P[4], P[3], -t); else if (i === 1) P[4] = s(P[2], P[3], alea.un([.36, .42, .58, .64])); else P[3] = s(P[4], P[2], -t);
      P[5] = s(P[1], P[2], k); P[6] = s(P[1], P[3], k); P[7] = s(P[1], P[4], k);
    },
    2: function (P, k) { const s = C().sur; P[4] = s(P[5], P[1], k); P[6] = s(P[5], P[2], k); P[3] = [P[2][0] + P[4][0] - P[1][0], P[2][1] + P[4][1] - P[1][1]]; },
    3: function (P, k) { const s = C().sur; P[2] = s(P[5], P[4], -k); P[6] = s(P[5], P[3], -k); P[1] = [P[4][0] + P[2][0] - P[3][0], P[4][1] + P[2][1] - P[3][1]]; },
    4: function (P, k, i) {
      const s = C().sur;
      if (i) { P[4] = s(P[6], P[1], -k); P[5] = s(P[6], P[2], -k); P[3] = s(P[1], P[5], 1 / (1 - k)); return; }
      P[5] = s(P[3], P[1], k); P[4] = s(P[3], P[2], k); P[6] = s(P[1], P[4], 1 / (1 + k));
    },
    5: function (P, k, i) {
      const s = C().sur;
      if (i) { P[4] = s(P[7], P[2], -k); P[6] = s(P[7], P[3], -k); P[1] = s(P[7], P[3], -2 * k); P[5] = s(P[1], P[2], k / (1 + 2 * k)); return; }
      P[5] = s(P[1], P[2], k); P[6] = s(P[1], P[3], k); P[7] = s(P[1], P[3], 2 * k); P[4] = s(P[7], P[2], -k / (1 - 2 * k));
    },
    6: function (P, k, i) { const s = C().sur, r = i ? 1 - k : k; P[4] = s(P[1], P[2], r); P[5] = s(P[1], P[3], r); P[6] = s(P[3], P[2], 1 - r); }
  };
  const cle = function (r) { return r.split('').sort().join(''); };

  const exo = {
    id: '3G1s2ex6',
    titre: 'Synthèse',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales', 'exercices/communs/3G1s1thales', 'exercices/communs/3G1s1configurations'],
    remarques: { vide: 'Il faut compléter la réponse !', incomplet: 'Il faut compléter les deux réponses !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !' },
    messages: { resultat: function (q, r) { return q.cherche.length > 1 && exo.fautes(q, r).length === 1 ? 'Faux ! Il y a une erreur !' : 'Faux ! Vérifie ton calcul !'; }, plusieurs: 'Faux ! Il y a deux erreurs !' },
    // Cinq figures parmi sept ; deux longueurs aux questions 1 et 2, la première seulement ensuite, comme dans l'original.
    preparer: function (alea) { return alea.parmi(5, [1, 2, 3, 4, 5, 6, 7]); },
    tirer: function (numero, alea, partie) {
      const f = partie.serie[numero - 1], F = FIGURES[f];
      for (;;) {
        const i = alea.entier(0, F.cas.length - 1), c = F.cas[i], P = {}, L = {}, met = function (r, v) { L[r] = L[r[1] + r[0]] = Math.round(v); };
        let k = alea.un(f === 5 && !i ? [2, 3] : f === 2 ? [3, 4, 6] : [3, 4, 6, 7]); // en dixièmes
        if (f === 7) {
          const R = 6 * alea.entier(6, 12); k = alea.un([6, 8]);
          const s = k === 6 ? .8 : .6;
          P[1] = [0, 0]; P[2] = [100, 0]; P[3] = [-100, 0]; P[4] = [-10 * k, 0]; P[5] = [-10 * k, -100 * s]; P[6] = [-10 * k, 100 * s]; P[7] = [100, 1000 * s / k];
          met('12', 10 * R); met('15', 10 * R); met('14', k * R); met('24', (10 + k) * R); met('17', 100 * R / k); met('45', 10 * s * R); met('27', 100 * s * R / k);
        } else {
          let l;
          if (f === 5) { const t = alea.un(TRIPLETS), m = alea.entier(Math.ceil(80 / t[2]), Math.floor(130 / t[2])); l = [t[0] * m, t[2] * m, t[1] * m]; } else l = MEP.t4.cotes(alea, 50, 120, 1);
          const a = c.t[0], b = c.t[1], d = c.t[2];
          P[b] = [0, 0]; P[d] = [l[2], 0]; P[a] = MEP.g3.sommet(P[b], P[d], l[0], l[1], alea.signe());
          if (!P[a]) continue;
          PLACER[f](P, k / 10, i, alea);
          const g = {}; g[cle(a + b)] = l[0]; g[cle(a + d)] = l[1]; g[cle(b + d)] = l[2];
          if (f === 2 && i) { // le triangle dessiné est le grand triangle 512 ; les longueurs utiles s'en déduisent
            met('56', k * l[1]); met('25', 10 * l[1]); met('62', (10 - k) * l[1]); met('46', k * l[2]); met('63', (10 - k) * l[2]); met('45', k * l[0]); met('23', (10 - k) * l[0]);
          } else {
            c.p.forEach(function (x) { const grand = g[cle(x[1])]; met(x[1], 10 * grand); met(x[0], k * grand); });
            c.s.forEach(function (x) { const u = x.slice(1).filter(function (r) { return L[r] === undefined; })[0]; if (L[x[0]] === undefined) met(x[0], L[x[1]] + L[x[2]]); else if (u) met(u, L[x[0]] - L[u === x[1] ? x[2] : x[1]]); });
            if (c.e) met(c.e[1], L[c.e[0]]);
          }
        }
        const Q = C().cadrer(f === 7 ? P : C().tourner(P, alea.un([0, 90, 180, 270]) + alea.entier(-8, 8)));
        const traits = F.segments.concat(F.droites || []);
        if (!C().lisible(Q, traits, F.alignes)) continue;
        const v = c.d.concat(c.c).map(function (r) { return L[r]; });
        if (f !== 7 && v.some(function (x, j) { return v.indexOf(x) !== j; })) continue;
        const n = C().lettres(alea, Object.keys(P).length);
        return { figure: f, cas: i, n: n, L: L, P: Q, dessin: { segments: F.segments, droites: F.droites || [], droits: F.droits || [], marques: F.marques || {}, cercle: F.cercle || '' }, donnees: c.d, cherche: numero < 3 ? c.c : c.c.slice(0, 1), unite: alea.un(['cm', 'dm', 'mm', 'm']) };
      }
    },
    places: function (q) { return q.cherche.map(function (r, i) { return { genre: 'resultat', nom: 'r' + (i + 1), vaut: q.L[r] }; }); },
    explication: function (q) {
      const F = FIGURES[q.figure], c = F.cas[q.cas], T = MEP.t4, n = function (r) { return T.nom(q, r); }, v = function (r) { return H().nombre(q.L[r]); }, m = function (r) { return H().mesure(q, r); }, connu = c.d.slice().map(cle), sait = function (r) { return connu.indexOf(cle(r)) >= 0; };
      const quotients = [];
      c.p.forEach(function (x, i) { if (i) quotients.push(' = '); quotients.push(MEP.fraction(n(x[0]), n(x[1]))); });
      const l = [[ 'Les droites (' + n(c.x[0]) + ') et (' + n(c.x[1]) + ') sont sécantes en ' + n(c.x[2]) + ' et les droites (' + n(c.x[3]) + ') et (' + n(c.x[4]) + ') sont parallèles' + C().texte(q, F.raison || '') + '. Donc : ', MEP.html('span', { style: 'white-space:nowrap' }, quotients), '.']];
      c.s.forEach(function (x) {
        const w = x.filter(function (r) { return !sait(r); })[0], a = x.filter(function (r) { return r !== w; }), signe = w === x[0] ? ' + ' : ' − ';
        l.push(n(w) + ' = ' + n(a[0]) + signe + n(a[1]) + ' = ' + v(a[0]) + signe + v(a[1]) + ' = ' + m(w)); connu.push(cle(w));
      });
      const ref = c.p.filter(function (x) { return sait(x[0]) && sait(x[1]); })[0];
      q.cherche.forEach(function (r) {
        const x = c.p.filter(function (y) { return cle(y[0]) === cle(r) || cle(y[1]) === cle(r); })[0], petit = cle(x[0]) === cle(r), autre = petit ? x[1] : x[0];
        if (!sait(autre) && c.e) { l.push(C().texte(q, c.e[2]) + ', donc ' + n(c.e[0]) + ' = ' + n(c.e[1]) + ' = ' + m(c.e[1])); connu.push(cle(c.e[0])); }
        l.push(H().regle(q, r, autre, ref[petit ? 0 : 1], ref[petit ? 1 : 0]));
      });
      return H().lignes(l);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, noms = q.cherche.map(function (r) { return T.nom(q, r); });
      return [T.p(C().texte(q, FIGURES[q.figure].texte)), T.p('On donne : ' + T.liste(q.donnees.map(function (r) { return T.egal(T.nom(q, r), H().mesure(q, r)); })) + '.'),
        T.p('À l’aide de la propriété de Thalès, calcule ' + (noms.length > 1 ? 'les longueurs ' : 'la longueur ') + T.liste(noms) + '. Seul le résultat est évalué.'), U().libres(q, champ, q.cherche)];
    },
    figure: function (q, zone) { C().figure(q, zone); },
    aide: function (zone) {
      U().aide(zone, ['Dans une figure compliquée, cherche une de ces deux configurations : deux droites sécantes, coupées par deux droites parallèles. Tu peux la redessiner seule au brouillon.', 'Les droites parallèles ne sont pas toujours nommées. Pense aux côtés opposés d’un parallélogramme, ou à deux droites perpendiculaires à une même droite.', 'Écris les quotients égaux. Une longueur utile peut manquer : pense alors à une addition, à une soustraction ou à un milieu.', 'Exemple dans la figure de gauche : RU = 2 cm, US = 3 cm et RT = 6 cm. RS = 2 + 3 = 5 cm, donc RV = 6 × 2 ÷ 5 = 2,4 cm.']);
    },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat([]); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
