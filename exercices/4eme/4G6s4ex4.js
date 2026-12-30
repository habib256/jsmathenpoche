/*
 * 4G6s4ex4.js — « Triangle rectangle »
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
    id: '4G6s4ex4',
    titre: 'Triangle rectangle',
    questions: 5,
    essais: 2,
    outils: ['calculatrice'],
    modules: ['champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3rediger'],
    // Longueurs en dixièmes de centimètre, de 4,5 à 6 ; hypoténuse multiple de 3 dixièmes : ses 2/3 et sa moitié tombent juste.
    tirer: function (numero, alea) {
      const q = { numero: numero, l: alea.melange('ABCDEFGHIJKLMNOPQRST'.split('')).slice(0, 6).join('') };
      if (numero < 5) q.hypo = 3 * alea.entier(15, 20);
      else { q.a = alea.entier(45, 60); do q.b = alea.entier(45, 60); while (Math.abs(q.a - q.b) < 3); }
      return q;
    },
    fiche: function (q) {
      const F = MEP.fig4G6, R = MEP.trous4G6, l = q.l, n = q.numero, a = l[0], b = l[1], c = l[2], m = l[3], g = l[4], k = l[5], tri = a + b + c, P = {}, marques = {}, base = '[' + b + c + ']';
      const u = n === 5 ? [q.a, q.b] : [40, 60];
      P[a] = [0, 0]; P[b] = [0, u[0]]; P[c] = [u[1], 0]; P[m] = F.milieu(P[b], P[c]);
      marques[b + m] = 1; marques[m + c] = 1;
      const fig = { points: P, polygones: [tri], segments: [a + m], droits: [b + a + c], marques: marques, titre: 'Triangle ' + tri + ' rectangle en ' + a };
      if (n !== 3) P[g] = F.sur(P[a], P[m], 2 / 3);
      if (n === 4) { P[k] = F.milieu(P[a], P[b]); fig.segments.push(c + k); marques[a + k] = 2; marques[k + b] = 2; }
      if (n === 5) { fig.mesures = {}; fig.mesures[a + b] = R.dec(q.a, 1) + ' cm'; fig.mesures[a + c] = R.dec(q.b, 1) + ' cm'; }
      fig.points = F.tourner(P, 180 - 25);
      const lettres = (n === 3 ? a + b + c + m : n === 4 ? l : a + b + c + m + g).split('').sort().join(''), debut = tri + ' est un triangle rectangle en ' + a + '. ' + m + ' est le milieu du côté ' + base + '.';
      const longueurs = a + m + ' = ' + R.dec(q.hypo * 5, 2) + ' cm et ' + a + g + ' = ' + R.dec(q.hypo / 3, 1) + ' cm.';
      if (n === 1) return { lettres: lettres, fig: fig, enonce: [debut + ' Le point ' + g + ' est un point du segment [' + a + m + '].', longueurs], demande: 'Exprimer sous forme de fraction simplifiée le rapport ' + a + g + ' / ' + a + m + '.', lignes: ['[[' + a + g + '/' + a + m + ']] = [[{n:2}/{n:3}]]'] };
      const mediane = ['Dans le triangle ' + tri + ', la droite (' + a + m + ') contient le {m:sommet} ' + a + ' et le {m:milieu} du côté ' + base + '.', 'Donc la droite (' + a + m + ') est la {m:médiane} relative au côté [{s:' + b + c + '}].'];
      const moitie = ['Dans un triangle rectangle, la longueur de la médiane relative à l’hypoténuse est égale à la {m:moitié} de la longueur de {m:l’hypoténuse|hypoténuse|l’hypotenuse|hypotenuse|' + b + c + '|' + c + b + '|[' + b + c + ']|[' + c + b + ']}.'], tiers = 'le centre de gravité d’un triangle est situé aux 2/3 de chaque médiane en partant du sommet.';
      if (n === 2) return { lettres: lettres, fig: fig, enonce: [debut + ' Le point ' + g + ' est un point du segment [' + a + m + '].', longueurs + ' On a donc ' + a + g + ' = 2/3 × ' + a + m + '.'], demande: 'Démontrer que le point ' + g + ' est le centre de gravité du triangle ' + tri + '.',
        lignes: mediane.concat('L' + tiers.slice(1), 'Or le point {p:' + g + '} est situé sur la médiane issue du {m:sommet} ' + a + ' et {s:' + a + g + '} = [[2/3]] × {s:' + a + m + '}.', 'Donc le point ' + g + ' est le {m:centre de gravité} du triangle ' + tri + '.') };
      const calcul = moitie.concat('Donc ' + a + m + ' = {n:' + R.dec(q.hypo * 5, 2) + '} cm.');
      if (n === 3) return { lettres: lettres, fig: fig, enonce: [debut, b + c + ' = ' + R.dec(q.hypo, 1) + ' cm.'], demande: 'Calculer ' + a + m + '.', lignes: mediane.concat(calcul) };
      if (n === 4) return { lettres: lettres, fig: fig, enonce: [debut + ' ' + k + ' est le milieu du côté [' + a + b + ']. ' + g + ' est le centre de gravité du triangle ' + tri + '.', b + c + ' = ' + R.dec(q.hypo, 1) + ' cm.'], demande: 'Calculer ' + a + g + '.',
        lignes: mediane.concat(calcul, 'Or, ' + tiers, 'Donc {s:' + a + g + '} = [[2/3]] × {s:' + a + m + '}.', 'Donc ' + a + g + ' = {n:' + R.dec(q.hypo / 3, 1) + '} cm.') };
      const N = q.a * q.a + q.b * q.b, bc = R.racine(N, 1, 1), sans = function (t) { return t.filter(function (x, i) { return t.indexOf(x) === i; }).join('|'); };
      const am = [R.dec(bc * 5, 2), R.dec(R.racine(N, 10, 2), 2), R.dec(R.racine(N, 1, 2), 1)].concat(bc % 2 ? [R.dec((bc + 1) / 2, 1)] : []);
      // AG : à partir de BC arrondi, de la valeur exacte, ou de AM arrondi au dixième.
      const ag = [Math.floor((2 * bc + 3) / 6), R.racine(N, 1, 3)].concat([R.racine(N, 1, 2), Math.ceil(bc / 2)].map(function (x) { return Math.floor((4 * x + 3) / 6); })).map(function (x) { return R.dec(x, 1); });
      return { lettres: lettres, fig: fig, echanges: [['s2', 's3']], enonce: [debut + ' ' + g + ' est le centre de gravité du triangle ' + tri + '.', a + b + ' = ' + R.dec(q.a, 1) + ' cm et ' + a + c + ' = ' + R.dec(q.b, 1) + ' cm.', 'Arrondis ' + b + c + ' et ' + a + g + ' au dixième. Pour ' + a + m + ', calcule avec la valeur arrondie de ' + b + c + '.'], demande: 'Calculer la longueur du segment [' + a + g + '].',
        lignes: ['Le triangle ' + tri + ' est rectangle en {p:' + a + '}.', 'Donc, d’après la propriété de {m:Pythagore}, {s:' + b + c + '}² = {s:' + a + b + '}² + {s:' + a + c + '}².', '{s:' + b + c + '}² = {n:' + R.dec(N, 2) + '}', b + c + ' ≈ {n:' + R.dec(bc, 1) + '} cm.'].concat(mediane, moitie, a + m + ' ≈ {n:' + sans(am) + '} cm.', 'Or, ' + tiers, 'Donc {s:' + a + g + '} = [[2/3]] × {s:' + a + m + '}.', a + g + ' ≈ {n:' + sans(ag) + '} cm.') };
    },
    gratuites: { simplifier: 1 },
    remarques: { simplifier: 'C’est juste, mais ta fraction n’est pas simplifiée !', vide: function () { return MEP.trous4G6.REMARQUES.vide; }, incomplet: function () { return MEP.trous4G6.REMARQUES.incomplet; }, ecriture: function () { return MEP.trous4G6.REMARQUES.ecriture; } },
    messages: { simplifier: 'Ta fraction n’est pas simplifiée !', faux: function (q, r) { return MEP.trous4G6.message(exo.fiche(q), r); } },
    verifier: function (q, r) {
      const c = MEP.trous4G6.verifier(exo.fiche(q), r);
      return c === 'faux' && q.numero === 1 && MEP.comparerReels(r.n1 + '/' + r.n2, '2/3') === 'juste' ? 'simplifier' : c;
    },
    fautes: function (q, r) { return MEP.trous4G6.fautes(exo.fiche(q), r); },
    solution: function (q) { return MEP.trous4G6.solution(exo.fiche(q)); },
    exemples: function (q) { const l = MEP.trous4G6.exemples(exo.fiche(q)); return q.numero === 1 ? l.concat([[{ n1: '4', n2: '6' }, 'simplifier'], [{ n1: '3', n2: '2' }, 'faux']]) : l; },
    autresJustes: function (q) { return MEP.trous4G6.autres(exo.fiche(q)); },
    consigne: function (q) { return MEP.trous4G6.consigne(exo.fiche(q)); },
    saisie: function (q) { return MEP.trous4G6.saisie(exo.fiche(q)); },
    figure: function (q, zone, champ) { MEP.trous4G6.texte(exo.fiche(q), zone, champ); },
    explication: function (q) {
      return ['On divise ' + q.l[0] + q.l[4] + ' par ' + q.l[0] + q.l[3] + ' et on simplifie : le rapport vaut 2/3.', 'Le point ' + q.l[4] + ' est sur une médiane, aux 2/3 en partant du sommet : c’est le centre de gravité.', 'Dans un triangle rectangle, la médiane issue du sommet de l’angle droit mesure la moitié de l’hypoténuse.', 'La médiane mesure la moitié de l’hypoténuse, et le centre de gravité est aux 2/3 de cette médiane en partant du sommet.',
        'On calcule l’hypoténuse avec la propriété de Pythagore, puis la médiane (la moitié de l’hypoténuse), puis les 2/3 de cette médiane.'][q.numero - 1];
    },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1;
      if (n === 1) { zone.append(MEP.trous4G6.p('Exemple : si EF = 1,5 cm et EG = 2 cm, alors EF / EG = 1,5 / 2 = 15 / 20. On divise le numérateur et le dénominateur par 5 : EF / EG = 3 / 4.')); return; }
      MEP.trous4G6.aide(zone, [['mediane', 'tiers'], ['mediane', 'demi'], ['mediane', 'demi', 'tiers'], ['pythagore', 'mediane', 'demi', 'tiers']][n - 2], ['gravite']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
