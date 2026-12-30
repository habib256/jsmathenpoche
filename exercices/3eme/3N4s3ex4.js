/*
 * 3N4s3ex4.js — « Problèmes (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s3ex4',
    titre: 'Problèmes (niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'inverse', 'une_fausse']); },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4]).concat(5); },
    tirer: function (numero, alea, partie) {
      const s = S(), quel = partie.serie[numero - 1], l = s.lettres(alea), x = l[0], y = l[1], X = '$' + x + '$', Y = '$' + y + '$', e = function (a, b) { return alea.entier(a, b); }, q = { quel: quel, lettres: l, nombres: true, couple: ['x', 'y'] };
      const inconnues = 'après avoir écrit un système d’équations d’inconnues ' + X + ' et ' + Y + '.';
      let texte, noms, unite = '', corr, equations, vx, vy, options = { elimine: y };
      if (quel === 1) {
        const n = e(2, 4), k = 6 + 3 * e(0, 4);
        vx = k * (n + 1) / (n - 1); vy = 2 * k / (n - 1); unite = ' m';
        q.dessin = { x: vx, y: vy, k: k };
        texte = ['Ces deux terrains, l’un de forme rectangulaire et l’autre de forme carrée, ont le même périmètre. La longueur du terrain rectangulaire est égale à ' + n + ' fois sa largeur. Les dimensions sont en mètres.', 'Calcule les dimensions ' + X + ' et ' + Y + ' ' + inconnues];
        noms = ['Dimension ' + X, 'Dimension ' + Y];
        equations = [x + '−' + y + ' = ' + k, x + '−' + n + y + ' = −' + k]; options = { elimine: x };
        corr = ['Le rectangle et le carré ont le même périmètre : $4' + x + ' = 2(' + x + '+' + k + ')+2' + y + '$. On réduit et on divise par 2 : $' + equations[0] + '$.', 'La longueur du rectangle vaut ' + n + ' fois sa largeur : $' + x + '+' + k + ' = ' + n + y + '$, donc $' + equations[1] + '$.'];
      } else if (quel === 2) {
        const a = e(5, 14), u = e(5, 14), aire = s.d(27 * u * a, 1), b = s.d(5 * a, 1), c = s.d(4 * a, 1);
        vx = s.d(16 * u, 1); vy = s.d(22 * u, 1); unite = ' cm';
        q.dessin = { a: s.n(a), b: b, c: c };
        texte = ['Ces deux figures, un trapèze et un quadrilatère dont les diagonales sont perpendiculaires, ont la même aire : ' + aire + ' cm². Les longueurs sont en centimètres, et les figures ne sont pas à l’échelle.', 'Calcule les longueurs ' + X + ' et ' + Y + ' ' + inconnues];
        noms = ['Longueur ' + X, 'Longueur ' + Y];
        equations = ['2' + x + '+' + y + ' = ' + s.d(54 * u, 1), x + '+2' + y + ' = ' + 6 * u];
        corr = ['L’aire du trapèze est $((2' + x + '+' + y + ')×' + a + ')/2$. Donc $2' + x + '+' + y + ' = (2×' + aire + ')/' + a + ' = ' + s.d(54 * u, 1) + '$.', 'Une diagonale partage le quadrilatère en deux triangles, de base $' + x + '+2' + y + '$ et de hauteurs ' + b + ' cm et ' + c + ' cm. Son aire est $((' + x + '+2' + y + ')×(' + b + '+' + c + '))/2$. Donc $' + x + '+2' + y + ' = (2×' + aire + ')/(' + s.d(9 * a, 1) + ') = ' + 6 * u + '$.'];
      } else if (quel === 3) {
        const t = s.jusqua(function () { return [e(50, 99), e(50, 99)]; }, function (v) { return v[0] !== v[1]; }), m = s.d(195 * t[0] + 90 * t[1], 1), v = t[0] + t[1];
        vx = t[0]; vy = t[1]; unite = ' cm³';
        texte = ['Un objet, composé d’un alliage d’or et de cuivre, pèse ' + m + ' g pour un volume de ' + v + ' cm³. 1 cm³ d’or pèse 19,5 g et 1 cm³ de cuivre pèse 9 g.', 'Calcule le volume d’or ' + X + ' et le volume de cuivre ' + Y + ' dans cet objet, ' + inconnues];
        noms = ['Volume d’or ' + X, 'Volume de cuivre ' + Y];
        equations = [x + '+' + y + ' = ' + v, '19,5' + x + '+9' + y + ' = ' + m];
        corr = ['La somme du volume d’or et du volume de cuivre est égale au volume total : $' + equations[0] + '$.', X + ' cm³ d’or pèsent $19,5' + x + '$ grammes et ' + Y + ' cm³ de cuivre pèsent $9' + y + '$ grammes : $' + equations[1] + '$.'];
      } else if (quel === 4) {
        const t = s.jusqua(function () { return [25 * e(8, 13), 25 * e(8, 13), 4 * e(5, 13), 4 * e(5, 13)]; }, function (v) { return v[0] !== v[1] && v[2] !== v[3]; }), m = (t[0] * t[2] + t[1] * t[3]) / 100;
        vx = t[0]; vy = t[1];
        texte = ['Un collège a un effectif de ' + (vx + vy) + ' élèves. ' + t[2] + ' % des garçons et ' + t[3] + ' % des filles, soit ' + m + ' élèves, pratiquent un sport dans un club.', 'Calcule le nombre ' + X + ' de garçons et le nombre ' + Y + ' de filles inscrits dans ce collège, ' + inconnues];
        noms = ['Nombre de garçons ' + X, 'Nombre de filles ' + Y];
        equations = [x + '+' + y + ' = ' + (vx + vy), s.eq(s.d(t[2], 2), x, s.d(t[3], 2), y, m)];
        corr = ['Le nombre total d’élèves est ' + (vx + vy) + ' : $' + equations[0] + '$.', 'On calcule ' + t[2] + ' % des garçons par $' + s.d(t[2], 2) + x + '$ et ' + t[3] + ' % des filles par $' + s.d(t[3], 2) + y + '$ : $' + equations[1] + '$.'];
      } else {
        const n = e(2, 4), u = e(3, 7), m = 3 * 2 * n * u - (n + 1) * u;
        vx = 2 * n * u; vy = (n + 1) * u; unite = ' ans';
        texte = ['Paul dit à Gaëlle : « J’ai ' + n + ' fois l’âge que tu avais quand j’avais l’âge que tu as. »', 'Gaëlle dit à Paul : « Quand j’aurai ton âge, nous aurons ' + m + ' ans à nous deux. »', 'Calcule l’âge de Paul, ' + X + ', et l’âge de Gaëlle, ' + Y + ', ' + inconnues + ' Tu peux suivre ces étapes au brouillon :',
          '1. Exprime en fonction de ' + X + ' et de ' + Y + ' la différence d’âge entre Paul et Gaëlle.', '2. Exprime en fonction de ' + X + ' et de ' + Y + ' l’âge qu’avait Gaëlle quand Paul avait l’âge qu’elle a maintenant.', '3. Écris une équation traduisant que Paul a ' + n + ' fois l’âge qu’elle avait alors.', '4. Exprime en fonction de ' + X + ' et de ' + Y + ' l’âge qu’aura Paul quand Gaëlle aura l’âge qu’il a maintenant.', '5. Écris une équation traduisant qu’ils auront alors ' + m + ' ans à eux deux.'];
        noms = ['Âge de Paul ' + X, 'Âge de Gaëlle ' + Y];
        equations = [(n + 1) + x + '−' + 2 * n + y + ' = 0', '3' + x + '−' + y + ' = ' + m];
        corr = ['La différence d’âge est $' + x + '−' + y + '$. Quand Paul avait ' + Y + ' ans, Gaëlle avait $' + y + '−(' + x + '−' + y + ') = 2' + y + '−' + x + '$ ans. Paul a ' + n + ' fois cet âge : $' + x + ' = ' + n + '(2' + y + '−' + x + ')$, donc $' + equations[0] + '$.',
          'Quand Gaëlle aura ' + X + ' ans, Paul aura $' + x + '+(' + x + '−' + y + ') = 2' + x + '−' + y + '$ ans. À eux deux : $2' + x + '−' + y + '+' + x + ' = ' + m + '$, donc $' + equations[1] + '$.'];
      }
      q.bas = texte.concat([noms[0] + ' : {x}' + unite, noms[1] + ' : {y}' + unite]);
      q.champs = s.champsCouple(x, y, vx, vy).map(function (f, i) { f.e = noms[i].replace(/\$/g, ''); return f; });
      q.corr = corr.concat({ e: [equations, options] });
      return q;
    },
    figure: function (q, zone) {
      const d = q.dessin, x = q.lettres[0], y = q.lettres[1];
      if (!d) { zone.hidden = true; return; }
      const f = MEP.svg('svg', { viewBox: d.k ? '0 0 460 190' : '0 0 460 200', role: 'img', 'aria-label': d.k ? 'Un rectangle de longueur ' + x + ' + ' + d.k + ' et de largeur ' + y + ', et un carré de côté ' + x : 'Un trapèze et un quadrilatère' }, zone);
      const forme = function (p) { MEP.svg('polygon', { 'class': 'trait', points: p.map(function (c) { return c.join(','); }).join(' '), fill: 'none' }, f); };
      const tirets = function (a, b) { MEP.trait(a, b, f); f.lastChild.setAttribute('stroke-dasharray', '6 4'); }, angle = function (p) { MEP.svg('path', { 'class': 'trait', d: 'M' + p[0] + ' ' + (p[1] - 10) + 'h10v10', fill: 'none' }, f); };
      if (d.k) { // à l'échelle
        const k = Math.min(330 / (2 * d.x + d.k), 130 / d.x), L = k * (d.x + d.k), h = k * d.y, c = k * d.x, g = (460 - L - c - 60) / 2, b = 150;
        forme([[g, b], [g + L, b], [g + L, b - h], [g, b - h]]);
        MEP.lettre(g + L / 2, b - h - 16, x + ' + ' + d.k, f); MEP.lettre(g + L + 14, b - h / 2, y, f);
        const r = g + L + 60;
        forme([[r, b], [r + c, b], [r + c, b - c], [r, b - c]]);
        MEP.lettre(r + c / 2, b + 18, x, f);
      } else {
        forme([[20, 160], [190, 160], [160, 50], [60, 50]]); tirets([70, 50], [70, 160]); angle([70, 160]);
        MEP.lettre(105, 182, '2' + x, f); MEP.lettre(110, 32, y, f); MEP.lettre(90, 108, d.a, f);
        // Diagonales perpendiculaires en H : x puis 2y ; b au-dessus, c au-dessous.
        forme([[230, 108], [295, 25], [440, 108], [295, 175]]); tirets([230, 108], [440, 108]); tirets([295, 25], [295, 175]); angle([295, 108]);
        MEP.lettre(268, 122, x, f); MEP.lettre(365, 122, '2' + y, f); MEP.lettre(320, 72, d.b, f); MEP.lettre(320, 140, d.c, f);
      }
    },
    aide: function (zone) {
      S().aide(zone, ['Lis bien l’énoncé. Traduis chaque renseignement par une équation, puis résous le système.', 'Formules utiles : l’aire d’un trapèze est (grande base + petite base) × hauteur ÷ 2. Pour les pourcentages, 23 % d’un nombre $n$ se calcule par $0,23n$.',
        'Pour les âges, la différence d’âge entre deux personnes ne change jamais.', 'Exemple de résolution par combinaison :', { s: ['7m+2n = 11', '3m−5n = −7'] }, { e: [['7m+2n = 11', '3m−5n = −7'], { elimine: 'n' }] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
