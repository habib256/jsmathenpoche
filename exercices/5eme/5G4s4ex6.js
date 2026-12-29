/*
 * 5G4s4ex6.js — « Calculer à partir de l’aire »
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
    id: '5G4s4ex6',
    titre: 'Calculer à partir de l’aire',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'L’aire du losange est la moitié de D × d : pense à multiplier l’aire par 2 !', double: 'Pour un parallélogramme, aire = base × hauteur : on ne multiplie pas par 2 !' },
    // Longueurs en millimètres. Parallélogramme : base b, hauteur h, décalage d ; losange : diagonales x et y. cherche : longueur demandée.
    tirer: function (numero, alea) {
      const e = alea.entier;
      if (numero < 4) return { forme: 'parallelogramme', h: e(20, 49), b: e(20, 79), d: e(17, 40) * alea.signe(), cherche: numero === 2 ? 'h' : 'b' };
      const q = { forme: 'losange', cherche: numero === 4 ? 'y' : 'x' };
      do { q.x = e(20, 49); q.y = e(20, 49); } while (q.x === q.y);
      return q;
    },
    aire: function (q) { return q.x ? MEP.decimal(q.x * q.y * 5, 3) : MEP.decimal(q.b * q.h, 2); },
    attendu: function (q) { return MEP.aires5.mm(q[q.cherche]); },
    connu: function (q) { return MEP.aires5.mm(q[{ b: 'h', h: 'b', x: 'y', y: 'x' }[q.cherche]]); },
    pieges: function (q) { return q.x ? [[exo.attendu(q).fois('0,5'), 'moitie']] : [[exo.attendu(q).fois(2), 'double']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const a = exo.aire(q), k = exo.connu(q).texte(), r = exo.attendu(q), fin = ' ÷ ' + k + ' = ' + r.texte() + ', donc ' + MEP.aires.cm(r) + '.';
      if (q.x) return 'L’aire du losange est la moitié de D × d, donc D × d = 2 × ' + a.texte() + ' = ' + a.fois(2).texte() + '. La diagonale cherchée est ' + a.fois(2).texte() + fin;
      return 'Aire du parallélogramme = b × h = ' + a.texte() + '. La ' + (q.cherche === 'b' ? 'base' : 'hauteur') + ' cherchée est ' + a.texte() + fin;
    },
    consigne: function (q, champ) {
      const A = MEP.aires;
      return [A.p('Sachant que l’aire de ce ' + MEP.aires5.NOMS[q.forme] + ' est ' + A.cm2(exo.aire(q)) + ', calcule la longueur marquée d’un « ? ».'), A.p('La figure n’est pas en vraie grandeur.', 'mode'), A.p(['Longueur : ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Longueur en centimètres' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const P = MEP.aires5, t = function (n) { return n === q.cherche ? '?' : P.cm(q[n]); }, titre = P.NOMS[q.forme] + ' avec une longueur inconnue marquée « ? »';
      if (q.x) { P.feuille(zone, titre, P.losange(q, t('x'), t('y'))); return; }
      const c = P.contour({ a: 0, g: q.b, b: q.d, p: q.b, h: q.h });
      P.feuille(zone, titre, { contour: c, hauteurs: [Object.assign(P.uneHauteur(c), { texte: t('h') })], cotes: [{ a: c[0], b: c[1], texte: t('b') }] });
    },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.liste(['Aire du parallélogramme = base × hauteur. Exemple : l’aire est 91 cm² et la hauteur est 7 cm. La base est 91 ÷ 7 = 13, donc 13 cm.',
        'Aire du losange = D × d ÷ 2. Donc D × d est le double de l’aire. Exemple : l’aire est 54 cm² et une diagonale mesure 9 cm. 2 × 54 = 108 et 108 ÷ 9 = 12, donc l’autre diagonale mesure 12 cm.', 'Vérifie : avec la longueur trouvée, calcule l’aire et compare-la à l’énoncé.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
