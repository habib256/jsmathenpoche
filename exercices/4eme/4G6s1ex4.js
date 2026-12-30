/*
 * 4G6s1ex4.js — « Démontrer qu’un quadrilatère est un parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PROPRIETES = [['0', 'a ses côtés opposés parallèles deux à deux'], ['1', 'est non croisé et a ses côtés opposés deux à deux de même longueur'],
    ['2', 'est non croisé et a deux de ses côtés opposés parallèles et de même longueur'], ['3', 'a ses diagonales qui se coupent en leur milieu'],
    ['4', 'est non croisé et a ses angles opposés deux à deux de même mesure']];
  const BONNE = ['0', '1', '2', '2', '3', '4']; // propriété utile à chaque codage
  const hypothese = function (l, n) {
    const A = l[0], B = l[1], C = l[2], D = l[3], par = function (a, b) { return '(' + a + ') // (' + b + ')'; };
    return [par(A + B, C + D) + ' et ' + par(A + D, B + C), A + B + ' = ' + C + D + ' et ' + A + D + ' = ' + B + C, par(A + B, C + D) + ' et ' + A + B + ' = ' + C + D, par(A + D, B + C) + ' et ' + A + D + ' = ' + B + C,
      l[4] + ' est le milieu des segments [' + A + C + '] et [' + B + D + ']', 'ses angles opposés sont deux à deux de même mesure'][n];
  };
  const exo = {
    id: '4G6s1ex4',
    titre: 'Démontrer qu’un quadrilatère est un parallélogramme',
    essais: 2,
    modules: ['choix', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    remarques: { vide: 'Il faut choisir une hypothèse et une propriété !', hypothese_vide: 'Il faut compléter l’hypothèse !', propriete_vide: 'Il faut choisir une propriété !' },
    messages: { propriete: 'La propriété est fausse !', hypothese: 'L’hypothèse est fausse ! Observe bien la figure !', deux: 'Deux erreurs !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5]).concat(alea.parmi(4, [0, 1, 2, 3, 4, 5])); },
    tirer: function (numero, alea, partie) {
      return { n: partie.serie[numero - 1], l: MEP.g3.lettres(alea, 5, 5), hyp: alea.melange([0, 1, 2, 3, 4, 5]), prop: alea.melange([0, 1, 2, 3, 4]), a: [-alea.entier(75, 110), -alea.entier(45, 62)], b: [alea.entier(75, 110), -alea.entier(64, 84)] };
    },
    bilan: function (q, r) { const f = []; if (r.h !== String(q.n)) f.push('h'); if (r.p !== BONNE[q.n]) f.push('p'); return f; },
    verifier: function (q, r) {
      if (!r.h || !r.p) return !r.h && !r.p ? 'vide' : !r.h ? 'hypothese_vide' : 'propriete_vide';
      const f = exo.bilan(q, r);
      return !f.length ? 'juste' : f.length === 2 ? 'deux' : f[0] === 'h' ? 'hypothese' : 'propriete';
    },
    fautes: function (q, r) { return exo.bilan(q, r); },
    solution: function (q) { return { h: String(q.n), p: BONNE[q.n] }; },
    exemples: function (q) {
      const s = exo.solution(q), h = String((q.n + 1) % 6), p = String((Number(s.p) + 1) % 5);
      return [[{ h: h, p: s.p }, 'hypothese'], [{ h: s.h, p: p }, 'propriete'], [{ h: h, p: p }, 'deux'], [{ h: '', p: s.p }, 'hypothese_vide'], [{ h: s.h, p: '' }, 'propriete_vide']];
    },
    explication: function (q) { return [q.l.slice(0, 4).join('') + ' est un quadrilatère tel que : ' + hypothese(q.l, q.n) + '. ' + 'Si un quadrilatère ' + PROPRIETES[Number(BONNE[q.n])][1] + ', alors c’est un parallélogramme. Donc ' + q.l.slice(0, 4).join('') + ' est un parallélogramme.']; },
    consigne: function (q, champ) {
      const h = MEP.html, t = q.l.slice(0, 4).join('');
      return [h('p', {}, [h('strong', {}, 'Hypothèse. '), 'Complète-la sous la figure.']), h('p', {}, [h('strong', {}, 'Propriété utilisée. '), 'Si un quadrilatère :']), champ('p'), h('p', {}, 'alors c’est un parallélogramme.'), h('p', {}, [h('strong', {}, 'Conclusion. '), t + ' est un parallélogramme.'])];
    },
    saisie: function (q) {
      return [{ type: 'choix', colonnes: 2, groupes: { h: { etiquette: 'Hypothèse', choix: q.hyp.map(function (n) { return [String(n), hypothese(q.l, n)]; }) } } }, { type: 'choix', groupes: { p: { etiquette: 'Propriété', choix: q.prop.map(function (n) { return PROPRIETES[n]; }) } } }];
    },
    figure: function (q, zone, champ) { // l'hypothèse se lit sur la figure : ses choix sont juste dessous
      const l = q.l, A = l[0], B = l[1], C = l[2], D = l[3], O = l[4], P = {}, f = { points: P, polygones: [A + B + C + D], marques: {}, L: 560, H: 300, titre: 'Quadrilatère codé ' + A + B + C + D };
      P[A] = q.a; P[B] = q.b; P[C] = [-q.a[0], -q.a[1]]; P[D] = [-q.b[0], -q.b[1]];
      const egaux = function (s, k) { s.forEach(function (x) { f.marques[x] = k; }); };
      if (q.n === 0) f.paralleles = [[A + B, D + C], [A + D, B + C]];
      if (q.n === 1) { egaux([A + B, C + D], 1); egaux([B + C, D + A], 2); }
      if (q.n === 2 || q.n === 3) { // les traits de longueur sont à côté des flèches
        const s = q.n === 2 ? [A + B, D + C] : [A + D, B + C];
        f.paralleles = [s];
        s.forEach(function (x, i) { const c = i ? 'b' : 'a'; P[c] = MEP.fig4G6.sur(P[x[0]], P[x[1]], .5); f.marques[x[0] + c] = 1; });
      }
      if (q.n === 4) { P[O] = [0, 0]; f.segments = [A + C, B + D]; egaux([A + O, O + C], 1); egaux([B + O, O + D], 2); }
      if (q.n === 5) { f.angles = {}; f.angles[D + A + B] = { traits: 1 }; f.angles[B + C + D] = { traits: 1 }; f.angles[A + B + C] = { traits: 2 }; f.angles[C + D + A] = { traits: 2 }; }
      if (q.n === 0 || q.n === 2 || q.n === 3) f.legende = ['Les côtés qui portent le même nombre de flèches sont parallèles.'];
      if (q.n === 2 || q.n === 3) f.legende.push('Le petit trait placé près des flèches code la longueur du côté entier.');
      MEP.fig4G6.figure(zone, f).style.maxHeight = '44vh';
      zone.append(MEP.html('p', {}, [MEP.html('strong', {}, 'Hypothèse. '), 'D’après la figure, ' + l.slice(0, 4).join('') + ' est un quadrilatère non croisé tel que :']), champ('h'));
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Lis d’abord les codages de la figure : côtés parallèles, côtés de même longueur, milieu des diagonales ou angles de même mesure ? Choisis l’hypothèse qui dit exactement cela.'),
        h('p', {}, 'La propriété utile est celle dont la condition (après « Si ») est cette hypothèse. Elle se termine par « c’est un parallélogramme ».'));
      const svg = MEP.fig4G6.figure(zone, { L: 420, H: 210, classe: 'schema', titre: 'Losange codé EFGH', points: { E: [0, 60], F: [120, 0], G: [240, 60], H: [120, 120] }, polygones: ['EFGH'], marques: { EF: 1, FG: 1, GH: 1, HE: 1 } });
      svg.style.maxWidth = '420px';
      zone.append(h('p', {}, 'Exemple avec un losange : le codage donne EF = FG = GH = HE. La propriété utile est alors : « Si un quadrilatère a ses quatre côtés de même longueur, alors c’est un losange. »'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
