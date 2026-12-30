/*
 * 3G1s2ex5.js — « Configurations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; }, U = function () { return MEP.thales3G1; };
  const C = function () { return MEP.configurations3G1; };
  // Une configuration : s, sommet ; d, points des deux droites sécantes ; p, points des deux droites parallèles ; r, noms donnés par la correction.
  const FIGURES = {
    1: { texte: '#5# est sur [#12#], #6# est sur [#13#] et #7# est sur [#56#]. (#17#) et (#23#) se coupent en #4#. (#56#) et (#23#) sont parallèles.', segments: ['12', '23', '31', '14', '56'], configs: [
      { s: '1', d: ['152', '163'], p: ['243', '576'], r: ['12', '13', '23', '56'] }, { s: '1', d: ['152', '174'], p: ['243', '576'], r: ['12', '14', '24', '57'] }, { s: '1', d: ['174', '163'], p: ['243', '576'], r: ['14', '13', '43', '76'] }] },
    2: { texte: '#4531# est un parallélogramme. #2# est un point de (#31#) extérieur à [#31#] et #6# est le point d’intersection de (#24#) et (#35#).', segments: ['12', '24', '45', '53', '14'], configs: [
      { s: '6', d: ['246', '356'], p: ['45', '132'], r: ['24', '35', '45', '23'] }, { s: '2', d: ['246', '132'], p: ['14', '356'], r: ['24', '21', '14', '36'] }] },
    3: { texte: '#4321# est un parallélogramme. #5# est sur [#14#] et #6# est le point d’intersection de (#24#) et (#35#).', segments: ['43', '32', '21', '14', '42', '35'], configs: [{ s: '6', d: ['356', '246'], p: ['145', '23'], r: ['35', '24', '45', '23'] }] },
    4: { texte: '#4# est sur [#12#], #5# est sur [#13#] et #6# est le point d’intersection de (#25#) et (#34#). (#45#) et (#23#) sont parallèles.', segments: ['12', '23', '31', '25', '45', '34'], configs: [
      { s: '6', d: ['256', '346'], p: ['23', '45'], r: ['25', '34', '23', '45'] }, { s: '1', d: ['142', '153'], p: ['23', '45'], r: ['12', '13', '23', '45'] }] },
    5: { texte: '#123# est rectangle en #1# et #4# est un point de [#12#]. #5# est le milieu de [#42#] et (#57#) est la médiatrice de [#42#]. (#57#) coupe [#23#] en #6# et (#34#) en #7#.', segments: ['12', '23', '31', '37'], droites: ['67'], droits: ['213', '256'], marques: { 45: 2, 52: 2 }, configs: [
      { s: '2', d: ['1452', '263'], p: ['13', '567'], r: ['21', '23', '13', '56'] }, { s: '4', d: ['347', '1452'], p: ['13', '567'], r: ['37', '15', '13', '57'] }] },
    6: { texte: 'Dans le triangle #123#, #4# est sur [#13#], #5# est sur [#21#] et #6# est sur [#32#]. #2645# est un parallélogramme.', segments: ['12', '23', '31', '45', '46'], configs: [
      { s: '1', d: ['152', '143'], p: ['263', '45'], r: ['12', '13', '23', '45'] }, { s: '3', d: ['263', '143'], p: ['46', '152'], r: ['32', '31', '46', '12'] }] },
    7: { texte: 'Le cercle a pour centre #1# et pour diamètre [#23#]. (#56#) est perpendiculaire à (#12#) en #4#. (#27#) est la tangente au cercle en #2# et coupe (#15#) en #7#.', segments: ['23', '57'], droites: ['56', '27'], droits: ['542'], cercle: '12', configs: [{ s: '1', d: ['157', '1234'], p: ['27', '456'], r: ['57', '24', '27', '45'] }] }
  };
  const PLACER = function (f, alea) {
    const e = function (a, b) { return alea.entier(a, a + b); }, s = C().sur, x = C().croiser, r = function () { return .5 + alea.signe() * e(10, 9) / 100; }, P = {};
    if (f === 1) { const k = r(); P[1] = [e(120, 30), e(20, 15)]; P[2] = [e(20, 20), e(210, 30)]; P[3] = [e(240, 20), e(210, 30)]; P[4] = s(P[2], P[3], r()); P[5] = s(P[1], P[2], k); P[6] = s(P[1], P[3], k); P[7] = s(P[1], P[4], k); }
    if (f === 2) { P[1] = [e(20, 30), e(210, 30)]; P[2] = [e(240, 20), e(210, 30)]; P[3] = s(P[1], P[2], r()); P[4] = [e(70, 20), e(50, 20)]; P[5] = [P[3][0] - P[1][0] + P[4][0], P[3][1] - P[1][1] + P[4][1]]; P[6] = x(P[2], P[4], P[3], P[5]); }
    if (f === 3) { P[1] = [e(20, 30), e(210, 30)]; P[2] = [P[1][0] + e(100, 20), e(210, 30)]; P[3] = [e(210, 40), e(50, 20)]; P[4] = [P[1][0] - P[2][0] + P[3][0], P[1][1] - P[2][1] + P[3][1]]; P[5] = s(P[1], P[4], r()); P[6] = x(P[2], P[4], P[3], P[5]); }
    if (f === 4) { const k = r(); P[1] = [e(120, 30), e(20, 30)]; P[2] = [e(20, 20), e(210, 30)]; P[3] = [e(230, 20), e(210, 30)]; P[4] = s(P[1], P[2], k); P[5] = s(P[1], P[3], k); P[6] = x(P[2], P[5], P[3], P[4]); }
    if (f === 5) { const k = e(45, 14) / 100, h = e(50, 15) / 100, o = [e(20, 20), e(140, 15)], u = [200, e(0, 14)], w = [u[1], -u[0]]; P[1] = o; P[2] = [o[0] + u[0], o[1] + u[1]]; P[3] = [o[0] + h * w[0], o[1] + h * w[1]]; P[4] = s(P[1], P[2], k); P[5] = s(P[4], P[2], .5); P[6] = s(P[2], P[3], (1 - k) / 2); P[7] = s(P[4], P[3], -(1 - k) / 2 / k); }
    if (f === 6) { const k = r(); P[1] = [e(30, 30), e(30, 30)]; P[2] = [e(210, 20), e(30, 30)]; P[3] = [e(120, 20), e(210, 30)]; P[4] = s(P[1], P[3], k); P[5] = s(P[1], P[2], k); P[6] = s(P[3], P[2], 1 - k); }
    if (f === 7) { const k = e(48, 14) / 100, h = Math.sqrt(1 - k * k); P[1] = [0, 0]; P[2] = [100, 0]; P[3] = [-100, 0]; P[4] = [-100 * k, 0]; P[5] = [-100 * k, -100 * h]; P[6] = [-100 * k, 100 * h]; P[7] = [100, 100 * h / k]; }
    return P;
  };
  const SUITE = ['a', 'b', 's', 'c', 'd'], NB = [['1', '1'], ['2', '2'], ['3', '3']];
  // Phrase i : a et b, droites sécantes ; s, sommet ; c et d, droites parallèles.
  const phrase = function (i, fin) {
    return function (champ) { const s = H().serrer; return MEP.html('p', {}, [i + '. Les droites ', s('(', champ('a' + i), ')'), ' et ', s('(', champ('b' + i), ')'), ' sont sécantes en ', champ('s' + i), ' et les droites ', s('(', champ('c' + i), ')'), ' et ', s('(', champ('d' + i), ')'), ' sont parallèles' + fin]); };
  };
  const plusieurs = function (n) { return function (champ) { const l = []; for (let i = 1; i <= n; i++) l.push(phrase(i, i < n ? ' ;' : '.')(champ)); return l; }; };
  const SELON = { champ: 'nb', valeurs: { 1: plusieurs(1), 2: plusieurs(2), 3: plusieurs(3) } };
  const champs = function (i) { return SUITE.map(function (c) { return c + i; }); };

  const exo = {
    id: '3G1s2ex5',
    titre: 'Configurations',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales', 'exercices/communs/3G1s1thales', 'exercices/communs/3G1s1configurations', 'deroulement'],
    remarques: {
      vide: 'Choisis d’abord le nombre de configurations !',
      incomplet: 'Il faut compléter toutes les réponses !',
      lettres: 'Une droite se nomme avec deux points différents de la figure, et un point avec une seule lettre !',
      identiques: function (q, r) { const d = exo.juger(q, r).doubles || [1, 2]; return 'Les phrases ' + d[0] + ' et ' + d[1] + ' correspondent à la même configuration !'; }
    },
    messages: { nombre: 'Faux ! Tu n’as pas le bon nombre de configurations !', configuration: function (q, r) { const l = exo.juger(q, r).phrases; return l.length > 1 ? 'Faux ! Les phrases ' + MEP.t4.liste(l) + ' ne conviennent pas !' : r.nb === '1' ? 'Faux ! Ta configuration ne convient pas !' : 'Faux ! La phrase ' + l[0] + ' ne convient pas !'; } },
    preparer: function (alea) { return alea.parmi(5, [1, 2, 3, 4, 5, 6, 7]); },
    tirer: function (numero, alea, partie) {
      const f = partie.serie[numero - 1], F = FIGURES[f], traits = F.segments.concat(F.droites || []), lignes = [];
      F.configs.forEach(function (c) { lignes.push.apply(lignes, c.d.concat(c.p)); });
      for (;;) {
        const P = C().cadrer(PLACER(f, alea), [0, 0, 360, 330]);
        if (C().lisible(P, traits, lignes)) return { figure: f, n: C().lettres(alea, Object.keys(P).length), P: P, dessin: { segments: F.segments, droites: F.droites || [], droits: F.droits || [], marques: F.marques || {}, cercle: F.cercle || '' } };
      }
    },
    configs: function (q) { return FIGURES[q.figure].configs; },
    // Champs faux d'une phrase, comparée à une configuration ; deux points quelconques d'une droite la nomment.
    ecarts: function (q, r, i, c) {
      const inverse = {}, lu = {};
      Object.keys(q.n).forEach(function (k) { inverse[q.n[k]] = k; });
      SUITE.forEach(function (x) { lu[x] = (r[x + i] || '').split('').map(function (l) { return inverse[l]; }); });
      const sur = function (x, ligne) { return lu[x].every(function (p) { return ligne.indexOf(p) >= 0; }); };
      const paire = function (x, y, l) { const un = [], deux = []; if (!sur(x, l[0])) un.push(x + i); if (!sur(y, l[1])) un.push(y + i); if (!sur(x, l[1])) deux.push(x + i); if (!sur(y, l[0])) deux.push(y + i); return un.length <= deux.length ? un : deux; };
      return paire('a', 'b', c.d).concat(lu.s[0] === c.s ? [] : ['s' + i], paire('c', 'd', c.p));
    },
    juger: function (q, r) {
      const n = Number(r.nb), L = exo.configs(q), noms = Object.keys(q.n).map(function (k) { return q.n[k]; }), pris = [], phrases = [];
      let fautes = [], doubles = null, mal = false;
      for (let i = 1; i <= n; i++) champs(i).forEach(function (c) { const v = r[c], un = c[0] === 's'; if (v.length !== (un ? 1 : 2) || v[0] === v[1] || v.split('').some(function (l) { return noms.indexOf(l) < 0; })) mal = true; });
      if (mal) return { code: 'lettres', fautes: [] };
      for (let i = 1; i <= n; i++) {
        const k = L.findIndex(function (c) { return !exo.ecarts(q, r, i, c).length; });
        if (k >= 0) { if (pris.indexOf(k) >= 0 && !doubles) doubles = [pris.indexOf(k) + 1, i]; pris.push(k); } else { pris.push(-1); phrases.push(i); }
      }
      if (doubles) return { code: 'identiques', fautes: [], doubles: doubles };
      const libres = L.filter(function (c, k) { return pris.indexOf(k) < 0; });
      phrases.forEach(function (i) { fautes = fautes.concat(libres.length ? libres.map(function (c) { return exo.ecarts(q, r, i, c); }).sort(function (a, b) { return a.length - b.length; })[0] : champs(i)); });
      return n !== L.length ? { code: 'nombre', fautes: ['nb'].concat(fautes), phrases: phrases } : { code: phrases.length ? 'configuration' : 'juste', fautes: fautes, phrases: phrases };
    },
    verifier: function (q, r) { return MEP.etatSelon(SELON, r) || exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    ecrire: function (q, n, liste) { // réponse de n phrases ; liste : [droite, droite, sommet, parallèle, parallèle] en chiffres
      const o = { nb: String(n) };
      [1, 2, 3].forEach(function (i) { SUITE.forEach(function (c, j) { o[c + i] = i <= n ? MEP.t4.nom(q, liste[i - 1][j]) : ''; }); });
      return o;
    },
    ordre: function (c) { return [c.r[0], c.r[1], c.s, c.r[2], c.r[3]]; },
    solution: function (q) { const L = exo.configs(q); return exo.ecrire(q, L.length, L.map(exo.ordre)); },
    exemples: function (q) {
      const L = exo.configs(q).map(exo.ordre), n = L.length, l = [], x = L[0], s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      l.push([exo.ecrire(q, n, [[x[0], x[1], x[2], x[0], x[4]]].concat(L.slice(1))), 'configuration'], [avec({ s1: s.a1[0] === s.s1 ? s.a1[1] : s.a1[0] }), 'configuration']);
      if (n < 3) l.push([exo.ecrire(q, n + 1, L.concat([[x[3], x[4], x[2], x[0], x[1]]])), 'nombre'], [exo.ecrire(q, n + 1, L.concat([x])), 'identiques']);
      if (n > 1) l.push([exo.ecrire(q, n - 1, L), 'nombre'], [exo.ecrire(q, n, L.slice().reverse()), 'juste'], [exo.ecrire(q, n, L.map(function (c) { return [c[0], c[0], c[2], c[0], c[0]]; })), 'configuration']);
      l.push([exo.ecrire(q, n, L.map(function (c) { return [c[1], c[0][1] + c[0][0], c[2], c[4], c[3][1] + c[3][0]]; })), 'juste'], [avec({ a1: s.a1[0] + s.a1[0] }), 'lettres'], [avec({ s1: s.a1 }), 'lettres'], [avec({ d1: '' }), 'incomplet']);
      return l;
    },
    autresJustes: function (q) { // une même droite nommée par d'autres points
      const s = exo.solution(q), l = [], noms = Object.keys(q.n).map(function (k) { return q.n[k]; });
      Object.keys(s).filter(function (c) { return c !== 'nb' && s[c]; }).forEach(function (c) { noms.forEach(function (a) { (c[0] === 's' ? [''] : noms).forEach(function (b) { const o = Object.assign({}, s); o[c] = a + b; if (o[c] !== s[c] && exo.verifier(q, o) === 'juste') l.push(o); }); }); });
      return l;
    },
    explication: function (q) {
      const L = exo.configs(q), n = function (r) { return '(' + MEP.t4.nom(q, r) + ')'; };
      return H().lignes([L.length > 1 ? 'Il y a ' + L.length + ' configurations :' : 'Il y a une seule configuration :'].concat(L.map(function (c) { return 'Les droites ' + n(c.r[0]) + ' et ' + n(c.r[1]) + ' sont sécantes en ' + MEP.t4.nom(q, c.s) + ' et les droites ' + n(c.r[2]) + ' et ' + n(c.r[3]) + ' sont parallèles.'; })));
    },
    consigne: function (q, champ) {
      const T = MEP.t4;
      return [T.p(C().texte(q, FIGURES[q.figure].texte)), T.p(['Choisis le nombre de configurations où l’on peut appliquer la propriété de Thalès, puis précise-les : ', champ('nb')]), champ('zone:selon')];
    },
    saisie: function (q) {
      const c = { nb: { choix: NB, boutons: true, etiquette: 'Nombre de configurations' } }, nom = { a: 'Première droite sécante', b: 'Deuxième droite sécante', s: 'Point commun', c: 'Première droite parallèle', d: 'Deuxième droite parallèle' };
      [1, 2, 3].forEach(function (i) { SUITE.forEach(function (x) { c[x + i] = { max: x === 's' ? 1 : 2, etiquette: nom[x] + ', phrase ' + i }; }); });
      return { type: 'champs', touches: Object.keys(q.n).map(function (k) { return q.n[k]; }).sort(), majuscules: true, selon: SELON, champs: c };
    },
    figure: function (q, zone) { C().figure(q, zone); },
    aide: function (zone) {
      U().aide(zone, ['Cherche d’abord les droites parallèles : elles sont données, ou bien ce sont les côtés opposés d’un parallélogramme, ou deux droites perpendiculaires à une même droite.', 'Cherche ensuite deux droites sécantes qui coupent chacune les deux parallèles. Leur point commun ne doit pas être sur les parallèles.', 'Une même figure peut contenir plusieurs configurations. Regarde aussi les triangles qui se touchent par un sommet.', 'Exemple dans la figure de droite : les droites (US) et (VT) sont sécantes en R et les droites (UV) et (ST) sont parallèles.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
