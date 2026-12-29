/*
 * tests/paquets/zones.fausser.js — réponses fausses fabriquées pour les zones à toucher
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une seule zone : les voisines. Plusieurs : une en moins, une en trop. Rien pour ce qui n'est pas noté.
'use strict';
const val = (v, q) => typeof v === 'function' ? v(q) : v;
const autres = (ids, juste, seule) => {
  const l = juste ? juste.split(' ') : [], reste = ids.filter(i => !l.includes(i)), ordre = t => ids.filter(i => t.includes(i)).join(' ');
  return (seule ? reste.slice(0, 2) : [reste.length && l.length ? ordre(l.slice(1).concat(reste[0])) : '', reste.length ? ordre(l.concat(reste[0])) : '', ordre(l.slice(1))]).filter(t => t && t !== juste);
};
const seule = d => d.nombre === undefined || d.nombre === 1;
const mots = ids => (d, q, juste, { MEP }) => {
  if (d.note === false) return {};
  const nom = d.nom || 'zones';
  return { [nom]: autres(ids(d, q, MEP), juste[nom] || (typeof juste === 'string' ? juste : ''), ids !== barres && seule(d)) };
};
const barres = (d, q, MEP) => MEP.facteursABarrer(val(d.produit, q)).map(e => e.id);
module.exports = {
  zones: (d, q, juste) => {
    const nom = d.nom || 'zones', bonne = typeof juste === 'string' ? juste : juste[nom], ids = val(d.zones, q).map(z => z.id);
    if (!d.couleurs) return { [nom]: autres(ids, bonne, seule(d)) };
    const l = bonne.split(' '), c = d.couleurs.map((x, i) => Array.isArray(x) ? x[0] : String(i + 1)), p = l[0].split(':'); // une zone d'une autre couleur
    return { [nom]: [[p[0] + ':' + c.find(x => x !== p[1])].concat(l.slice(1)).filter((m, i) => d.nombre !== 1 || !i || m.split(':')[1] !== c.find(x => x !== p[1])).join(' ')] };
  },
  'zones:regions': (d, q, juste, { MEP }) => ({ [d.nom || 'regions']: autres(MEP.regions(d).map(r => r.id), typeof juste === 'string' ? juste : juste[d.nom || 'regions'], d.nombre === 1) }),
  'zones:expression': mots((d, q, MEP) => MEP.elementsExpression(val(d.texte, q), d.toucher).map(e => e.id)),
  'zones:barrer': mots(barres),
  'zones:liste': () => ({}),
  'zones:tableau': mots((d, q) => {
    const t = d.toucher || 'colonnes', l = val(d.lignes, q), r = [];
    if (d.seulement) return d.seulement;
    l.forEach((x, i) => x.forEach((y, j) => { if (t === 'colonnes' ? !i && j : t === 'lignes' ? i && !j : i && j) r.push(t === 'colonnes' ? 'c' + j : t === 'lignes' ? 'l' + i : 'l' + i + 'c' + j); }));
    return r;
  }),
  'zones:echelle': (d, q, juste, { MEP }) => {
    const nom = d.nom || 'niveau', e = MEP.echelle({ min: val(d.min, q), max: val(d.max, q), pas: val(d.pas, q) }), n = e.rang(typeof juste === 'string' ? juste : juste[nom]);
    return { [nom]: [n + 1 < e.nombre ? n + 1 : n - 2, n ? n - 1 : 2].map(e.valeur) };
  }
};
