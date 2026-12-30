/*
 * 4G6s4ex2.js — « Perpendicularité »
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
    id: '4G6s4ex2',
    titre: 'Perpendicularité',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3rediger'],
    // Sept lettres différentes de A à T, comme l'original (questions à lettres tirées au hasard).
    tirer: function (numero, alea) { return { numero: numero, l: alea.melange('ABCDEFGHIJKLMNOPQRST'.split('')).slice(0, 7).join('') }; },
    fiche: function (q) {
      const F = MEP.fig4G6, l = q.l, n = q.numero, a = l[0], b = l[1], c = l[2], d = l[3], e = l[4], h = l[5], k = l[6], tri = a + b + c, P = {}, tous = function (n) { return l.slice(0, n).split('').sort().join(''); };
      if (n < 4) {
        P[a] = [-.3, 2.83]; P[b] = [-3.71, -1.57]; P[c] = [1.84, -2.97]; P[h] = F.centre('orthocentre', P[a], P[b], P[c]);
        const u = n === 2 ? d : 'x', v = n === 2 ? e : 'y';
        P[u] = F.pied(P[a], P[b], P[c]); P[v] = F.pied(P[b], P[a], P[c]);
        const fig = { points: P, lignes: [[a + u], [b + v]], droits: [a + u + b, b + v + a], titre: 'Triangle ' + tri + ' et deux droites perpendiculaires à deux côtés' };
        if (n === 2) {
          P[k] = F.pied(P[h], P[a], P[b]); P.z = F.sur(P[h], P[c], .2);
          Object.assign(fig, { polygones: [tri], segments: ['z' + k], droits: fig.droits.concat(a + k + h) });
          return { lettres: tous(7), fig: fig, enonce: ['Les droites (' + a + d + ') et (' + b + c + ') sont perpendiculaires, ainsi que les droites (' + b + e + ') et (' + a + c + ').', 'Les droites (' + a + d + ') et (' + b + e + ') sont sécantes en ' + h + '.', 'La droite passant par ' + h + ' et perpendiculaire à la droite (' + a + b + ') coupe la droite (' + a + b + ') en ' + k + '.'],
            demande: 'Démontrer que les points ' + c + ', ' + h + ' et ' + k + ' sont alignés.',
            lignes: ['Dans le triangle ' + tri + ',', '• la droite (' + b + e + ') est {m:perpendiculaire} à la droite ({s:' + [a + c, a + e, c + e].join('|') + '}), donc la droite (' + b + e + ') est une {m:hauteur} du triangle ' + tri + ' ;',
              '• la droite (' + a + d + ') est {m:perpendiculaire} à la droite ({s:' + [b + c, b + d, c + d].join('|') + '}), donc la droite (' + a + d + ') est une {m:hauteur} du triangle ' + tri + '.', 'Les droites (' + b + e + ') et (' + a + d + ') sont {m:sécantes|concourantes} en ' + h + '.', 'Donc ' + h + ' est l’{m:orthocentre} du triangle ' + tri + '.',
              'La droite (' + h + k + ') contient le {m:point|l’orthocentre|orthocentre} ' + h + ' et est {m:perpendiculaire} à la droite (' + a + b + ').', 'Donc la droite (' + h + k + ') est la troisième {m:hauteur} du triangle ' + tri + '.', 'Donc la droite (' + h + k + ') contient le {m:sommet} ' + c + ' du triangle ' + tri + '.', 'Donc les points ' + c + ', ' + h + ' et ' + k + ' sont alignés.'] };
        }
        if (n === 1) fig.polygones = [tri]; else fig.segments = [a + c, b + c];
        return { lettres: [a, b, c, h].sort().join(''), fig: fig, enonce: ['Les droites (' + a + h + ') et (' + b + c + ') sont perpendiculaires, ainsi que les droites (' + b + h + ') et (' + a + c + ').'], demande: 'Démontrer que les droites (' + c + h + ') et (' + a + b + ') sont perpendiculaires.',
          lignes: ['Dans le triangle ' + tri + ',', '• les droites (' + a + h + ') et (' + b + c + ') sont {m:perpendiculaires|perpendiculaire}, donc la droite (' + a + h + ') est une {m:hauteur} du triangle ' + tri + ' ;', '• les droites (' + b + h + ') et (' + a + c + ') sont {m:perpendiculaires|perpendiculaire}, donc la droite (' + b + h + ') est une {m:hauteur} du triangle ' + tri + '.',
            'Or, on sait que les hauteurs d’un triangle sont {m:concourantes}.', 'Donc le point ' + h + ' est l’{m:orthocentre} du triangle ' + tri + '.', 'Donc la droite (' + c + h + ') est la troisième {m:hauteur} du triangle ' + tri + '.', 'Donc les droites (' + c + h + ') et (' + a + b + ') sont {m:perpendiculaires|perpendiculaire}.'] };
      }
      if (n === 4) { // rectangle abcd de centre e, points h sur (cd) et k sur (ad)
        P[a] = [0, 0]; P[b] = [0, 3.2]; P[c] = [5, 3.2]; P[d] = [5, 0]; P[e] = [2.5, 1.6]; P[h] = [5, 1.6 - 2.5 * 2.5 / 1.6]; P[k] = [2.5 + 1.6 * 1.6 / 2.5, 0];
        P.x = F.sur(P[c], P[h], 1.12);
        return { lettres: tous(7), fig: { points: F.tourner(P, -14), polygones: [a + b + c + d], segments: [a + c, b + d, 'x' + d], lignes: [[e + h]], droits: [a + e + h], titre: 'Rectangle ' + a + b + c + d + ' de centre ' + e }, enonce: [a + b + c + d + ' est un rectangle de centre ' + e + '. La droite passant par ' + e + ' et perpendiculaire à la droite (' + a + c + ') coupe la droite (' + c + d + ') en ' + h + ' et la droite (' + a + d + ') en ' + k + '.'],
          demande: 'Démontrer que les droites (' + a + h + ') et (' + c + k + ') sont perpendiculaires.',
          lignes: ['Le quadrilatère ' + a + b + c + d + ' est un {m:rectangle}, donc les côtés consécutifs [' + a + d + '] et [' + c + d + '] sont {m:perpendiculaires|perpendiculaire}.', 'Les droites (' + a + d + ') et (' + a + k + ') sont {m:confondues}.', 'Donc les droites (' + a + k + ') et (' + c + d + ') sont {m:perpendiculaires|perpendiculaire}.', 'Dans le triangle {t:' + a + c + k + '},',
            '• la droite (' + c + d + ') contient le {m:sommet} ' + c + ' et est {m:perpendiculaire} au côté [' + a + k + '], donc c’est une {m:hauteur} du triangle ' + a + c + k + ' ;', '• la droite (' + e + k + ') contient le {m:sommet} ' + k + ' et est {m:perpendiculaire} au côté [' + a + c + '], donc c’est une {m:hauteur} du triangle ' + a + c + k + '.',
            'Les droites (' + e + k + ') et (' + c + d + ') sont {m:sécantes|concourantes} en ' + h + '.', 'Donc le point ' + h + ' est l’{m:orthocentre} du triangle ' + a + c + k + '.', 'Donc la droite (' + a + h + ') est la troisième {m:hauteur} du triangle ' + a + c + k + '.', 'Donc les droites (' + a + h + ') et (' + c + k + ') sont perpendiculaires.'] };
      }
      P[a] = [.2, -.3]; P[b] = [-3.9, .17]; P[c] = [2.07, 2.77]; P[d] = F.pied(P[b], P[a], P[c]); P[e] = F.pied(P[c], P[a], P[b]); P[h] = F.centre('orthocentre', P[a], P[b], P[c]);
      P.o = F.milieu(P[a], P[b]); P.u = F.milieu(P[a], P[c]);
      const bloc = function (s, t, pied, autre) { // cercle de diamètre [as], pied sur le côté [at]
        const r = a + s + pied;
        return ['• Le triangle ' + r + ' est {m:inscrit} dans le cercle de diamètre [' + a + s + '].', 'Donc le triangle ' + r + ' est un triangle {m:rectangle} en {p:' + pied + '}.', 'Donc les droites (' + a + pied + ') et (' + s + pied + ') sont {m:perpendiculaires|perpendiculaire}.', 'Or les droites (' + a + pied + ') et (' + a + t + ') sont {m:confondues}.',
          'Donc les droites (' + a + t + ') et (' + s + pied + ') sont {m:perpendiculaires|perpendiculaire}.', 'Donc la droite (' + s + pied + ') est la {m:hauteur} issue du sommet ' + s + ' du triangle ' + tri + '.'];
      };
      return { lettres: tous(6), fig: { points: P, segments: [b + e, c + d, b + h, c + h, b + c], arcs: [['o', a], ['o', b], ['u', a], ['u', c]], titre: 'Cercles de diamètres [' + a + b + '] et [' + a + c + ']' },
        enonce: [d + ' est un point du cercle de diamètre [' + a + b + ']. Les points ' + a + ', ' + c + ' et ' + d + ' sont alignés.', e + ' est un point du cercle de diamètre [' + a + c + ']. Les points ' + a + ', ' + b + ' et ' + e + ' sont alignés.', 'Les droites (' + b + d + ') et (' + c + e + ') sont sécantes en ' + h + '.'], demande: 'Démontrer que les droites (' + a + h + ') et (' + b + c + ') sont perpendiculaires.',
        lignes: bloc(b, c, d).concat(bloc(c, b, e), ['L’orthocentre du triangle ' + tri + ' est le point {p:' + h + '}.', 'Donc la droite (' + a + h + ') est la troisième {m:hauteur} du triangle ' + tri + '.', 'Donc les droites (' + a + h + ') et (' + b + c + ') sont perpendiculaires.']) };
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
    explication: function () { return 'Les trois hauteurs d’un triangle se coupent en l’orthocentre. Une droite qui passe par ce point et par un sommet est donc une hauteur : elle est perpendiculaire au côté opposé.'; },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1;
      MEP.trous4G6.aide(zone, ['hauteur'].concat(n === 4 ? ['angledroit'] : n === 5 ? ['diametre'] : []), ['orthocentre'], ['Toute droite qui passe par l’orthocentre et par un sommet est perpendiculaire au côté opposé.', 'Toute droite qui passe par l’orthocentre et qui est perpendiculaire à un côté passe par le sommet opposé.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
