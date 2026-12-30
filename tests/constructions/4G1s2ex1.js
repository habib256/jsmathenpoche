/*
 * tests/constructions/4G1s2ex1.js — cas de test : découverte du cercle circonscrit au triangle rectangle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  reponse: (plan, q) => q.numero < 5 ? plan : { texte: plan.gestes ? { m1: 'rectangle', m2: 'rectangle' } : { m1: '', m2: '' }, plan },
  cas: (q, juste, { geo, avec }) => {
    const I = [360, 210], rond = (c, r, b) => avec(juste, {}, [{ type: 'arc', centre: c, rayon: r, depart: 10, balayage: b || 360 }]);
    if (q.numero === 5) { const t = (m1, m2) => ({ texte: { m1, m2 }, plan: avec(juste.plan, {}, []) }); return [[t('rectangle', 'rectangle'), 'juste'], [t('isocele', 'rectangle'), 'une'], [t('rectangle', 'quelconque'), 'une'], [t('equilateral', 'isocele'), 'deux'], [t('rectangle', ''), 'reste']]; }
    if (q.numero === 4) return [[rond(I, 152), 'juste'], [rond(I, 150, 250), 'incomplet'], [rond(I, 130), 'rayon'], [rond([370, 210], 150), 'centre']];
    const nom = 'CDE'[q.numero - 1], un = p => avec(juste, {}, [{ type: 'point', p, nom }]), p = q.points[q.numero - 1], c = geo.cap(I, p);
    const l = [[un(geo.polaire(I, 154, c)), 'juste'], [un(geo.polaire(I, 190, c)), 'petit'], [un(geo.polaire(I, 110, c)), 'grand'], [un([220, 200]), 'proche']];
    if (q.numero > 1) l.push([un(geo.polaire(q.points[0], 20, 0)), 'proche']);
    return l;
  }
};
