/*
 * 2G4s1ex4.js — « Point dans un repère »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s1ex4',
      titre: 'Point dans un repère',
      questions: 10,
      essais: 2,
      remarques: { vide: 'Il faut répondre !', incomplet: 'Il faut saisir les deux coordonnées !' },
      messages: { inverse: 'Tu confonds abscisse et ordonnée !' },
      tirer: function (numero, alea) { return { numero: numero, nom: 'ABCDEFGHMR'[numero - 1], x: alea.entier(-10, 8), y: alea.entier(-7, 5) }; },
      page: function (q) {
        const n = q.nom, r = C.repere([-10, 9], [-7, 6]), guide = [['pointilles', q.x, q.y, { valeurs: true }]], exp = [C.pt(n, q.x, q.y) + ' : l’abscisse ' + C.n(q.x) + ' se lit sur l’axe horizontal et l’ordonnée ' + C.n(q.y) + ' sur l’axe vertical.'];
        const nb = C.lu;
        if (q.numero < 6) return { texte: ['Complète en utilisant le graphique :', '[[' + n + '({x} ; {y})]]'], items: [C.nombres({ x: q.x, y: q.y })], special: function (v) { return nb(v.x) === q.y && nb(v.y) === q.x ? 'inverse' : ''; },
          exemples: q.x === q.y ? [] : [[{ x: C.n(q.y), y: C.n(q.x) }, 'inverse']], fig: C.dessin(Object.assign({}, r, { objets: [['point', q.x, q.y, n]] })), apres: C.dessin(Object.assign({}, r, { objets: guide.concat([['point', q.x, q.y, n]]) })), exp: exp };
        return { texte: ['Place le point ' + C.pt(n, q.x, q.y) + '.'], items: [C.point(n, [q.x, q.y], function (p) { return p[0] === q.x && p[1] === q.y; }, { repere: r, correction: guide })],
          special: function (v) { const p = C.place(v[n]); return p[0] === q.y && p[1] === q.x ? 'inverse' : ''; }, exp: exp };
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:420px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerRepere(d, C.repere([-4, 4], [-3, 3], { objets: [['pointilles', -3, 2, { valeurs: true }], ['point', -3, 2, 'K']] }));
        C.dire(zone, 'La première coordonnée est l’abscisse : elle se lit sur l’axe horizontal. La deuxième est l’ordonnée : elle se lit sur l’axe vertical.', 'Ici, le point K a pour abscisse −3 et pour ordonnée 2 : ' + C.pt('K', -3, 2) + '.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
