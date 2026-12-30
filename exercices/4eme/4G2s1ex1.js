/*
 * 4G2s1ex1.js — « Calculs de distances »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const SENS = { plus: ' + ', moins: ' − ' };

  const exo = {
    id: '4G2s1ex1',
    titre: 'Calculs de distances',
    essais: 2,
    get modules() { return ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2']; },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !' },
    messages: {
      donnee: 'Faux ! C’est une longueur de l’énoncé : il faut faire un calcul.',
      operation: 'Faux ! Regarde la figure : la longueur cherchée est-elle plus grande ou plus petite que celles que tu utilises ?',
      faux: 'Faux !'
    },
    // Q1-3 : un segment (types 1 à 3) ; Q4-10 : un triangle (types 4 à 10), dans un ordre au hasard
    preparer: function (alea) { return alea.melange([1, 2, 3]).concat(alea.melange([4, 5, 6, 7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, type = partie.serie[numero - 1], q = { type: type, n: T.lettres(alea) };
      const part = function () { return alea.un([alea.entier(20, 40), alea.entier(60, 80)]); }; // en centièmes du segment
      const L = q.L = {};
      let choix = alea.entier(0, 1);
      if (type < 4) {
        L.AB = 2 * alea.entier(42, 60);
        L.AM = type === 3 ? L.AB / 2 : Math.round(L.AB * part() / 100);
        do { L.AN = Math.round(L.AB * alea.un([alea.entier(10, 40), alea.entier(60, 90)]) / 100); } while (Math.abs(L.AN - L.AM) < 17 || L.AN + L.AM === L.AB);
        L.BM = L.AB - L.AM;
        const y = alea.entier(60, 130), s = alea.signe();
        q.P = { A: [70, 200 - s * y], B: [530, 200 + s * y] };
      } else {
        const l = T.cotes(alea, 55, 95, type === 10 ? 5 : type === 9 ? 2 : 1);
        L.AB = l[0]; L.AC = l[1]; L.BC = l[2];
        if (type === 10) { const k = alea.un([2, 4, 6, 8]); L.AM = L.AB * k / 10; L.AN = L.AC * k / 10; } // (MN) parallèle à (BC)
        else {
          do { L.AM = Math.round(L.AB * part() / 100); L.AN = Math.round(L.AC * part() / 100); } while (Math.abs(L.AM / L.AB - L.AN / L.AC) < 0.1);
        }
        q.P = T.triangle(alea, L.AB, L.AC, L.BC);
        L.BM = L.AB - L.AM; L.CN = L.AC - L.AN;
        q.milieux = type === 8 ? ['M'] : type === 9 ? ['M', 'N'] : [];
      }
      if (type === 3) q.milieux = ['M'];
      q.milieux = q.milieux || [];
      const P = q.P, C = P.C || P.B;
      P.M = T.arrondi(T.sur(P.A, P.B, q.milieux.indexOf('M') >= 0 ? 0.5 : L.AM / L.AB));
      P.N = T.arrondi(T.sur(P.A, C, q.milieux.indexOf('N') >= 0 ? 0.5 : L.AN / (L.AC || L.AB)));
      if (type === 7) L.MN = Math.round(MEP.g3.distance(P.M, P.N) * L.AB / MEP.g3.distance(P.A, P.B));
      if (type === 9) L.MN = L.BC / 2;
      if (type === 1 || type === 7) choix = 0;
      // [longueurs données, longueur cherchée, opération, longueurs utilisées]
      const c = ({
        1: [[['AN', 'AM', 'BM'], 'AB', 'plus', 'AM', 'BM']],
        2: [[['AN', 'BM', 'AB'], 'BN', 'moins', 'AB', 'AN'], [['AN', 'BM', 'AB'], 'AM', 'moins', 'AB', 'BM']],
        3: [[['AB', 'AN'], 'AM', 'moitie', 'AB'], [['AN', 'BM'], 'AB', 'double', 'BM']],
        4: [[['AC', 'AM', 'BM', 'AN'], 'AB', 'plus', 'AM', 'BM'], [['AN', 'CN', 'AM', 'AB'], 'AC', 'plus', 'AN', 'CN']],
        5: [[['AM', 'AB', 'AN', 'AC'], 'BM', 'moins', 'AB', 'AM']],
        6: [[['CN', 'AC', 'AM', 'BC'], 'AN', 'moins', 'AC', 'CN']],
        7: [[['AC', 'CN', 'AM', 'MN'], 'AN', 'moins', 'AC', 'CN']],
        8: [[['AB', 'AC', 'BC'], 'AM', 'moitie', 'AB']],
        9: [[['AM', 'MN', 'AC'], 'AN', 'moitie', 'AC']],
        10: [[['AM', 'AB', 'BC', 'CN'], 'BM', 'moins', 'AB', 'AM']]
      })[type];
      const v = c[choix % c.length];
      q.donnees = v[0]; q.cherche = v[1]; q.op = v[2]; q.u = v[3]; q.v = v[4];
      // La réponse ne doit jamais être, par hasard, une longueur de l'énoncé.
      return q.donnees.some(function (d) { return exo.reponse(q).egale(MEP.decimal(L[d], 1)); }) ? exo.tirer(numero, alea, partie) : q;
    },
    reponse: function (q) {
      const u = MEP.decimal(q.L[q.u], 1), v = q.v && MEP.decimal(q.L[q.v], 1);
      return q.op === 'plus' ? u.plus(v) : q.op === 'moins' ? u.moins(v) : q.op === 'double' ? u.fois(2) : u.fois('0,5');
    },
    contraire: function (q) { // l'autre opération
      const u = MEP.decimal(q.L[q.u], 1), v = q.v && MEP.decimal(q.L[q.v], 1);
      return q.op === 'plus' ? (u.compare(v) > 0 ? u.moins(v) : v.moins(u)) : q.op === 'moins' ? u.plus(v) : q.op === 'double' ? u.fois('0,5') : u.fois(2);
    },
    verifier: function (q, r) {
      const lu = MEP.lireNombre(r || '');
      if (lu.code === 'vide') return 'vide';
      if (!lu.valeur) return 'ecriture';
      if (lu.valeur.egale(exo.reponse(q))) return 'juste';
      if (q.donnees.some(function (d) { return lu.valeur.egale(MEP.decimal(q.L[d], 1)); })) return 'donnee';
      return lu.valeur.egale(exo.contraire(q)) ? 'operation' : 'faux';
    },
    solution: function (q) { return MEP.saisi(exo.reponse(q)); },
    explication: function (q) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, t = function (r) { return MEP.decimal(q.L[r], 1).texte(); };
      const m = q.op === 'plus' || q.op === 'moins'
        ? n(q.cherche) + ' = ' + n(q.u) + SENS[q.op] + n(q.v) + ' = ' + t(q.u) + SENS[q.op] + t(q.v)
        : q.op === 'double' ? n(q.cherche) + ' = 2 × ' + n(q.u) + ' = 2 × ' + t(q.u) : n(q.cherche) + ' = ' + n(q.u) + ' ÷ 2 = ' + t(q.u) + ' ÷ 2';
      const point = q.cherche.indexOf('N') >= 0 ? 'N' : q.op === 'plus' && q.u === 'AN' ? 'N' : 'M', bouts = q.type < 4 || point === 'M' ? 'AB' : 'AC';
      return n(point) + (q.op === 'moitie' || q.op === 'double' ? ' est le milieu de [' : ' est un point du segment [') + n(bouts) + '], donc ' + m + ' = ' + T.mesure(exo.reponse(q).entier, exo.reponse(q).decimales) + '.';
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); }, M = n('M'), N = n('N'), AB = '[' + n('AB') + ']', AC = '[' + n('AC') + ']';
      const milieu = function (p) { return q.milieux.indexOf(p) >= 0; };
      const debut = q.type < 4 ? M + ' et ' + N + ' sont deux points du segment ' + AB + '.' + (milieu('M') ? ' De plus, ' + M + ' est le milieu de ' + AB + '.' : '')
        : 'Dans le triangle ' + n('ABC') + ', ' + M + (milieu('M') ? ' est le milieu de ' : ' est un point de ') + AB + ' et ' + N + (milieu('N') ? ' est le milieu de ' : ' est un point de ') + AC + '.';
      return [T.p(debut), T.p('On donne : ' + T.liste(q.donnees.map(function (d) { return T.egal(n(d), T.mesure(q.L[d], 1)); })) + '.' + (q.type === 10 ? ' De plus, les droites (' + n('MN') + ') et (' + n('BC') + ') sont parallèles.' : '')),
        MEP.html('p', {}, ['On a alors : ' + n(q.cherche) + ' = ', T.unite(champ('reponse'))])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 5 },
    exemples: function (q) {
      const juste = exo.reponse(q), l = [[MEP.saisi(MEP.decimal(q.L[q.u], 1)), 'donnee'], ['', 'vide'], ['4,', 'ecriture'], [MEP.saisi(juste.plus('0,1')), undefined]], c = exo.contraire(q);
      if (c.signe() > 0) l.push([MEP.saisi(c), q.donnees.some(function (d) { return c.egale(MEP.decimal(q.L[d], 1)); }) ? 'donnee' : c.egale(juste) ? 'juste' : 'operation']);
      return l;
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, P = q.P, svg = G.feuille(zone, [0, 0, 600, 400], 'Figure de l’énoncé'), lettres = {};
      const marques = {};
      if (q.milieux.indexOf('M') >= 0) { marques.AM = 1; marques.BM = 1; }
      if (q.milieux.indexOf('N') >= 0) { marques.AN = 2; marques.CN = 2; }
      if (q.type < 4) { lettres.A = T.bout(P.B, P.A, 24); lettres.B = T.bout(P.A, P.B, 24); lettres.M = T.cote(P.A, P.B, -24); lettres.N = T.cote(P.A, P.B, 24); }
      else { lettres.M = T.dehors(P.A, P.B, P.C); lettres.N = T.dehors(P.A, P.C, P.B); }
      G.dessiner(svg, { points: T.renommer(q, P), polygones: q.type < 4 ? [] : [T.nom(q, 'ABC')], segments: q.type < 4 ? [T.nom(q, 'AB')] : [7, 9, 10].indexOf(q.type) >= 0 ? [T.nom(q, 'MN')] : [], marques: T.renommer(q, marques), lettres: T.renommer(q, lettres) });
      (q.type < 4 ? ['A', 'B', 'M', 'N'] : ['M', 'N']).forEach(function (k) { MEP.croix(P[k][0], P[k][1], svg); });
    },
    aide: function (zone) {
      const T = MEP.t4, svg = MEP.g3.feuille(zone, [0, 0, 420, 110], 'Segment [GH] et un point K de ce segment', 'schema'), P = { G: [40, 40], H: [380, 40], K: [160, 40] };
      MEP.g3.dessiner(svg, { points: P, segments: ['GH'], lettres: { G: [-20, 0], H: [20, 0], K: [0, -22] } });
      MEP.croix(160, 40, svg);
      T.fleche(svg, [40, 66], [160, 66], '3 cm', 0, 20);
      T.fleche(svg, [160, 66], [380, 66], '5,5 cm', 0, 20);
      zone.append(T.p('Repère sur la figure la longueur cherchée, puis les longueurs qui sont sur le même segment. Les autres longueurs ne servent à rien !'),
        MEP.html('ul', {}, ['K est un point du segment [GH], donc GH = GK + KH. Ici, GH = 3 + 5,5 = 8,5 cm.', 'Si on connaît GH et GK, alors KH = GH − GK.', 'Si K était le milieu de [GH], alors on aurait GK = KH = GH ÷ 2, et GH = 2 × GK.'].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
