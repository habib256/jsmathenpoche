/*
 * 5N4s4ex7.js — « Résolution par tests successifs »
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
    id: '5N4s4ex7',
    titre: 'Résolution par tests successifs',
    questions: 5,
    essais: 2,
    modules: ['champs', 'equations', 'formules', 'nombres', 'exercices/communs/5N4balance'],
    remarques: { vide: 'Il faut saisir une réponse !' },
    messages: { faux: 'Faux !' },
    // La solution x va de 4 à 10. Aux trois premières questions, deux pesées sont déjà faites, de part et d'autre de la solution.
    tirer: function (numero, alea) {
      const jusqua = MEP.balance5N4.jusqua;
      return jusqua(function () {
        const a = alea.entier(3, 12), b = alea.entier(8, 46), c = alea.entier(2, 12), x = alea.entier(4, 10);
        return { x: x, g: [a, b], d: [c, a * x + b - c * x], pesees: numero < 4 ? jusqua(function () { return [alea.entier(2, 14), alea.entier(2, 14)]; }, function (p) { return p[0] < x - 1 && p[1] > x + 1 || p[1] < x && p[0] > x; }) : [] };
      }, function (q) { return q.g[0] !== q.d[0] && q.d[1] > 8 && q.d[1] < 80; });
    },
    verifier: function (q, r) { return !r.x ? 'vide' : Number(r.x) === q.x ? 'juste' : 'faux'; },
    solution: function (q) { return { x: String(q.x) }; },
    explication: function (q) {
      const B = MEP.balance5N4, f = MEP.formule;
      return ['Pour ', f('x = ' + q.x), ', à gauche : ', f(B.calcul(q, q.g)), ' ; à droite : ', f(B.calcul(q, q.d)), '. La balance est en équilibre : ' + q.x + ' est la solution de l’équation.'];
    },
    exemples: function (q) { return [[{ x: String(q.x + 1) }, 'faux'], [{ x: String(q.x - 1) }, 'faux'], [{ x: '0' }, 'faux']]; },
    consigne: function (q) {
      const h = MEP.html, f = MEP.formule, B = MEP.balance5N4;
      return [h('p', {}, ['On cherche la solution de l’équation ', f(B.membre(q.g) + ' = ' + B.membre(q.d)), '.']),
        h('p', {}, ['Écris une valeur de ', f('x'), ' et appuie sur « Pesée » pour tester l’égalité. Recommence jusqu’à l’équilibre : les pesées ne coûtent aucun essai. Puis valide ta réponse.'])];
    },
    saisie: { type: 'equations:pesee', gauche: function (q) { return MEP.balance5N4.membre(q.g); }, droite: function (q) { return MEP.balance5N4.membre(q.d); }, touches: '1234567890'.split(''), taille: 3 },
    figure: function (q, zone, champ) {
      const h = MEP.html, f = MEP.formule, B = MEP.balance5N4;
      zone.append(champ('balance'));
      if (!q.pesees.length) return;
      zone.append(h('p', {}, h('strong', {}, 'Deux pesées déjà faites :')), h('div', { style: 'display:flex;flex-wrap:wrap;justify-content:center' }, q.pesees.map(function (x) {
        const t = { x: x, g: q.g, d: q.d }, g = B.valeur(t, q.g), d = B.valeur(t, q.d), boite = h('div', { style: 'flex:1 1 250px;max-width:420px;margin:4px' }, h('p', {}, ['Pour ', f('x = ' + x), ' :']));
        B.dessiner(boite, { gauche: B.membre(q.g), droite: B.membre(q.d), etat: B.etat(g, d), etiquettes: false });
        boite.append(h('p', {}, ['à gauche : ', f(B.calcul(t, q.g))]), h('p', {}, ['à droite : ', f(B.calcul(t, q.d))]), h('p', {}, [f(g + (g < d ? ' < ' : ' > ') + d), ' : pas d’équilibre.']));
        return boite;
      })));
    },
    aide: function (zone) {
      const h = MEP.html, f = MEP.formule, p = function (c) { return h('p', {}, c); };
      zone.append(p(['Pour trouver la solution de ', f('2x+13 = 5x+1'), ', on teste des nombres.']),
        p(['Pour ', f('x = 2'), ' : ', f('2×2+13 = 17'), ' et ', f('5×2+1 = 11'), '. La balance penche à gauche.']), p(['Pour ', f('x = 7'), ' : ', f('2×7+13 = 27'), ' et ', f('5×7+1 = 36'), '. La balance penche à droite.']),
        p('Le déséquilibre s’est inversé : la solution est entre 2 et 7.'), p(['Pour ', f('x = 5'), ', la balance penche à droite : la solution est entre 2 et 5. Pour ', f('x = 3'), ', elle penche à gauche : la solution est entre 3 et 5.']),
        p(['Pour ', f('x = 4'), ' : ', f('2×4+13 = 21'), ' et ', f('5×4+1 = 21'), '. La balance est en équilibre : 4 est la solution.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
