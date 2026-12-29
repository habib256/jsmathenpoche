/*
 * 5G6s1ex1.js — « Conversions en vrac »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const UNITES = ['', 'mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'], EXPOSANTS = ['', '', '²', '³'];
  // Par question : dimension (1 longueur, 2 aire, 3 volume), nombre de chiffres, puissance de dix (la plus petite, la plus grande),
  // écarts permis entre les deux unités, valeur maximale de unité + puissance, puis de puissance + écart (la plus petite, la plus grande).
  const TIRAGES = [
    [1, 2, -3, 1, [2], 5, -3, 2], [1, 3, -2, 1, [1, 2], 4, -3, 2],
    [2, 1, -1, 1, [1], 6, -1, 9], [2, 2, -1, 1, [1], 5, -1, 9], [2, 3, -2, 1, [1, 2], 4, -3, 2], [2, 4, -5, 2, [3], 4, -5, 2],
    [3, 1, -1, 1, [1], 6, -1, 9], [3, 2, -1, 1, [1], 5, -1, 9], [3, 3, -1, 1, [1], 5, -1, 9], [3, 3, -1, 1, [1], 5, -1, 9]
  ];

  const exo = {
    id: '5G6s1ex1',
    titre: 'Conversions en vrac',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', longueur: function (q) { return 'Ce sont des ' + (q.dim === 2 ? 'aires' : 'volumes') + ', pas des longueurs : regarde bien le tableau !'; } },
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], d = t[0];
      for (;;) {
        const p = alea.entier(t[2], t[3]), i = alea.entier(1, 7), e = alea.un(t[4]) * alea.signe(), j = i - e;
        if (i + p > t[5] || j < 1 || j > 7 || p + e < t[6] || p + e > t[7]) continue;
        const u = function (k) { return [UNITES[k] + EXPOSANTS[d], d * k]; };
        // Un seul chiffre : l'original décale de deux rangs par puissance.
        return Object.assign(MEP.volumes.question(MEP.volumes.chiffres(t[1], alea), t[1] === 1 ? 2 * p : p, u(i), u(j)), { dim: d });
      }
    },
    // Erreur courante : convertir une aire ou un volume comme une longueur.
    piege: function (q) { return MEP.decimaux.decaler(q.nombre, (q.de[1] - q.vers[1]) / q.dim); },
    verifier: function (q, reponse) {
      // Comme dans l'original, un entier écrit sans espace (62800) est accepté.
      reponse = reponse.trim().replace(/^\d{4,}(?=,|$)/, function (n) { return MEP.numeration.espacer(n); });
      const C = MEP.decimaux.conversion, c = C.verifier(q, reponse);
      return c === 'faux' && q.dim > 1 && MEP.nb(reponse.trim()).egale(exo.piege(q)) ? 'longueur' : c;
    },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    explication: function (q) { return MEP.volumes.explication(q); },
    exemples: function (q) {
      const bon = MEP.decimaux.conversion.resultat(q), r = MEP.decimaux.malEcrits(bon);
      if (q.dim > 1) r.push([MEP.saisi(exo.piege(q)), 'longueur']);
      return r.concat([[MEP.saisi(MEP.nb(bon).fois(3)), 'faux']]);
    },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-longueurs', 'conversion-aires', 'conversion-volumes'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      const h = MEP.html, T = MEP.volumes.tableau, un = function (l, n) { return l.map(function (u) { return [u, n]; }); };
      const titre = function (t) { return h('p', {}, h('strong', {}, t)); }, p = function (t) { return h('p', {}, t); };
      zone.append(p('Écris le nombre dans le tableau : le chiffre des unités va dans la colonne de l’unité de départ (la colonne de droite, s’il y en a plusieurs). La virgule se place ensuite à droite de l’unité demandée. Complète avec des zéros si une colonne est vide.'),
        titre('Longueurs : une colonne par unité'), T([un(['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], 1)], ['', '', '0', '4', '7', '', ''], 2), p('47 dm = 0,47 dam.'),
        titre('Aires : deux colonnes par unité'), T([un(['m²', 'dm²', 'cm²'], 2)], ['', '6', '2', '8', '0', '0'], 5), p('6,28 m² = 62 800 cm².'),
        titre('Volumes : trois colonnes par unité'), T([un(['m³', 'dm³', 'cm³'], 3)], ['', '', '0', '0', '3', '5', '', '', ''], 2), p('35 dm³ = 0,035 m³.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
