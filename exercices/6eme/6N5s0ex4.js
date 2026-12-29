/*
 * 6N5s0ex4.js — « Augmentation, réduction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  // Verre A droit et verre B évasé, remplis chacun avec la même quantité de jus.
  const verres = function (zone, q) {
    const s = MEP.svg('svg', { viewBox: '0 0 360 210', role: 'img', 'aria-label': 'Verre A à bords droits et verre B évasé, plus large en haut qu’en bas' }, zone);
    const verre = function (x, bas, haut, niveau, nom) { // demi-largeurs en bas et en haut ; hauteur 150
      const l = function (y) { return bas + (haut - bas) * y / 150; }, y = 14 * niveau;
      MEP.svg('path', { style: 'fill:#f7d9a0', d: 'M' + (x - bas) + ' 170H' + (x + bas) + 'L' + (x + l(y)) + ' ' + (170 - y) + 'H' + (x - l(y)) + 'Z' }, s);
      MEP.svg('path', { 'class': 'trait epais', d: 'M' + (x - haut) + ' 20L' + (x - bas) + ' 170H' + (x + bas) + 'L' + (x + haut) + ' 20' }, s);
      MEP.svg('path', { 'class': 'trait', d: 'M' + (x - l(y)) + ' ' + (170 - y) + 'H' + (x + l(y)) }, s);
      MEP.texteSvg(s, x, 200, 'Verre ' + nom, 'lettre');
    };
    verre(90, 38, 38, q.a, 'A');
    // Fond du verre B calculé pour que les deux quantités dessinées soient égales ; chaque bord s'écarte de 0,25 par unité.
    const H = 14 * q.b, e = .25 * H, fond = Math.sqrt(38 * 38 * q.a / q.b - e * e / 12) - e / 2;
    verre(260, fond, fond + .25 * 150, q.b, 'B');
  };
  // Camion dont les trois dimensions sont écrites : hauteur, longueur de la remorque, longueur totale. Dessin sans échelle.
  const camion = function (s, y, k, nom, h, r, t) {
    const x = 70, H = 60 * k, R = 150 * k, C = 50 * k, sol = y + H, X = x + R + C, cote = function (d) { MEP.svg('path', { 'class': 'trait', d: d }, s); };
    MEP.svg('path', { 'class': 'forme', d: 'M' + x + ' ' + y + 'H' + (x + R) + 'V' + (sol - 8) + 'H' + x + 'Z' }, s);
    MEP.svg('path', { 'class': 'forme', d: 'M' + (x + R) + ' ' + (sol - 8) + 'V' + (y + 14 * k) + 'H' + (X - 18 * k) + 'L' + X + ' ' + (y + 34 * k) + 'V' + (sol - 8) + 'Z' }, s);
    [x + 25 * k, x + 50 * k, X - 25 * k].forEach(function (c) { MEP.svg('circle', { cx: c, cy: sol - 8, r: 8, style: 'fill:#1c2733' }, s); });
    cote('M' + (x - 14) + ' ' + y + 'V' + sol + 'm-5 0h10M' + (x - 19) + ' ' + y + 'h10');
    cote('M' + x + ' ' + (y - 12) + 'H' + (x + R) + 'm0 -5v10M' + x + ' ' + (y - 17) + 'v10');
    cote('M' + x + ' ' + (sol + 16) + 'H' + X + 'm0 -5v10M' + x + ' ' + (sol + 11) + 'v10');
    MEP.texteSvg(s, x - 22, y + H / 2 + 6, h, 'legende a-droite');
    MEP.texteSvg(s, x + R / 2, y - 20, r, 'legende');
    MEP.texteSvg(s, (x + X) / 2, sol + 36, t, 'legende');
    MEP.texteSvg(s, x + R / 2, y + H / 2 - 2, nom, 'legende');
  };

  const PROBLEMES = [
    {
      texte: function () { return ['Pour une boisson, on mélange 3 verres de sirop et 12 verres d’eau.', 'On veut le même goût avec 6 verres de sirop. Combien de verres d’eau faut-il ?', 'Réponse : {reponse} verres']; },
      reponses: function () { return { reponse: [24] }; },
      dire: function () { return ['Solution 1 : 6 verres de sirop, c’est 2 fois plus que 3. Il faut 2 fois plus d’eau : 2 × 12 = 24, donc 24 verres.', 'Solution 2 : 12 = 4 × 3. Il y a 4 fois plus d’eau que de sirop : 4 × 6 = 24, donc 24 verres.']; }
    },
    { // photo de largeur a, k fois plus longue que large ; agrandissement n fois plus large
      tirer: function (alea) { const k = alea.parmi(2, [2, 3, 4, 5]); return k[0] === 5 ? { a: alea.entier(10, 15), k: k[1], n: 5 } : { a: alea.entier(10, 15), k: k[0], n: k[1] }; },
      texte: function (q) { return ['Une photo rectangulaire mesure ' + q.a + ' cm de large et ' + q.k * q.a + ' cm de long. On l’agrandit sans la déformer. La largeur de l’agrandissement est ' + q.n * q.a + ' cm.', 'Quelle est la longueur de l’agrandissement ?', 'Réponse : {reponse} cm']; },
      reponses: function (q) { return { reponse: [q.k * q.n * q.a] }; },
      dire: function (q) {
        const r = q.k * q.n * q.a;
        return ['Solution 1 : ' + q.k * q.a + ' = ' + q.k + ' × ' + q.a + '. La photo est ' + q.k + ' fois plus longue que large, son agrandissement aussi : ' + q.k + ' × ' + q.n * q.a + ' = ' + r + ', donc ' + r + ' cm.',
          'Solution 2 : ' + q.n * q.a + ' = ' + q.n + ' × ' + q.a + '. L’agrandissement est ' + q.n + ' fois plus large, donc aussi ' + q.n + ' fois plus long : ' + q.n + ' × ' + q.k * q.a + ' = ' + r + ', donc ' + r + ' cm.'];
      }
    },
    { // le verre B est évasé : les hauteurs ne sont pas proportionnelles
      tirer: function (alea) { const h = alea.parmi(2, [3, 4, 5]); return { a: h[0], b: h[1], ordre: alea.melange(['d', 's', 'n']) }; },
      texte: function (q) { return ['Le verre A est droit. Le verre B est évasé : il est plus large en haut qu’en bas.', 'Un verre A rempli jusqu’à une hauteur de ' + q.a + ' cm contient autant de jus qu’un verre B rempli jusqu’à ' + q.b + ' cm.', 'On remplit maintenant le verre A jusqu’à ' + 2 * q.a + ' cm, puis on verse tout ce jus dans le verre B, vide. Quelle est la hauteur du jus dans le verre B ?']; },
      choix: function (q) { return q.ordre.map(function (c) { return [c, { d: 2 * q.b + ' cm', s: q.a + q.b + ' cm', n: 'On ne peut pas répondre avec ces informations.' }[c]]; }); },
      bonne: function () { return 'n'; },
      dire: function (q) { return 'Il y a 2 fois plus de jus, mais la hauteur dans le verre B n’est pas 2 fois plus grande : ce verre s’élargit vers le haut, donc le jus monte de moins en moins vite. La hauteur n’est pas proportionnelle à la quantité de jus. On sait seulement qu’elle est inférieure à ' + 2 * q.b + ' cm. Il manque des informations pour la calculer.'; },
      figure: function (q, zone) { verres(zone, q); }
    },
    { // a km représentés par b cm ; distance cherchée n fois plus grande
      tirer: function (alea) { return MEP.fractions.jusqua(function () { return { a: 10 * alea.entier(10, 20), k: alea.un([10, 20]), n: alea.entier(2, 5) }; }, function (q) { return q.a % q.k === 0; }); },
      texte: function (q) { const b = q.a / q.k; return ['La distance réelle entre Arthurville et Blancheville est ' + q.a + ' km. Sur une carte, elle est représentée par ' + b + ' cm.', 'Sur la même carte, ' + q.n * b + ' cm séparent Charleville et Damienville. Quelle est la distance réelle entre ces deux villes ?', 'Réponse : {reponse} km']; },
      reponses: function (q) { return { reponse: [q.n * q.a] }; },
      dire: function (q) {
        const b = q.a / q.k, r = T(q.n * q.a);
        return ['Solution 1 : ' + q.n * b + ' = ' + q.n + ' × ' + b + '. La distance sur la carte est ' + q.n + ' fois plus grande, donc la distance réelle aussi : ' + q.n + ' × ' + q.a + ' = ' + r + ', donc ' + r + ' km.',
          'Solution 2 : ' + q.a + ' ÷ ' + b + ' = ' + q.k + ', donc 1 cm sur la carte représente ' + q.k + ' km. ' + q.n * b + ' × ' + q.k + ' = ' + r + ', donc ' + r + ' km.'];
      }
    },
    { // petit camion : hauteur a, remorque k × a, longueur a + k × a ; le grand est n fois plus grand
      tirer: function (alea) { return { a: 5 * alea.entier(3, 8), k: alea.entier(2, 4), n: alea.entier(2, 3) }; },
      texte: function () { return ['Le grand camion miniature est un agrandissement du petit. Toutes les dimensions sont en millimètres. Le dessin n’est pas à l’échelle.', 'Longueur de la remorque du grand camion : {grand} mm', 'Longueur totale du petit camion : {petit} mm']; },
      reponses: function (q) { return { grand: [q.n * q.k * q.a, 'Longueur de la remorque du grand camion, en millimètres'], petit: [q.a + q.k * q.a, 'Longueur totale du petit camion, en millimètres'] }; },
      dire: function (q) {
        const b = q.k * q.a, c = q.a + b;
        return ['Les hauteurs montrent l’agrandissement : ' + q.n * q.a + ' = ' + q.n + ' × ' + q.a + '. Le grand camion est ' + q.n + ' fois plus grand.', 'Remorque du grand camion : ' + q.n + ' × ' + b + ' = ' + q.n * b + ', donc ' + q.n * b + ' mm.', 'Longueur totale du petit camion : ' + q.n * c + ' ÷ ' + q.n + ' = ' + c + ', donc ' + c + ' mm.'];
      },
      figure: function (q, zone) {
        const s = MEP.svg('svg', { viewBox: '0 0 370 330', role: 'img', 'aria-label': 'Deux camions. Petit : hauteur ' + q.a + ', remorque ' + q.k * q.a + ', longueur totale inconnue. Grand : hauteur ' + q.n * q.a + ', remorque inconnue, longueur totale ' + q.n * (q.a + q.k * q.a) + '.' }, zone);
        camion(s, 40, .8, 'Petit', String(q.a), String(q.k * q.a), '?');
        camion(s, 185, 1.4, 'Grand', String(q.n * q.a), '?', String(q.n * (q.a + q.k * q.a)));
      }
    }
  ];

  const exo = {
    id: '6N5s0ex4',
    titre: 'Augmentation, réduction',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'surface', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.problemes6N5.verifier(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.problemes6N5.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    figure: function (q, zone, champ) { return MEP.problemes6N5.figure(exo, q, zone, champ); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Agrandir ou réduire sans déformer, c’est multiplier ou diviser toutes les longueurs par le même nombre.'), p('Exemple : un rectangle mesure 4 cm de large et 7 cm de long. Son agrandissement mesure 20 cm de large.'),
        liste(['20 = 5 × 4 : la largeur est 5 fois plus grande.', 'La longueur est donc aussi 5 fois plus grande : 5 × 7 = 35, donc 35 cm.']),
        p('Attention ! Deux quantités ne sont pas toujours proportionnelles. À 10 ans, Léa mesure 140 cm. On ne peut pas en déduire sa taille à 20 ans : elle ne sera pas 2 fois plus grande.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
