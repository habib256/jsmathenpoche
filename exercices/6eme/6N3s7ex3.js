/*
 * 6N3s7ex3.js — « Dominos : multiplications et divisions par 0,1 ; 0,01… et par 10 ; 100… »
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
    id: '6N3s7ex3',
    titre: 'Dominos : multiplications et divisions par 0,1 ; 0,01… et par 10 ; 100…',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'dominos', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],
    remarques: { vide: 'Il faut placer tous les dominos sur les empreintes !', incomplet: 'Il faut placer tous les dominos sur les empreintes !' },
    messages: { faux: function (q, r) { const n = MEP.fautesDominos(q.jeu, r).length; return n > 1 ? 'Il y a ' + n + ' dominos mal placés !' : 'Il y a un domino mal placé !'; } },
    tirer: function (numero, alea) {
      const nombre = [3, 5, 9, 17, 20][numero - 1], besoin = MEP.compterFaces('domino', nombre), tous = [];
      // De 0,2 à 1, fois 10, 100, 1 000 ou 0,1 ; 0,01 ; 0,001 : les 54 résultats sont tous différents.
      for (let n = 2; n <= 10; n++) [-3, -2, -1, 1, 2, 3].forEach(function (k) { tous.push([n, k]); });
      const faces = alea.parmi(besoin.contacts + besoin.seules, tous).map(function (p) {
        const x = MEP.decimal(p[0], 1), divise = alea.entier(0, 1), k = divise ? -p[1] : p[1];
        return { operation: x.texte() + (divise ? ' ÷ ' : ' × ') + MEP.decimaux.decaler(1, k).texte(), resultat: MEP.decimaux.decaler(x, p[1]).texte() };
      });
      return { jeu: MEP.jeuDominos(alea, { forme: 'domino', nombre: nombre, debut: alea.entier(0, 20 - nombre),
        contacts: faces.slice(0, besoin.contacts).map(function (f) { return { cle: f.resultat, a: f.resultat, b: f.operation }; }),
        seules: faces.slice(besoin.contacts).map(function (f, i) { return i ? f.resultat : f.operation; }) }) };
    },
    verifier: function (q, r) {
      const noms = Object.keys(q.jeu.solution), vides = noms.filter(function (n) { return !r[n]; }).length;
      return vides ? vides === noms.length ? 'vide' : 'incomplet' : MEP.fautesDominos(q.jeu, r).length ? 'faux' : 'juste';
    },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return 'Multiplier par 0,1 revient à diviser par 10. Diviser par 0,1 revient à multiplier par 10.'; },
    consigne: function () { return 'Place tous les dominos : chaque opération doit toucher son résultat.'; },
    // Une opération s'écrit sur deux lignes, pour tenir dans un demi-domino.
    dessiner: function (place, contenu) {
      const lignes = contenu.split(/ (?=[×÷])/), ecrire = function (t, y) { MEP.texteSvg(place, 0, y, t, 'legende').style.fontSize = t.length > 6 ? '12.5px' : t.length > 4 ? '15px' : '17px'; };
      if (lignes.length > 1) { ecrire(lignes[0], -10); ecrire(lignes[1], 11); } else ecrire(contenu, 0);
    },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu, dessiner: exo.dessiner }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Le nombre devient plus grand :'), h('ul', {}, [l('quand on multiplie par 10 ; 100 ; 1\u{a0}000 : 0,12 × 100 = 12'), l('quand on divise par 0,1 ; 0,01 ; 0,001 : 0,12 ÷ 0,01 = 12')]),
        h('p', {}, 'Le nombre devient plus petit :'), h('ul', {}, [l('quand on divise par 10 ; 100 ; 1\u{a0}000 : 0,12 ÷ 10 = 0,012'), l('quand on multiplie par 0,1 ; 0,01 ; 0,001 : 0,12 × 0,1 = 0,012')]),
        h('p', {}, 'Avec 10 ou 0,1, chaque chiffre change d’un rang. Avec 100 ou 0,01, de deux rangs. Avec 1\u{a0}000 ou 0,001, de trois rangs.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
