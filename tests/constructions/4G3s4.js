/*
 * tests/constructions/4G3s4.js — cas de test : tangentes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const cas = require('./4G3-cas.js');
const tout = cas.tout({
  placer: (q, m, { geo }) => {
    const B = q.n.B, p = m.but[B];
    return [[{ [B]: geo.polaire(p, 2, 10) }, 'juste'], [{ [B]: geo.symetrique(p, q.O, q.A) }, 'juste'], [{ [B]: geo.polaire(q.O, q.r, geo.cap(q.O, p) + 15) }, 'faux'], [{ [B]: q.depart }, 'faux']];
  },
  tourner: () => [[{ a: 89 }, 'faux'], [{ a: 120 }, 'faux']]
});
module.exports = {
  reponse: tout.reponse,
  cas: (q, juste, outils) => {
    const l = tout.cas(q, juste, outils), { geo, avec, exo } = outils;
    if (q.genre === 'tourner') l.push([Object.assign({}, juste, { gestes: 9 }), 'juste']);
    if (q.genre === 'tangente' && exo.messages.perp) l.push([avec(juste, {}, [{ type: 'droite', a: q.A, b: q.O }]), 'perp'], [avec(juste, {}, [{ type: 'droite', a: geo.polaire(q.A, 20, q.cap), b: geo.polaire(geo.polaire(q.A, 20, q.cap), 100, q.cap + 90) }]), 'point']);
    if (q.genre !== 'point') return l;
    return l.map(c => [c[0], { centre: 'phraseSeule', rayon: 'phraseSeule', vide: c[0].objets && !c[0].objets.length ? 'cercle' : 'vide' }[c[1]] || c[1]])
      .concat([[Object.assign(avec(juste, {}, []), { texte: '' }), 'vide'], [Object.assign(avec(juste, {}, [{ type: 'arc', centre: q.A, rayon: 60, depart: 0, balayage: 360 }]), { texte: 'hauteur' }), 'deux']]);
  }
};
