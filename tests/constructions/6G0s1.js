/*
 * tests/constructions/6G0s1.js — cas de test des six exercices de prise en main
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const nom = exo => ['crayon', 'regle', 'equerre', 'rapporteur', 'requerre', 'compas'][exo.id.slice(-1) - 1];
const BASE = { x: 40, y: 60, rotation: 0, ecart: 60, glisse: 0 };

module.exports = {
  // État de la feuille avant le premier geste.
  depart: (q, o) => ({ instruments: { [nom(o.exo)]: Object.assign({}, BASE, q.pose, { visible: q.etape === 2 }) } }),
  cas: (q, juste, o) => {
    const n = nom(o.exo), e = juste.instruments[n], change = (v, objets) => o.avec(juste, { [n]: v }, objets), cache = change({ visible: false }, []);
    if (q.etape === 1) return [[change({ x: 300 }), 'juste'], [cache, 'cache']];
    if (q.etape === 2) return [[change({ x: 300 }), 'juste'], [change({ visible: true }), 'montre']];
    const l = [[change({ x: e.x + 1 }), 'juste'], [cache, 'cache']];
    if (q.etape === 5 && n === 'crayon') return [
      [change({ x: 300 }), 'juste'], [change({}, [{ type: 'segment', a: q.B, b: [q.A[0] + 2, q.A[1]] }]), 'juste'], [cache, 'cache'], [change({}, []), 'rien'],
      [change({}, [{ type: 'segment', a: q.A, b: [q.B[0] + 6, q.B[1]] }]), 'trait'], [change({}, [{ type: 'segment', a: q.A, b: o.geo.milieu(q.A, q.B) }]), 'trait'],
      [change({}, juste.objets.concat({ type: 'segment', a: q.A, b: [q.A[0], q.A[1] + 50] })), 'trop']];
    if (q.etape === 5 && n === 'compas') {
      const R = o.geo.distance(q.O, q.A), cap = o.geo.cap(q.O, q.A), arc = v => change({}, [Object.assign({ type: 'arc', centre: q.O, rayon: R, depart: cap - 30, balayage: 60 }, v)]);
      return [[arc({ balayage: 360 }), 'juste'], [arc({ rayon: R + 1 }), 'juste'], [cache, 'cache'], [change({}, []), 'rien'],
        [arc({ centre: [q.O[0], q.O[1] + 6] }), 'centre'], [arc({ rayon: R + 6 }), 'rayon'], [arc({ depart: cap + 40 }), 'court']];
    }
    if (q.etape === 5 && n === 'requerre') return [[change({ glisse: e.glisse + 1 }), 'juste'], [cache, 'cache'], [change({ glisse: e.glisse + 6 }), 'droite']];
    if (n === 'crayon' && q.etape === 4) l.push([change({ x: e.x + 6 }), 'pointe']);
    else if (q.etape < 5) {
      l.push([change({ x: e.x + 6 }), 'place']);
      if (n !== 'crayon') l.push([change({ rotation: e.rotation + 5 }), 'tourne']);
    } else { // règle, équerre, rapporteur : [mal posé, mal tourné]
      const codes = { regle: ['zero', 'aligne'], equerre: ['sommet', 'cotes'], rapporteur: ['centre', 'zero'] }[n];
      l.push([change({ x: e.x + 6, y: e.y + 6 }), codes[0]], [change({ rotation: e.rotation + 5 }), codes[1]]);
      if (n === 'rapporteur') l.push([change({ rotation: e.rotation + 180 }), 'dehors']);
    }
    return l;
  }
};
