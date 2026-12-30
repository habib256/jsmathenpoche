/*
 * 4G6s4ex3.js — « Triangle isocèle »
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
    id: '4G6s4ex3',
    titre: 'Triangle isocèle',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3rediger'],
    // Lettres différentes de A à T ; mesures en dixièmes de centimètre et en degrés entiers.
    tirer: function (numero, alea) {
      const q = { numero: numero, l: alea.melange('ABCDEFGHIJKLMNOPQRST'.split('')).slice(0, 6).join('') };
      if (numero === 1) { q.base = alea.entier(25, 55); do q.cote = alea.entier(40, 65); while (Math.abs(q.cote - q.base) < 4); }
      if (numero === 2) q.angle = alea.entier(35, 85);
      return q;
    },
    fiche: function (q) {
      const F = MEP.fig4G6, R = MEP.trous4G6, l = q.l, n = q.numero, a = l[0], b = l[1], c = l[2], d = l[3], tri = a + b + c, P = {}, marques = {}, base = '[' + b + c + ']';
      const demi = n === 1 ? q.base / 2 : n === 2 ? 48 * Math.tan(q.angle * Math.PI / 360) : 18, haut = n === 1 ? Math.sqrt(q.cote * q.cote - demi * demi) : 48;
      P[a] = [0, 0]; P[b] = [-demi, haut]; P[c] = [demi, haut]; P[d] = [0, haut];
      marques[a + b] = 1; marques[a + c] = 1;
      const fig = { polygones: [tri], marques: marques, lignes: [[a + d]], titre: 'Triangle ' + tri + ' isocèle en ' + a }, lettres = function (k, plus) { return l.slice(0, k).split('').concat(plus || []).sort().join(''); };
      const fin = function (f) { fig.points = F.tourner(P, -35); return Object.assign({ fig: fig }, f); };
      const isocele = tri + ' est un triangle isocèle en ' + a + '.', pied = d + ' est le pied de la hauteur issue du sommet ' + a + '.';
      if (n === 1) {
        fig.droits = [a + d + b]; fig.mesures = {}; fig.mesures[a + b] = R.dec(q.cote, 1) + ' cm';
        return fin({ lettres: lettres(4), enonce: [isocele + ' ' + pied, b + c + ' = ' + R.dec(q.base, 1) + ' cm.'], demande: 'Calculer la longueur du segment [' + b + d + '].',
          lignes: ['Dans un triangle isocèle, la hauteur issue du sommet principal est aussi la {m:médiane|médiatrice} de la base.', 'Donc la droite (' + a + d + ') est aussi la {m:médiane|médiatrice} de la base.', 'Donc le point ' + d + ' est le {m:milieu} du côté [{s:' + b + c + '}].', 'Donc ' + b + d + ' = {n:' + R.dec(q.base * 5, 2) + '} cm.'] });
      }
      if (n === 2) {
        fig.droits = [a + d + b];
        return fin({ lettres: lettres(4), enonce: [isocele + ' ' + pied, '^' + b + a + c + '^ = ' + q.angle + '°.'], demande: 'Calculer la mesure de l’angle ^' + b + a + d + '^.',
          lignes: ['Dans un triangle isocèle, la hauteur issue du sommet principal est aussi la {m:bissectrice} de l’angle au sommet principal.', 'Donc la droite (' + a + d + ') est aussi la {m:bissectrice} de l’angle {a:' + b + a + c + '}.', 'Donc ^' + b + a + d + '^ = {n:' + R.dec(q.angle * 5, 1) + '}°.'] });
      }
      if (n === 3) {
        marques[b + d] = 2; marques[d + c] = 2;
        return fin({ lettres: lettres(4), enonce: [isocele + ' ' + d + ' est le milieu du côté ' + base + '.'], demande: 'Montrer que les droites (' + a + d + ') et (' + b + c + ') sont perpendiculaires.',
          lignes: ['Dans le triangle ' + tri + ', la droite (' + a + d + ') contient le sommet {p:' + a + '} et le {m:milieu} du côté ' + base + '.', 'Donc la droite (' + a + d + ') est la {m:médiane} issue du sommet ' + a + '.', 'Dans un triangle isocèle, la médiane issue du sommet principal est aussi la {m:hauteur|médiatrice} relative à la base.', 'C’est donc le cas de la droite ({s:' + a + d + '}) pour le côté ' + base + '.', 'Donc les droites (' + a + d + ') et (' + b + c + ') sont {m:perpendiculaires|perpendiculaire}.'] });
      }
      fig.droits = [a + d + b]; fig.lignes = [[a + d, '(d)']];
      if (n === 4) {
        const e = l[4], m = F.milieu(P[a], P[b]);
        P[e] = F.centre('circonscrit', P[a], P[b], P[c]); P.x = m; fig.lignes.push(['x' + e, '(d₁)']); fig.droits.push(a + 'x' + e);
        return fin({ lettres: lettres(5, 'd'), enonce: [isocele + ' La droite (d₁) est la médiatrice du côté [' + a + b + '] et (d) est la hauteur issue du sommet ' + a + '. Elle coupe ' + base + ' en ' + d + '.', 'Les droites (d) et (d₁) sont sécantes en ' + e + '.'], demande: 'Démontrer que le point ' + e + ' est le centre du cercle circonscrit au triangle ' + tri + '.',
          lignes: ['Dans un triangle isocèle, la hauteur relative à la base est aussi la {m:médiatrice|médiane} de la base.', 'Donc la droite ({s:' + ['d', a + e, a + d, d + e].join('|') + '}) est la médiatrice du côté [{s:' + b + c + '}].', 'Le centre du cercle circonscrit à un triangle est le point d’intersection des {m:médiatrices|médiatrice} des côtés du triangle.',
            '(d₁) est la médiatrice du côté [' + a + b + '] et (d) est la médiatrice du côté [{s:' + b + c + '}].', 'Donc le point d’intersection des droites (d) et (d₁) est le centre du cercle {m:circonscrit} au triangle ' + tri + '.', 'Donc le point {p:' + e + '} est le centre du cercle circonscrit au triangle ' + tri + '.'] });
      }
      const g = l[5]; P[g] = F.sur(P[a], P[d], 2 / 3);
      return fin({ lettres: lettres(4, g), enonce: [isocele + ' La droite (d) est la hauteur issue du sommet ' + a + '. Elle coupe ' + base + ' en ' + d + '.', g + ' est le point du segment [' + a + d + '] tel que ' + a + g + ' = 2/3 × ' + a + d + '.'], demande: 'Démontrer que le point ' + g + ' est le centre de gravité du triangle ' + tri + '.',
        lignes: ['Dans un triangle isocèle, la hauteur relative à la base est aussi la {m:médiane|médiatrice} de la base.', 'Donc la droite (d) est la {m:médiane} relative au côté [{s:' + b + c + '}].', 'Le centre de gravité d’un triangle est situé aux 2/3 de chaque médiane en partant du sommet.', 'Or le point {p:' + g + '} est situé sur la médiane issue du {m:sommet} ' + a + ' et {s:' + a + g + '} = [[2/3]] × {s:' + a + d + '}.', 'Donc le point ' + g + ' est le {m:centre de gravité} du triangle ' + tri + '.'] });
    },
    remarques: { vide: function () { return MEP.trous4G6.REMARQUES.vide; }, incomplet: function () { return MEP.trous4G6.REMARQUES.incomplet; }, ecriture: function () { return MEP.trous4G6.REMARQUES.ecriture; } },
    messages: { faux: function (q, r) { return MEP.trous4G6.message(exo.fiche(q), r); } },
    verifier: function (q, r) { return MEP.trous4G6.verifier(exo.fiche(q), r); },
    fautes: function (q, r) { return MEP.trous4G6.fautes(exo.fiche(q), r); },
    solution: function (q) { return MEP.trous4G6.solution(exo.fiche(q)); },
    exemples: function (q) { return MEP.trous4G6.exemples(exo.fiche(q)); },
    autresJustes: function (q) { return MEP.trous4G6.autres(exo.fiche(q)); },
    consigne: function (q) { return MEP.trous4G6.consigne(exo.fiche(q)); },
    saisie: function (q) { return MEP.trous4G6.saisie(exo.fiche(q)); },
    figure: function (q, zone, champ) { MEP.trous4G6.texte(exo.fiche(q), zone, champ); },
    explication: function () { return 'Dans un triangle isocèle, la hauteur, la médiane et la bissectrice issues du sommet principal et la médiatrice de la base sont une même droite.'; },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1;
      MEP.trous4G6.aide(zone, ['isocele'].concat([['mediane', 'mediatrice'], ['bissectrice'], ['mediane', 'hauteur'], ['mediatrice'], ['mediane', 'tiers']][n - 1]), n === 4 ? ['circonscrit'] : n === 5 ? ['gravite'] : []);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
