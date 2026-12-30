/*
 * 2G4s5ex2.js — « Triangle (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const C = MEP.coordonnees2G4, D = MEP.distances2G4;
    return D.exercice({
      id: '2G4s5ex2',
      titre: 'Triangle (bis)',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original commente aussi une réponse juste
      messages: { moitie: 'Tu as oublié de diviser par 2 !', diametre: 'C’est le diamètre !' },
      preparer: function (alea) { return { l: C.lettres(alea, 4), d: [alea.entier(6, 9), alea.entier(-10, -7)] }; },
      tirer: function (numero, alea, partie) { const s = partie.serie; return { numero: numero, l: s.l, P: [[2, 4], [0, 0], [4, 3]].map(function (p) { return D.plus(p, s.d); }) }; },
      page: function (q) {
        const P = D.nommer(q.l.slice(0, 3), q.P), A = q.l[0], B = q.l[1], K = q.l[2], I = q.l[3], k = q.numero, ABC = A + B + K, noms = [A + B, A + K, B + K], touches = [A, B, K].sort();
        const L = D.longueurs(noms.map(function (s) { return [s, D.d2(P[s[0]], P[s[1]])]; })), obtenu = 'Le repère est orthonormé. On a ' + D.points(P) + ', et on a obtenu ' + L.bilan + '.', cotes = [A + B, B + K, K + A];
        const x = C.demi(P[B][0] + P[K][0]), y = C.demi(P[B][1] + P[K][1]), centre = D.pt(I, [x, y]), fig = D.autour(P, cotes);
        const cercle = C.autour(P, [['cercle', (P[B][0] + P[K][0]) / 2, (P[B][1] + P[K][1]) / 2, 2.5, { style: 'correction' }]].concat(D.segments(cotes, P), [['point', (P[B][0] + P[K][0]) / 2, (P[B][1] + P[K][1]) / 2, I]]));
        if (k === 1) return { texte: ['Le repère est orthonormé. Avec ' + D.points(P) + ', calcule :'].concat(L.lignes), items: [L.item], apres: fig, exp: D.calculs(noms, P) };
        if (k === 2) return { texte: [obtenu, 'Quelle est la nature de ce triangle ?', 'Le triangle ' + ABC + ' est {t} en {s}.'], touches: touches, items: [D.mot('t', 'rectangle'), D.sommet('s', touches, A)], fig: fig, apres: fig,
          exp: ['$' + B + K + '² = 25$ et $' + A + B + '²+' + A + K + '² = 20+5 = 25$ : c’est égal. D’après la réciproque du théorème de Pythagore, le triangle est rectangle en ' + A + '.'] };
        if (k === 3) return { texte: [obtenu, 'Le triangle ' + ABC + ' est rectangle en ' + A + '. Calcule maintenant l’aire de ce triangle (l’unité des axes du repère orthonormé est le centimètre) :', '[[Aire(' + ABC + ') = {a} cm²]]'], items: [D.groupes([D.nombre('a', 5, 5)], { faux: [['10']] })], special: function (r) { return r.a === '10' ? 'moitie' : ''; }, fig: fig, apres: fig,
          exp: ['Les côtés de l’angle droit sont [' + A + B + '] et [' + A + K + '] : l’aire est $(√(20)×√5)/2 = √(100)/2 = 10/2 = 5$, donc 5 cm².'] };
        if (k === 4) return { texte: [obtenu, 'Le triangle ' + ABC + ' est rectangle en ' + A + '. Calcule les coordonnées du centre ' + I + ' du cercle circonscrit au triangle ' + ABC + ' :', '[[' + I + '({x} ; {y})]]'], items: [D.coordonnees(x, y)], fig: fig, apres: cercle,
          exp: ['Le centre du cercle circonscrit à un triangle rectangle est le milieu de l’hypoténuse, ici [' + B + K + '].'].concat(C.calculMilieu(I, P[B], P[K], B + K)) };
        return { texte: [obtenu, 'Le triangle ' + ABC + ' est rectangle en ' + A + ' ; le centre de son cercle circonscrit est ' + centre + '. L’unité des axes est le centimètre.', 'Donne maintenant le rayon de ce cercle :', 'Ce rayon mesure [[{r} cm]].'],
          items: [(function () { const n = C.nombres({ r: C.demi(5) }, { virgule: true, max: 5 }); n.faux.push(['5']); return n; })()], special: function (r) { return r.r === '5' ? 'diametre' : ''; }, fig: cercle, apres: cercle,
          exp: ['Le rayon est la moitié de la longueur de l’hypoténuse : $' + B + K + '/2 = 5/2 = 2,5$, donc 2,5 cm.'] };
      },
      aide: function (zone) {
        D.aideDistance(zone);
        D.puces(zone, [D.TRIANGLES[2], 'L’aire d’un triangle rectangle est la moitié du produit des deux côtés de l’angle droit. Pour deux racines carrées : $√2×√8 = √(16) = 4$.', 'Le cercle circonscrit à un triangle rectangle a pour diamètre l’hypoténuse : son centre est le milieu de l’hypoténuse.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
