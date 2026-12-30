/*
 * 3N2s3ex9.js — « En géométrie »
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
    id: '3N2s3ex9',
    titre: 'En géométrie',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(['un', 'zero']); },
    get messages() { return MEP.identites3N2.messages(['faux', 'non_reduite', 'non_developpee', 'double', 'demi', 'quart', 'bord', 'perimetre']); },

    tirer: function (numero, alea) {
      const e = function (a, b) { return alea.entier(a, b); }, q = { rang: numero, lettres: ['x'], textes: { double: 'Tu as oublié le double produit !' }, champs: { r: numero === 5 ? 'Volume' : 'Aire' } };
      const poser = function (phrase, note, unite, res, pieges, dire, lignes) {
        const nom = numero === 5 ? 'Volume' : 'Aire';
        return Object.assign(q, { phrase: phrase + ' Donne la réponse sous forme développée et réduite.', note: note, lignes: [[nom, '{r}', 'en ' + unite]], solution: { r: res }, controles: [{ n: 'r', genre: 'reduite', attendue: res, pieges: pieges }], dire: dire, correction: [[nom, lignes[0]]].concat(lignes.slice(1).map(function (l) { return ['', l]; })), essais: [[{ r: lignes[0] }, 'non_developpee']] });
      };
      let a, b;
      if (numero === 1) {
        a = q.a = e(6, 12); q.textes.bord = 'La zone carrelée borde la piscine des deux côtés !'; q.textes.perimetre = 'Tu as calculé le périmètre du carré ABCD !';
        return poser('Une piscine carrée de côté $' + a + '$ m est entourée d’une zone carrelée de largeur $x$, en mètres. Exprime l’aire du carré ABCD en fonction de $x$.', '$x$ désigne un nombre positif.', 'm²', '4x²+' + 4 * a + 'x+' + a * a, [['double', '4x²+' + a * a], ['bord', '(x+' + a + ')²'], ['perimetre', '4(2x+' + a + ')']],
          'Le côté du carré ABCD mesure $x+' + a + '+x=2x+' + a + '$, en mètres.', ['(2x+' + a + ')²', '(2x)²+2×2x×' + a + '+' + a + '²', '4x²+' + 4 * a + 'x+' + a * a]);
      }
      if (numero === 2) {
        a = q.a = e(3, 10); q.textes.double = 'Développe le produit de la largeur par la longueur !';
        return poser('ABCD est un carré de côté $' + a + '$ cm. On diminue un de ses côtés de $x$ cm et on augmente l’autre de $x$ cm : on obtient le rectangle hachuré AEFG. Exprime son aire en fonction de $x$.', '$x$ désigne un nombre positif plus petit que $' + a + '$.', 'cm²', a * a + '−x²', [['double', a * a + '+x²']],
          'Les côtés du rectangle AEFG mesurent $' + a + '−x$ et $' + a + '+x$, en centimètres.', ['(' + a + '−x)(' + a + '+x)', a + '²−x²', a * a + '−x²']);
      }
      if (numero === 3) {
        a = q.a = alea.un([2, 4]); b = q.b = 2 * e(3, 5); const s = '(' + a + 'x+' + b + ')', f = function (d, k) { return a * a / d + 'x²+' + (k ? k + 'x+' : '') + b * b / d; };
        q.textes.demi = 'Tu as oublié de diviser par 2 !'; q.textes.quart = 'Tu as divisé par 2 la base et la hauteur !';
        return poser('ABC est un triangle rectangle isocèle en A, avec AB = AC = $' + a + 'x+' + b + '$, en centimètres. Exprime son aire en fonction de $x$.', '$x$ désigne un nombre positif.', 'cm²', f(2, a * b), [['demi', f(1, 2 * a * b)], ['double', f(2)], ['quart', f(4, a * b / 2)]],
          'L’aire d’un triangle rectangle est la moitié du produit des côtés de l’angle droit.', [s + '²/2', '(' + f(1, 2 * a * b) + ')/2', f(2, a * b)]);
      }
      if (numero === 4) {
        a = q.a = e(5, 10); const res = '2x²−' + 2 * a + 'x+' + a * a;
        return poser('ABCD est un carré de côté $' + a + '$ cm et AI = BJ = CK = DL = $x$, en centimètres. On admet que IJKL est un carré. Exprime son aire en fonction de $x$.', '$x$ désigne un nombre positif plus petit que $' + a + '$.', 'cm²', res, [['double', '2x²+' + a * a]],
          'L’aire du carré IJKL est égale à IL². Dans le triangle AIL rectangle en A, AI = $x$ et AL = $' + a + '−x$. D’après le théorème de Pythagore, IL² = AI² + AL².', ['x²+(' + a + '−x)²', 'x²+' + a * a + '−' + 2 * a + 'x+x²', res]);
      }
      a = q.a = e(3, 5); b = q.b = e(2, 5);
      return poser('Un pavé droit a une hauteur de $' + a + '$ cm. Sa base est un carré de côté $x+' + b + '$, en centimètres. Exprime son volume en fonction de $x$.', '$x$ désigne un nombre positif.', 'cm³', a + 'x²+' + 2 * a * b + 'x+' + a * b * b, [['double', a + 'x²+' + a * b * b]],
        'Le volume d’un pavé droit est égal au produit de l’aire de sa base par sa hauteur.', [a + '(x+' + b + ')²', a + '(x²+' + 2 * b + 'x+' + b * b + ')', a + 'x²+' + 2 * a * b + 'x+' + a * b * b]);
    },
    figure: function (q, zone) {
      const I = MEP.identites3N2, a = String(q.a), F = function (l, h, t) { return I.feuille(zone, l, h, t); };
      let f;
      if (q.rang === 1) {
        f = F(420, 330, 'Carré ABCD formé d’une piscine carrée entourée d’une zone carrelée de largeur x');
        f.rectangle(80, 35, 250, 250, 'vert'); f.rectangle(130, 85, 150, 150, 'blanc'); f.mot(205, 165, 'piscine'); f.mot(205, 265, 'carrelage');
        f.cote(130, 118, 280, 118, a, -13); f.cote(80, 205, 130, 205, 'x', -15); f.cote(280, 205, 330, 205, 'x', -15); f.cote(180, 35, 180, 85, 'x', 10);
        f.nom(64, 24, 'A'); f.nom(346, 24, 'B'); f.nom(346, 298, 'C'); f.nom(64, 298, 'D');
      } else if (q.rang === 2) {
        f = F(420, 330, 'Carré ABCD et rectangle hachuré AEFG : un côté diminué de x, l’autre augmenté de x');
        f.rectangle(80, 60, 240, 130, 'vert'); f.rectangle(80, 60, 185, 185); f.nom(64, 48, 'A'); f.nom(265, 46, 'B'); f.nom(280, 258, 'C'); f.nom(64, 258, 'D'); f.nom(336, 48, 'E'); f.nom(336, 203, 'F'); f.nom(64, 190, 'G');
        f.cote(80, 268, 265, 268, a, 26); f.cote(266, 28, 320, 28, 'x', -14); f.cote(36, 60, 36, 245, a, -8); f.cote(292, 190, 292, 245, 'x', 10);
      } else if (q.rang === 3) {
        f = F(420, 310, 'Triangle ABC rectangle isocèle en A'); f.surface([[100, 250], [310, 250], [100, 40]], 'vert'); f.angle(100, 250, 1, -1);
        f.nom(84, 262, 'A'); f.nom(326, 262, 'B'); f.nom(84, 30, 'C'); [[205, 250, 0], [100, 145, 1]].forEach(function (p) { [-3, 3].forEach(function (d) { if (p[2]) f.trait([p[0] - 7, p[1] + d], [p[0] + 7, p[1] + d]); else f.trait([p[0] + d, p[1] - 7], [p[0] + d, p[1] + 7]); }); });
        f.texte(205, 286, q.a + 'x+' + q.b);
      } else if (q.rang === 4) {
        f = F(420, 330, 'Carré IJKL dont les sommets sont sur les côtés du carré ABCD'); const x = 75, y = 45, c = 240, u = 75;
        f.rectangle(x, y, c, c); f.surface([[x + u, y], [x + c, y + u], [x + c - u, y + c], [x, y + c - u]], 'vert');
        f.nom(x - 15, y - 12, 'A'); f.nom(x + c + 15, y - 12, 'B'); f.nom(x + c + 15, y + c + 12, 'C'); f.nom(x - 15, y + c + 12, 'D'); f.nom(x + u, y - 16, 'I'); f.nom(x + c + 16, y + u, 'J'); f.nom(x + c - u, y + c + 17, 'K'); f.nom(x - 16, y + c - u, 'L');
        f.texte(x + u / 2, y - 9, 'x'); f.texte(x + c + 15, y + u / 2 + 7, 'x'); f.texte(x + c - u / 2, y + c + 23, 'x'); f.texte(x - 14, y + c - u / 2 + 7, 'x'); f.cote(374, y, 374, y + c, a, 8);
      } else {
        f = F(420, 300, 'Pavé droit à base carrée'); const x = 80, y = 120, l = 190, h = 110, d = 75;
        f.rectangle(x, y, l, h, 'blanc'); f.surface([[x, y], [x + d, y - d], [x + l + d, y - d], [x + l, y]], 'vert'); f.surface([[x + l, y], [x + l + d, y - d], [x + l + d, y + h - d], [x + l, y + h]], 'gris');
        f.trait([x, y + h], [x + d, y + h - d], true); f.trait([x + d, y - d], [x + d, y + h - d], true); f.trait([x + d, y + h - d], [x + l + d, y + h - d], true);
        f.texte(x + l / 2, y + h + 27, 'x+' + q.b); f.texte(x + l + d / 2 + 14, y + h - d / 2 + 20, 'x+' + q.b, { ancre: 'debut' }); f.cote(58, y, 58, y + h, a, -8);
      }
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Écris d’abord les longueurs en fonction de $x$, puis la formule de l’aire ou du volume. Développe ensuite et réduis.', 'Aire d’un carré de côté $c$ : $c²$. Aire d’un rectangle : longueur × largeur.', 'Aire d’un triangle rectangle : moitié du produit des côtés de l’angle droit.', 'Volume d’un pavé droit : aire de la base × hauteur.', [[null, '(a+b)² = a²+2ab+b²'], [null, '(a−b)² = a²−2ab+b²'], [null, '(a+b)(a−b) = a²−b²']],
        'Théorème de Pythagore : dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.', 'Exemple : un carré de côté $n+20$ a pour aire $(n+20)²=n²+40n+400$.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
