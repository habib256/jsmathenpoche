/*
 * 5N3s8ex2.js — « Dominos »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Côtés communs, dans l'ordre du chemin : [valeur, écriture de gauche, écriture de droite]. k va de 0 à 3.
  const COTES = function (k, x) {
    return [[-8, (4 + k) + '-' + (12 + k), '-8'], [-5, '-5', (2 + k) + '-' + (7 + k)], [5, '5', x[0] + '+' + x[1]], [-11, '-11', x[2] + '-' + x[3]],
      [-6, '-9+3', '-6'], [-23, (6 + k) + '-' + (29 + k), '-23'], [13, '2+11', '19-6'], [-1, '-2+1', '6-7'], [-9, '4-13', '-15+6'], [0, '0', '-7+7']];
  };
  // Par question : nombre de dominos et termes qui changent ; la dernière face du chemin ne touche rien.
  const PARTIES = [[4, [-4, 9, -5, 6]], [5, [-3, 8, -5, 6]], [6, [-2, 7, -4, 7]], [9, [-1, 6, -2, 9]], [11, [-4, 9, -7, 4]]];

  const exo = {
    id: '5N3s8ex2',
    titre: 'Dominos',
    questions: 5,
    essais: 2,
    modules: ['dominos', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut placer tous les dominos sur les empreintes !', incomplet: 'Il faut placer tous les dominos sur les empreintes !' },
    messages: { faux: function (q, r) { const n = MEP.fautesDominos(q.jeu, r).length; return n > 1 ? 'Il y a ' + n + ' dominos mal placés !' : 'Il y a un domino mal placé !'; } },
    tirer: function (numero, alea) {
      const p = PARTIES[numero - 1], nombre = p[0], k = alea.entier(0, 3), cotes = COTES(k, p[1]);
      const E = function (t) { return MEP.sommesRelatifs.ecrire(t); };
      const fin = nombre < 11 ? cotes[nombre - 1][1] : '-2+9';
      return { jeu: MEP.jeuDominos(alea, { forme: 'domino', nombre: nombre, debut: alea.entier(0, 20 - nombre),
        contacts: cotes.slice(0, nombre - 1).map(function (c) { return { cle: String(c[0]), a: E(c[1]), b: E(c[2]) }; }),
        seules: [String(7 + k), E(fin)] }) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return 'Deux faces qui se touchent donnent le même nombre. Calcule chaque somme pour le vérifier.'; },
    consigne: function () { return 'Place tous les dominos : deux faces qui se touchent doivent être égales.'; },
    dessiner: function (place, contenu) { // une somme s'écrit sur deux lignes, pour tenir dans un demi-domino
      const lignes = contenu.split(/ (?=[-+−])/), ecrire = function (t, y) { MEP.texteSvg(place, 0, y, t, 'legende'); };
      if (lignes.length > 1) { ecrire(lignes[0], -11); ecrire(lignes[1], 11); } else ecrire(contenu, 0);
    },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu, dessiner: exo.dessiner }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Une somme algébrique touche son résultat, ou une autre somme qui a le même résultat.'),
        h('p', {}, 'Calcule d’abord chaque somme :'),
        h('ul', {}, [l('−4 − 10 = −14 : les deux termes sont négatifs, le résultat est négatif, et 4 + 10 = 14 ;'), l('−12 + 10 = −2 : les signes sont contraires, on calcule 12 − 10 = 2 et on garde le signe du terme qui a la plus grande distance à zéro.')]),
        h('p', {}, 'Donc « 3 − 5 » et « −12 + 10 » vont ensemble : les deux sont égales à −2.'),
        h('p', {}, 'Pour retourner un domino, touche-le, puis touche « Tourner ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
