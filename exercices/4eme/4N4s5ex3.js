/*
 * 4N4s5ex3.js — « Longueurs »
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
    id: '4N4s5ex3',
    titre: 'Longueurs',
    essais: 2,
    large: true,
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules', 'figures'],
    // a : longueur donnée ; b : nombre de reports de x. Toutes les valeurs de a sont différentes aux questions 1 à 5, puis d'une question à la suivante.
    preparer: function (alea) {
      const serie = alea.parmi(5, [2, 3, 4, 5, 6, 7, 8, 9, 10]).map(function (a) { return { a: a, b: 0 }; });
      while (serie.length < 9) {
        const t = { a: alea.entier(2, 10), b: alea.entier(2, 6) };
        if (serie.slice(3).every(function (s) { return s.a !== t.a && s.b !== t.b; })) serie.push(t);
      }
      return serie.concat(MEP.litteral.jusqua(function () { return { a: alea.entier(2, 16), b: alea.entier(2, 6) }; }, function (t) { return t.a > t.b; }));
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1], x = MEP.litteral.lettre(alea), lettres = 'ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('').filter(function (l) { return l !== x.toUpperCase(); });
      return { numero: numero, x: x, a: s.a, b: s.b, noms: alea.parmi(3, lettres) };
    },
    // Genre de la figure : 'plus' x+a, 'moins' x−a, 'fois' ax, 'fois-plus' bx+a, 'fois-moins' bx−a, 'reste' a−bx.
    genre: function (q) { const n = q.numero; return n < 5 ? (n % 2 ? 'plus' : 'moins') : n === 5 ? 'fois' : n < 8 ? 'fois-plus' : n < 10 ? 'fois-moins' : 'reste'; },
    attendu: function (q) { const x = q.x, a = q.a, b = q.b; return { plus: x + '+' + a, moins: x + '−' + a, fois: a + x, 'fois-plus': b + x + '+' + a, 'fois-moins': b + x + '−' + a, reste: a + '−' + b + x }[exo.genre(q)]; },
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !',
      lettres: function (q) { return 'Il faut employer seulement la lettre ' + q.x + ' !'; }, non_reduite: 'C’est juste, mais écris ta réponse plus simplement !', non_developpee: 'C’est juste, mais écris ta réponse sans parenthèses !' },
    messages: {
      faux: function (q) {
        const n = q.noms, AB = n[0] + n[1], AC = n[0] + n[2], g = exo.genre(q);
        return 'Faux ! ' + (g === 'fois' ? 'Observe combien de fois il faut reporter ' + AB + ' pour obtenir ' + AC + ' !' : g === 'reste' ? 'Observe ce qu’il faut enlever à ' + n[1] + n[2] + ' pour obtenir ' + AC + ' !' :
          'Observe combien il faut ' + (/moins/.test(g) ? 'enlever' : 'ajouter') + ' à ' + AB + ' pour obtenir ' + AC + ' !');
      }
    },
    verifier: function (q, r) { return !r ? 'vide' : MEP.comparerExpressions(r, exo.attendu(q), { forme: 'reduite', lettres: [q.x] }).code; },
    solution: function (q) { return exo.attendu(q); },
    explication: function (q) {
      const F = MEP.formule, n = q.noms, A = n[0], B = n[1], C = n[2], g = exo.genre(q), fin = ['donc ', F(A + C + ' = ' + exo.attendu(q)), '.'];
      const s = function (u, v) { return '[' + u + v + ']'; };
      if (g === 'plus') return [s(A, C) + ' dépasse ' + s(A, B) + ' de ' + q.a + ', '].concat(fin);
      if (g === 'moins') return [s(A, C) + ' est plus court que ' + s(A, B) + ' de ' + q.a + ', '].concat(fin);
      if (g === 'fois') return ['Il faut reporter ' + q.a + ' fois ' + s(A, B) + ' pour atteindre le point ' + C + ', '].concat(fin);
      if (g === 'reste') return [F(C + B + ' = ' + q.a), '. De ' + B + ' à ' + A + ', on reporte ' + q.b + ' fois ', F(q.x), ' : il faut enlever ', F(q.b + q.x), ', '].concat(fin);
      return ['En partant de ' + A + ', il faut reporter ' + q.b + ' fois ', F(q.x), ' pour atteindre le point ' + B + ', puis ' + (g === 'fois-plus' ? 'ajouter ' : 'enlever ') + q.a + ', '].concat(fin);
    },
    // Condition sur x qui assure que la figure existe.
    condition: function (q) {
      const g = exo.genre(q);
      return g === 'moins' ? ' est un nombre supérieur à ' + q.a + '.' : g === 'fois-moins' ? ' est un nombre supérieur à ' + (q.b < 4 ? q.a : Math.floor(q.a / q.b) + 1) + '.' :
        g === 'reste' ? ' est un nombre positif inférieur à ' + Math.floor(q.a / q.b) + '.' : ' est un nombre positif quelconque.';
    },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, AC = q.noms[0] + q.noms[2], g = exo.genre(q);
      return [R.p([R.F(q.x), exo.condition(q) + (/fois|reste/.test(g) ? ' Les petits segments marqués // ont la même longueur.' : '') + ' La figure n’est pas à l’échelle.']), R.p(['Exprime ' + AC + ' en fonction de ', R.F(q.x), ' :']), R.p([AC + ' = ', champ('reponse')])];
    },
    saisie: function (q) { return { type: 'expressions', lettres: [q.x], sans: ['²'], max: 10 }; },
    exemples: function (q) {
      const a = q.a, x = q.x, b = q.b, g = exo.genre(q);
      return [[g === 'moins' || g === 'fois-moins' ? exo.attendu(q).replace('−', '+') : g === 'fois' ? x + '+' + a : g === 'reste' ? b + x + '−' + a : exo.attendu(q).replace('+', '−'), 'faux'], [exo.attendu(q) + '+' + x + '−' + x, 'non_reduite'], [x + '+', 'ecriture'], ['1×(' + exo.attendu(q) + ')', g === 'fois' ? 'non_reduite' : 'non_developpee']];
    },
    figure: function (q, zone) {
      // Place de C, entre deux reports de x : jamais sur un trait de report ni sur un codage //.
      const n = q.noms, g = exo.genre(q), G = 40, D = 680, M = g === 'fois' ? G + 640 / q.a : g === 'fois-moins' ? { 2: 570, 3: 520, 4: 570, 5: 520, 6: 600 }[q.b] : 520, y = 105, reste = g === 'reste';
      const svg = MEP.svg('svg', { viewBox: '0 0 720 180', role: 'img', style: 'width:100%;max-height:230px', 'aria-label': 'Segment qui porte les points ' + n.join(', ') }, zone);
      const ligne = function (x1, y1, x2, y2, s) { MEP.svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, style: 'stroke:#1c2733;stroke-width:2.5;' + (s || '') }, svg); };
      const cote = function (u, v, haut, t) {
        const h = haut ? 48 : y + 26;
        ligne(u + 2, h, v - 2, h, 'stroke:#0b4f9e;stroke-width:1.8');
        MEP.svg('path', { d: 'M' + (u + 11) + ' ' + (h - 5) + 'L' + (u + 2) + ' ' + h + 'l9 5M' + (v - 11) + ' ' + (h - 5) + 'L' + (v - 2) + ' ' + h + 'l-9 5', style: 'fill:none;stroke:#0b4f9e;stroke-width:1.8' }, svg);
        svg.append(MEP.formuleSvg(t, { x: (u + v) / 2, y: haut ? 36 : y + 55, taille: 26, ancre: 'milieu', gras: true, couleur: '#0b4f9e' }));
      };
      ligne(G, y, D, y);
      // Reports de x, codés //.
      const parts = g === 'fois' ? q.a : /fois|reste/.test(g) ? q.b : 0, fin = g === 'fois' || g === 'fois-moins' ? D : 520;
      for (let k = 1; k <= parts; k++) {
        const u = G + (fin - G) * (k - 1) / parts, v = G + (fin - G) * k / parts, m = (u + v) / 2;
        if (k < parts) ligne(v, y - 7, v, y + 7, 'stroke-width:1.8');
        [-3, 3].forEach(function (e) { ligne(m + e - 2, y + 7, m + e + 2, y - 7, 'stroke:#8a4b00;stroke-width:1.6'); });
      }
      [G, M, D].forEach(function (x) { ligne(x, y - 12, x, y + 12, 'stroke-width:3.5'); });
      const nom = function (x, t) { MEP.lettre(x, y - 30, t, svg); }, moins = /moins/.test(g);
      nom(G, reste ? n[1] : n[0]); nom(M, reste ? n[0] : moins ? n[2] : n[1]); nom(D, reste || !moins ? n[2] : n[1]);
      if (g === 'plus') { cote(G, M, false, q.x); cote(M, D, true, String(q.a)); }
      if (g === 'moins') { cote(G, D, false, q.x); cote(M, D, true, String(q.a)); }
      if (g === 'fois') cote(G, M, false, q.x);
      if (g === 'fois-plus') { cote(G, G + 480 / q.b, false, q.x); cote(M, D, true, String(q.a)); }
      if (moins && q.b) { cote(G, G + 640 / q.b, false, q.x); cote(M, D, true, String(q.a)); }
      if (reste) { cote(G, G + 480 / q.b, true, q.x); cote(G, D, false, String(q.a)); }
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Regarde si la longueur cherchée est plus longue ou plus courte que celle que tu connais, et de combien.'),
        R.liste([
          ['B est entre A et C, ', F('AB = k'), ' et ', F('BC = 12'), ' : on ajoute, ', F('AC = k+12'), '.'],
          ['C est entre A et B, ', F('AB = k'), ' et ', F('BC = 12'), ' : on enlève, ', F('AC = k−12'), '.'],
          ['On reporte 11 fois la longueur ', F('k'), ' : la longueur totale est ', F('11×k'), ', qui s’écrit ', F('11k'), '.'],
          ['On reporte 11 fois la longueur ', F('k'), ', puis on ajoute 20 : ', F('11k+20'), '.'],
          ['Dans une longueur de 50, on enlève 11 fois la longueur ', F('k'), ' : il reste ', F('50−11k'), '.']
        ]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
