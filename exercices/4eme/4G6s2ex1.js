/*
 * 4G6s2ex1.js — « Définitions et vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const SORTES = ['mediane', 'hauteur', 'mediatrice', 'bissectrice'];
  const NOM = { mediane: 'médiane', hauteur: 'hauteur', mediatrice: 'médiatrice', bissectrice: 'bissectrice' };
  const DEF = { mediane: 'passe par un sommet et par le milieu du côté opposé', hauteur: 'passe par un sommet et est perpendiculaire au côté opposé', mediatrice: 'passe par le milieu d’un côté et est perpendiculaire à ce côté', bissectrice: 'partage un angle du triangle en deux angles de même mesure' };
  const exo = {
    id: '4G6s2ex1',
    titre: 'Définitions et vocabulaire',
    modules: ['choix', 'etiquettes', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures'],
    remarques: { vide: function (q) { return q && q.genre === 'places' ? 'Tu dois placer les quatre étiquettes !' : 'Il faut choisir une réponse !'; }, incomplet: 'Ta réponse est incomplète ! Tu dois placer les quatre étiquettes !' },
    // Quatre définitions à nommer, quatre noms à définir, puis les quatre noms et les quatre définitions à placer.
    preparer: function (alea) { return { a: alea.melange(SORTES), b: alea.melange(SORTES) }; },
    tirer: function (numero, alea, partie) {
      const p = partie.serie;
      if (numero <= 8) return { genre: 'choix', sens: numero <= 4 ? 'nom' : 'definition', s: numero <= 4 ? p.a[numero - 1] : p.b[numero - 5], ordre: alea.melange(SORTES) };
      return { genre: 'places', sens: numero === 9 ? 'nom' : 'definition', lignes: alea.melange(SORTES), ordre: alea.melange(SORTES) };
    },
    verifier: function (q, r) {
      if (q.genre === 'choix') return !r ? 'vide' : r === q.s ? 'juste' : 'faux';
      const n = SORTES.filter(function (s) { return r[s]; }).length;
      return !n ? 'vide' : n < 4 ? 'incomplet' : SORTES.every(function (s) { return r[s] === s; }) ? 'juste' : 'faux';
    },
    fautes: function (q, r) { return q.genre === 'choix' ? [] : SORTES.filter(function (s) { return r[s] !== s; }); },
    solution: function (q) { if (q.genre === 'choix') return q.s; const o = {}; SORTES.forEach(function (s) { o[s] = s; }); return o; },
    exemples: function (q) {
      if (q.genre === 'choix') return SORTES.filter(function (s) { return s !== q.s; }).map(function (s) { return [s, 'faux']; });
      return [[{ mediane: 'hauteur', hauteur: 'mediane', mediatrice: 'mediatrice', bissectrice: 'bissectrice' }, 'faux'], [{ mediane: 'mediane', hauteur: '', mediatrice: '', bissectrice: '' }, 'incomplet']];
    },
    explication: function (q) {
      if (q.genre === 'places') return 'Médiane : sommet et milieu ; hauteur : sommet et perpendiculaire ; médiatrice : milieu et perpendiculaire ; bissectrice : angle partagé en deux.';
      const h = MEP.html, z = h('div', { style: 'max-width:300px' });
      MEP.fig4G6.modele(z, q.s);
      return [h('p', {}, 'Une ' + NOM[q.s] + ' ' + DEF[q.s] + '.'), z];
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      if (q.genre === 'choix') return q.sens === 'nom' ? 'Dans un triangle, une droite qui ' + DEF[q.s] + ' est :' : 'Dans un triangle, une ' + NOM[q.s] + ' est une droite qui :';
      return [h('p', {}, 'Complète avec les étiquettes :')].concat(q.lignes.map(function (s) {
        return h('p', { 'class': 'phrase', style: 'margin:2px 0' }, q.sens === 'nom' ? ['Si une droite ' + DEF[s] + ', alors cette droite est une ', champ(s), ' du triangle.'] : ['Une droite est une ' + NOM[s] + ' du triangle si elle ', champ(s), '.']);
      }));
    },
    saisie: function (q) {
      if (q.genre === 'choix') return { type: 'choix', choix: q.ordre.map(function (s) { return [s, q.sens === 'nom' ? 'une ' + NOM[s] : DEF[s]]; }) };
      const c = {};
      q.lignes.forEach(function (s, i) { c[s] = { etiquette: 'Phrase ' + (i + 1) }; });
      return { type: 'etiquettes', cibles: c, etiquettes: q.ordre.map(function (s) { return [s, q.sens === 'nom' ? NOM[s] : DEF[s]]; }) };
    },
    aide: function (zone) {
      const F = MEP.fig4G6, h = MEP.html, g = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));grid-gap:10px' });
      zone.append(F.p('Observe le codage de chaque droite dans le triangle EFG : passe-t-elle par un sommet ? par un milieu ? est-elle perpendiculaire à un côté ? partage-t-elle un angle ?'));
      SORTES.forEach(function (s) { const c = h('div'); F.modele(c, s); c.append(F.p(h('strong', {}, NOM[s]))); g.append(c); });
      zone.append(g);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
