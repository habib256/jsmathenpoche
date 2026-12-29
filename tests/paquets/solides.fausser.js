/*
 * tests/paquets/solides.fausser.js — réponses fausses des solides (lues par tests/commun.js)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  'solides:tourner': (d, q, r, { MEP }) => {
    const nom = d.nom || 'solide';
    if (!d.choisir || !r[nom]) return { [nom]: [] };
    const s = typeof d.solide === 'function' ? d.solide(q) : d.solide, solide = Array.isArray(s) ? MEP.solide(s[0], s[1]) : s, justes = r[nom].split(' ');
    const tous = (d.choisir === 'sommets' ? solide.noms : d.choisir === 'aretes' ? solide.nomsAretes : d.choisir === 'faces' ? solide.nomsFaces : Object.keys(d.points)).filter(n => !d.parmi || d.parmi.includes(n)), autres = tous.filter(n => !justes.includes(n));
    const ecrire = l => (d.ordre ? l : l.slice().sort()).join(' ');
    return { [nom]: autres.slice(0, 2).map(a => ecrire(justes.slice(0, -1).concat(a))) };
  },
  'solides:patron': (d, q, r) => { const o = {}; (Array.isArray(d.reglages) ? d.reglages : Object.keys(d.reglages)).forEach(n => { const v = Number(r[n]), pas = (d.reglages[n] || {}).pas || (n === 'longueur' ? .1 : n === 'angle' ? 5 : 1); o[n] = [String(Number((v + 5 * pas).toFixed(4)))]; }); return o; },
  'solides:globe': (d, q, r) => { const [a, b] = r[d.nom || 'globe'].split(';').map(Number), pas = d.pas || { longitude: 10, latitude: 15 }; return { [d.nom || 'globe']: [(a > 0 ? a - pas.latitude : a + pas.latitude) + ';' + b, a + ';' + (b > 0 ? b - pas.longitude : b + pas.longitude)] }; },
  'solides:perspective': (d, q, r, { MEP }) => { const nom = d.nom || 'traits', l = MEP.lireTraits(r[nom]), t = l[0]; return { [nom]: [MEP.ecrireTraits([[t[0] === 'p' ? 'c' : 'p', t[1], t[2]]].concat(l.slice(1))), MEP.ecrireTraits(l.slice(1).concat([[t[0], t[1], [t[2][0], t[2][1] ? t[2][1] - 1 : 1]]]))] }; }
};
