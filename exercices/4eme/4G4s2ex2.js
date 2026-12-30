/*
 * 4G4s2ex2.js — « Rapports égaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  const A = [90, 360], B = [630, 360], C = [630, 60]; // questions 1 à 4
  const F0 = [180, 368], R = 340; // questions 5 et 6 : sommet A et longueur de la demi-droite mobile
  const cosDeg = function (c) { return Math.acos(c) * 180 / Math.PI; };

  // Réponses des questions à champs : nom du champ, réponse attendue.
  const ATTENDU = {
    2: { n1: 'AB', n2: 'AC' }, 3: { n1: 'AS', n2: 'AT' }, 4: { n1: 'AM', n2: 'AN' }, 6: { min: '0', max: '1' }, 7: { n1: 'UV', n2: 'UR' },
    8: { m1: 'hypoténuse', m2: 'adjacent' }, 9: { m2: 'adjacent', m1: 'hypoténuse' }, 10: { n1: 'EG', n2: 'EF', n3: 'EG', n4: 'EF' }
  };

  const exo = {
    id: '4G4s2ex2',
    titre: 'Rapports égaux',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'figure-dynamique', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    remarques: {
      vide: function (q) { return !q ? 'Il faut répondre avant de valider !' : q.numero === 1 ? 'Déplace d’abord les points T et S !' : q.numero === 10 ? 'Il faut saisir les quatre réponses !' : 'Il faut saisir les deux réponses !'; },
      bouger: 'Il faut bouger tous les points !', accent: 'C’est le bon mot, mais vérifie les accents !', ecriture: 'Ta réponse est mal écrite !', double: 'Tu as écrit deux fois le même point !',
      autrement: function (q) { return !q ? 'Cette égalité est vraie, mais ce n’est pas celle qu’on attend !' : 'Cette égalité est vraie, mais ce n’est pas celle qu’on attend. Utilise les longueurs des côtés ' + (q.numero === 2 ? 'du grand triangle ABC' : q.numero === 3 ? 'du petit triangle AST' : 'du triangle AMN') + ' !'; }
    },
    messages: {
      echange: function (q) { return q.numero === 6 ? 'Faux ! Écris d’abord le plus petit des deux entiers.' : q.numero === 7 ? 'Faux ! Ton quotient est à l’envers.' : 'Faux ! Tu as échangé les deux réponses.'; },
      valeur: function (q) { return 'Faux ! La valeur commune n’est pas ' + exo.but(q) + '.'; }, segments: 'Faux ! Vérifie l’hypoténuse et le côté adjacent.', quotient: 'Faux ! Les deux côtés sont bien nommés, mais pas le quotient.', faux: 'Faux !'
    },
    preparer: function (alea) { const haut = alea.entier(0, 1); return { k: alea.entier(30, 40) + 30 * haut, m: haut ? 30 : 70, d: 35 + alea.entier(0, 19) }; }, // k : place de S sur [AB], en centièmes ; d : valeur à obtenir, 0,35 à 0,54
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
      const rapport = function (a, b) { return { nom: a + '/' + b, valeur: function (g) { return g.distance(a[0], a[1]) / g.distance(b[0], b[1]); }, arrondi: 2 }; };
      const o = { A: ['point', F0[0], F0[1]], Z: ['point', F0[0] + 400, F0[1], c], base: ['demi-droite', 'A', 'Z'], cercle: ['cercle', 'A', R, c] };
      const pieds = function (l) { l.forEach(function (p, i) { o[p[1]] = ['projete', p[0], 'base']; o['s' + i] = ['segment', p[0], p[1], { style: '1' }]; o['d' + i] = ['angle', 'A', p[1], p[0], { droit: true }]; }); };
      const accepte = function (g) { const a = Math.atan2(F0[1] - g.point(n === 5 ? 'D' : 'C')[1], g.point(n === 5 ? 'D' : 'C')[0] - F0[0]) * 180 / Math.PI; return a >= 8 && a <= 87 && (n === 6 || ['N', 'T', 'C'].every(function (p) { return g.distance('A', p) > 60; })); };
      if (n === 5) {
        Object.assign(o, { D: ['sur', 'cercle', 328], r: ['segment', 'A', 'D'], N: ['sur', 'r', .32], T: ['sur', 'r', .55], C: ['sur', 'r', .8] });
        pieds([['N', 'M'], ['T', 'S'], ['C', 'B']]);
        return { objets: o, mobiles: ['D', 'N', 'T', 'C'], accepte: accepte, mesures: [rapport('AM', 'AN'), rapport('AS', 'AT'), rapport('AB', 'AC')], titre: 'Trois triangles rectangles qui ont le même angle en A', conseil: 'Tire N, T, C et D.' };
      }
      Object.assign(o, { C: ['sur', 'cercle', 328], r: ['segment', 'A', 'C'], N: ['calcul', function (g) { return exo.part(g, .4); }], T: ['calcul', function (g) { return exo.part(g, .7); }] });
      pieds([['N', 'M'], ['T', 'S'], ['C', 'B']]);
      o.v = ['angle', 'B', 'A', 'C', { rayon: 40 }];
      return { objets: o, mobiles: ['C'], accepte: accepte, mesures: [{ nom: 'Angle BAC', valeur: function (g) { return g.angle('B', 'A', 'C'); }, unite: '°', arrondi: 0 }, rapport('AM', 'AN'), rapport('AS', 'AT'), rapport('AB', 'AC')], titre: 'Trois triangles rectangles qui ont le même angle en A', conseil: 'Tire le point C.' };
    },
    but: function (q) { return MEP.decimal(q.d, 2).texte(); },
    part: function (g, k) { const p = g.point('C'); return p ? [F0[0] + k * (p[0] - F0[0]), F0[1] + k * (p[1] - F0[1])] : null; },

    /* ---------- Réponses ---------- */

    solution: function (q) {
      if (q.numero === 1) return { figure: MEP.ecrireFigure(exo.figureDe(q), { T: q.k / 100, S: q.k / 100 }) };
      if (q.numero === 5) return { figure: MEP.ecrireFigure(exo.figureDe(q), { D: 360 - cosDeg(q.d / 100), N: .4, T: .66, C: .93 }) };
      return Object.assign({}, ATTENDU[q.numero]);
    },
    verifier: function (q, r) {
      const n = q.numero, m = MEP.g3.memesLettres;
      if (n === 1) {
        if (!r.figure) return 'vide';
        const g = MEP.figureDe(exo.figureDe(q), r.figure);
        return Math.abs(g.point('T')[0] - g.point('S')[0]) <= 5 ? 'juste' : 'faux'; // tolérance d'origine, à l'échelle de la figure
      }
      if (n === 5) {
        const d = exo.figureDe(q), depart = MEP.figureDe(d, ''), g = MEP.figureDe(d, r.figure || ''), taille = function (h, p) { return h.distance('A', p); };
        if (['N', 'T', 'C'].some(function (p) { return Math.abs(taille(g, p) - taille(depart, p)) < 3; })) return 'bouger';
        return g.mesure('AB/AC').texte() === exo.but(q) ? 'juste' : 'valeur'; // la valeur affichée, arrondie au centième
      }
      const s = ATTENDU[n], noms = Object.keys(s);
      if (noms.some(function (c) { return !r[c]; })) return 'vide';
      if (n === 6) return r.min === '0' && r.max === '1' ? 'juste' : r.min === '1' && r.max === '0' ? 'echange' : 'faux';
      if (n === 8 || n === 9) { // mots tapés, comme dans l'original
        const mot = function (c, d) { return MEP.comparerMot(r[c], s[d]); }, a = mot('m1', 'm1'), b = mot('m2', 'm2');
        if (a !== 'faux' && b !== 'faux') return a === 'accent' || b === 'accent' ? 'accent' : 'juste';
        return mot('m1', 'm2') !== 'faux' && mot('m2', 'm1') !== 'faux' ? 'echange' : 'faux';
      }
      const e = noms.map(function (c) { return !/^[A-Z]{2}$/.test(r[c]) ? 'ecriture' : r[c][0] === r[c][1] ? 'double' : ''; }).filter(Boolean)[0];
      if (e) return e;
      const bon = function (c) { return m(r[c], s[c]); };
      if (noms.every(bon)) return 'juste';
      if (n === 10) return !bon('n1') || !bon('n2') ? 'segments' : 'quotient';
      if (n < 5 && exo.correspond(r.n1, r.n2)) return 'autrement';
      return m(r.n1, s.n2) && m(r.n2, s.n1) ? 'echange' : 'faux';
    },
    // Vrai si le second segment, porté par (AC), correspond au premier, porté par (AB) : leur quotient est alors AB/AC, d'après le théorème de Thalès.
    correspond: function (a, b) { const l = { A: 'A', S: 'T', M: 'N', B: 'C' }; return !!l[a[0]] && !!l[a[1]] && MEP.g3.memesLettres(l[a[0]] + l[a[1]], b); },
    autresJustes: function (q) {
      const s = ATTENDU[q.numero], o = {};
      if (!s || !s.n1) return [];
      Object.keys(s).forEach(function (c) { o[c] = MEP.g3.retourne(s[c]); });
      return [o, Object.assign({}, s, { n1: o.n1 })];
    },
    exemples: function (q) {
      const n = q.numero, s = ATTENDU[n], avec = function (v) { return Object.assign({}, s, v); };
      if (!s) return [];
      if (n === 6) return [[{ min: '1', max: '0' }, 'echange'], [{ min: '0', max: '2' }, 'faux'], [{ min: '1', max: '2' }, 'faux'], [{ min: '0', max: '' }, 'vide']];
      if (n === 8 || n === 9) return [[{ m1: s.m2, m2: s.m1 }, 'echange'], [avec({ m2: 'opposé' }), 'faux'], [avec({ m1: 'hypotenuse' }), 'accent'], [avec({ m1: 'hypotènuse' }), 'accent'], [avec({ m1: '' }), 'vide']];
      if (n === 10) return [[avec({ n1: 'EF', n2: 'EG' }), 'segments'], [avec({ n3: 'EF', n4: 'EG' }), 'quotient'], [avec({ n3: 'FG' }), 'quotient'], [avec({ n4: '' }), 'vide'], [avec({ n1: 'EE' }), 'double'], [avec({ n1: 'E' }), 'ecriture']];
      return (n > 4 ? [] : [[{ n1: 'SB', n2: 'CT' }, 'autrement'], [n === 2 ? { n1: 'AS', n2: 'AT' } : { n1: 'AB', n2: 'AC' }, 'autrement']]).concat([[{ n1: s.n2, n2: s.n1 }, 'echange'], [avec({ n2: n === 7 ? 'RV' : 'BC' }), 'faux'], [avec({ n1: s.n1[0] }), 'ecriture'], [avec({ n1: s.n1[0] + s.n1[0] }), 'double'], [avec({ n2: '' }), 'vide']]);
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = MEP.g3.phrase, f = function (t) { return h('p', {}, [MEP.formule(t, champ)]); }, n = q.numero;
      const thales = 'Les droites (TS) et (BC) sont parallèles. De plus, S appartient à [AB] et T appartient à [AC].';
      if (n === 1) return p('Dans le triangle ABC rectangle en B, déplace les points T et S pour que les droites (TS) et (BC) soient parallèles.');
      if (n === 2) return [p(thales), p('Alors, d’après le théorème de Thalès :'), f('AS/{n1} = AT/{n2}')];
      if (n === 3) return [p(thales), p('Alors, d’après le théorème de Thalès :'), f('AS/AB = AT/AC'), p('donc :'), f('{n1}/{n2} = AB/AC')];
      if (n === 4) return [p('Les droites (MN), (TS) et (BC) sont parallèles. Complète en utilisant les points M et N :'), f('{n1}/{n2} = AB/AC')];
      if (n === 5) return [p('On cherche à obtenir ' + exo.but(q) + ' comme valeur commune des trois rapports.'), p('Déplace d’abord les trois segments en tirant N, T et C : la valeur change-t-elle ?'), p('Fais ensuite varier l’angle aigu en A en tirant le point D.')];
      if (n === 6) return [p('La valeur commune des trois rapports ne dépend que de la mesure de l’angle aigu ^BAC^. On la note :'), h('p', {}, [MEP.formule('cos(ang(BAC))')]), p('et on lit : « cosinus de l’angle ^BAC^ ».'), p('Fais varier la mesure de l’angle, puis encadre ce nombre par deux entiers consécutifs :'), f('{min} < cos(ang(BAC)) < {max}')];
      if (n === 7) return [p('L’angle en U du triangle RUV, rectangle en V, a la même mesure que l’angle en A du triangle ABC, rectangle en B. On rappelle que :'), f('cos(ang(BAC)) = AB/AC'), p('Complète avec les points du triangle RUV :'), f('cos(ang(RUV)) = cos(ang(BAC)) = {n1}/{n2}')];
      if (n === 8) return [p('Complète. Dans le triangle RUV rectangle en V :'), p('[RU] représente l’{m1}', champ), p('et [UV] le côté {m2} à l’angle ^RUV^.', champ)];
      if (n === 9) return [p('Complète :'), p('Dans un triangle rectangle, le cosinus d’un des angles aigus est égal au quotient de la longueur du côté qui lui est {m2} par celle de l’{m1}.', champ)];
      return [p('Complète. Dans le triangle EFG rectangle en G, le côté adjacent à l’angle en E est [{n1}] et l’hypoténuse est [{n2}], donc :', champ), f('cos(ang(FEG)) = {n3}/{n4}')];
    },
    saisie: function (q) {
      const n = q.numero, l = function (e) { return { max: 2, etiquette: e }; };
      if (n === 1 || n === 5) return Object.assign({ type: 'figure-dynamique' }, exo.figureDe(q));
      if (n === 6) return { type: 'champs', touches: '0123456789'.split(''), max: 1, champs: { min: { etiquette: 'Entier inférieur' }, max: { etiquette: 'Entier supérieur' } } };
      if (n === 8) return { type: 'deroulement:mot', champs: { m1: { etiquette: 'Premier mot' }, m2: { etiquette: 'Second mot' } } };
      if (n === 9) return { type: 'deroulement:mot', champs: { m2: { etiquette: 'Premier mot' }, m1: { etiquette: 'Second mot' } } };
      if (n === 10) return { type: 'champs', touches: ['E', 'F', 'G'], majuscules: true, champs: { n1: l('Côté adjacent'), n2: l('Hypoténuse'), n3: l('Numérateur'), n4: l('Dénominateur') } };
      return { type: 'champs', touches: n === 7 ? ['R', 'U', 'V'] : n === 4 ? ['A', 'B', 'C', 'M', 'N', 'S', 'T'] : ['A', 'B', 'C', 'S', 'T'], majuscules: true, champs: { n1: l(n === 2 ? 'Dénominateur du premier quotient' : 'Numérateur'), n2: l(n === 2 ? 'Dénominateur du second quotient' : 'Dénominateur') } };
    },
    figure: function (q, zone, champ) {
      const n = q.numero, G = MEP.g44;
      if (n === 1 || n === 5) { zone.append(champ('figure')); return; }
      if (n < 7) return { bloquer: MEP.creerFigure(zone, exo.figureDe(q)).bloquer };
      if (n === 9) { zone.hidden = true; return; }
      const a = 32 * Math.PI / 180, tri = function (x, y, L, t, l) { const c = Math.cos(a) * L, s = Math.sin(a) * L, u = function (dx, dy) { return [x + dx * Math.cos(t) - dy * Math.sin(t), y + dx * Math.sin(t) + dy * Math.cos(t)]; }, o = {}; o[l[0]] = u(0, 0); o[l[1]] = u(c, 0); o[l[2]] = u(c, -s); return o; };
      const svg = MEP.g3.feuille(zone, [0, 0, 720, 400], n === 10 ? 'Triangle EFG rectangle en G' : n === 8 ? 'Triangle RUV rectangle en V' : 'Triangles ABC et RUV, rectangles en B et en V');
      const poser = function (P, l) { const g = {}; g[l[2] + l[0] + l[1]] = { rayon: 40 }; G.tracer(svg, { points: P, segments: [l[0] + l[1], l[1] + l[2], l[2] + l[0]], droits: [l[0] + l[1] + l[2]], angles: g }); };
      if (n === 10) poser(tri(150, 300, 440, 0, 'EGF'), 'EGF');
      else if (n === 8) poser(tri(150, 270, 420, .25, 'UVR'), 'UVR');
      else { poser(tri(60, 240, 330, 0, 'ABC'), 'ABC'); poser(tri(440, 270, 230, .25, 'UVR'), 'UVR'); }
    },
    explication: function (q) {
      const p = MEP.g3.phrase, f = function (a, b) { return [p(a), MEP.html('p', {}, [MEP.formule(b)])]; };
      return [
        p('(BC) est perpendiculaire à (AB) : (TS) est parallèle à (BC) quand (TS) est aussi perpendiculaire à (AB).'),
        f('Chaque longueur du petit triangle AST est au numérateur ; la longueur du même côté du grand triangle ABC est au dénominateur :', 'AS/AB = AT/AC'),
        f('Les produits en croix sont égaux : AS × AC = AB × AT, donc :', 'AS/AT = AB/AC'),
        f('Avec le triangle AMN à la place du triangle AST, on obtient de même :', 'AM/AN = AB/AC'),
        p('Déplacer N, T ou C ne change pas la valeur commune : elle ne dépend que de l’angle en A. Elle est égale à ' + exo.but(q) + ' pour un angle d’environ ' + Math.round(cosDeg(q.d / 100)) + '°.'),
        p('AB et AC sont des longueurs, et l’hypoténuse [AC] est le plus long côté : le quotient est toujours compris entre 0 et 1.'),
        f('U correspond à A, V à B et R à C, donc :', 'cos(ang(RUV)) = UV/UR'),
        p('L’angle droit a pour sommet V : [RU] est l’hypoténuse. L’autre côté de l’angle ^RUV^ est [UV] : c’est le côté adjacent.'),
        p('Le cosinus est le quotient de la longueur du côté adjacent par celle de l’hypoténuse.'),
        p('L’angle droit a pour sommet G : l’hypoténuse est [EF]. L’autre côté de l’angle ^FEG^ est [EG] : c’est le côté adjacent.')
      ][q.numero - 1];
    },
    aide: function (zone, c) {
      const G = MEP.g44, t = G.texte, n = c && c.question ? c.question.numero : 1, f = function (x) { return MEP.html('p', {}, [MEP.formule(x)]); };
      if (n >= 7) { G.aideCosinus(zone); return; }
      if (n < 5) {
        const svg = MEP.g3.feuille(zone, [0, 0, 460, 220], 'Triangle KLP rectangle en L, D sur [KL], E sur [KP], (DE) perpendiculaire à (KL)', 'schema');
        G.tracer(svg, { points: { K: [50, 180], L: [390, 180], P: [390, 40], D: [220, 180], E: [220, 110] }, segments: ['KD', 'DL', 'KE', 'EP', 'LP', 'DE'], droits: ['KLP', 'KDE'] });
        zone.append(t('Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles. Ici, (DE) et (LP) sont perpendiculaires à (KL) : elles sont parallèles.'));
        if (n > 1) zone.append(t('D appartient à [KL] et E appartient à [KP]. D’après le théorème de Thalès :'), f('KD/KL = KE/KP'));
        if (n > 2) zone.append(t('Si deux quotients sont égaux, les produits en croix sont égaux. On peut donc échanger deux nombres en diagonale. Exemple :'), f('13/15 = 234/270'), t('donc :'), f('13/234 = 15/270'));
        return;
      }
      if (n === 5) { zone.append(t('Tire un point, puis un autre, et regarde si les rapports affichés changent.'), t('Ensuite, tire le point D lentement. Exemple : pour un angle de 45°, la valeur commune est environ 0,71. Si l’angle augmente, elle diminue.')); return; }
      zone.append(t('Encadrer un nombre par deux entiers consécutifs, c’est écrire l’entier juste avant et l’entier juste après. Exemple : 3 < 3,7 < 4.'), t('Propriété : si a et b sont deux nombres positifs tels que a < b, alors :'), f('a/b < 1'), t('Dans un triangle rectangle, l’hypoténuse est le plus long des trois côtés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
