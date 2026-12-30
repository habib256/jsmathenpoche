/*
 * tests/constructions/4G6s3ex7.js — utilisations des points remarquables : autre point, point à l’œil
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => cas(q, juste, { MEP, exo }).sort((a, b) => (a[1] === 'deforme') - (b[1] === 'deforme')) // les réponses à l’œil en dernier : l’outil « Point » n’est pas proposé
};
function cas(q, juste, { MEP, exo }) {
    const c = o => ({ figure: MEP.ecrireConstruction(o) });
    const n = q.numero, g = MEP.figureDe(exo.depart(q), juste.figure);
    const oeil = k => { const p = g.point(k); return ['point', Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
    if (n === 1) return [[c({ d0: ['droite', 'R', 'S'], d1: ['perpendiculaire', 'd0', 'H'], d2: ['droite', 'R', 'H'], d3: ['perpendiculaire', 'd2', 'S'], T: ['intersection', 'd1', 'd3'] }), 'juste'], [c({ T: oeil('T') }), 'deforme'], [c({ d0: ['droite', 'R', 'S'], d1: ['perpendiculaire', 'd0', 'R'], d2: ['droite', 'S', 'H'], T: ['intersection', 'd1', 'd2'] }), 'faux'], [c({ d1: ['droite', 'R', 'H'] }), 'absent']];
    if (n === 2) return [[c({ d1: ['perpendiculaire', 'rs', 'I'], p1: ['intersection', 'd1', 'rs'], c1: ['cercle', 'I', 'p1'], d2: ['droite', 'R', 'I'], d3: ['perpendiculaire', 'd2', 'p1'], p2: ['intersection', 'd3', 'c1', 2], d4: ['droite', 'S', 'I'], d5: ['perpendiculaire', 'd4', 'p1'], p3: ['intersection', 'd5', 'c1', 1], d6: ['droite', 'R', 'p2'], d7: ['droite', 'S', 'p3'], T: ['intersection', 'd6', 'd7'] }), 'juste'], [c({ T: oeil('T') }), 'deforme'], [c({ T: ['milieu', 'R', 'S'] }), 'faux'], [c({ d1: ['perpendiculaire', 'rs', 'I'] }), 'absent']];
    if (n === 3) return [[c({ H: oeil('H') }), 'deforme'], [c({ d1: ['perpendiculaire', 'tk', 'L'], d2: ['perpendiculaire', 'tl', 'K'], H: ['intersection', 'd1', 'd2'] }), 'faux'], [c({ d1: ['perpendiculaire', 'tk', 'K'] }), 'absent']];
    if (n === 4) return [[c({ T: oeil('T') }), 'deforme'], [c({ p1: ['milieu', 'R', 'S'], d1: ['droite', 'G', 'p1'], c1: ['cercle', 'G', 'p1'], T: ['intersection', 'd1', 'c1', 2] }), 'faux'], [c({ d1: ['droite', 'R', 'G'] }), 'absent']];
    return [[c({ p1: oeil('p3'), d: ['droite', 'M', 'p1'] }), 'deforme'], [c({ d: ['droite', 'A', 'M'] }), 'faux'], [c({ d1: ['droite', 'A', 'M'] }), 'absent']];
}
