/*
 * 5G6s5ex4.js — « Utiliser le volume »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Bases des quatre prismes de l'original : triangle, parallélogramme, trapèze, pentagone.
  const BASES = [[[0, 0], [10, 0], [6, 7]], [[0, 0], [8, 0], [11, 6], [3, 6]], [[0, 0], [12, 0], [8.5, 5.5], [3.5, 5.5]], [[0, 1], [6, 0], [10, 3], [8, 7], [2, 6]]];

  const exo = {
    id: '5G6s5ex4',
    titre: 'Utiliser le volume',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'figures', 'solides', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', produit: 'Tu as multiplié : relis la formule du volume !', tronque: 'Tu as tronqué au lieu d’arrondir !', rang: 'Regarde bien la précision demandée : au millimètre !' },
    preparer: function (alea) { return alea.parmi(3, [0, 1, 2, 3]).concat(4, 4); },
    // aire (cm²) et volume (cm³) : textes ; hauteur du liquide au dixième de cm ; récipient haut de 10 cm.
    tirer: function (numero, alea, partie) {
      const e = alea.entier, d = function (n) { return MEP.saisi(MEP.decimal(n, 1)); }, forme = partie.serie[numero - 1];
      if (forme < 4) { const a = e(forme === 3 ? 65 : 35, 100), h = e(5, 95); return { forme: forme, aire: String(a), volume: d(a * h) }; }
      let q;
      do {
        const r = e(3, 9), aire = MEP.reel('π×' + r + '²').arrondi(1), volume = aire.fois(MEP.decimal(e(50, 950), 2)).arrondi(1);
        q = { forme: 4, rayon: r, aire: MEP.saisi(aire), volume: MEP.saisi(volume) };
      } while (partie.precedentes.some(function (p) { return p.rayon === q.rayon; }) || !MEP.loinDuMilieu(q.volume.replace(/ /g, '') + '/' + q.aire.replace(/ /g, ''), 1));
      return q;
    },
    calcul: function (q) { return q.volume.replace(/ /g, '') + '/' + q.aire.replace(/ /g, ''); },
    hauteur: function (q) { return MEP.reel(exo.calcul(q)).arrondi(1); },
    verifier: function (q, r) {
      const o = { forme: 'arrondie', rang: 1, confusions: { produit: q.volume.replace(/ /g, '') + '×' + q.aire.replace(/ /g, '') }, renommer: { incomplet: 'ecriture', signe: 'ecriture', denominateur_nul: 'ecriture' } };
      const c = MEP.comparerReels(r, exo.calcul(q), o);
      return q.forme < 4 && c === 'rang' ? 'faux' : c;
    },
    solution: function (q) { return MEP.saisi(exo.hauteur(q)); },
    exemples: function (q) {
      const h = exo.hauteur(q), v = MEP.reel(exo.calcul(q)), l = [h.plus(1), h.fois(3), MEP.nb(q.volume).fois(MEP.nb(q.aire)).arrondi(1), v.tronque(1), v.arrondi(2)].map(function (n) { return MEP.saisi(n); });
      return l.concat(MEP.saisi(h) + ',', '0' + MEP.saisi(h)).map(function (x) { return [x, exo.verifier(q, x)]; }).filter(function (x) { return x[1] !== 'juste'; });
    },
    nom: function (q) { return q.forme < 4 ? 'prisme' : 'cylindre'; },
    explication: function (q) {
      const t = function (x) { return MEP.nb(x).texte(); }, h = t(exo.hauteur(q)), v = MEP.reel(exo.calcul(q));
      return 'Le liquide forme un ' + exo.nom(q) + ' de volume ' + t(q.volume) + ' cm³ et d’aire de base ' + t(q.aire) + ' cm². Volume = aire de la base × hauteur, donc hauteur = volume ÷ aire de la base = ' + t(q.volume) + ' ÷ ' + t(q.aire) +
        (q.forme < 4 || v.egale(exo.hauteur(q)) ? ' = ' + h + '.' : ' ≈ ' + v.tronque(3).texte(3) + '…, soit ' + h + ' au millimètre près (1 mm = 0,1 cm).') + ' La hauteur du liquide est ' + (q.forme < 4 ? '' : 'environ ') + h + ' cm.';
    },
    consigne: function (q, champ) {
      const p = function (c) { return MEP.html('p', {}, c); }, t = function (x) { return MEP.nb(x).texte(); }, n = exo.nom(q);
      return [p('L’aire de la base de ce ' + n + (q.forme < 4 ? ' est ' : ' est environ ') + t(q.aire) + ' cm². On le remplit avec ' + t(q.volume) + ' cm³ d’un liquide.'),
        p(q.forme < 4 ? 'Calcule la hauteur du liquide dans ce ' + n + '.' : 'Calcule la valeur arrondie au millimètre de la hauteur du liquide dans ce ' + n + '.'), p(['Hauteur du liquide ' + (q.forme < 4 ? ': ' : '≈ '), champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, etiquette: 'Hauteur du liquide' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 440 380', role: 'img', 'aria-label': (q.forme < 4 ? 'Prisme droit' : 'Cylindre') + ' en partie rempli de liquide' });
      zone.append(svg);
      const h = exo.hauteur(q).texte().replace(',', '.');
      MEP.dessinerSolide(svg, q.forme < 4 ? MEP.solide('prisme', { base: BASES[q.forme], hauteur: 10 }) : MEP.solide('cylindre', { rayon: 5, hauteur: 10 }), { vue: q.forme < 4 ? [20, 22] : [0, 20], noms: false, liquide: Number(h) });
      zone.append(MEP.html('p', { 'class': 'mode' }, 'La figure n’est pas à l’échelle.'));
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 240', 'class': 'schema', role: 'img', 'aria-label': 'Pavé droit rempli de liquide jusqu’à une hauteur h' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('pave', { longueur: 5, largeur: 4, hauteur: 6 }), { vue: [25, 22], noms: false, liquide: 3.5, points: { _P: [5, 0, 0], _Q: [5, 0, 3.5] }, cotes: [['_P', '_Q', 'h']] });
      zone.append(MEP.html('ul', {}, ['Le liquide prend la forme du récipient : c’est un prisme droit ou un cylindre, de même base, mais moins haut.', 'Volume du liquide = aire de la base × hauteur du liquide. Donc hauteur du liquide = volume ÷ aire de la base.',
        'Exemple : l’aire de la base est 20 cm² et le volume du liquide est 70 cm³. 70 ÷ 20 = 3,5 : la hauteur du liquide est 3,5 cm.', 'Arrondir au millimètre, c’est arrondir au dixième de centimètre, car 1 mm = 0,1 cm. Exemple : 4,27 cm est arrondi à 4,3 cm.'].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
