/*
 * 2G3s2ex9.js — « Milieu (découverte) »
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
    const V = MEP.vecteurs2G3;
    const PTS = V.milieu({ l: ['A', 'M', 'B'] }), ABM = ['A', 'B', 'M'];
    const figure = function (fleches) { // on déplace A et B, M suit
      return { objets: Object.assign({ A: ['point', 170, 270], B: ['point', 500, 150], M: ['milieu', 'A', 'B'], s: ['segment', 'A', 'B'], c: ['codage', 'A', 'M', 2], d: ['codage', 'M', 'B', 2] }, fleches ? { u: ['vecteur', 'A', 'M', { style: '1' }], v: ['vecteur', 'M', 'B', { style: '2' }] } : {}), mobiles: ['A', 'B'], titre: 'Points A, M et B' };
    };
    const egaux = function () { // deux flèches égales, sans dire que M est le milieu
      return { objets: { A: ['point', 170, 270], M: ['point', 335, 210], B: ['image', 'M', 'translation', 'A', 'M'], u: ['vecteur', 'A', 'M', { style: '1' }], v: ['vecteur', 'M', 'B', { style: '2' }] }, mobiles: ['A', 'M'], garder: ['B'], titre: 'Vecteurs AM et MB' };
    };
    const observer = function (f) { return function (zone) { MEP.creerFigure(zone, f); }; };
    const EFG = { E: [60, 30], G: [210, 60], F: [360, 90], H: [420, 100], J: [540, 65], I: [660, 30] };
    return V.exercice({
      id: '2G3s2ex9',
      titre: 'Milieu (découverte)',
      questions: 5,
      modules: V.MODULES.concat('figure-dynamique'),
      toujoursExpliquer: true, // l'original montre le bilan aussi après une réponse juste
      tirer: function (numero) { return { l: ABM, numero: numero }; },
      page: function (q) {
        const P = { E: [0, 0], G: [7, 2], F: [14, 4], H: [50, 3], J: [53, 14], I: [56, 25] }, premiere = V.egal(P, 'v', 'w', ['EG', 'GF']), juger = premiere.juger;
        premiere.juger = function (v) { return /[HIJ]/.test(v.join('')) ? 'autres' : juger(v); };
        return [null, {
          texte: ['M est le milieu du segment [AB]. Déplace les points A et B, puis conjecture une égalité entre deux vecteurs :', '$vec({v}) = vec({w})$'],
          items: [V.egal(PTS, 'v', 'w', ['AM', 'MB'])], fig: observer(figure(false)),
          exp: ['Il semble que $vec(AM) = vec(MB)$, quelle que soit la place de A et de B. On va le démontrer.']
        }, {
          texte: ['Complète la démonstration. Si M est le milieu du segment [AB], alors :', 'La direction (AM) est aussi la direction (M{a}), car les points A, M et B sont alignés.', 'Le déplacement de A vers M se fait dans le même sens que celui de M vers {b}, car M est entre A et B.', 'Enfin AM = M{c}, car le milieu d’un segment est à égale distance de ses extrémités.', 'Ainsi, la translation de vecteur $vec(AM)$ est aussi la translation de vecteur $vec({v})$.'],
          items: [V.points(ABM, ['a'], ['B'], [['A']]), V.points(ABM, ['b'], ['B']), V.points(ABM, ['c'], ['B'], [['A']]), V.vec(PTS, 'v', 'MB', 'AM')],
          exp: ['Même direction, même sens, même longueur : tu peux conclure. Si M est le milieu de [AB], alors $vec(AM) = vec(MB)$.']
        }, {
          texte: ['On a représenté deux vecteurs égaux ; l’origine de l’un est l’extrémité de l’autre. Déplace A et M pour changer le sens, la direction ou la longueur, puis complète la conjecture :', 'M semble être le {m} du segment [AB].'],
          items: [V.mot('m', ['milieu'], [], 'sommet')], fig: observer(egaux()),
          exp: ['M reste au milieu du segment [AB]. On va le démontrer.']
        }, {
          texte: ['Complète la démonstration :', 'Les vecteurs $vec(AM)$ et $vec(MB)$ sont égaux, donc les longueurs AM et MB sont {a}.', 'D’autre part, les droites (AM) et (MB) sont {b} ; puisqu’elles ont un point en commun, elles sont {c}.', 'On en déduit que les points A, M et B sont {d}.', 'Ainsi, M est le {m} du segment [AB].'],
          items: [V.mot('a', ['égales'], ['égale', 'égaux', 'égal']), V.mot('b', ['parallèles'], ['parallèle'], 'perpendiculaires'), V.mot('c', ['confondues'], ['confondue', 'confondus'], 'perpendiculaires'), V.mot('d', ['alignés'], ['aligné', 'alignées'], 'égaux'), V.mot('m', ['milieu'], ['milieux'], 'sommet')],
          exp: ['Tu peux conclure : si $vec(AM) = vec(MB)$, alors M est le milieu de [AB].']
        }, {
          texte: ['Bilan. Si G est le milieu de [EF], alors $vec({v}) = vec({w})$.', 'Réciproquement, si $vec(HJ) = vec(JI)$, alors {j} est le milieu de {s}.'],
          items: [premiere, V.points(Object.keys(EFG), ['j'], ['J']), V.segment('s', 'HI', Object.keys(EFG))], touches: Object.keys(EFG).sort(),
          fig: { P: EFG, taille: [740, 130], traits: ['EG', 'GF'], codes: { EG: 2, GF: 2 }, fleches: ['HJ', 'JI'], teintes: [0, 1], titre: 'G milieu de [EF] ; vecteurs HJ et JI' },
          exp: ['Dire que G est le milieu de [EF], c’est dire que $vec(EG) = vec(GF)$. Dire que $vec(HJ) = vec(JI)$, c’est dire que J est le milieu de [HI].']
        }][q.numero];
      },
      remarques: { facile: 'Oui, mais ce serait trop facile ! Utilise l’autre extrémité !', autres: 'Dans la première égalité, utilise les points E, F et G !' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [60, 80], K: [195, 55], S: [330, 30] }, taille: [390, 110], fleches: ['RK', 'KS'], teintes: [0, 1], titre: 'K entre R et S, vecteurs RK et KS' });
        V.puces(zone, ['Deux vecteurs égaux ont la même direction, le même sens et la même longueur. Compare les déplacements de R vers K et de K vers S.', 'Même direction : les droites sont parallèles, ou bien c’est la même droite (on dit que deux droites sont confondues).', 'Le milieu d’un segment est sur ce segment, à égale distance de ses deux extrémités.', 'Un segment se note entre crochets : [RS].']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
