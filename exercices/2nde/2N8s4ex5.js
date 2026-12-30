/*
 * 2N8s4ex5.js — « Variations, vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.courbes2N8s4; };
  const lieux = function (q) { return q.F.t === 'lig' ? [q.F.p[1][0], q.F.p[2][0]] : E().lieux(q.F); };
  const intervalle = function (q) { return '[' + E().nb(q.g * q.kx, 2) + ' ; ' + E().nb(q.d * q.kx, 2) + ']'; };
  const arrondi = function (t) { return MEP.saisi(MEP.arrondiReel(t, 1)).replace('-', '−'); };
  // Image exacte, en texte de calcul ; x : texte de calcul, en demi-carreaux
  const image = function (F, x) { return '(' + F.a + ')/' + { aff: 20, quad: 400, cub: 1 }[F.t] + F.z.map(function (z) { return '×(' + x + '-(' + z + '))'; }).join('') + (F.t === 'cub' ? '×3/400' : ''); };
  const tableau = function (q) {
    const F = q.F, d = F.d;
    let x, y;
    if (d) { x = [E().nb(-6 * q.kx), E().nb(d[1] * q.kx, 10), E().nb(d[3] * q.kx, 10), E().nb(6 * q.kx)]; y = [d[0], d[2], d[2], d[4]].map(function (v) { return E().nb(v * q.ky, 10); }); }
    else {
      const s = F.z[0] + F.z[1] + (F.z[2] || 0), p = F.t === 'cub' ? s * s - 3 * (F.z[0] * F.z[1] + F.z[0] * F.z[2] + F.z[1] * F.z[2]) : 0;
      const m = F.t === 'aff' ? [] : F.t === 'quad' ? ['(' + s + ')/2'] : ['((' + s + ')−√' + p + ')/3', '((' + s + ')+√' + p + ')/3'];
      x = [E().nb(-6 * q.kx)].concat(E().sommets(q), E().nb(6 * q.kx));
      y = ['(-12)'].concat(m, '12').map(function (t) { return arrondi('(' + image(F, t) + ')×' + q.ky); });
    }
    const f = E().f(F), l = [-6].concat(lieux(q), 6);
    return MEP.tableauVariations({ x: x, nom: q.f + '(x)', images: y, sens: l.slice(1).map(function (v, i) { const e = f(v) - f(l[i]); return Math.abs(e) < 1e-9 ? 'constante' : e > 0 ? 'monte' : 'descend'; }) });
  };

  const exo = {
    id: '2N8s4ex5',
    titre: 'Variations, vocabulaire',
    toujoursExpliquer: true, // comme l'original
    modules: ['choix', 'nombres-reels', 'repere', 'fonctions-et-donnees', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !', oppose: 'Faux ! Tu confonds croissante et décroissante.' },
    tirer: function (numero, alea) {
      const g = [0, 'aff', 'quad', 'cub', 'lig', 'aff', 'quad', 'cub', 'lig', 'quad', 'cub'][numero], q = { numero: numero, f: alea.un(['f', 'g', 'h']), kx: E().unite(alea) };
      q.ky = numero === 6 ? E().unite(alea) : q.kx;
      if (g === 'lig') {
        let a, b, c, d, e; // en dixièmes
        do { a = alea.entier(-59, 59); b = alea.entier(-49, 49); c = alea.entier(-54, 54); d = alea.entier(-49, 49); e = alea.entier(-59, 59); } while (d <= b + 10 || Math.abs(a - c) <= 10 || Math.abs(e - c) <= 10);
        q.F = { t: g, p: [[-60, a], [b, c], [d, c], [60, e]].map(function (p) { return [p[0] / 10, p[1] / 10]; }), d: [a, b, c, d, e] };
      } else q.F = E().tirer(g, alea);
      const s = [-6].concat(lieux(q), 6);
      do { q.g = alea.entier(-12, 12); q.d = alea.entier(-12, 12); } while (q.d - q.g < 3 || !s.some(function (v, i) { return i && q.g / 2 >= s[i - 1] && q.d / 2 <= v; }));
      return q;
    },
    verifier: function (q, r) { const s = exo.solution(q); return !r ? 'vide' : r === s ? 'juste' : r !== 'constante' && s !== 'constante' ? 'oppose' : 'faux'; },
    solution: function (q) { const f = E().f(q.F), v = f(q.d / 2) - f(q.g / 2); return Math.abs(v) < 1e-9 ? 'constante' : v > 0 ? 'croissante' : 'decroissante'; },
    exemples: function (q) { const s = exo.solution(q), o = { croissante: 'decroissante', decroissante: 'croissante' }[s]; return o ? [[o, 'oppose'], ['constante', 'faux']] : [['croissante', 'faux'], ['decroissante', 'faux']]; },
    consigne: function (q) {
      const i = '[' + E().nb(-6 * q.kx) + ' ; ' + E().nb(6 * q.kx) + ']';
      return [(q.numero < 5 ? E().presentation(q) + 'On donne aussi son tableau de variations. ' : q.numero < 9 ? 'Voici le tableau de variations d’une fonction ' + q.f + ' sur l’intervalle ' + i + '. ' : E().presentation(q)), MEP.html('br'),
        'Sur l’intervalle ' + intervalle(q) + ', la fonction ' + q.f + ' est…'];
    },
    saisie: { type: 'choix', choix: [['croissante', 'croissante'], ['decroissante', 'décroissante'], ['constante', 'constante']], colonnes: 3 },
    figure: function (q, zone) {
      let l = null;
      if (q.numero < 9) zone.append(E().p('Tableau de variations de ' + q.f + ' (certaines valeurs ont été arrondies) :'), tableau(q));
      if (q.numero < 5 || q.numero > 8) l = MEP.creerLecture(zone, { repere: E().repere(q), finesse: q.kx / 10, depart: -6 * q.kx });
      if (q.numero < 5) E().reduire(l.svg, 420);
      return { corriger: function () { if (l) l.corriger([E().dessin(q, { de: q.g * q.kx / 2, a: q.d * q.kx / 2 }), E().surAxe(q, q.g * q.kx / 2, q.d * q.kx / 2)]); }, bloquer: l ? l.bloquer : undefined };
    },
    explication: function (q) {
      const s = exo.solution(q), t = q.numero > 4 && q.numero < 9;
      const v = { croissante: ['la courbe monte', 'la flèche monte', 'augmentent'], decroissante: ['la courbe descend', 'la flèche descend', 'diminuent'], constante: ['la courbe est horizontale', 'la flèche est horizontale', 'restent égales'] }[s];
      return 'Quand x augmente de ' + E().nb(q.g * q.kx, 2) + ' à ' + E().nb(q.d * q.kx, 2) + ', ' + v[t ? 1 : 0] + ' : les images ' + v[2] + '. La fonction ' + q.f + ' est ' + s.replace('decr', 'décr') + ' sur ' + intervalle(q) + '.';
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -2, max: 3, pas: 1 }, objets: [['courbe', [[-4, -1], [-1, 2], [2, 2], [5, -1]], 'C_k', { lisse: false }]] });
      zone.append(MEP.tableauVariations({ x: ['−4', '−1', '2', '5'], nom: 'k(x)', images: ['−1', '2', '2', '−1'], sens: ['monte', 'constante', 'descend'] }),
        E().p('On suit la courbe de gauche à droite : si elle monte, la fonction est croissante ; si elle descend, elle est décroissante ; si elle est horizontale, la fonction est constante.'),
        E().p('Ici, k est croissante sur [−4 ; −1], constante sur [−1 ; 2] et décroissante sur [2 ; 5].'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
