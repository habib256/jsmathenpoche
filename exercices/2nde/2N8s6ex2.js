/*
 * 2N8s6ex2.js — « Cohérence des tableaux »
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
  const n = function (v) { return String(v).replace('-', '−'); };
  // Pour les tests : les réponses voisines de la correction (un chiffre changé, un 7 ajouté) qui restent justes
  const voisines = function (q) {
    const s = exo.solution(q), l = [];
    Object.keys(s).forEach(function (c) { [s[c].replace(/\d(?=\D*$)/, function (d) { return String((Number(d) + 1) % 10); }), s[c] + '7'].forEach(function (v) { const r = Object.assign({}, s); r[c] = v; if (exo.verifier(q, r) === 'juste') l.push(r); }); });
    return l;
  };
  const rendre = function (l) { const s = {}; l.forEach(function (v, i) { s['y' + i] = n(v); }); return s; };

  const exo = {
    id: '2N8s6ex2',
    titre: 'Cohérence des tableaux',
    questions: 5,
    essais: 2,
    modules: ['fonctions-et-donnees', 'champs', 'nombres-reels', 'tableaux', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Tu dois compléter le tableau de valeurs !', incomplet: 'Il manque une valeur !', ecriture: 'Un nombre est mal écrit !', intact: 'Tu n’as rien modifié !' },
    messages: { faux: 'Faux ! Il y a une ou des erreurs !' },
    tirer: function (numero, alea) {
      const vx = alea.entier(1, 3), vy = alea.entier(0, numero === 1 ? 3 : 6), t = [null, [[-5, -1], [3, 1]], [[1, 2, 4], [3, 4, 3]], [[-10, 1, 10], [-13, -10, -13]], [[0, 3, 8], [3, 1, 1]], [[-10, -3, 8, 12], [1, 1, 3, 3]]][numero];
      const x = t[0].map(function (v) { return v + vx; }), y = t[1].map(function (v) { return v + vy; }), ecart = [null, [alea.entier(4, 8)], [-4, -1], [-4, 5], [4, -5], [-4, 5, -5]][numero];
      const s = [y[0]];
      ecart.forEach(function (e, i) { s.push(s[i] + e); });
      return { numero: numero, x: x, y: y, s: s, sens: ecart.map(function (e) { return e > 0 ? 'monte' : 'descend'; }),
        b: numero === 1 ? x : numero === 2 ? [x[0], x[2]] : numero === 3 ? x : numero === 4 ? [x[0] - 1, x[1], x[2] + 2] : [x[0] - 1, x[1], x[2], x[3] + 3] };
    },
    verifier: function (q, r) {
      const l = q.x.map(function (v, i) { return r['y' + i]; });
      if (l.every(function (t) { return !t; })) return 'vide';
      if (l.some(function (t) { return !t; })) return 'incomplet';
      const v = l.map(MEP.nombreDonne);
      if (v.some(function (t) { return !t; })) return 'ecriture';
      if (v.every(function (t, i) { return t.egale(q.y[i]); })) return 'intact';
      return q.sens.every(function (s, i) { return v[i + 1].compare(v[i]) * (s === 'monte' ? 1 : -1) > 0; }) ? 'juste' : 'faux';
    },
    solution: function (q) { return rendre(q.s); },
    autresJustes: function (q) { return [rendre(q.s.map(function (v) { return v - 3; })), Object.assign(rendre(q.s), { y0: n(q.s[0]) + (q.s[0] < 0 ? '' : ',5') })].concat(voisines(q)); },
    exemples: function (q) { return [[rendre(q.y), 'intact'], [rendre(q.s.map(function () { return 2; })), 'faux'], [rendre(q.s.map(function (v) { return -v; })), 'faux'], [Object.assign(rendre(q.s), { y1: '' }), 'incomplet'], [Object.assign(rendre(q.s), { y0: '−' }), 'ecriture']]; },
    consigne: function () { return 'Voici le tableau de variations d’une fonction f. Modifie les images du tableau de valeurs proposé pour qu’il puisse être associé à f. La fonction n’est constante sur aucun intervalle.'; },
    saisie: function (q) {
      const c = {};
      q.y.forEach(function (v, i) { c['y' + i] = { initial: n(v), max: 5, etiquette: 'Image de ' + n(q.x[i]) }; });
      return { type: 'champs', touches: function () { return MEP.touchesReel(',−'); }, max: 5, champs: c };
    },
    figure: function (q, zone, champ) {
      zone.append(E().p('Tableau de variations de f :'), MEP.tableauVariations({ x: q.b.map(n), nom: 'f', sens: q.sens.slice(0, q.b.length - 1) }),
        E().p('Tableau de valeurs à modifier :'), MEP.tableauDonnees([['x'].concat(q.x.map(n)), ['f(x)'].concat(q.x.map(function (v, i) { return champ('y' + i); }))]));
    },
    explication: function (q) {
      return q.sens.map(function (s, i) {
        const m = s === 'monte';
        if (q.numero === 2) return i ? '' : 'f est décroissante sur [' + n(q.b[0]) + ' ; ' + n(q.b[1]) + '] : quand x augmente, f(x) diminue. Il faut f(' + q.x[0] + ') > f(' + q.x[1] + ') > f(' + q.x[2] + ').';
        return 'f est ' + (m ? 'croissante' : 'décroissante') + ' sur [' + n(q.b[i]) + ' ; ' + n(q.b[i + 1]) + '] : il faut f(' + n(q.x[i]) + ') ' + (m ? '<' : '>') + ' f(' + n(q.x[i + 1]) + ').';
      }).join(' ') + ' Un exemple de correction : ' + q.s.map(n).join(' ; ') + '.';
    },
    aide: function (zone) {
      zone.append(MEP.tableauVariations({ x: ['−3', '2', '6'], nom: 'g', sens: ['monte', 'descend'] }),
        E().p('g est croissante sur [−3 ; 2] : deux nombres de cet intervalle et leurs images sont rangés dans le même ordre. Comme −1 < 1, on a g(−1) < g(1).'),
        E().p('g est décroissante sur [2 ; 6] : deux nombres de cet intervalle et leurs images sont rangés dans l’ordre contraire. Comme 3 < 5, on a g(3) > g(5).'),
        E().p('Il y a plusieurs réponses possibles.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
