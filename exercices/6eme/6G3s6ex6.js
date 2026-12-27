/*
 * 6G3s6ex6.js — « Cerf-volant par les diagonales (Tracenpoche) »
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
    const G = MEP.g3;
    // Question : axe, centre (nom du point d'intersection), points donnés, à placer, longueurs imposées.
    const CAS = [
      { axe: 'AC', centre: 'O', donnes: ['A', 'C', 'O'], traits: ['AC'], noms: ['B', 'D'], imposees: ['OB'] },
      { axe: 'BD', centre: 'I', donnes: ['A', 'C'], traits: ['AC'], noms: ['I', 'B', 'D'], imposees: ['IB', 'ID'] },
      { axe: 'AC', centre: 'O', donnes: ['B', 'O'], noms: ['D', 'A', 'C'], imposees: [] },
      { axe: 'AC', centre: 'O', donnes: ['A', 'O'], noms: ['C', 'B', 'D'], imposees: [] },
      { axe: 'BD', centre: 'O', donnes: ['O'], noms: ['A', 'B', 'C', 'D'], imposees: [] }
    ];
    const travers = function (c) { return c.axe === 'AC' ? 'BD' : 'AC'; };
    const LOSANGE = ' Un losange ne sera pas accepté.';
    return G.mixte({
      id: '6G3s6ex6',
      titre: 'Cerf-volant par les diagonales (Tracenpoche)',
      remarques: { losange: 'ABCD ne doit pas être un losange : recommence avec deux longueurs différentes !' },
      messages: {
        longueur: function (q, r) { const P = G.releve(r, q.P, q.noms); return G.direFautes(G.fautes(P, q.l)); },
        milieu: function (q) { const c = CAS[q.rang - 1]; return 'Faux ! ' + c.centre + ' n’est pas le milieu de la diagonale [' + travers(c) + '].'; },
        perp: 'Faux ! Les droites (BD) et (AC) ne sont pas perpendiculaires.',
        alignes: function (q) { const c = CAS[q.rang - 1]; return 'Faux ! Les points ' + c.axe[0] + ', ' + c.centre + ' et ' + c.axe[1] + ' ne sont pas alignés.'; }
      },
      tirer: function (numero, alea) {
        const c = CAS[numero - 1], q = { rang: numero, donnes: c.donnes, traits: c.traits || [], noms: c.noms, l: {} };
        // u, v : du centre aux extrémités de l'axe ; t : demi-diagonale. En millimètres.
        let u = alea.entier(20, 40), v = u, t = numero === 2 ? alea.entier(25, 40) : alea.entier(20, 30);
        while (Math.abs(u - v) < 8) v = alea.entier(20, 40);
        const vertical = c.axe === 'BD', cap = alea.entier(-14, 14) + (vertical ? 90 : 0), O = [360, vertical ? 210 + (u - v) * 1.5 : 210], P = q.P = {};
        P[c.centre] = O;
        P[c.axe[0]] = G.vers(O, u * 3, cap + 180);
        P[c.axe[1]] = G.vers(O, v * 3, cap);
        P[travers(c)[0]] = G.vers(O, t * 3, cap + (vertical ? 90 : -90));
        P[travers(c)[1]] = G.vers(O, t * 3, cap + (vertical ? -90 : 90));
        if (numero === 1) q.l.OB = t;
        if (numero === 2) { q.l.IB = u; q.l.ID = v; }
        return q;
      },
      juger: function (q, P) {
        const c = CAS[q.rang - 1], O = P[c.centre], U = P[c.axe[0]], V = P[c.axe[1]], M = P[travers(c)[0]], N = P[travers(c)[1]], geo = MEP.geo;
        if (G.fautes(P, q.l).length) return 'longueur';
        if (!geo.estMilieu(O, M, N)) return 'milieu';
        if (!geo.surDroite(O, U, V)) return 'alignes';
        if (Math.abs(G.angleDiagonales(P) - 90) > geo.TOL.angle) return 'perp';
        return Math.abs(G.distance(U, M) - G.distance(V, M)) <= geo.TOL.longueur ? 'losange' : 'juste';
      },
      tracer: function (q) {
        const P = q.P, n = q.rang, c = CAS[n - 1], o = c.centre, l = [];
        const ligne = function (a, b, noms, texte) { return { texte: texte, instruments: { regle: G.regle(P[a], P[b]) }, objets: [G.droite(P[a], P[b], 'regle')].concat(noms.map(function (x) { return G.point(P[x], x); })) }; };
        const cercle = function (b, noms, texte) { const e = G.etapeCercle(P, o, b, texte); e.objets = e.objets.concat(noms.map(function (x) { return G.point(P[x], x); })); return e; };
        const poserSur = function (x) { return { texte: '(' + c.axe + ') est l’axe de symétrie : on place ' + x + ' à ' + G.mesure(P[o], P[x]) + ' de ' + o + '.', instruments: { regle: G.regle(P[o], P[x]) }, objets: [G.point(P[x], x)] }; };
        if (n === 1) l.push(G.etapePerpendiculaire(P, 'A', 'O', 'B'), cercle('B', ['B', 'D'], 'O est le milieu de [BD] : le cercle de centre O et de rayon ' + G.cm(q.l.OB, 1) + ' donne B et D.'));
        if (n === 2) l.push(G.etapeMilieu(P, 'A', 'C', 'I'), G.etapePerpendiculaire(P, 'A', 'I', 'B'), poserSur('B'), poserSur('D'));
        if (n === 3) l.push(ligne('B', 'O', [], 'On trace la droite (BO).'), cercle('B', ['D'], 'O est le milieu de [BD] : le cercle de centre O passant par B donne D.'), G.etapePerpendiculaire(P, 'B', 'O', 'A'), { texte: 'On place A et C sur cette droite, à des distances différentes de O.', objets: [G.point(P.A, 'A'), G.point(P.C, 'C')] });
        if (n === 4) l.push(ligne('A', 'O', ['C'], 'On trace la droite (AO) et on y place C, à une autre distance de O.'), G.etapePerpendiculaire(P, 'A', 'O', 'B'), cercle('B', ['B', 'D'], 'O est le milieu de [BD] : un cercle de centre O donne B et D.'));
        if (n === 5) l.push({ texte: 'On trace une droite passant par O, puis A et C à la même distance de O.', instruments: { regle: G.regle(P.A, P.C) }, objets: [G.droite(P.A, P.C, 'regle'), G.point(P.A, 'A'), G.point(P.C, 'C')] }, G.etapePerpendiculaire(P, 'A', 'O', 'B'), { texte: 'On place B et D sur cette droite, à des distances différentes de O.', objets: [G.point(P.B, 'B'), G.point(P.D, 'D')] });
        return l.concat(G.etapeContour(P, 'On trace ABCD.'));
      },
      explication: function (q) { const c = CAS[q.rang - 1]; return 'L’axe (' + c.axe + ') est perpendiculaire à [' + travers(c) + '] et passe par son milieu ' + c.centre + '.'; },
      consigne: function (q) {
        const c = CAS[q.rang - 1], axe = 'd’axe de symétrie la droite (' + c.axe + ')';
        const t = q.rang === 1 ? 'Termine la construction pour que ABCD soit un cerf-volant ' + axe + '. O est le point d’intersection des diagonales et OB = ' + G.cm(q.l.OB, 1) + '.'
          : q.rang === 2 ? 'Termine la construction pour que ABCD soit un cerf-volant ' + axe + '. I est le point d’intersection des diagonales, IB = ' + G.cm(q.l.IB, 1) + ' et ID = ' + G.cm(q.l.ID, 1) + '.'
          : (q.rang === 5 ? 'Construis' : 'Termine la construction d’') + (q.rang === 5 ? ' un' : 'un') + ' cerf-volant ABCD ' + axe + '. O est le point d’intersection des diagonales.' + LOSANGE;
        return [t, G.dansLaFeuille(q)];
      },
      aide: function (zone) {
        G.dessiner(G.feuille(zone, [0, 0, 360, 180], 'Croquis d’un cerf-volant EFGH d’axe (FH) : (FH) coupe [EG] en son milieu, à angle droit', 'schema'), { croquis: true, points: { E: [130, 30], F: [60, 90], G: [130, 150], H: [300, 90], O: [130, 90] }, polygones: ['EFGH'], segments: ['EO', 'OG', 'FH'], marques: { EO: 1, OG: 1 }, droits: ['EOH'], lettres: { O: [-16, -16] } });
        G.liseAide(zone, 'Ici, l’axe de symétrie du cerf-volant EFGH est la droite (FH).', ['L’axe est perpendiculaire à l’autre diagonale, [EG].', 'L’axe coupe [EG] en son milieu : OE = OG.', 'Sur l’axe, OF et OH n’ont pas la même longueur : sinon, EFGH serait un losange.', 'Lis bien, dans la consigne, quelle diagonale est l’axe de symétrie.']);
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/6G3deplacer.js
