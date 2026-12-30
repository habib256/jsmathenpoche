/*
 * 2G4s4ex1.js — « Découverte »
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
      id: '2G4s4ex1',
      titre: 'Découverte',
      questions: 5,
      essais: 2,
      modules: ['figure-dynamique'],
      remarques: { vide: 'Il faut répondre à la question !', incomplet: 'Il faut répondre à la question !', facile: 'C’est vrai, mais utilise les points A et B !' },
      preparer: function (alea) { const x = alea.entier(2, 3); return { A: [x, C.tirerSauf(alea, 2, 4, [x])] }; },
      tirer: function (numero, alea, partie) { return { numero: numero, A: partie.serie.A }; },
      page: function (q) {
        const k = q.numero, A = q.A, B = [A[0] + 4, A[1] + 3], P = { A: A, B: B, H: [B[0], A[1]] }, r = C.repere([-1, 9], [-1, 8]);
        const guides = [['pointilles', A[0], A[1]], ['pointilles', B[0], B[1]]], valeurs = [['pointilles', A[0], A[1], { valeurs: true }], ['pointilles', B[0], B[1], { valeurs: true }]];
        const base = D.segments(['AH', 'BH'], P, 'tirets').concat(D.segments(['AB'], P), D.croix(P)), fig = D.dans(r, guides.concat(base)), apres = D.dans(r, valeurs.concat(base));
        if (k === 1) return { texte: ['Le repère est orthonormé. Le point H est l’intersection de la parallèle à l’axe des abscisses passant par A avec la parallèle à l’axe des ordonnées passant par B.', 'Complète : le point H a même abscisse que le point {m} et même ordonnée que le point {n}.'],
          touches: ['A', 'B', 'H'], items: [MEP.vecteurs2G3.points(['A', 'B', 'H'], ['m', 'n'], ['B', 'A'], [['H', 'A'], ['B', 'H'], ['H', 'H']])], fig: fig, apres: fig, exp: ['H et B sont sur la même parallèle à l’axe des ordonnées : ils ont la même abscisse. H et A sont sur la même parallèle à l’axe des abscisses : ils ont la même ordonnée.'] };
        if (k === 2) return { texte: ['Le point H a même abscisse que le point B et même ordonnée que le point A, donc :', '[[$AH = {a}−{b} = {c}$]]', '[[$BH = {d}−{e} = {f}$]]'],
          items: [C.nombres({ a: B[0], b: A[0], c: 4, d: B[1], e: A[1], f: 3 })], fig: fig, apres: apres, exp: ['On remarque ici que $AH = x_B−x_A = ' + B[0] + '−' + A[0] + ' = 4$ et que $BH = y_B−y_A = ' + B[1] + '−' + A[1] + ' = 3$.'] };
        if (k === 3) return { texte: ['On a $AH = 4$ et $BH = 3$. Le triangle ABH est rectangle en H. D’après le théorème de Pythagore :', '[[$AB² = {a}²+{b}²$]]', '[[$AB² = {c}²+{d}²$]]', '[[$AB² = {e}$]]', '[[$AB = {f}$]]'],
          items: [D.groupes([{ champs: ['a', 'b'], ok: D.croise(['AH', 'HA'], ['BH', 'HB']), max: 2 }], { touches: ['A', 'B', 'H'], majuscules: true, etiquette: 'Longueur, deux points' }), D.groupes([D.paire(['c', 'd'], '4', '3'), D.nombre('e', 25), D.nombre('f', 5)])],
          fig: fig, apres: fig, exp: ['L’hypoténuse est [AB] : $AB² = AH²+BH² = 4²+3² = 16+9 = 25$, donc $AB = 5$.'] };
        if (k === 4) {
          const u = 36, px = function (p) { return [72 + u * p[0], 360 - u * p[1]]; }, x = function (g, n) { return Math.round((g.point(n)[0] - 72) / u); }, y = function (g, n) { return Math.round((360 - g.point(n)[1]) / u); };
          const figure = function (zone) {
            MEP.creerFigure(zone, {
              titre: 'Repère orthonormé avec deux points A et B à déplacer', pas: u, mobiles: ['A', 'B'],
              objets: { A: ['point'].concat(px(A)), B: ['point'].concat(px(B)), s: ['segment', 'A', 'B'] },
              mesures: ['A', 'B'].reduce(function (l, n) { return l.concat({ nom: 'abscisse de ' + n, valeur: function (g) { return x(g, n); } }, { nom: 'ordonnée de ' + n, valeur: function (g) { return y(g, n); } }); }, []).concat([
                { nom: 'AB²', valeur: function (g) { return Math.round(Math.pow(g.distance('A', 'B') / u, 2)); } }, { nom: 'résultat du calcul', valeur: function (g) { return Math.pow(x(g, 'B') - x(g, 'A'), 2) + Math.pow(y(g, 'B') - y(g, 'A'), 2); } }]),
              dessin: function (g, svg) { D.grille(svg, u, [72, 360]); }
            });
          };
          return { texte: ['Déplace A ou B et observe la valeur de $AB²$. Compare cette valeur avec le résultat de ce calcul : [[$(x_B−x_A)²+(y_B−y_A)²$]].', 'Vrai ou faux ? Si [[A($x_A$ ; $y_A$)]] et [[B($x_B$ ; $y_B$)]], alors [[$AB² = (x_B−x_A)²+(y_B−y_A)²$]].'],
            items: [C.choix('reponse', 'vrai', [['vrai', 'Vrai'], ['faux', 'Faux']], { colonnes: 2 })], fig: figure, exp: ['Les deux valeurs sont toujours égales : le triangle ABH est rectangle en H, avec $AH² = (x_B−x_A)²$ et $BH² = (y_B−y_A)²$, quelles que soient les positions de A et de B.'] };
        }
        const E = { E: [2, 1], F: [6, 4] }, s = function (l, o) { return { champs: l, ok: [['E', 'F'], ['F', 'E']], max: 1 }; };
        const dessin = D.dans({ x: { min: -1, max: 8, pas: 1, ecrire: false, nom: 'x' }, y: { min: -1, max: 5, pas: 1, ecrire: false, nom: 'y' }, norme: true, quadrillage: false, origine: 'O' },
          [['pointilles', 2, 1], ['pointilles', 6, 4]].concat(D.segments(['EF'], E), D.croix(E), [['texte', 2, -.5, 'x_E'], ['texte', 6, -.5, 'x_F'], ['texte', -.5, 1, 'y_E'], ['texte', -.5, 4, 'y_F']]));
        return { consigne: function (champ) { return C.ps(['On a [[E($x_E$ ; $y_E$)]] et [[F($x_F$ ; $y_F$)]]. Complète avec les noms des points :']).concat(D.indices('EF² = ({xa}−{xb})²+({yc}−{yd})²', champ), C.ps(['donc $EF = √(S+T)$, avec :']), D.indices('S = ({xe}−{xf})²', champ), D.indices('T = ({yg}−{yh})²', champ)); },
          items: [D.groupes([['a', 'b'], ['c', 'd'], ['e', 'f'], ['g', 'h']].map(function (l) { return s(l); }), { touches: ['E', 'F'], majuscules: true, etiquette: 'Point' })], fig: dessin, apres: dessin,
          exp: ['$EF² = (x_F−x_E)²+(y_F−y_E)²$, donc $EF = √((x_F−x_E)²+(y_F−y_E)²)$. Comme un nombre et son opposé ont le même carré, on peut aussi écrire $(x_E−x_F)²$ et $(y_E−y_F)²$.'] };
      },
      aide: function (zone) { D.aideDistance(zone, ['Le point T a la même abscisse que L et la même ordonnée que K : $KT = 1−(−2) = 3$ et $TL = 3−(−1) = 4$.']); }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G4s1coordonnees', 'exercices/communs/2G4s4distances'].reduce(function (p, f) { return p.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
