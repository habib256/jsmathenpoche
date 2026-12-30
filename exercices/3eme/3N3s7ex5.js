/*
 * 3N3s7ex5.js — « Triangle, cercle »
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
    id: '3N3s7ex5',
    titre: 'Triangle, cercle',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²', 'tan', 'atan', 'cos', 'acos', 'sin', 'asin', 'fraction'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'valeur_exacte']); },
    // Un même triangle, rectangle en N[0], pour les cinq questions : N0N1 = a√b, N0N2 = √c, N1N2 = d√e.
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7;
      const t = R.jusqua(function () {
        const A = alea.entier(2, 200), c = alea.entier(2, 200), x = R.simple(A), z = R.simple(A + c);
        return { x: x, c: c, z: z, i: R.simple(c * x.b) };
      }, function (t) {
        return t.x.a > 1 && t.x.b > 1 && R.libre(t.c) && t.z.a > 2 && t.z.a % 2 === 0 && t.z.b > 1 && t.i.b < 200 && t.x.a * t.i.a % 2 === 0 && MEP.loinDuMilieu('atan(√' + t.c + '/(' + t.x.a + '√' + t.x.b + '))', 0);
      });
      return { a: t.x.a, b: t.x.b, c: t.c, d: t.z.a, e: t.z.b, noms: R.noms(4, alea), ordre: alea.melange(['r', 's', 't']) };
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, N = q.noms, T = N[0] + N[1] + N[2], AB = N[0] + N[1], AC = N[0] + N[2], BC = N[1] + N[2], n = q.numero;
      const a = q.a, b = q.b, c = q.c, d = q.d, e = q.e, l1 = R.rac(a, b), l2 = '√' + c, l3 = R.rac(d, e), bc = R.simple(b * c), aire = R.rac(a * bc.a / 2, bc.b), s3 = d * d * e;
      const enonce = 'Le triangle ' + T + ' est tel que $' + AB + ' = ' + l1 + ' "cm"$, $' + AC + ' = ' + l2 + ' "cm"$ et $' + BC + ' = ' + l3 + ' "cm"$. ';
      // Figure à l'échelle : hypoténuse de 300 ; la hauteur partage l'hypoténuse.
      const p = a * Math.sqrt(b), h = Math.sqrt(c), z = Math.hypot(p, h), k = 300 / z, X = p * k, Y = h * k, u = X * X / 300, P = { A: [0, 0], B: [X, 0], C: [0, -Y] };
      const cercle = n === 3;
      const H = [X - X * u / 300, -Y * u / 300];
      if (n === 5) P.H = H;
      const nom = { A: N[0], B: N[1], C: N[2], H: N[3] };
      const figure = R.dessin({ titre: 'Triangle ' + T + (n > 1 ? ' rectangle en ' + N[0] : ''), P: P, noms: nom, centre: [X / 3, -Y / 3], contours: ['ABC'], fonds: n === 2 ? ['ABC'] : [], droits: n > 1 ? ['BAC'].concat(n === 5 ? ['AHB'] : []) : [],
        traits: n === 5 ? [['A', 'H']] : [], angles: n === 4 ? ['ABC'] : [], cotes: [['A', 'B', l1], ['A', 'C', l2], ['B', 'C', l3, false, 0, n === 5 ? (H[0] < X / 2 ? 0.25 : 0.75) : 0.5]], places: n === 5 ? { H: [Y / 300, -X / 300] } : {} });
      const question = {
        1: function () {
          const x = function () { return { nombre: '1', max: 5 }; }, A = a * a * b;
          return { lignes: [enonce + 'Complète la démonstration :', 'Si le triangle ' + T + ' est rectangle, c’est en {s}, car [' + BC + '] est le plus long côté. On compare :', '$' + BC + '² = {h}$', '$' + AB + '²+' + AC + '² = {m}+{n} = {t}$',
              'On a donc $' + BC + '² = ' + AB + '²+' + AC + '²$ : d’après la réciproque du théorème de Pythagore, le triangle ' + T + ' est rectangle en {v}.'], lettres: N.slice(0, 3).sort(),
            x: { s: { un: [N[0]], max: 1, etiquette: 'Sommet de l’angle droit' }, h: Object.assign(x(), { nombre: String(s3) }), m: Object.assign(x(), { nom: true, touches: MEP.TOUCHES.entier, ecrit: String(A) }), n: Object.assign(x(), { nom: true, touches: MEP.TOUCHES.entier, ecrit: String(c) }), t: Object.assign(x(), { nombre: String(s3) }), v: { un: [N[0]], max: 1, etiquette: 'Sommet de l’angle droit' } },
            controle: function (r) { return r.m === String(A) && r.n === String(c) || r.m === String(c) && r.n === String(A) ? '' : 'faux'; },
            fautes: function (r) { const l = [String(A), String(c)]; return ['s', 'v'].filter(function (k) { return r[k] !== N[0]; }).concat(['h', 't'].filter(function (k) { return r[k] !== String(s3); }), r.m + '+' + r.n === l.join('+') || r.n + '+' + r.m === l.join('+') ? [] : ['m', 'n'].filter(function (k) { return l.indexOf(r[k]) < 0 || r.m === r.n; })); },
            autres: [{ s: N[0], h: String(s3), m: String(c), n: String(A), t: String(s3), v: N[0] }], faux: [[{ s: N[1], h: String(s3), m: String(A), n: String(c), t: String(s3), v: N[0] }, 'faux'], [{ s: N[0], h: String(s3), m: String(a), n: String(c), t: String(s3), v: N[0] }, 'faux']].concat(A === c ? [] : [[{ s: N[0], h: String(s3), m: String(A), n: String(A), t: String(s3), v: N[0] }, 'faux']]),
            explication: ['L’angle droit est opposé au plus long côté, donc en ' + N[0] + '.', '$' + BC + '² = (' + l3 + ')² = ' + d + '²×' + e + ' = ' + s3 + '$', '$' + AB + '²+' + AC + '² = (' + l1 + ')²+(' + l2 + ')² = ' + a + '²×' + b + '+' + c + ' = ' + A + '+' + c + ' = ' + s3 + '$'] };
        },
        2: function () {
          return { lignes: [enonce + 'On a montré qu’il est rectangle en ' + N[0] + '. Calcule son aire.', 'Aire de ' + T + ' = {x} cm²'], x: { x: { reel: aire } }, faux: [[{ x: R.rac(a * bc.a, bc.b) }, 'faux']],
            explication: ['Le triangle est rectangle en ' + N[0] + ', donc son aire est égale à $(' + AB + '×' + AC + ')/2$ :', '$(' + l1 + '×' + l2 + ')/2 = (' + a + '√(' + b * c + '))/2 = ' + aire + '$ (en cm²)'] };
        },
        3: function () {
          return { lignes: [enonce + 'On a montré qu’il est rectangle en ' + N[0] + '. Calcule le rayon de son cercle circonscrit.', 'Rayon = {x} cm'], x: { x: { reel: R.rac(d / 2, e) } }, faux: [[{ x: l3 }, 'faux'], [{ x: MEP.saisi(MEP.arrondiReel(R.rac(d / 2, e), 2)) }, 'valeur_exacte']],
            explication: ['Le triangle est rectangle en ' + N[0] + ' : le centre de son cercle circonscrit est le milieu de l’hypoténuse [' + BC + '], donc le rayon est la moitié de l’hypoténuse.', '$(' + l3 + ')/2 = ' + R.rac(d / 2, e) + '$ (en cm)'] };
        },
        4: function () {
          const calcul = 'atan(√' + c + '/(' + a + '√' + b + '))', v = MEP.saisi(MEP.arrondiReel(calcul, 0));
          return { lignes: [enonce + 'On a montré qu’il est rectangle en ' + N[0] + '. Calcule la valeur arrondie au degré près de l’angle ^^' + T + '.', '^^' + T + ' ≈ {x}°'], x: { x: { nombre: v, max: 3 } }, faux: [[{ x: String(90 - Number(v)) }, v === '45' ? 'juste' : 'faux']],
            explication: ['Le triangle est rectangle en ' + N[0] + ' : on peut calculer le cosinus, le sinus ou la tangente de l’angle.', 'tan(^^' + T + ') $= ' + AC + '/' + AB + ' = ' + l2 + '/(' + l1 + ')$, d’où ^^' + T + ' ≈ ' + v + '°.'] };
        },
        5: function () {
          const D = d * e, w = R.simple(b * c * e), AH = N[0] + N[3], f = function (m, r) { return '$' + AH + ' = ' + R.quotient(0, m, w.b, r) + '$'; };
          return { lignes: [enonce + 'On a montré qu’il est rectangle en ' + N[0] + '. Calcule la longueur de la hauteur [' + AH + '] issue du sommet de l’angle droit (en cm).', 'Rappel : à la question 2, on a trouvé que l’aire de ' + T + ' est égale à $' + aire + ' "cm"²$.'],
            choix: { r: f(a * w.a, D), s: f(2 * a * w.a, D), t: f(a * w.a, 2 * D) }, ordre: q.ordre, bon: 'r', 
            explication: ['L’aire du triangle est aussi égale à $(' + AH + '×' + BC + ')/2$, donc $(' + AH + '×' + l3 + ')/2 = ' + aire + '$', '$' + AH + ' = (2×' + aire + ')/(' + l3 + ') = (' + R.rac(a * bc.a, bc.b) + '×√' + e + ')/(' + d + '×' + e + ') = ' + R.quotient(0, a * w.a, w.b, D) + '$ (en cm)'] };
        }
      };
      const o = question[n]();
      if (!cercle) o.figure = figure;
      else o.figure = function (q, zone) { // le cercle circonscrit n'apparaît qu'à la correction
        figure(q, zone);
        return { corriger: function () { MEP.vider(zone); R.dessin({ titre: 'Triangle rectangle et son cercle circonscrit', P: { A: P.A, B: P.B, C: P.C, O: [X / 2, -Y / 2] }, noms: { A: N[0], B: N[1], C: N[2], O: '' }, contours: ['ABC'], droits: ['BAC'], cercle: ['O', 150], codes: [['B', 'O', 2], ['O', 'C', 2]], centre: [X / 2, -Y / 2] })(q, zone); } };
      };
      return [n === 5 ? R.choix(o) : R.champs(o)];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['Réciproque du théorème de Pythagore : si, dans un triangle EFG, $EG² = EF²+FG²$, alors ce triangle est rectangle en F et [EG] est son hypoténuse, le plus long côté.',
        'Exemple : $EF = 5√2$, $FG = √(142)$ et $EG = 8√3$. $EG² = 8²×3 = 192$ et $EF²+FG² = 50+142 = 192$ : EFG est rectangle en F.',
        'Aire d’un triangle rectangle : la moitié du produit des côtés de l’angle droit, $(5√2×√(142))/2 = (5√(284))/2 = (5×2√(71))/2 = 5√(71)$.',
        'Cercle circonscrit à un triangle rectangle : son centre est le milieu de l’hypoténuse.', 'Angle aigu : dans EFG, la tangente de l’angle de sommet E est $FG/EF$, « opposé sur adjacent » ; la calculatrice donne ensuite l’angle avec la touche tan⁻¹.',
        'Hauteur relative à l’hypoténuse : l’aire du triangle peut aussi se calculer avec cette hauteur et l’hypoténuse.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
