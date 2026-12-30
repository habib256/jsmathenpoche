/*
 * exercices/communs/3G2s2decouverte.js — découverte du sinus et de la tangente (3G2s2ex1 et 3G2s3ex1)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const A = [90, 360], B = [630, 360], C = [630, 60]; // questions 1 à 4
  const F0 = [180, 368], R = 340; // questions 5 et 6 : sommet A et longueur de la demi-droite mobile
  const MOTS = [['adjacent', 'adjacent'], ['hypotenuse', 'hypoténuse'], ['oppose', 'opposé']];
  const f2 = function (t, champ) { return MEP.html('p', {}, [MEP.formule(t, champ)]); };
  const p2 = function (t, champ) { return MEP.g3.phrase(t, champ); };

  // Réponses des questions à champs ; bas : dénominateurs dans les triangles ABC, AST, AMN, RUV et EFG.
  const REGLES = {
    sin: { bas: { B: 'AC', S: 'AT', M: 'AN', V: 'UR', G: 'EF' }, mot: 'hypotenuse', nom: 'sinus', le: 'le sinus', cote: 'l’hypoténuse' },
    tan: { bas: { B: 'AB', S: 'AS', M: 'AM', V: 'UV', G: 'EG' }, mot: 'adjacent', nom: 'tangente', le: 'la tangente', cote: 'le côté adjacent' }
  };
  const HAUT = { B: 'BC', S: 'ST', M: 'MN', V: 'VR', G: 'FG' };

  // fn : 'sin' ou 'tan'
  MEP.decouverte3G2 = function (fn, exo) {
    const T = REGLES[fn], tan = fn === 'tan', degres = function (v) { return (tan ? Math.atan(v) : Math.asin(v)) * 180 / Math.PI; };
    const attendu = function (q) {
      const n = q.numero, paire = function (k) { return { n1: HAUT[k], n2: T.bas[k] }; };
      return { 2: { n1: T.bas.B, n2: 'BC' }, 3: paire('S'), 4: paire('M'), 6: tan ? { min: '0' } : { min: '0', max: '1' }, 7: paire('V'), 8: { m1: T.mot, m2: 'oppose' }, 9: { m1: 'oppose', m2: T.mot }, 10: Object.assign(paire('G'), { n3: HAUT.G, n4: T.bas.G }) }[n];
    };
    const quotient = 'BC/' + T.bas.B; // rapport écrit en lettres dans l'énoncé
    // Égalités vraies, mais qui ne sont pas celle demandée.
    const autrement = function (q, r) {
      const m = MEP.g3.memesLettres, lie = function (a, b) { return ['B', 'S'].concat(q.numero === 4 ? ['M'] : []).some(function (k) { return m(a, HAUT[k]) && m(b, T.bas[k]); }); };
      return q.numero === 2 ? lie(r.n2, r.n1) : lie(r.n1, r.n2);
    };
    const part = function (g, k) { const c = g.point('C'); return c ? [F0[0] + k * (c[0] - F0[0]), F0[1] + k * (c[1] - F0[1])] : null; };
    const D = {
      but: function (q) { return MEP.decimal(q.d, 2).texte(); },
      preparer: function (alea) { const haut = alea.entier(0, 1); return { k: alea.un([31, 32, 33, 34, 36, 37, 38, 39]) + 30 * haut, m: haut ? 30 : 70, d: 35 + alea.entier(0, 19) }; }, // k : place de S sur [AB], en centièmes (30, 35, 60 et 70 écartés : ST ou MN y serait aussi en proportion avec NT, CN ou CT) ; d : valeur à obtenir, de 0,35 à 0,54
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },

      /* ---------- Figures ---------- */

      figureDe: function (q) {
        const c = { cache: true, inerte: true }, n = q.numero, triangle = { A: ['point', A[0], A[1]], B: ['point', B[0], B[1]], C: ['point', C[0], C[1]], t: ['polygone', 'A', 'B', 'C', { style: 'vide' }], droit: ['angle', 'A', 'B', 'C', { droit: true }] };
        const sur = function (p, k) { return ['point', A[0] + k / 100 * (p[0] - A[0]), A[1] + k / 100 * (p[1] - A[1])]; };
        if (n === 1) return { objets: Object.assign(triangle, { b: ['segment', 'A', 'B'], h: ['segment', 'A', 'C'], S: ['sur', 'b', .3], T: ['sur', 'h', .65], s: ['segment', 'T', 'S', { style: '1' }] }), mobiles: ['T', 'S'], titre: 'Triangle ABC rectangle en B, T sur [AC] et S sur [AB]', conseil: 'Tire les points T et S.',
          accepte: function (g) { return ['S', 'T'].every(function (p) { const x = (g.point(p)[0] - A[0]) / (B[0] - A[0]); return x > .12 && x < .9; }); } };
        if (n < 5) {
          Object.assign(triangle, { S: sur(B, q.k), T: sur(C, q.k), s: ['segment', 'T', 'S', { style: '1' }] });
          if (n === 4) Object.assign(triangle, { M: sur(B, q.m), N: sur(C, q.m), s2: ['segment', 'M', 'N', { style: '1' }] });
          return { objets: triangle, mobiles: [], titre: 'Triangle ABC rectangle en B, (TS) parallèle à (BC)' };
        }
        const rapport = function (k) { const a = HAUT[k], b = T.bas[k]; return { nom: a + '/' + b, valeur: function (g) { return g.distance(a[0], a[1]) / g.distance(b[0], b[1]); }, arrondi: 2 }; };
        const o = { A: ['point', F0[0], F0[1]], Z: ['point', F0[0] + 400, F0[1], c], base: ['demi-droite', 'A', 'Z'], cercle: ['cercle', 'A', R, c] };
        const pieds = function (l) { l.forEach(function (p, i) { o[p[1]] = ['projete', p[0], 'base']; o['s' + i] = ['segment', p[0], p[1], { style: '1' }]; o['d' + i] = ['angle', 'A', p[1], p[0], { droit: true }]; }); };
        const accepte = function (g) { const m = g.point(n === 5 ? 'D' : 'C'), a = Math.atan2(F0[1] - m[1], m[0] - F0[0]) * 180 / Math.PI; return a >= 8 && a <= 87 && (n === 6 || ['N', 'T', 'C'].every(function (p) { return g.distance('A', p) > 60; })); };
        const mesures = ['M', 'S', 'B'].map(rapport), titre = 'Trois triangles rectangles qui ont le même angle en A';
        if (n === 5) {
          Object.assign(o, { D: ['sur', 'cercle', 315], r: ['segment', 'A', 'D'], N: ['sur', 'r', .32], T: ['sur', 'r', .55], C: ['sur', 'r', .8] });
          pieds([['N', 'M'], ['T', 'S'], ['C', 'B']]);
          return { objets: o, mobiles: ['D', 'N', 'T', 'C'], accepte: accepte, mesures: mesures, titre: titre, conseil: 'Tire N, T, C et D.' };
        }
        Object.assign(o, { C: ['sur', 'cercle', 328], r: ['segment', 'A', 'C'], N: ['calcul', function (g) { return part(g, .4); }], T: ['calcul', function (g) { return part(g, .7); }] });
        pieds([['N', 'M'], ['T', 'S'], ['C', 'B']]);
        o.v = ['angle', 'B', 'A', 'C', { rayon: 40 }];
        return { objets: o, mobiles: ['C'], accepte: accepte, mesures: [{ nom: 'Angle BAC', valeur: function (g) { return g.angle('B', 'A', 'C'); }, unite: '°', arrondi: 0 }].concat(mesures), titre: titre, conseil: 'Tire le point C.' };
      },

      /* ---------- Réponses ---------- */

      angleBut: function (q) { return degres(q.d / 100); },
      solution: function (q) {
        if (q.numero === 1) return { figure: MEP.ecrireFigure(D.figureDe(q), { T: q.k / 100, S: q.k / 100 }) };
        if (q.numero === 5) return { figure: MEP.ecrireFigure(D.figureDe(q), { D: 360 - D.angleBut(q), N: .4, T: .66, C: .93 }) };
        return attendu(q);
      },
      verifier: function (q, r) {
        const n = q.numero, m = MEP.g3.memesLettres;
        if (n === 1) {
          if (!r.figure) return 'vide';
          const g = MEP.figureDe(D.figureDe(q), r.figure);
          return Math.abs(g.point('T')[0] - g.point('S')[0]) <= 5 ? 'juste' : 'faux'; // tolérance d'origine, à l'échelle de la figure
        }
        if (n === 5) {
          const d = D.figureDe(q), depart = MEP.figureDe(d, ''), g = MEP.figureDe(d, r.figure || '');
          if (['N', 'T', 'C'].some(function (p) { return Math.abs(g.distance('A', p) - depart.distance('A', p)) < 3; })) return 'bouger';
          return g.mesure(quotient).texte() === D.but(q) ? 'juste' : 'valeur'; // la valeur affichée, arrondie au centième
        }
        const s = attendu(q), noms = Object.keys(s);
        if (noms.some(function (c) { return !r[c]; })) return 'vide';
        if (n === 6) return noms.every(function (c) { return r[c] === s[c]; }) ? 'juste' : !tan && r.min === '1' && r.max === '0' ? 'echange' : 'faux';
        if (n === 8 || n === 9) return r.m1 === s.m1 && r.m2 === s.m2 ? 'juste' : r.m1 === s.m2 && r.m2 === s.m1 ? 'echange' : 'faux';
        const e = noms.map(function (c) { return !/^[A-Z]{2}$/.test(r[c]) ? 'ecriture' : r[c][0] === r[c][1] ? 'double' : ''; }).filter(Boolean)[0];
        if (e) return e;
        const bon = function (c) { return m(r[c], s[c]); };
        if (noms.every(bon)) return 'juste';
        if (n === 10) return !bon('n1') || !bon('n2') ? 'segments' : 'quotient';
        if (n < 5 && autrement(q, r)) return 'autrement';
        return m(r.n1, s.n2) && m(r.n2, s.n1) ? 'echange' : 'faux';
      },
      autresJustes: function (q) {
        const s = attendu(q), o = {};
        if (!s || !s.n1) return [];
        Object.keys(s).forEach(function (c) { o[c] = MEP.g3.retourne(s[c]); });
        return [o, Object.assign({}, s, { n1: o.n1 })];
      },
      exemples: function (q) {
        const n = q.numero, s = attendu(q), avec = function (v) { return Object.assign({}, s, v); };
        if (!s) return [];
        if (n === 6) return tan ? [[{ min: '1' }, 'faux'], [{ min: '2' }, 'faux'], [{ min: '' }, 'vide']] : [[{ min: '1', max: '0' }, 'echange'], [{ min: '0', max: '2' }, 'faux'], [{ min: '1', max: '2' }, 'faux'], [{ min: '0', max: '' }, 'vide']];
        if (n === 8 || n === 9) return [[{ m1: s.m2, m2: s.m1 }, 'echange'], [avec({ m2: s.m1 }), 'faux'], [avec({ m1: '' }), 'vide']];
        if (n === 10) return [[avec({ n1: s.n2, n2: s.n1 }), 'segments'], [avec({ n3: s.n4, n4: s.n3 }), 'quotient'], [avec({ n4: tan ? 'EF' : 'EG' }), 'quotient'], [avec({ n4: '' }), 'vide'], [avec({ n1: 'EE' }), 'double'], [avec({ n1: 'E' }), 'ecriture']];
        const autre = n === 7 ? (tan ? 'UR' : 'UV') : tan ? 'AC' : 'AB', l = [[{ n1: s.n2, n2: s.n1 }, 'echange'], [avec(n === 2 ? { n1: autre } : { n2: autre }), 'faux'], [avec({ n1: s.n1[0] }), 'ecriture'], [avec({ n1: s.n1[0] + s.n1[0] }), 'double'], [avec({ n2: '' }), 'vide']];
        return n === 7 ? l : l.concat([[n === 2 ? { n1: T.bas.S, n2: 'ST' } : { n1: 'BC', n2: T.bas.B }, 'autrement']]);
      },

      /* ---------- Énoncé ---------- */

      consigne: function (q, champ) {
        const n = q.numero, thales = 'Les droites (TS) et (BC) sont parallèles. De plus, S appartient à [AB] et T appartient à [AC].', fx = function (a) { return fn + '(ang(' + a + '))'; };
        if (n === 1) return p2('Dans le triangle ABC rectangle en B, déplace les points T et S pour que les droites (TS) et (BC) soient parallèles.');
        if (n === 2) return [p2(thales), p2('Alors, d’après le théorème de Thalès :'), f2(T.bas.S + '/{n1} = ST/{n2}', champ)];
        if (n === 3) return [p2(thales), p2('Alors, d’après le théorème de Thalès :'), f2(T.bas.S + '/' + T.bas.B + ' = ST/BC'), p2('donc :'), f2('{n1}/{n2} = ' + quotient, champ)];
        if (n === 4) return [p2('Les droites (MN), (TS) et (BC) sont parallèles. Complète en utilisant les points M et N :'), f2('{n1}/{n2} = ' + quotient, champ)];
        if (n === 5) return [p2('On cherche à obtenir ' + D.but(q) + ' comme valeur commune des trois rapports.'), p2('Déplace d’abord les trois segments en tirant N, T et C : la valeur change-t-elle ?'), p2('Fais ensuite varier l’angle aigu en A en tirant le point D.')];
        if (n === 6) {
          const debut = [p2('La valeur commune des trois rapports ne dépend que de la mesure de l’angle aigu ^BAC^. On la note :'), f2(fx('BAC')), p2('et on lit : « ' + T.nom + ' de l’angle ^BAC^ ».')];
          return debut.concat(tan ? [p2('Fais varier la mesure de l’angle, puis complète par le plus grand entier possible, pour que l’inégalité soit vraie pour tous les angles aigus :'), f2(fx('BAC') + ' > {min}', champ)] : [p2('Fais varier la mesure de l’angle, puis encadre ce nombre par deux entiers consécutifs :'), f2('{min} < ' + fx('BAC') + ' < {max}', champ)]);
        }
        if (n === 7) return [p2('L’angle en U du triangle RUV, rectangle en V, a la même mesure que l’angle en A du triangle ABC, rectangle en B. On rappelle que :'), f2(fx('BAC') + ' = ' + quotient), p2('Complète avec les points du triangle RUV :'), f2(fx('RUV') + ' = ' + fx('BAC') + ' = {n1}/{n2}', champ)];
        if (n === 8) return [p2('Complète. Dans le triangle RUV rectangle en V :'), p2(tan ? '[UV] représente le côté {m1}' : '[UR] représente l’{m1}', champ), p2('et [VR] le côté {m2} à l’angle ^RUV^.', champ)];
        if (n === 9) return [p2('Complète :'), p2('Dans un triangle rectangle, ' + T.le + ' d’un des angles aigus est ' + (tan ? 'égale' : 'égal') + ' au quotient de la longueur du côté qui lui est {m1} par celle ' + (tan ? 'du côté qui lui est {m2}.' : 'de l’{m2}.'), champ)];
        return [p2('Complète. Dans le triangle EFG rectangle en G, le côté opposé à l’angle en E est [ {n1} ] et ' + T.cote + ' est [ {n2} ], donc :', champ), f2(fx('FEG') + ' = {n3}/{n4}', champ)];
      },
      saisie: function (q) {
        const n = q.numero, l = function (e) { return { max: 2, etiquette: e }; }, cote2 = tan ? 'Côté adjacent' : 'Hypoténuse';
        if (n === 1 || n === 5) return Object.assign({ type: 'figure-dynamique' }, D.figureDe(q));
        if (n === 6) return { type: 'champs', touches: '0123456789'.split(''), max: 1, champs: tan ? { min: { etiquette: 'Entier' } } : { min: { etiquette: 'Entier inférieur' }, max: { etiquette: 'Entier supérieur' } } };
        if (n === 8 || n === 9) return { type: 'champs', champs: { m1: { choix: MOTS, etiquette: 'Premier mot' }, m2: { choix: MOTS, etiquette: 'Second mot' } } };
        if (n === 10) return { type: 'champs', touches: ['E', 'F', 'G'], majuscules: true, champs: { n1: l('Côté opposé'), n2: l(cote2), n3: l('Numérateur'), n4: l('Dénominateur') } };
        return { type: 'champs', touches: n === 7 ? ['R', 'U', 'V'] : n === 4 ? ['A', 'B', 'C', 'M', 'N', 'S', 'T'] : ['A', 'B', 'C', 'S', 'T'], majuscules: true, champs: { n1: l(n === 2 ? 'Dénominateur du premier quotient' : 'Numérateur'), n2: l(n === 2 ? 'Dénominateur du second quotient' : 'Dénominateur') } };
      },
      figure: function (q, zone, champ) {
        const n = q.numero, G = MEP.g44;
        if (n === 1 || n === 5) { zone.append(champ('figure')); return; }
        if (n < 7) return { bloquer: MEP.creerFigure(zone, D.figureDe(q)).bloquer };
        if (n === 9) { zone.hidden = true; return; }
        const a = 32 * Math.PI / 180, tri = function (x, y, L, t, l) { const c = Math.cos(a) * L, s = Math.sin(a) * L, u = function (dx, dy) { return [x + dx * Math.cos(t) - dy * Math.sin(t), y + dx * Math.sin(t) + dy * Math.cos(t)]; }, o = {}; o[l[0]] = u(0, 0); o[l[1]] = u(c, 0); o[l[2]] = u(c, -s); return o; };
        const svg = MEP.g3.feuille(zone, [0, 0, 720, 400], n === 10 ? 'Triangle EFG rectangle en G' : n === 8 ? 'Triangle RUV rectangle en V' : 'Triangles ABC et RUV, rectangles en B et en V');
        const poser = function (P, l) { const g = {}; g[l[2] + l[0] + l[1]] = { rayon: 40 }; G.tracer(svg, { points: P, segments: [l[0] + l[1], l[1] + l[2], l[2] + l[0]], droits: [l[0] + l[1] + l[2]], angles: g }); };
        if (n === 10) poser(tri(150, 300, 440, 0, 'EGF'), 'EGF');
        else if (n === 8) poser(tri(150, 270, 420, .25, 'UVR'), 'UVR');
        else { poser(tri(60, 240, 330, 0, 'ABC'), 'ABC'); poser(tri(440, 270, 230, .25, 'UVR'), 'UVR'); }
      },
      explication: function (q) {
        const f = function (a, b) { return [p2(a), f2(b)]; }, egal = tan ? 'AS × BC = AB × ST' : 'AT × BC = AC × ST';
        return [
          p2('(BC) est perpendiculaire à (AB) : (TS) est parallèle à (BC) quand (TS) est aussi perpendiculaire à (AB).'),
          f('Chaque longueur du petit triangle AST est au numérateur ; la longueur du même côté du grand triangle ABC est au dénominateur :', T.bas.S + '/' + T.bas.B + ' = ST/BC'),
          f('Les produits en croix sont égaux : ' + egal + ', donc :', 'ST/' + T.bas.S + ' = ' + quotient),
          f('Avec le triangle AMN à la place du triangle AST, on obtient de même :', 'MN/' + T.bas.M + ' = ' + quotient),
          p2('Déplacer N, T ou C ne change pas la valeur commune : elle ne dépend que de l’angle en A. Elle est égale à ' + D.but(q) + ' pour un angle d’environ ' + Math.round(D.angleBut(q)) + '°.'),
          p2(tan ? 'Les longueurs sont positives : le quotient est toujours plus grand que 0. Quand l’angle est très petit, il devient aussi proche de 0 que l’on veut : aucun entier plus grand ne convient.' : 'BC et AC sont des longueurs, et l’hypoténuse [AC] est le plus long côté : le quotient est toujours compris entre 0 et 1.'),
          f('U correspond à A, V à B et R à C, donc :', fn + '(ang(RUV)) = VR/' + T.bas.V),
          p2('L’angle droit a pour sommet V : [UR] est l’hypoténuse. ' + (tan ? 'L’autre côté de l’angle ^RUV^, [UV], est le côté adjacent. ' : '') + '[VR] n’a pas U pour extrémité : c’est le côté opposé à l’angle ^RUV^.'),
          p2(MEP.trigo3G2.definition(fn)),
          p2('[FG] n’a pas E pour extrémité : c’est le côté opposé à l’angle ^FEG^. L’angle droit a pour sommet G : l’hypoténuse est [EF]' + (tan ? ', et le côté adjacent est [EG].' : '.'))
        ][q.numero - 1];
      },
      aide: function (zone, c) {
        const G = MEP.g44, t = G.texte, n = c && c.question ? c.question.numero : 1;
        if (n === 9) { // la définition est la réponse : on ne montre que l'exemple
          G.schema(zone);
          zone.append(t('Dans le triangle KLM rectangle en L, pour l’angle ^LMK^, on a :'), f2(fn + '(ang(LMK)) = KL/' + (tan ? 'LM' : 'KM')), t('Cherche quel est le rôle de chacun de ces deux côtés : contient-il le sommet M ? Est-il en face de l’angle droit ?'));
          return;
        }
        if (n >= 7) { MEP.trigo3G2.relation.aide.call(exo, zone); return; }
        if (n < 5) {
          const svg = MEP.g3.feuille(zone, [0, 0, 460, 220], 'Triangle KLP rectangle en L, D sur [KL], E sur [KP], (DE) perpendiculaire à (KL)', 'schema');
          G.tracer(svg, { points: { K: [50, 180], L: [390, 180], P: [390, 40], D: [220, 180], E: [220, 110] }, segments: ['KD', 'DL', 'KE', 'EP', 'LP', 'DE'], droits: ['KLP', 'KDE'] });
          zone.append(t('Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles. Ici, (DE) et (LP) sont perpendiculaires à (KL) : elles sont parallèles.'));
          if (n > 1) zone.append(t('D appartient à [KL] et E appartient à [KP]. D’après le théorème de Thalès :'), f2('KD/KL = KE/KP = DE/LP'));
          if (n > 2) zone.append(t('Si deux quotients sont égaux, les produits en croix sont égaux. On peut donc échanger deux nombres en diagonale. Exemple :'), f2('13/15 = 234/270'), t('donc :'), f2('234/13 = 270/15'));
          return;
        }
        if (n === 5) { zone.append(t('Tire un point, puis un autre, et regarde si les rapports affichés changent.'), t('Ensuite, tire le point D lentement. Exemple : pour un angle de 60°, la valeur commune est environ ' + (tan ? '1,73' : '0,87') + '. Si l’angle diminue, elle diminue aussi.')); return; }
        if (tan) { zone.append(t('Regarde ce que devient le quotient quand l’angle est très petit, puis quand il est proche de 90°. Exemple d’inégalité vraie pour toutes les valeurs : si un nombre peut valoir 3,2 ou 4,7 ou 8, mais jamais 3 ni moins, alors il est plus grand que 3.'), t('Le quotient de deux longueurs est toujours un nombre positif.')); return; }
        zone.append(t('Encadrer un nombre par deux entiers consécutifs, c’est écrire l’entier juste avant et l’entier juste après. Exemple : 3 < 3,7 < 4.'), t('Propriété : si a et b sont deux nombres positifs tels que a < b, alors :'), f2('a/b < 1'), t('Dans un triangle rectangle, l’hypoténuse est le plus long des trois côtés.'));
      },
      remarques: {
        vide: function (q) { return !q ? 'Il faut répondre avant de valider !' : q.numero === 1 ? 'Déplace d’abord les points T et S !' : q.numero === 10 ? 'Il faut saisir les quatre réponses !' : q.numero === 6 && tan ? 'Il faut saisir une réponse !' : 'Il faut saisir les deux réponses !'; },
        bouger: 'Il faut bouger tous les points !', ecriture: 'Ta réponse est mal écrite !', double: 'Tu as écrit deux fois le même point !',
        autrement: function (q) { return 'Cette égalité est vraie, mais ce n’est pas celle qu’on attend' + (!q ? ' !' : '. Utilise les longueurs des côtés ' + (q.numero === 2 ? 'du grand triangle ABC' : q.numero === 3 ? 'du petit triangle AST' : 'du triangle AMN') + ' !'); }
      },
      messages: {
        echange: function (q) { return !q ? 'Faux ! Tu as échangé les deux réponses.' : q.numero === 6 ? 'Faux ! Écris d’abord le plus petit des deux entiers.' : q.numero === 3 || q.numero === 4 || q.numero === 7 ? 'Faux ! Ton quotient est à l’envers.' : 'Faux ! Tu as échangé les deux réponses.'; },
        valeur: function (q) { return 'Faux ! La valeur commune n’est pas ' + D.but(q) + '.'; }, segments: 'Faux ! Vérifie les deux côtés nommés.', quotient: 'Faux ! Les deux côtés sont bien nommés, mais pas le quotient.', faux: 'Faux !'
      }
    };
    return D;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
