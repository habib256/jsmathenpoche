/*
 * 3G2s1ex7.js — « Configurations liées au triangle rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Mots faux essayés par les contrôles : deuxième champ, puis premier champ selon le numéro de la figure.
  const NATURES = ['équilatéral', 'isocèle'], PERP = ['égale', 'parallèle'], MOTS = { m11: ['égaux', 'supplémentaires'], m12: PERP, m13: ['circonscrit'], m14: ['circonscrit'], m15: PERP };
  const cap = function (r, d) { return [r * Math.cos(d * Math.PI / 180), -r * Math.sin(d * Math.PI / 180)]; };
  // Points numérotés comme dans le programme d'origine : 1 est le sommet de l'angle droit à démontrer. Coordonnées sans unité, mises au cadre ensuite.
  // s : segments, d : angles droits donnés, l : droites prolongées, m : longueurs égales, a : angles et leurs mesures, r : cercle, n : alignements que le nom des points doit éviter.
  const FIGURES = {
    1: function (q) { const L = Math.cos(q.a * Math.PI / 180); return { p: { 2: [0, 0], 3: cap(1, -7), 1: cap(L, q.a - 7) }, s: ['12', '23', '31'], a: [['1', '2', '3', q.a, 34], ['1', '3', '2', 90 - q.a, 52]] }; },
    2: function () { const u = cap(1, -44), v = cap(1, -134), p = { 4: [0, 0] }; p[3] = [2.3 * u[0], 2.3 * u[1]]; p[1] = [.8 * u[0], .8 * u[1]]; p[5] = [1.72 * v[0], 1.72 * v[1]]; const k = 1.72 * 1.5 / 2.3; p[2] = [p[1][0] + k * v[0], p[1][1] + k * v[1]]; return { p: p, s: ['43', '53', '45', '12'], d: ['345'], l: [['1', '2'], ['4', '5']], n: ['14', '13', '25', '23'] }; },
    3: function () { return { p: { 0: [0, 0], 2: cap(1, 160), 3: cap(1, -20), 1: cap(1, 43) }, s: ['20', '03', '21', '13'], m: { 20: 1, '03': 1 }, r: ['0', 1] }; },
    4: function () { return { p: { 0: [0, 0], 2: cap(1, 200), 3: cap(1, 20), 1: cap(1, -42) }, s: ['20', '03', '01', '21', '13'], m: { 20: 2, '03': 2, '01': 2 } }; },
    5: function () { const c = cap(1, -110), u = [-Math.sin(20 * Math.PI / 180 + Math.PI / 2), -Math.sin(20 * Math.PI / 180)]; return { p: { 3: [0, 0], 1: c, 2: [c[0] + 1.75 * u[0], c[1] + 1.75 * u[1]] }, s: ['31', '32', '12'], l: [['1', '2']], r: ['3', 1] }; }
  };

  const exo = {
    id: '3G2s1ex7',
    titre: 'Configurations liées au triangle rectangle',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'deroulement', 'nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    remarques: { vide: 'Il faut compléter la phrase !', incomplet: 'Il faut tout compléter !', accent: 'C’est le bon mot, mais vérifie ses accents !' },
    messages: { orthographe: 'Attention à l’orthographe : relis la phrase !', faux: function (q, r) { return MEP.direFautes(exo.juger(q, r).fautes.length); } },
    preparer: function (alea) { return { figures: alea.melange([1, 2, 3, 4, 5]) }; },
    tirer: function (numero, alea, partie) { return { f: partie.serie.figures[numero - 1], l: MEP.g3.lettres(alea, 5, 5), a: alea.entier(50, 69) }; }, // a : mesure d'un des angles aigus de la figure 1
    dire: function (q, n) { return n.split('').map(function (c) { return q.l[c - 1]; }).join(''); },
    solution: function (q) {
      const d = function (n) { return exo.dire(q, n); };
      return [{ m1: 'complémentaires', m2: 'rectangle', s: d('1') }, { d1: d('45'), m1: 'perpendiculaire', d2: d('12'), s: d('1') }, { m1: 'inscrit', c: d('23'), m2: 'rectangle', s: d('1') }, { m1: 'inscrit', c: d('23'), m2: 'rectangle', s: d('1') }, { m1: 'perpendiculaire', c: d('31'), m2: 'rectangle', s: d('1') }][q.f - 1];
    },
    juger: function (q, r) { // accent oublié : remarque gratuite ; « complémentaire » au singulier : message propre, comme dans l'original
      const j = MEP.fautesRedaction(r, exo.solution(q), { noms: { d1: 'droite', d2: 'droite', c: 'segment' } });
      if (j.code !== 'faux') return j;
      const autres = j.fautes.filter(function (n) { return j.detail[n] !== 'accent'; }), singulier = q.f === 1 && autres.join() === 'm1' && MEP.comparerMot(r.m1, ['complémentaire']) !== 'faux';
      return { code: !autres.length ? 'accent' : singulier ? 'orthographe' : 'faux', fautes: autres.length ? autres : j.fautes };
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    autresJustes: function (q) { const s = exo.solution(q), l = []; ['d1', 'd2', 'c'].forEach(function (k) { if (s[k]) { const o = {}; o[k] = MEP.g3.retourne(s[k]); l.push(Object.assign({}, s, o)); } }); return l; },
    exemples: function (q) {
      const s = exo.solution(q), l = [], avec = function (k, v, code) { const o = {}; o[k] = v; l.push([Object.assign({}, s, o), code]); };
      Object.keys(s).forEach(function (k) { avec(k, '', 'incomplet'); if (k[0] === 'm') (k === 'm2' ? NATURES : MOTS[k + q.f]).forEach(function (m) { avec(k, m, 'faux'); }); });
      if (q.f === 1) { avec('m1', 'complementaires', 'accent'); avec('m1', 'complémentaire', 'orthographe'); avec('m1', 'complementaire', 'orthographe'); l.push([Object.assign({}, s, { m1: 'complementaires', m2: 'isocèle' }), 'faux']); }
      avec('s', exo.dire(q, '2'), 'faux'); avec('s', exo.dire(q, '3'), 'faux');
      if (s.c) avec('c', exo.dire(q, '12'), 'faux');
      if (s.d1) { avec('d1', s.d2, 'faux'); avec('d2', s.d1, 'faux'); }
      return l;
    },
    consigne: function (q, champ) {
      const d = function (n) { return exo.dire(q, n); }, t = d('123'), h = MEP.html, sec = { style: 'white-space:nowrap' };
      // Un champ, sa parenthèse ou son crochet et le signe qui suit restent sur la même ligne.
      const p = function (x) { return h('p', { style: 'line-height:1.5;margin:8px 0' }, x.split(/((?:[([] )?\{\w+\}(?: [)\]])?[.,]?)/).map(function (t) { const m = /^([^{]*)\{(\w+)\}(.*)$/.exec(t); return m ? h('span', sec, [m[1], champ(m[2]), m[3]]) : t; })); };
      return ['Complète :'].concat([
        ['Le triangle ' + t + ' possède deux angles {m1},', 'donc il est {m2} en {s}.'],
        ['Les droites (' + d('45') + ') et (' + d('12') + ') sont parallèles.', 'Puisque (' + d('13') + ') est perpendiculaire à ( {d1} ), elle est aussi {m1} à ( {d2} ).', 'Donc le triangle ' + t + ' est rectangle en {s}.'],
        ['Le triangle ' + t + ' est {m1} dans le cercle de diamètre [ {c} ],', 'donc il est {m2} en {s}.'],
        ['Le triangle ' + t + ' est {m1} dans le cercle de diamètre [ {c} ],', 'donc il est {m2} en {s}.'],
        ['La droite (' + d('12') + ') est tangente en ' + d('1') + ' au cercle de centre ' + d('3') + ' : elle est {m1} au rayon [ {c} ].', 'On en déduit que le triangle ' + t + ' est {m2} en {s}.']
      ][q.f - 1]).map(function (x) { return p(x); });
    },
    saisie: function (q) {
      const mots = {}, noms = {}, l = (q.f === 2 ? q.l.slice() : q.l.slice(0, 3)).sort();
      Object.keys(exo.solution(q)).forEach(function (k) {
        if (k[0] === 'm') mots[k] = { max: 20, classe: 'mot-libre', etiquette: k === 'm1' && q.f !== 2 ? 'Premier mot' : k === 'm1' ? 'Mot à écrire' : 'Second mot' };
        else noms[k] = { max: k === 's' ? 1 : 2, etiquette: { s: 'Sommet de l’angle droit', d1: 'Première droite', d2: 'Seconde droite', c: 'Segment' }[k] };
        if (k === 's') noms[k].classe = 'chiffre';
      });
      const s = [{ type: 'champs', touches: MEP.TOUCHES.lettres, minuscules: true, pave: 'pave-lettres', champs: mots }, { type: 'champs', touches: l, majuscules: true, champs: noms }];
      return q.f === 2 ? s.reverse() : s; // le premier champ de la phrase est actif le premier
    },
    // finie : l'angle droit démontré est codé.
    dessiner: function (q, zone, finie) {
      const f = FIGURES[q.f](q), G = MEP.g3, nom = function (n) { return n === '0' ? 'o' : q.l[n - 1]; }, dire = function (s) { return s.split('').map(nom).join(''); }, noms = Object.keys(f.p), P = {};
      zone.textContent = '';
      const svg = G.feuille(zone, [0, 0, 720, 380], 'Figure de l’énoncé');
      let pts = noms.map(function (n) { return f.p[n]; });
      if (f.r) { const c = f.p[f.r[0]], r = f.r[1]; pts = pts.concat([[c[0] - r, c[1] - r], [c[0] + r, c[1] + r]]); }
      const n = pts.length;
      pts = G.cadrer(pts, [100, 45, 520, 290]);
      noms.forEach(function (k, i) { P[nom(k)] = pts[i]; });
      const o = { points: P, segments: f.s.map(dire), droits: (f.d || []).concat(finie ? ['213'] : []).map(dire), marques: {}, lettres: {} };
      if (f.r) o.ronds = [[P[nom(f.r[0])], (pts[n - 1][0] - pts[n - 2][0]) / 2]];
      if (P.o) o.lettres.o = null;
      Object.keys(f.m || {}).forEach(function (s) { o.marques[dire(s)] = f.m[s]; });
      const libres = {}, prolonges = o.segments.concat((f.n || []).map(dire)); let i = 0;
      noms.forEach(function (k) { libres[nom(k)] = P[nom(k)]; });
      (f.l || []).forEach(function (d) { // droites prolongées des deux côtés ; le nom des points les évite
        const a = P[nom(d[0])], b = P[nom(d[1])], u = [b[0] - a[0], b[1] - a[1]], L = Math.sqrt(u[0] * u[0] + u[1] * u[1]), t = function (k) { return [a[0] + k / L * u[0], a[1] + k / L * u[1]]; }, e = function (k) { const x = t(k); return x[0].toFixed(1) + ' ' + x[1].toFixed(1); };
        MEP.svg('path', { 'class': 'trait', d: 'M' + e(-45) + 'L' + e(L + 45) }, svg);
        [[d[0], -45], [d[1], L + 45]].forEach(function (x) { const c = String.fromCharCode(97 + i++); libres[c] = t(x[1]); prolonges.push(nom(x[0]) + c); });
      });
      noms.forEach(function (k) { if (k !== '0') o.lettres[nom(k)] = MEP.g44.placeNom(libres, prolonges, nom(k), o.droits, q.f === 2 ? 26 : 22); }); // figure 2 : les droites se croisent, les noms sont plus écartés
      MEP.g44.tracer(svg, o);
      if (q.f === 3) MEP.svg('path', { 'class': 'trait', d: 'M' + (P.o[0] - 6) + ' ' + (P.o[1] - 6) + 'l12 12m0 -12l-12 12' }, svg); // le centre du cercle
      (f.a || []).forEach(function (a) { MEP.t4.angle(svg, P[nom(a[0])], P[nom(a[1])], P[nom(a[2])], a[3] + '°', a[4]); });
    },
    figure: function (q, zone) {
      exo.dessiner(q, zone);
      return { bloquer: function () { exo.dessiner(q, zone, true); } };
    },
    explication: function (q) {
      const d = function (n) { return exo.dire(q, n); }, t = d('123');
      return MEP.html('p', {}, [
        q.a + '° + ' + (90 - q.a) + '° = 90° : les deux angles sont complémentaires. Le troisième angle, de sommet ' + d('1') + ', mesure donc 90°.',
        'Si deux droites sont parallèles, toute droite perpendiculaire à l’une est perpendiculaire à l’autre. L’angle droit a pour sommet ' + d('1') + ', point commun à (' + d('13') + ') et (' + d('12') + ').',
        'Le codage montre que le centre du cercle est le milieu de [' + d('23') + '] : [' + d('23') + '] est un diamètre. Le triangle est donc rectangle, et [' + d('23') + '] est son hypoténuse.',
        'Le milieu de [' + d('23') + '] est à la même distance des trois sommets : c’est le centre du cercle circonscrit au triangle ' + t + ', et [' + d('23') + '] en est un diamètre. L’angle droit est en ' + d('1') + '.',
        'La tangente en un point d’un cercle est perpendiculaire au rayon qui a ce point pour extrémité, ici [' + d('31') + ']. L’angle droit est donc en ' + d('1') + '.'][q.f - 1]);
    },
    aide: function (zone, c) {
      const G = MEP.g44, t = G.texte, n = c && c.question ? c.question.f : 1, f = function (haut, titre, o) { G.tracer(MEP.g3.feuille(zone, [0, 0, 420, haut], titre, 'schema'), o); };
      if (n === 1) {
        zone.append(t('Deux angles sont complémentaires quand la somme de leurs mesures est égale à 90°. Si un triangle a deux angles complémentaires, alors il est rectangle.'));
        f(150, 'Triangle RST avec des angles de 25° et 65°', { points: { R: [70, 25], S: [70, 125], T: [285, 125] }, segments: ['RS', 'ST', 'TR'], angles: { SRT: { texte: '65°' }, RTS: { rayon: 60, texte: '25°' } } });
        zone.append(t('Exemple : 65° + 25° = 90°. L’angle droit est le troisième angle : le triangle RST est rectangle en S.'));
      } else if (n === 2) {
        zone.append(t('Si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre.'));
        f(200, 'Droites (RU) et (ST) parallèles, (RS) perpendiculaire à (RU)', { points: { R: [90, 40], U: [330, 40], S: [90, 160], T: [330, 160] }, segments: ['RU', 'RS', 'ST'], droits: ['URS'] });
        zone.append(t('Exemple : (RU) et (ST) sont parallèles, et (RS) est perpendiculaire à (RU). Donc (RS) est aussi perpendiculaire à (ST).'));
      } else if (n < 5) {
        zone.append(t('Un triangle est inscrit dans un cercle quand ses trois sommets sont sur ce cercle. Si l’un de ses côtés est un diamètre du cercle, alors il est rectangle, et ce diamètre est son hypoténuse.'));
        f(200, 'Triangle RST inscrit dans un cercle de diamètre [RT]', { points: { R: [90, 100], T: [250, 100], S: [130, 31], O: [170, 100] }, segments: ['RO', 'OT', 'OS', 'RS', 'ST'], marques: { RO: 1, OT: 1, OS: 1 }, ronds: [[[170, 100], 80]] });
        zone.append(t('Exemple : O est le milieu de [RT] et OR = OT = OS. Le triangle RST est inscrit dans le cercle de diamètre [RT] : il est rectangle en S.'));
      } else {
        zone.append(t('Si une droite est tangente à un cercle en un point, alors elle est perpendiculaire au rayon qui a ce point pour extrémité.'));
        f(190, 'Cercle de centre O et tangente en R', { points: { O: [130, 95], R: [185, 40], T: [265, 120] }, segments: ['OR', 'RT'], droits: ['ORT'], ronds: [[[130, 95], 77.8]] });
        zone.append(t('Exemple : la droite (RT) est tangente en R au cercle de centre O. Elle est donc perpendiculaire au rayon [OR].'));
      }
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
