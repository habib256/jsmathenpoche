/*
 * 5G2s6ex3.js — « Énigmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const nombre = function (n, d) { return MEP.decimal(n, d).texte(); }; // n dixièmes : nombre(27, 1) → « 2,7 »
  const liste = function (q) { // les nombres attendus
    return [[q.a + 2 * q.b, q.b + 2 * q.a], [30], [1, 2, 3, 4], [180 - 2 * q.a, (180 - q.a) / 2], []][q.genre - 1].map(String);
  };
  const ENONCES = [
    function (q) { return ['Deux côtés d’un triangle isocèle mesurent ' + q.a + ' cm et ' + q.b + ' cm.', 'Quelles sont toutes les valeurs possibles pour son périmètre ?']; },
    function () { return ['Dans un triangle, un angle est tel que les deux autres mesurent son double et son triple.', 'Quelle est la mesure de cet angle ?']; },
    function (q) { return ['Deux côtés d’un triangle mesurent ' + nombre(q.a, 1) + ' cm et ' + nombre(q.b, 1) + ' cm.', 'Quelles sont toutes les mesures entières, en cm, possibles pour le troisième côté de ce triangle ?']; },
    function (q) { return ['Un triangle isocèle possède un angle de ' + q.a + '°.', 'Quelles sont toutes les mesures possibles, différentes de ' + q.a + '°, pour un autre de ses angles ?']; },
    function () { return ['« Un triangle dont les longueurs des côtés sont des nombres entiers de centimètres, et dont le périmètre est 10 cm, est nécessairement isocèle. »']; }
  ];
  const POUCES = ['Le triangle est isocèle : il y a deux possibilités !', 'Utilise la somme des angles de ce triangle !', 'On cherche des nombres entiers, et l’inégalité triangulaire doit être vérifiée !', 'Distingue les deux cas : l’angle donné est au sommet principal, ou non !', 'Essaie différentes combinaisons, puis vérifie l’inégalité triangulaire !'];
  const SOLUTIONS = [
    function (q) { return 'Le troisième côté mesure ' + q.b + ' cm ou ' + q.a + ' cm : ' + q.a + ' + ' + q.b + ' + ' + q.b + ' = ' + (q.a + 2 * q.b) + ' et ' + q.a + ' + ' + q.b + ' + ' + q.a + ' = ' + (q.b + 2 * q.a) + '. Dans les deux cas, le triangle existe.'; },
    function () { return 'Ensemble, les trois angles font 1 + 2 + 3 = 6 fois l’angle cherché : 180 ÷ 6 = 30. Les angles mesurent 30°, 60° et 90°.'; },
    function (q) { const g = Math.max(q.a, q.b), p = Math.min(q.a, q.b); return 'Le troisième côté doit être plus petit que ' + nombre(g, 1) + ' + ' + nombre(p, 1) + ' = ' + nombre(g + p, 1) + (g === p ? '. Avec 1, 2, 3 ou 4 cm, le triangle existe.' : ' et plus grand que ' + nombre(g, 1) + ' − ' + nombre(p, 1) + ' = ' + nombre(g - p, 1) + '.'); },
    function (q) { return 'Si l’angle de ' + q.a + '° est au sommet principal, les deux autres mesurent (180 − ' + q.a + ') ÷ 2 = ' + (180 - q.a) / 2 + '°. Sinon, il y a deux angles de ' + q.a + '° et le troisième mesure 180 − 2 × ' + q.a + ' = ' + (180 - 2 * q.a) + '°.'; },
    function () { return 'Le plus grand côté doit être plus petit que la moitié du périmètre, 5 cm. Il reste 4 ; 4 ; 2 et 4 ; 3 ; 3 : ces deux triangles sont isocèles.'; }
  ];
  const pouce = function (q, zone) { // le coup de pouce, si l'élève le demande
    const texte = MEP.html('p', { hidden: '' }, POUCES[q.genre - 1]), b = MEP.html('button', { type: 'button', 'class': 'commande', 'aria-expanded': 'false', style: 'min-height:44px;padding:0 16px' }, 'Coup de pouce');
    b.addEventListener('click', function () { const ferme = texte.hidden; texte.hidden = !ferme; b.setAttribute('aria-expanded', String(ferme)); });
    ENONCES[q.genre - 1](q).forEach(function (t, i) { zone.append(MEP.html('p', { style: 'font-size:1.15em' + (i ? ';font-weight:bold' : '') }, t)); });
    zone.append(b, texte);
  };
  const exo = {
    id: '5G2s6ex3',
    titre: 'Énigmes',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'nombres-reels'],
    // Les cinq énigmes, dans un ordre tiré au hasard.
    preparer: function (alea) { return { ordre: alea.melange([1, 2, 3, 4, 5]) }; },
    tirer: function (numero, alea, partie) {
      const q = { genre: partie.serie.ordre[numero - 1] };
      if (q.genre === 1) do { q.a = alea.entier(1, 10); q.b = alea.entier(1, 10); } while (q.a === q.b || 2 * Math.min(q.a, q.b) <= Math.max(q.a, q.b)); // les deux triangles existent
      if (q.genre === 3) do { q.a = alea.entier(1, 40); q.b = alea.entier(1, 40); } while (Math.abs(q.a - q.b) >= 10 || q.a + q.b <= 40 || q.a + q.b >= 50); // en dixièmes ; jamais de triangle plat
      if (q.genre === 4) do { q.a = 2 * alea.entier(1, 39); } while (q.a === 60);
      return q;
    },
    temps: function (q) {
      const figure = function (q, zone) { pouce(q, zone); }, attendus = liste(q);
      if (q.genre === 5) return [{
        consigne: 'Cette phrase est-elle vraie ou fausse ?', figure: figure, essais: 1,
        saisie: { type: 'choix', choix: [['vrai', 'Vrai'], ['faux', 'Faux']], colonnes: 2 },
        remarques: { vide: 'Il faut choisir une réponse !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r ? 'vide' : r === 'vrai' ? 'juste' : 'faux'; },
        solution: 'vrai', explication: SOLUTIONS[4]
      }];
      const seul = q.genre === 2;
      return [{
        consigne: function (q, champ) { return [seul ? 'Donne, sans l’unité, la mesure de cet angle :' : 'Donne les différents résultats sans l’unité, en les séparant par des points-virgules :', MEP.html('p', {}, champ('liste'))]; },
        figure: figure,
        saisie: { type: 'champs', champs: { liste: { max: 20, etiquette: seul ? 'Mesure de l’angle' : 'Résultats, séparés par des points-virgules' } }, touches: function () { return MEP.touchesReel(';'); } },
        remarques: { vide: 'Il faut écrire une réponse !', ecriture: seul ? 'Écris seulement un nombre.' : 'Sépare les nombres par des points-virgules.', zeros: 'Il y a un zéro inutile !', double: 'Tu as écrit deux fois le même nombre !' },
        messages: { manque: 'Il manque une valeur !', trop: 'Il y a une valeur en trop !', faux: 'Faux !' },
        verifier: function (q, r) { return MEP.comparerListe(r.liste, attendus); },
        solution: { liste: attendus.join(';') }, explication: SOLUTIONS[q.genre - 1],
        exemples: function () { return seul ? [[{ liste: '60' }, 'faux'], [{ liste: '30;60' }, 'trop']] : [[{ liste: attendus[0] }, 'manque'], [{ liste: attendus.concat('999').join(';') }, 'trop'], [{ liste: attendus.slice(1).concat('999').join(';') }, 'faux'], [{ liste: attendus.concat(attendus[0]).join(';') }, 'double']]; },
        autresJustes: function () { return seul ? [] : [{ liste: attendus.slice().reverse().join(';') }]; }
      }];
    },
    aide: function (zone) {
      const h = MEP.html, bloc = function (titre, textes) { zone.append(h('p', { style: 'font-weight:bold' }, titre)); zone.append(h('ul', {}, textes.map(function (t) { return h('li', {}, t); }))); };
      bloc('Deux côtés d’un triangle isocèle', ['Exemple : 7,2 cm et 5,3 cm. Le troisième côté est égal à l’un des deux autres : 7,2 cm ou 5,3 cm.', 'Périmètre : 7,2 + 5,3 + 7,2 = 19,7 ou 7,2 + 5,3 + 5,3 = 17,8.']);
      bloc('Un angle, son double et son triple', ['Dessine l’angle cherché : le double, c’est deux fois cet angle ; le triple, c’est trois fois.', 'La somme des trois angles d’un triangle est 180°. Compte combien de fois l’angle cherché s’y trouve.']);
      bloc('Le troisième côté d’un triangle', ['Exemple : 2,7 cm et 3,1 cm. Le troisième côté est plus petit que 2,7 + 3,1 = 5,8.', 'Avec le troisième côté, le plus petit des deux autres doit aussi dépasser le plus grand : 2,7 + 1 > 3,1.', 'Les mesures entières possibles sont 1, 2, 3, 4 et 5.']);
      bloc('Un angle d’un triangle isocèle', ['Exemple : 35°. S’il est au sommet principal, les deux autres angles sont égaux : (180 − 35) ÷ 2 = 72,5.', 'S’il est à la base, il y a un autre angle de 35° et le troisième mesure 180 − 2 × 35 = 110.']);
      bloc('Des côtés entiers et un périmètre donné', ['Fais la liste de toutes les façons d’écrire le périmètre comme somme de trois nombres entiers.', 'Garde seulement celles où le plus grand nombre est plus petit que la somme des deux autres.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
