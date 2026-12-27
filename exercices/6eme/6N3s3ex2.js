/*
 * 6N3s3ex2.js — « Compléter une soustraction posée »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Chiffres au hasard, de droite à gauche. c : de 0 à 9 ; d : de 1 à 9 ; cz : c, ou 0 une fois sur deux ; dz : d, ou 0 une fois sur deux.
  const hasard = function (alea) {
    const c = function () { return alea.entier(0, 9); }, d = function () { return alea.entier(1, 9); };
    return { c: c, d: d, cz: function () { return c() * alea.entier(0, 1); }, dz: function () { return d() * alea.entier(0, 1); } };
  };

  // Le chiffre de tête du premier terme est plus grand que celui du second (fonction b).
  const tete = function (h, b) {
    let x, y;
    do { x = h.d(); y = b(); } while (x <= y);
    return [x, y];
  };
  // Pour chaque question : place possible du chiffre des unités, [chiffres, rangs des cases vides] des deux termes, cases vides du résultat.
  const TIRAGES = [
    [2, 3, function (h, p) { const t = tete(h, h.d); return [[[h.d(), h.c(), t[0]], [0, 2]], [[p === 2 ? h.d() : h.cz(), h.c(), t[1]], [1]]]; }],
    [2, 3, function (h, p) { const t = tete(h, h.d); return [[[p === 2 ? h.d() : h.cz(), h.c(), t[0]], [1]], [[h.d(), h.c(), t[1]], [0, 2]]]; }],
    [2, 4, function (h, p) { const t = tete(h, h.cz); return [[[p === 2 ? h.d() : h.cz(), h.d(), h.c(), t[0]], [1, 3]], [[h.d(), h.c(), h.d(), t[1]], [0, 2]]]; }],
    [2, 4, function (h, p) {
      const t = tete(h, h.cz);
      return [[[h.cz(), h.d(), h.c(), h.c(), t[0]], [2, 4]], [[h.d(), h.c(), h.d(), !t[1] && p === 4 ? 0 : h.d(), t[1]], [0, 3]]];
    }, [1]],
    [3, 5, function (h) { const t = tete(h, h.cz); return [[[0, 0, h.c(), h.c(), t[0]], [3, 4]], [[h.d(), h.c(), h.c(), h.d(), t[1]], [0, 1]]]; }, [2]]
  ];

  const exo = {
    id: '6N3s3ex2',
    titre: 'Compléter une soustraction posée',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], virgule = numero < 3 ? 'imprimee' : 'saisie';
      return MEP.posees.sansZeroFinal(function () {
        const place = alea.entier(t[0], t[1]), trous = {};
        const n = t[2](hasard(alea), place).map(function (l, i) { trous[i] = l[1]; return MEP.posees.nombre(l[0], place); });
        if (t[3]) trous.resultat = t[3];
        return { genre: 'difference', compte: true, a: n[0], b: n[1], place: place, virgule: virgule, op: MEP.soustractionPosee(n[0], n[1], { retenues: true, virgule: virgule, trous: trous }) };
      });
    },
    remarques: { vide: 'Complète la soustraction !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !', virgules: 'Il faut une seule virgule dans ta réponse !' },
    messages: {
      virgule_absente: 'Tu as oublié la virgule dans le résultat !',
      virgule: 'Ta virgule est mal placée !',
      faux: function (q, reponse) { return MEP.posees.compter(q, reponse); }
    },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    explication: function (q) {
      const t = MEP.posees.texte;
      return t(q.a) + ' − ' + t(q.b) + ' = ' + q.op.resultat.texte() + ', car ' + q.op.resultat.texte() + ' + ' + t(q.b) + ' = ' + t(q.a) + '.';
    },
    consigne: function (q) {
      const P = MEP.posees, l = [P.p('Trouve les chiffres qui manquent dans cette soustraction. Les cases en pointillés servent aux retenues : tu n’es pas obligé de les remplir.')];
      if (q.virgule === 'saisie') l.push(P.p('Écris aussi les virgules qui manquent : touche « , » juste après le chiffre des unités.'));
      return l;
    },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('On commence par la colonne de droite. On cherche chaque fois le chiffre qui manque. Exemple :'),
        MEP.grille([{ cellules: ['', '?', '4,', '?'] }, { cellules: ['−', '2', '?,', '7'] }, { cellules: ['', '5', '8,', '6'], classe: 'trait' }]),
        P.liste(['Dixièmes : 6 + 7 = 13. Le chiffre du haut est 3, et il y a une retenue de 1.', 'Unités : 14 − 8 = 6. Ce 6 contient la retenue : 6 − 1 = 5. Le chiffre du bas est 5, et il y a encore une retenue de 1.', 'Dizaines : 5 + 2 + 1 = 8. Le chiffre du haut est 8.']),
        P.p('On vérifie : 84,3 − 25,7 = 58,6, car 58,6 + 25,7 = 84,3.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
