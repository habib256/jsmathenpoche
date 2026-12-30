/*
 * 2G3s5ex4.js — « Milieu »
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
    const V = MEP.vecteurs2G3, W = MEP.preuves2G3;
    const AIB = { A: [0, 0], I: [7, 2], B: [14, 4] }, MN = { M: [3, 11], N: [11, -7] }, SANS_I = Object.assign({ A: [0, 0], B: [14, 4] }, MN), TOUS = Object.assign({}, AIB, MN);
    const P = { A: [180, 150], B: [560, 60], I: [370, 105], M: [290, 30], N: [450, 180] }, choisir = function (l) { return l.split('').reduce(function (o, n) { o[n] = P[n]; return o; }, {}); };
    const segment = { P: choisir('AIB'), traits: ['AB'], codes: { AI: 2, IB: 2 }, titre: 'I milieu du segment [AB]' };
    const nuls = ['AA', 'BB', 'MM', 'NN', '0'].map(function (x) { return [x]; });
    // Sommes nulles, donc égalités vraies, mais M n'est pas remplacé par I.
    const OPPOSES = [['AI', 'BI'], ['BI', 'AI']].concat(['AI', 'IA', 'BI', 'IB', 'AB', 'BA', 'AM', 'MA', 'BM', 'MB', 'IM', 'MI'].map(function (s) { return [s, s[1] + s[0]]; }));
    return W.exercice({
      id: '2G3s5ex4',
      titre: 'Milieu',
      questions: 5,
      toujoursExpliquer: true,
      tirer: function (numero) { return { numero: numero, l: ['A', 'B', 'I', 'M', 'N'] }; },
      page: function (q) {
        return [null, {
          texte: ['A et B sont deux points distincts et I est le milieu de [AB]. Complète les égalités de vecteurs suivantes :', '$vec(AI) = vec({a})$', '$vec(IA)+vec(IB) = vec({b})$', '$2 vec(BI) = vec({c})$'],
          items: [V.vec(AIB, 'a', 'IB', 'AI'), V.vec(AIB, 'b', '0'), V.vec(AIB, 'c', 'BA')], zero: true, touches: ['A', 'B', 'I'], fig: segment,
          exp: ['I est le milieu de [AB], donc $vec(AI) = vec(IB)$.', '$vec(IA)$ et $vec(IB)$ sont opposés : leur somme est $vec(0)$.', 'De B à A, on fait deux fois le chemin de B à I : $2 vec(BI) = vec(BA)$.']
        }, {
          texte: ['M est un point quelconque. On note N le point tel que : $vec(MN) = vec(MA)+vec(MB)$.', 'La relation de Chasles donne aussi $vec(MN) = vec(MA)+vec(AN)$, donc on déduit que : $vec(MB) = vec({a})$', 'et donc que MBNA est un {m}.'],
          items: [V.vec(SANS_I, 'a', 'AN', 'MB'), W.mot('m', 'parallélogramme', 'rectangle')], touches: ['A', 'B', 'M', 'N'], fig: { P: choisir('ABMN'), fleches: ['MA', 'MB', 'MN'], teintes: [0, 0, 1], titre: 'Vecteurs MA, MB et MN' }, apres: { P: choisir('ABMN'), tour: 'MBNA', fleches: ['MB', 'AN'], teintes: [0, 0], titre: 'Parallélogramme MBNA' },
          exp: ['$vec(MA)+vec(MB) = vec(MA)+vec(AN)$, donc $vec(MB) = vec(AN)$ : MBNA est un parallélogramme (il peut être aplati si M est sur la droite (AB)).']
        }, {
          texte: ['MANB est donc un parallélogramme et le milieu I de la diagonale [MN] est aussi celui de la diagonale [AB].', 'On déduit que : $2 vec(MI) = vec({a})$', 'et que $vec(MA)+vec(MB) = vec(MN) = 2 vec({b})$.'],
          items: [V.vec(TOUS, 'a', 'MN'), V.vec(TOUS, 'b', 'MI')], fig: { P: P, tour: 'MANB', tirets: ['MN', 'AB'], titre: 'Parallélogramme MANB de centre I' },
          exp: ['I est le milieu de [MN], donc $2 vec(MI) = vec(MN)$. Ainsi $vec(MA)+vec(MB) = 2 vec(MI)$.']
        }, {
          texte: ['Tu as prouvé que pour tout point M du plan, si on note I le milieu de [AB], alors $vec(MA)+vec(MB) = 2 vec(MI)$.', 'Réciproquement, si I est un point tel que pour tout point M on a $vec(MA)+vec(MB) = 2 vec(MI)$, alors en particulier pour le point I, on a :', '$vec({a})+vec({b}) = 2 vec({c})$', '$= vec({d})$'],
          items: [W.parmi('vec', ['a', 'b'], [['IA', 'IB'], ['IB', 'IA']], [['IA', 'BI'], ['MA', 'MB'], ['IA', 'II']], { remplacer: OPPOSES }), W.parmi('vec', ['c'], [['II']].concat(nuls), [['MI'], ['IA']]), V.vec(TOUS, 'd', '0')], zero: true, touches: ['A', 'B', 'I', 'M'],
          exp: ['On remplace M par I dans l’égalité : $vec(IA)+vec(IB) = 2 vec(II)$. Or $vec(II) = vec(0)$, donc $vec(IA)+vec(IB) = vec(0)$.']
        }, {
          texte: ['Autrement dit, si I est un point tel que pour tout point M on a $vec(MA)+vec(MB) = 2 vec(MI)$,', 'alors en particulier pour le point I, on a : $vec(IA)+vec(IB) = vec(0)$.', 'Donc I est le {m} du segment [AB].'],
          items: [W.mot('m', 'milieu', 'sommet')], apres: segment,
          exp: ['$vec(IA)+vec(IB) = vec(0)$ donne $vec(AI) = vec(IB)$ : I est le milieu de [AB].', 'Bilan : I est le milieu de [AB] revient à dire que pour tout point M, $vec(MA)+vec(MB) = 2 vec(MI)$.']
        }][q.numero];
      },
      remarques: { vide: 'Il faut compléter l’égalité !', facile: 'Oui, mais ce serait trop facile ! Trouve un autre vecteur !', remplacer: 'Cette égalité est vraie, mais il faut remplacer M par I dans l’égalité de l’énoncé !' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [60, 80], K: [195, 55], S: [330, 30] }, taille: [390, 110], traits: ['RS'], fleches: ['RK', 'KS'], teintes: [0, 1], titre: 'K milieu du segment [RS]' });
        V.puces(zone, ['Si K est le milieu de [RS], les déplacements de R vers K et de K vers S sont les mêmes. Le vecteur $vec(RS)$ vaut deux fois $vec(RK)$.', 'Deux vecteurs opposés ont une somme nulle : $vec(KR)+vec(RK) = vec(0)$. Le vecteur nul s’écrit $vec(0)$.', 'Relation de Chasles : $vec(RS)+vec(ST) = vec(RT)$.', 'Si $vec(RS) = vec(UT)$, alors RSTU est un parallélogramme : ses diagonales se coupent en leur milieu.', 'Quand une égalité est vraie pour tout point M, on peut y remplacer M par n’importe quel point.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4preuves'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
