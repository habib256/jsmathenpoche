/*
 * 4G4s2ex5.js — « Dans des figures complexes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  // Numéros des points : t triangle (angle droit au milieu), a angle, n et d les deux longueurs du quotient.
  const CERCLE = [{ t: '143', a: '431', n: '34', d: '31' }, { t: '123', a: '231', n: '32', d: '31' }, { t: '123', a: '213', n: '12', d: '13' }, { t: '143', a: '413', n: '14', d: '13' }];
  const ESCALIER = [{ t: '145', a: '451', n: '54', d: '51' }, { t: '134', a: '413', n: '13', d: '14' }, { t: '123', a: '312', n: '12', d: '13' }, { t: '123', a: '132', n: '32', d: '31' }];
  const DEUX = { 9: [{ t: '214', a: '142', n: '41', d: '42' }, { t: '134', a: '142', n: '43', d: '41' }], 10: [{ t: '214', a: '124', n: '21', d: '24' }, { t: '132', a: '124', n: '23', d: '21' }] };

  const dire = function (q, n) { return n.split('').map(function (c) { return q.l[c - 1]; }).join(''); };

  const exo = {
    id: '4G4s2ex5',
    titre: 'Dans des figures complexes',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    get remarques() { return Object.assign({}, MEP.g44.remarquesCos, { triangle: 'Un triangle se nomme avec trois lettres différentes !' }); },
    get messages() {
      return { inverse: MEP.g44.INVERSE, inverses: 'Faux ! Tes deux quotients sont à l’envers.', triangle: 'Faux ! Ce n’est pas le bon triangle.', autre: 'Faux ! Ce n’est pas le bon triangle : le nom de l’angle donne ses trois sommets.', sommet: 'Faux ! Ce n’est pas le sommet de l’angle droit de ce triangle.',
        quotient: 'Faux ! Le triangle est bien choisi, mais pas le quotient.', premier: 'Faux ! Le premier quotient est à revoir.', second: 'Faux ! Le second quotient est à revoir.', deux: 'Faux ! Les deux quotients sont à revoir.' };
    },
    preparer: function (alea) { return { impaires: alea.melange([0, 1, 2, 3]), paires: alea.melange([0, 1, 2, 3]) }; },
    tirer: function (numero, alea, partie) {
      const rang = Math.ceil(numero / 2) - 1;
      if (numero > 8) return { scene: 'rectangle', c: DEUX[numero], l: MEP.g3.lettres(alea, 4, 4) };
      return numero % 2 ? { scene: 'escalier', c: [ESCALIER[partie.serie.impaires[rang]]], l: MEP.g3.lettres(alea, 5, 5) } : { scene: 'cercle', c: [CERCLE[partie.serie.paires[rang]]], l: MEP.g3.lettres(alea, 4, 4) };
    },
    solution: function (q) {
      const r = q.c.length > 1 ? {} : { tri: dire(q, q.c[0].t), som: dire(q, q.c[0].t[1]) };
      q.c.forEach(function (c, i) { r['n' + (i + 1)] = dire(q, c.n); r['d' + (i + 1)] = dire(q, c.d); });
      return r;
    },
    verifier: function (q, r) {
      const G = MEP.g44, noms = Object.keys(exo.solution(q)), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (r.tri && !/^([A-Z])(?!\1)([A-Z])(?!\1|\2)[A-Z]$/.test(r.tri)) return 'triangle';
      const e = noms.filter(function (n) { return /\d/.test(n); }).map(function (n) { return G.ecritureLongueur(r[n]); }).filter(Boolean)[0];
      if (e) return e;
      const j = q.c.map(function (c, i) { return G.jugerRapport(r['n' + (i + 1)], r['d' + (i + 1)], dire(q, c.n), dire(q, c.d)); });
      if (r.tri) return !MEP.g3.memesLettres(r.tri, dire(q, q.c[0].t)) ? 'autre' : r.som !== dire(q, q.c[0].t[1]) ? 'sommet' : j[0] === 'faux' ? 'quotient' : j[0];
      if (j[0] === 'juste' || j[1] === 'juste') return j[0] !== 'juste' ? 'premier' : j[1] !== 'juste' ? 'second' : 'juste';
      return j[0] === 'inverse' && j[1] === 'inverse' ? 'inverses' : 'deux';
    },
    autresJustes: function (q) {
      const s = exo.solution(q), r = MEP.g3.retourne, tous = {};
      Object.keys(s).forEach(function (n) { tous[n] = r(s[n]); });
      return [tous].concat(s.tri ? [Object.assign({}, s, { tri: s.tri[1] + s.tri[0] + s.tri[2] }), Object.assign({}, s, { tri: s.tri[2] + s.tri[0] + s.tri[1] })] : []);
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (v) { return Object.assign({}, s, v); }, l = [[avec({ d1: '' }), 'incomplet'], [avec({ n1: s.n1[0] + s.n1[0] }), 'double'], [avec({ d1: s.d1[0] }), 'ecriture']];
      if (!s.tri) return l.concat([[avec({ n1: s.d1, d1: s.n1, n2: s.d2, d2: s.n2 }), 'inverses'], [avec({ n1: s.d1, d1: s.n1 }), 'premier'], [avec({ n2: s.d2, d2: s.n2 }), 'second'], [avec({ n1: dire(q, '13'), n2: dire(q, '13') }), 'deux'], [avec({ n1: s.n2, d1: s.d2, n2: s.n1, d2: s.d1 }), 'deux']]);
      const hors = q.l.filter(function (n) { return s.tri.indexOf(n) < 0; })[0], c = q.c[0], o = dire(q, c.t.replace(c.a[1], ''));
      return l.concat([[avec({ n1: s.d1, d1: s.n1 }), 'inverse'], [avec({ n1: o }), 'quotient'], [avec({ som: s.tri[0] }), 'sommet'], [avec({ tri: s.tri.slice(0, 2) + hors }), 'autre'], [avec({ tri: s.tri.slice(0, 2) }), 'triangle'], [avec({ tri: s.tri[0] + s.tri[1] + s.tri[0] }), 'triangle']]);
    },
    consigne: function (q, champ) {
      const h = MEP.html, ligne = function (c, i) { return h('p', {}, [MEP.formule('cos(ang(' + dire(q, c.a) + ')) = {n' + (i + 1) + '}/{d' + (i + 1) + '}', champ)]); };
      if (q.c.length === 1) return [h('p', {}, ['Complète. Le triangle ', champ('tri'), ' est rectangle en ', champ('som'), ', donc :']), ligne(q.c[0], 0)];
      return [].concat.apply([], q.c.map(function (c, i) { const t = c.t.split('').sort().join(''); return [h('p', {}, 'Le triangle ' + dire(q, t) + ' est rectangle en ' + dire(q, c.t[1]) + ', donc :'), ligne(c, i)]; }));
    },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort(); }, majuscules: true, champs: function (q) {
      const d = { max: 2, etiquette: 'Dénominateur' }, n = { max: 2, etiquette: 'Numérateur' };
      return q.c.length === 1 ? { tri: { max: 3, etiquette: 'Triangle' }, som: { max: 1, etiquette: 'Sommet de l’angle droit' }, n1: n, d1: d }
        : { n1: { max: 2, etiquette: 'Numérateur du premier quotient' }, d1: { max: 2, etiquette: 'Dénominateur du premier quotient' }, n2: { max: 2, etiquette: 'Numérateur du second quotient' }, d2: { max: 2, etiquette: 'Dénominateur du second quotient' } };
    } },
    figure: function (q, zone) { MEP.g44.dessinerScene(zone, q.scene, q.l); },
    explication: function (q) {
      return q.c.map(function (c) { return MEP.g3.phrase('Dans le triangle ' + dire(q, c.t) + ', l’hypoténuse est [' + dire(q, c.d) + '] et le côté adjacent à l’angle ^' + dire(q, c.a) + '^ est [' + dire(q, c.n) + '].'); })
        .concat(q.c.length > 1 ? 'C’est le même angle dans les deux triangles, donc les deux quotients sont égaux.' : []);
    },
    aide: function (zone) {
      const G = MEP.g44, svg = MEP.g3.feuille(zone, [0, 0, 460, 215], 'Triangles KOL et KOU, rectangles en O ; U, O et L sont alignés', 'schema');
      G.tracer(svg, { points: { K: [150, 35], O: [150, 165], U: [60, 165], L: [380, 165] }, segments: ['KU', 'KL', 'KO', 'UO', 'OL'], droits: ['KOL'], angles: { KLO: { rayon: 46 } } });
      zone.append(G.texte('Exemple : on cherche le cosinus de l’angle ^KLO^. Le nom de l’angle donne les trois sommets du triangle rectangle : K, L et O.'), G.texte('Sur la figure, le triangle KLO est rectangle en O : son hypoténuse est [KL].'),
        G.texte('Le sommet de l’angle est L, la lettre du milieu. Le côté adjacent est l’autre côté qui part de L : [LO].'), MEP.html('p', {}, ['Donc ', G.rapport('KLO', null, 'LO/KL'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
