/*
 * 4G6s4ex1.js — « Milieu »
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
    id: '4G6s4ex1',
    titre: 'Milieu',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3rediger'],
    // Sept lettres différentes de A à T, comme l'original (questions à lettres tirées au hasard).
    tirer: function (numero, alea) { return { numero: numero, l: alea.melange('ABCDEFGHIJKLMNOPQRST'.split('')).slice(0, 7).join('') }; },
    fiche: function (q) {
      const F = MEP.fig4G6, n = q.numero;
      if (n < 4) {
        const l = n === 2 ? 'ABCIJGK' : q.l, a = l[0], b = l[1], c = l[2], i = l[3], j = l[4], g = l[5], tri = a + b + c, P = {};
        P[a] = [2.37, 2.07]; P[b] = [-3.71, -1.57]; P[c] = [1.84, -2.97]; P[i] = F.milieu(P[a], P[b]); P[j] = F.milieu(P[a], P[c]); P[g] = F.centre('gravite', P[a], P[b], P[c]);
        const marques = {}; marques[a + i] = 1; marques[i + b] = 1; marques[a + j] = 2; marques[j + c] = 2;
        const fig = { points: P, segments: [b + j, c + i], marques: marques, titre: 'Triangle ' + tri + ' et ses médianes issues de ' + b + ' et de ' + c };
        const debut = ['Dans le triangle ' + tri + ',', '• la droite (' + b + j + ') contient le {m:milieu} du côté [{s:' + a + c + '}],', 'donc la droite (' + b + j + ') est une {m:médiane} du triangle ' + tri + ' ;', '• la droite (' + c + i + ') contient le {m:milieu} du côté [{s:' + a + b + '}],', 'donc la droite (' + c + i + ') est une {m:médiane} du triangle ' + tri + '.',
          'Or, on sait que les trois médianes d’un triangle sont {m:concourantes} en un point qui est le centre de gravité du triangle.', 'Donc le point ' + g + ' est le centre de gravité du triangle ' + tri + '.'];
        if (n === 2) {
          const k = l[6]; P[k] = F.milieu(P[b], P[c]); marques[b + k] = 3; marques[k + c] = 3; fig.polygones = [tri];
          return { lettres: 'ABCGIJK', fig: fig, enonce: ['Les points I, J et K sont les milieux des côtés [AB], [AC] et [BC] du triangle ABC.', 'Les droites (BJ) et (CI) sont sécantes en G.'], demande: 'Démontrer que les points A, G et K sont alignés.',
            lignes: debut.concat('Le point K est le milieu du côté [BC], donc la droite (KG) est la troisième {m:médiane} du triangle ABC.', 'Donc la droite (KG) contient le {m:sommet} A du triangle ABC.', 'Donc les points A, G et K sont {m:alignés}.') };
        }
        if (n === 1) fig.polygones = [tri]; else fig.segments = fig.segments.concat(a + b, a + c);
        fig.lignes = [[a + g]];
        return { lettres: (a + b + c + i + j + g).split('').sort().join(''), fig: fig,
          enonce: ['Les points ' + i + ' et ' + j + (n === 1 ? ' sont les milieux des côtés [' + a + b + '] et [' + a + c + '] du triangle ' + tri + '.' : ' sont les milieux des segments [' + a + b + '] et [' + a + c + '].'), 'Les droites (' + b + j + ') et (' + c + i + ') sont sécantes en ' + g + '.'],
          demande: 'Démontrer que la droite (' + a + g + ') coupe le segment [' + b + c + '] en son milieu.',
          lignes: debut.concat('La droite (' + a + g + ') est donc la troisième {m:médiane} du triangle ' + tri + ',', 'donc la droite (' + a + g + ') contient le {m:milieu} du côté [{s:' + b + c + '}].') };
      }
      if (n === 4) {
        const A = [1.03, -3], B = [-3.37, -1.87], C = [2.2, -.77], I = F.milieu(B, C), D = F.sur(A, I, 2), J = F.sur(B, D, 2), K = F.croise(I, J, C, D);
        return { lettres: 'ABCDIJK', fig: { points: { A: A, B: B, C: C, D: D, I: I, J: J, K: K }, polygones: ['ABC'], segments: ['AD', 'BJ', 'CD', 'IJ'], marques: { BI: 1, IC: 1, AI: 2, ID: 2, BD: 3, DJ: 3 }, titre: 'Triangle ABC, symétriques D et J, point K' },
          enonce: ['I est le milieu du côté [BC] du triangle ABC. D est le symétrique de A par la symétrie de centre I. J est le symétrique de B par la symétrie de centre D.', 'Les droites (CD) et (IJ) sont sécantes en K.'], demande: 'Démontrer que la droite (BK) contient le milieu du segment [CJ].',
          lignes: ['J est le symétrique du point B par la symétrie de centre {p:D}.', 'Donc {p:D} est le {m:milieu} du segment [{s:BJ}].', 'Dans le triangle {t:BCJ},', '• I est le {m:milieu} du côté [{s:BC}], donc la droite (IJ) est la {m:médiane} issue du {m:sommet} J ;', '• D est le {m:milieu} du côté [{s:BJ}], donc la droite (CD) est la {m:médiane} issue du {m:sommet} C.',
            'Or les droites (CD) et (JI) sont {m:sécantes|concourantes} en K.', 'Donc K est le centre de gravité du triangle BCJ.', 'Donc la droite ({s:BK}) est la troisième médiane du triangle BCJ.', 'Donc la droite (BK) contient le milieu du segment [CJ].'] };
      }
      const A = [1.03, -3], B = [-3.37, -1.87], D = [2.2, -.77], C = [D[0] + B[0] - A[0], D[1] + B[1] - A[1]], E = F.sur(B, C, 2), I = F.milieu(A, C), J = F.milieu(D, E), K = F.croise(E, I, C, D);
      return { lettres: 'ABCDEIJK', fig: { points: { A: A, B: B, C: C, D: D, E: E, I: I, J: J, K: K }, polygones: ['ABCD'], segments: ['AC', 'BD', 'BE', 'DE', 'EI'], marques: { AI: 1, IC: 1, DJ: 3, JE: 3, BC: 2, CE: 2 }, titre: 'Parallélogramme ABCD, points E, I, J et K' },
        enonce: ['ABCD est un parallélogramme. I est le milieu de la diagonale [AC]. E est le symétrique de B par la symétrie de centre C. J est le milieu du segment [DE].', 'Les droites (CD) et (IE) sont sécantes en K.'], demande: 'Démontrer que les points B, K et J sont alignés.',
        lignes: ['ABCD est un {m:parallélogramme}, donc ses diagonales [AC] et [{s:BD}] ont le même {m:milieu}.', 'Or {p:I} est le milieu de la diagonale [AC].', 'Donc I est aussi le milieu de la diagonale [{s:BD}].', 'D’autre part, E est le symétrique de B par la symétrie de centre C.', 'Donc le point C est le {m:milieu} du segment [BE].',
          'Dans le triangle {t:BDE}, les droites (CD) et (EI) sont deux {m:médianes|médiane}.', 'Les droites (EI) et (CD) sont sécantes en K.', 'Donc K est le centre de {m:gravité} du triangle BDE.', 'Or {p:J} est le milieu du côté [DE].', 'Donc la droite (KJ) est la troisième {m:médiane} du triangle BDE.', 'Donc les points B, K et J sont alignés.'] };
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
    explication: function () { return 'Les trois médianes d’un triangle se coupent au centre de gravité. Une droite qui passe par ce point et par un sommet, ou par ce point et par le milieu d’un côté, est donc une médiane.'; },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1;
      MEP.trous4G6.aide(zone, ['mediane'].concat(n > 3 ? ['symetrique'] : [], n === 5 ? ['diagonales'] : []), ['gravite'], ['Toute droite qui passe par le centre de gravité et par le milieu d’un côté passe par le sommet opposé.', 'Toute droite qui passe par le centre de gravité et par un sommet passe par le milieu du côté opposé.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
