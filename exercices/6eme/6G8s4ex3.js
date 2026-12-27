/*
 * 6G8s4ex3.js — « Calculs de périmètres »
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
    id: '6G8s4ex3',
    titre: 'Calculs de périmètres',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    styles: ['instruments'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', dixieme: 'Il faut arrondir au mm le plus proche, c’est-à-dire au dixième de centimètre !' },
    messages: { faux: 'Faux !', aire: 'Tu confonds avec l’aire !', mesure: 'Presque ! Mesure plus précisément, au millimètre près.', arrondi: 'Oui, mais ce n’est pas le bon arrondi !', double: 'As-tu confondu le rayon et le diamètre ?' },
    // Carrés, rectangles, puis cercles de 1 à 2,9 cm de rayon.
    tirer: function (numero, alea) { return numero > 6 ? { forme: 'cercle', rayon: MEP.decimal(alea.entier(10, 29), 1).texte() } : MEP.aires.tirerMesure(alea, numero < 4 ? 'carre' : 'rectangle'); },
    mesures: function (q) { return q.forme === 'cercle' ? [MEP.nb(q.rayon).fois(2).texte()] : q.forme === 'carre' ? [q.long] : [q.long, q.larg]; },
    calcul: function (q) { return q.forme === 'cercle' ? function (m) { return MEP.aires.cercle(m[0]); } : function (m) { return MEP.nb(m[0]).plus(m[m.length - 1]).fois(2); }; },
    pieges: function (q) { return q.forme === 'cercle' ? [] : [[MEP.aires.aire(q), 'aire']]; },
    verifier: function (q, r) {
      const A = MEP.aires, code = A.verifierMesure(r, exo.mesures(q), exo.calcul(q), exo.pieges(q));
      if (q.forme !== 'cercle' || code !== 'faux' && code !== 'mesure') return code;
      const c = A.verifierCercle(r.texte, exo.mesures(q)[0], true);
      return c === 'faux' ? exo.voisin(q, r.texte) ? 'mesure' : 'faux' : c;
    },
    // Rayon mesuré à un millimètre près : le diamètre change de 0,2 cm.
    voisin: function (q, texte) { return ['0,1', '-0,1', '0,2', '-0,2'].some(function (d) { return MEP.nb(texte).egale(MEP.aires.cercle(MEP.nb(exo.mesures(q)[0]).plus(d))); }); },
    solution: function (q) { return MEP.saisi(exo.calcul(q)(exo.mesures(q))); },
    textes: function (q) {
      const A = MEP.aires, m = exo.mesures(q), bon = exo.calcul(q)(m);
      if (q.forme === 'cercle') return A.exemplesCercle(m[0], true).concat([[MEP.saisi(A.cercle(MEP.nb(m[0]).plus('0,2'))), 'mesure'], ['', 'vide']]).filter(function (e) { return e[0] !== MEP.saisi(m[0]); });
      const autre = bon.plus(q.forme === 'carre' ? '0,4' : '0,2');
      return A.exemples(bon, exo.pieges(q)).concat(A.aire(q).egale(autre) ? [] : [[MEP.saisi(autre), 'mesure']], [['', 'vide']]);
    },
    etapes: function (q) { return q.forme === 'cercle' ? [MEP.aires.mesurer([360, 170], [360 + exo.unites(q), 170], 'On mesure le rayon, du centre au cercle : ' + MEP.aires.cm(q.rayon) + '.')] : MEP.aires.etapesCotes(q); },
    unites: function (q) { return Number(MEP.nb(q.rayon).fois(10).entier) * 3; }, // 30 unités = 1 cm
    explication: function (q) { return q.forme === 'cercle' ? MEP.aires.calculCercle(exo.mesures(q)[0], q.rayon) : MEP.aires.calculTour(q).replace('Le périmètre est ', 'Le périmètre est ≈ '); },
    consigne: function (q, champ) {
      const A = MEP.aires;
      if (q.forme !== 'cercle') return [A.p('Mesure au millimètre près avec la règle, puis calcule le périmètre de ce ' + (q.forme === 'carre' ? 'carré' : 'rectangle') + '.'), A.p(['Périmètre ≈ ', champ('reponse'), ' cm'])];
      return [A.p('Mesure au millimètre près avec la règle, puis calcule la longueur de ce cercle.'), A.p('Prends π ≈ ' + A.PI + ' et arrondis au millimètre le plus proche.'), A.p(['Longueur ≈ ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 8, etiquette: 'Périmètre en centimètres' },
    figure: function (q, zone) {
      return MEP.aires.planMesure(zone, exo.etapes(q), function (g) {
        if (q.forme !== 'cercle') { MEP.aires.dessinerMesure(g, q); return; }
        MEP.svg('circle', { 'class': 'forme', cx: 360, cy: 170, r: exo.unites(q) }, g);
        MEP.svg('path', { 'class': 'trait', style: 'stroke-width:1.5', d: 'M354 164l12 12M366 164l-12 12' }, g);
      });
    },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.liste(['Place le zéro de la règle sur une extrémité du côté, et le bord gradué le long de ce côté.', 'Lis la longueur au millimètre près : 1 mm = 0,1 cm.', 'Carré : périmètre = 4 × côté. Il suffit de mesurer un côté.', 'Rectangle : périmètre = 2 × (Longueur + largeur).',
        'Cercle : mesure le rayon, du centre (marqué d’une croix) jusqu’au cercle. Longueur du cercle = π × diamètre = 2 × π × rayon.', 'Exemple : un rayon de 6 cm donne un diamètre de 12 cm. ' + A.PI + ' × 12 = ' + MEP.nb(A.PI).fois(12).texte() + ', donc la longueur est ≈ 37,7 cm.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
