/*
 * 6G8s1ex4.js — « Compter les unités d’aire »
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
    id: '6G8s1ex4',
    titre: 'Compter les unités d’aire',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', moities: 'Deux moitiés de carreau font un seul carreau !' },
    tirer: function (numero, alea) {
      const e = alea.entier;
      if (numero === 1) { const c = e(2, 5); return { forme: 'rectangle', taille: [c, c] }; }
      if (numero === 2) { let l, h; do { h = e(2, 6); l = e(2, 9); } while (l === h); return { forme: 'rectangle', taille: [l, h] }; }
      const t = { 3: ['losange', 1, 3], 4: ['penche', 1, 3], 5: ['bateau', 2, 5], 6: ['moulin', 1, 2], 7: ['escalier', 2, 4], 8: ['fleche', 1, 2], 9: ['vague', 2, 5], 10: ['cle', 0, 1] }[numero];
      return { forme: t[0], taille: [e(t[1], t[2])] };
    },
    contour: function (q) { return MEP.aires.FORMES[q.forme].apply(null, q.taille); },
    trous: function (q) { return q.forme === 'cle' ? [MEP.aires.FORMES.trouCle(q.taille[0])] : []; },
    aire: function (q) {
      if (q.forme === 'vague') return MEP.nb(2 * q.taille[0]); // les bosses remplissent exactement les creux
      return exo.trous(q).reduce(function (s, t) { return s.moins(MEP.aires.carreaux(t)); }, MEP.aires.carreaux(exo.contour(q)));
    },
    // Moitiés de carreau : une par diagonale du contour.
    moities: function (q) { return /vague|escalier/.test(q.forme) ? 0 : [exo.contour(q)].concat(exo.trous(q)).reduce(function (s, c) { return s + MEP.aires.mesurerForme(c)[2]; }, 0); },
    pieges: function (q) { const m = exo.moities(q); return m ? [[exo.aire(q).plus(MEP.nb(m).divise(2)), 'moities']] : []; }, // chaque moitié comptée pour un carreau
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)); },
    explication: function (q) {
      const a = exo.aire(q), t = q.taille, m = exo.moities(q), fin = ' L’aire est ' + a.texte() + ' u.a.';
      if (q.forme === 'rectangle') return t[1] + ' rangées de ' + t[0] + ' carreaux : ' + t[1] + ' × ' + t[0] + ' = ' + a.texte() + '.' + fin;
      if (q.forme === 'escalier') return 'La figure est faite de ' + 2 * t[0] + ' briques d’un demi-carreau. Deux briques ont la même aire qu’un carreau : ' + 2 * t[0] + ' ÷ 2 = ' + t[0] + '.' + fin;
      if (q.forme === 'vague') return 'Chaque bosse a la même forme qu’un creux : en déplaçant les bosses dans les creux, on obtient un rectangle de ' + 2 * t[0] + ' carreaux sur 1.' + fin;
      const e = a.moins(MEP.nb(m).divise(2)).texte();
      return (e === '0' ? 'La figure est faite de ' : 'La figure compte ' + e + ' carreaux entiers et ') + m + ' moitiés de carreau. Deux moitiés font un carreau : ' + (e === '0' ? '' : e + ' + ') + m + ' ÷ 2 = ' + a.texte() + '.' + fin;
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('L’unité d’aire (u.a.) est le carreau. Quelle est l’aire de la figure coloriée ?'), p(['Aire : ', champ('reponse'), ' u.a.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Aire en unités d’aire' },
    figure: function (q, zone) {
      const A = MEP.aires;
      A.quadriller(zone, { colonnes: 16, lignes: 10, pasX: 42, pasY: 42, formes: [exo.contour(q)], trous: exo.trous(q), titre: 'Figure sur quadrillage et unité d’aire', unites: function (g, place) { A.uniteAire(g, place, 1, 4, 1, 1); } });
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:420px' });
      zone.append(A.p('Compte d’abord les carreaux entiers, puis réunis les morceaux.'), d);
      A.quadriller(d, { colonnes: 7, lignes: 4, gauche: 0, formes: [[[1, 0], [3, 0], [4, 1], [4, 2], [0, 2], [0, 1]]], titre: 'Figure de 6 carreaux entiers et 2 moitiés de carreau' });
      zone.append(A.liste(['Une diagonale partage un carreau en deux moitiés. Deux moitiés font un carreau.', 'Ici : 6 carreaux entiers et 2 moitiés. 6 + 1 = 7, donc l’aire est 7 u.a.', 'On peut aussi déplacer un morceau pour boucher un creux : l’aire ne change pas.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
