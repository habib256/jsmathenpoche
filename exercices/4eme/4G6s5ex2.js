/*
 * 4G6s5ex2.js — « Utilisation de la position (Tracenpoche) »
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
    id: '4G6s5ex2',
    titre: 'Utilisation de la position (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire', 'exercices/communs/4G6s3rediger'],
    // Lettres différentes de A à T : parallélogramme, centre, symétrique ; les mêmes pour toute la partie.
    preparer: function (alea) { return alea.melange('ABCDEFGHIJKLMNOPQRST'.split('')).slice(0, 6).join(''); },
    tirer: function (numero, alea, partie) { return { numero: numero, l: partie.serie }; },
    fiche: function (q) {
      if (q.numero === 1) return null;
      const l = q.l, a = l[0], b = l[1], c = l[2], d = l[3], o = l[4], s = l[5], tri = a + c + s, P = {}, marques = {};
      P[a] = [3, -1]; P[c] = [-2, -2]; P[d] = [1.5, -2.5]; P[b] = [-.5, -.5]; P[o] = [.5, -1.5]; P[s] = [-2.5, 1.5];
      const fig = { points: P, polygones: [a + b + c + d, tri], segments: [s + d, a + c], marques: marques, titre: 'Parallélogramme ' + a + b + c + d + ' de centre ' + o + ' et point ' + s };
      if (q.numero > 2) { marques[a + o] = 1; marques[o + c] = 1; marques[b + o] = 2; marques[o + d] = 2; }
      if (q.numero === 5) fig.lignes = [[c + b]];
      const enonce = [a + b + c + d + ' est un parallélogramme de centre ' + o + '. ' + s + ' est le symétrique de ' + d + ' par la symétrie de centre ' + b + '.'], f = { lettres: l.split('').sort().join(''), fig: fig, enonce: enonce };
      const lignes = {
        2: ['Le centre d’un parallélogramme est le point d’intersection de ses {m:diagonales}.', 'Or les diagonales d’un parallélogramme se coupent en leur {m:milieu}.', 'Donc le point {p:' + o + '} est le {m:milieu} des diagonales [{s:' + a + c + '}] et [{s:' + b + d + '}].', 'Dans le triangle ' + tri + ', la droite (' + o + s + ') contient le {m:milieu} du côté [' + a + c + '] et le {m:sommet} ' + s + '.', 'Donc la droite (' + o + s + ') est une {m:médiane} du triangle ' + tri + '.'],
        3: ['Le point ' + s + ' est le symétrique du point ' + d + ' par la symétrie de centre ' + b + ', donc le point ' + b + ' est le {m:milieu} du segment [' + s + d + '].', 'Donc ' + s + b + ' = {s:' + b + d + '}.', 'D’autre part, ' + o + ' est le milieu du segment [' + d + b + ']. Donc ' + b + d + ' = {n:2} ' + b + o + '.', 'On en déduit alors que ' + s + b + ' = {n:2} ' + b + o + '.', 'Le point ' + b + ' appartient au segment [' + s + o + ']. Donc ' + s + o + ' = ' + s + b + ' + {s:' + b + o + '}.', 'Donc ' + s + o + ' = {n:3} ' + b + o + '.', '[[' + b + o + '/' + s + o + ']] = [[{n:1}/{n:3}]]'],
        4: ['On sait que le centre de gravité d’un triangle est situé à 1/3 de chaque médiane en partant du milieu d’un côté.', 'Or le point ' + b + ' appartient à la {m:médiane} issue du sommet {p:' + s + '} et {s:' + b + o + '} = [[1/3]] × {s:' + s + o + '}.', 'Donc le point ' + b + ' est le {m:centre de gravité} du triangle ' + tri + '.'],
        5: ['Dans le triangle ' + tri + ', la droite (' + c + b + ') contient le {m:sommet} ' + c + ' du triangle et le point {p:' + b + '}, centre de gravité du triangle.', 'Donc la droite (' + c + b + ') est une autre {m:médiane} du triangle ' + tri + '.', 'Donc la droite (' + c + b + ') contient le {m:milieu} du côté [' + a + s + '].']
      }[q.numero];
      return Object.assign(f, { lignes: lignes, echanges: q.numero === 2 ? [['s1', 's2']] : [], demande: { 2: 'Que représente la droite (' + s + o + ') pour le triangle ' + tri + ' ?', 3: 'Exprimer sous forme de fraction simplifiée le rapport ' + b + o + ' / ' + s + o + '.', 4: 'Démontrer que le point ' + b + ' est le centre de gravité du triangle ' + tri + '.', 5: 'Démontrer que la droite (' + c + b + ') contient le milieu du segment [' + a + s + '].' }[q.numero] });
    },
    depart: function (q) {
      const l = q.l, o = {}, p = function (n, x, y) { o[n] = ['point', x, y]; };
      p(l[0], 540, 150); p(l[1], 330, 180); p(l[2], 240, 90);
      o[l[3]] = ['calcul', function (g) { const a = g.point(l[0]), b = g.point(l[1]), c = g.point(l[2]); return [a[0] + c[0] - b[0], a[1] + c[1] - b[1]]; }];
      o.t = ['polygone', l[0], l[1], l[2], l[3], { inerte: true }]; o.x1 = ['segment', l[0], l[2]]; o.x2 = ['segment', l[1], l[3]]; o[l[4]] = ['milieu', l[0], l[2]];
      o.but = ['symetrique', l[3], l[1], MEP.tep4G6s3.CACHE];
      return { objets: o, mobiles: [l[0], l[1], l[2]], accepte: function (g) { return MEP.tep4G6s3.dedans(g.point('but'), 15) && MEP.tep4G6s3.dedans(g.point(l[3]), 15) && MEP.tep4G6s3.mesures(g.point(l[0]), g.point(l[1]), g.point(l[2])).hauteurs.every(function (h) { return h > 30; }); } };
    },
    condition: function (q) { const s = q.l[5]; return function (g) { return !g.existe(s) ? 'absent' : g.confondus(s, 'but'); }; },
    construction: function (q) { const o = {}; o[q.l[5]] = ['symetrique', q.l[3], q.l[1]]; return o; },
    outilsDe: function () { return ['symetrique', 'nommer']; },
    nomsDe: function (q) { return [q.l[5]]; },
    enonce: function (q) { const l = q.l; return [l.slice(0, 4) + ' est un parallélogramme de centre ' + l[4] + '.', 'Construis le point ' + l[5] + ', symétrique du point ' + l[3] + ' par la symétrie de centre ' + l[1] + '.']; },
    erreur: function (q) { return 'Le point ' + q.l[5] + ' n’est pas le symétrique du point ' + q.l[3] + ' par rapport à ' + q.l[1] + ' !'; },
    remarques: { vide: function (q) { return exo.fiche(q) ? MEP.trous4G6.REMARQUES.vide : 'Il faut construire quelque chose !'; }, incomplet: function () { return MEP.trous4G6.REMARQUES.incomplet; }, ecriture: function () { return MEP.trous4G6.REMARQUES.ecriture; }, absent: function (q) { return 'Je ne vois pas le point ' + q.l[5] + ' ! Donne-lui son nom avec l’outil « Nommer ».'; } },
    messages: { faux: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.message(f, r) : exo.erreur(q); }, deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.' },
    verifier: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.verifier(f, r) : MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    fautes: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.fautes(f, r) : ['figure']; },
    solution: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.solution(f) : { figure: MEP.ecrireConstruction(exo.construction(q)) }; },
    exemples: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.exemples(f) : []; },
    autresJustes: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.autres(f) : []; },
    consigne: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.consigne(f) : exo.enonce(q).map(function (t) { return MEP.html('p', {}, t); }); },
    saisie: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.saisie(f) : { type: 'figure-dynamique:outils', outils: exo.outilsDe(q), noms: exo.nomsDe(q), depart: exo.depart(q) }; },
    figure: function (q, zone, champ) { const f = exo.fiche(q); if (f) MEP.trous4G6.texte(f, zone, champ); else zone.append(champ('figure')); },
    explication: function (q) {
      const l = q.l, a = l[0], b = l[1], c = l[2], d = l[3], o = l[4], s = l[5];
      return [b + ' est le milieu du segment [' + d + s + '].', 'Une droite qui passe par un sommet et par le milieu du côté opposé est une médiane.', s + o + ' = ' + s + b + ' + ' + b + o + ' = 2 ' + b + o + ' + ' + b + o + ' = 3 ' + b + o + '.', 'Le centre de gravité est sur chaque médiane, à 1/3 en partant du milieu du côté.', 'Une droite qui passe par un sommet et par le centre de gravité est une médiane.'][q.numero - 1];
    },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, R = MEP.trous4G6;
      R.aide(zone, [['symetrique'], ['diagonales', 'mediane'], ['symetrique', 'diagonales'], ['tiers', 'mediane'], ['mediane']][n - 1], n > 3 ? ['gravite'] : []);
      if (n === 1) MEP.tep4G6s3.aideOutils(zone, ['symetrique', 'nommer']);
      if (n === 3) zone.append(R.p('Exemple : si EF = 5 × EG, alors EG / EF = 1/5.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
