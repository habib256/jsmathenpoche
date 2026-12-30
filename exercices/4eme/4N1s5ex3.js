/*
 * 4N1s5ex3.js — « Dominos »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Écriture : « -4×(-5) » devient « −4 × (−5) » ; le signe d'un nombre reste collé à lui.
  const ecrire = function (t) { return String(t).replace(/×/g, ' × ').replace(/(\d)([+-])/g, '$1 $2 ').replace(/-/g, '−'); };
  // Chaînes d'origine. Un domino : [face d'entrée, face de sortie, valeur de la face d'entrée]. n : de 0 à 3.
  const debut = function (n) { return [[6 + n, (4 + n) + '×(-' + (2 + n) + ')'], [-(4 + n) * (2 + n), '-5', -(4 + n) * (2 + n)], [(2 + n) + '-' + (7 + n), '-14', -5], ['-2×7', '49', -14], ['-7×(-7)', '-9+3', 49]]; };
  const milieu = function (n) { return debut(n).concat([['-6', '2×(-4)', -6], ['-8', '-2×11', -8], ['-22', '-2+1', -22], ['6-7', '-4×13', -1]]); };
  const CHAINES = [
    function (n) { return [[7 + n, '-' + (4 + n) + '×' + (5 + n)], [-(4 + n) * (5 + n), (2 + n) * (5 + n), -(4 + n) * (5 + n)], ['-' + (2 + n) + '×(-' + (5 + n) + ')', '5', (2 + n) * (5 + n)], ['-4+9', '-11', 5]]; },
    function (n) { return [[5 + n, '-' + (4 + n) + '×' + (3 + n)], [-(4 + n) * (3 + n), (2 + n) * (7 + n), -(4 + n) * (3 + n)], [(2 + n) + '×' + (7 + n), '5', (2 + n) * (7 + n)], ['-3+8', '30', 5], ['-5×(-6)', '-9+3', 30]]; },
    function (n) { return debut(n).concat([['-6', (6 + n) + '×' + (29 + n), -6]]); },
    milieu,
    function (n, alea) { return milieu(n).concat([['-52', '0', -52], ['-' + alea.entier(1, 13) + '×0', '-2+9', 0]]); }
  ];

  const exo = {
    id: '4N1s5ex3',
    titre: 'Dominos',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'dominos'],
    remarques: { vide: 'Il faut placer tous les dominos sur les empreintes !', incomplet: 'Il faut placer tous les dominos sur les empreintes !' },
    messages: { faux: function (q, r) { const n = MEP.fautesDominos(q.jeu, r).length; return n > 1 ? 'Il y a ' + n + ' dominos mal placés !' : 'Il y a un domino mal placé !'; } },
    tirer: function (numero, alea) {
      const n = alea.entier(numero < 4 ? 0 : 1, 3), c = CHAINES[numero - 1](n, alea);
      return { jeu: MEP.jeuDominos(alea, { forme: 'domino', nombre: c.length, debut: alea.entier(0, 20 - c.length),
        contacts: c.slice(1).map(function (d, i) { return { cle: String(d[2]), a: ecrire(c[i][1]), b: ecrire(d[0]) }; }), seules: [ecrire(c[0][0]), ecrire(c[c.length - 1][1])] }) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return 'Calcule chaque opération, puis cherche le domino qui porte ce résultat, ou une autre opération qui le donne.'; },
    consigne: function () { return 'Place tous les dominos : deux côtés qui se touchent doivent être égaux.'; },
    // Une opération s'écrit sur deux lignes, pour tenir dans un demi-domino.
    dessiner: function (place, contenu) {
      const lignes = contenu.split(/ (?=[×+−])/), mettre = function (t, y) { MEP.texteSvg(place, 0, y, t, 'legende').style.fontSize = t.length > 6 ? '13px' : t.length > 4 ? '15px' : '17px'; };
      if (lignes.length > 1) { mettre(lignes[0], -10); mettre(lignes[1], 11); } else mettre(contenu, 0);
    },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu, dessiner: exo.dessiner }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Pour multiplier deux nombres relatifs')), h('ul', {}, [l('de même signe : le produit est positif, −3 × (−8) = 24 ;'), l('de signes contraires : le produit est négatif, −3 × 8 = −24.')]),
        h('p', {}, h('strong', {}, 'Pour additionner deux nombres relatifs')), h('ul', {}, [l('de même signe : on garde ce signe et on ajoute les distances à zéro, −3 − 8 = −11 ;'), l('de signes contraires : on prend le signe du nombre qui a la plus grande distance à zéro et on soustrait, −3 + 8 = 5.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
