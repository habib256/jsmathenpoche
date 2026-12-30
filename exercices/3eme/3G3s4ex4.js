/*
 * 3G3s4ex4.js — « Sphère, boule »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '3G3s4ex4',
    titre: 'Sphère, boule',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'choix', 'figure-dynamique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q) { return q.numero === 5 ? ['calculatrice-scientifique'] : []; },
    preparer: function (alea) { return { ordre: alea.melange(['zero', 'entre', 'egal']), k: alea.entier(1, 4) }; },
    tirer: function (numero, alea, partie) { return numero < 4 ? { numero: numero, cas: partie.serie.ordre[numero - 1] } : { numero: numero, k: numero === 4 ? 1 : partie.serie.k }; },
    PHRASES: { zero: 'Si OH = 0', entre: 'Si 0 < OH < R', egal: 'Si OH = R' },
    BONS: { zero: 'grand', entre: 'cercle', egal: 'point' },
    // La sphère de rayon 3 cm et le plan (P), perpendiculaire à (OH) en H.
    dessin: function (textes) {
      return function (v, g) {
        const s = MEP.solide('sphere', { rayon: 3 }), z = MEP.pointSolide(s, 'centre')[2], h = Math.min(v.h, 4.5), a = 4.2, pts = { O: [0, 0, z], H: [0, 0, z + h], _a: [-a, -a, z + h], _b: [a, -a, z + h], _c: [a, a, z + h], _d: [-a, a, z + h], _p: [a, -a, z + h] }, coupe = v.h < 3;
        if (!v.h) delete pts.H;
        MEP.dessinerSolide(g, s, { fixe: true, echelle: 40, cadre: [110, 120, 500, 260], vue: [20, 20], points: pts, section: coupe ? { plan: { hauteur: z + h } } : undefined, segments: [['_a', '_b', 'fin'], ['_b', '_c', 'fin'], ['_c', '_d', 'fin'], ['_d', '_a', 'fin']].concat(v.h ? [['O', 'H']] : []) });
        if (!v.h) MEP.svg('text', { x: 360, y: 60, 'text-anchor': 'middle', 'class': 'legende' }, g, 'Le point H est confondu avec le point O.');
        if (textes) MEP.svg('text', { x: 360, y: 28, 'text-anchor': 'middle', 'class': 'legende' }, g, v.h > 3 ? 'OH > 3 cm : le plan et la sphère n’ont aucun point commun.' : v.h === 3 ? 'OH = 3 cm : le plan et la sphère ont un seul point commun.' : v.h ? '0 < OH < 3 cm : le plan coupe la sphère suivant un cercle.' : 'OH = 0 : le cercle a le même centre et le même rayon que la sphère.');
      };
    },
    reglage: function (textes) { return { type: 'figure-dynamique:reglage', titre: 'Sphère de centre O et plan (P)', grandeurs: { h: { nom: 'OH', min: 0, max: '4,5', pas: '0,1', initial: '1,5', unite: 'cm' } }, dessin: exo.dessin(textes) }; },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p;
      if (q.numero > 3) return [S.temps(exo.fiche(q))];
      const montrer = function (q, zone, champ) { zone.append(champ('reglage')); }, bon = exo.BONS[q.cas];
      const question = {
        remarques: { vide: 'Il faut choisir une réponse !', precis: 'Sois plus précis dans ta réponse !' }, messages: { faux: 'Faux !' },
        consigne: function (q, champ) { return [p('La sphère de centre O a pour rayon R = 3 cm. Le plan (P) est perpendiculaire à (OH) en H. Tu peux déplacer H.'), p(exo.PHRASES[q.cas] + ', alors la section de la sphère par le plan (P) est :'), champ('s')]; },
        saisie: function () { return [{ type: 'choix', groupes: { s: { choix: [['point', 'réduite à un point'], ['cercle', 'un cercle'], ['grand', 'un grand cercle']], etiquette: 'Section' } } }, exo.reglage(false)]; },
        figure: montrer,
        verifier: function (q, r) { return !r.s ? 'vide' : r.s === bon ? 'juste' : q.cas === 'zero' && r.s === 'cercle' ? 'precis' : 'faux'; },
        fautes: function () { return ['s']; },
        solution: function () { return { s: bon, h: { zero: '0', entre: '2', egal: '3' }[q.cas] }; },
        autresJustes: function () { return [{ s: bon, h: '' }]; },
        explication: function () { return { zero: 'Si OH = 0, le plan passe par le centre de la sphère : la section est un grand cercle, de centre O et de rayon R.', entre: 'Si 0 < OH < R, la section est un cercle de centre H, de rayon plus petit que R.', egal: 'Si OH = R, le plan touche la sphère en un seul point, H : il est tangent à la sphère.' }[q.cas]; }
      };
      return q.numero > 1 ? [question] : [{ observer: true, titre: 'Observe', consigne: function () { return [p('Le plan (P) coupe la droite (OH) en H et il est perpendiculaire à (OH). La sphère de centre O a pour rayon 3 cm.'), p('Déplace le point H et observe la section. Essaie OH = 0, puis OH = 3 cm, puis une longueur plus grande.')]; }, saisie: function () { return exo.reglage(true); }, figure: montrer }, Object.assign(question, { titre: 'Réponds' })];
    },
    fiche: function (q) {
      const S = MEP.sections3G3, p = S.p, T = ['O', 'S', 'H'], R = 3 * q.k, d = 2 * q.k;
      if (q.numero === 4) return {
        champs: { nature: S.liste([['isocele', 'isocèle en H'], ['rectangle', 'rectangle en H'], ['equilateral', 'équilatéral']], 'rectangle', { etiquette: 'Nature du triangle OSH' }), os: S.nb('3', { etiquette: 'Longueur OS' }) },
        consigne: function (champ) { return [p('La sphère de centre O a pour rayon 3 cm. Le plan (P), perpendiculaire à (OH) en H, coupe la sphère suivant un cercle de centre H. Le point S est sur ce cercle.'), p(['Le triangle OSH est ', champ('nature')]), p(['OS = ', S.serre([champ('os'), ' cm'])])]; },
        explication: ['La droite (OH) est perpendiculaire au plan (P) et [HS] est dans ce plan : le triangle OSH est rectangle en H.', 'Le point S est sur la sphère : [OS] est un rayon, donc OS = 3 cm.'],
        figure: function (zone) { S.sphere(zone, 3, 1.7, ['O', 'H', 'S'], { sansDroit: true }); }
      };
      const py = S.pythagore('OS', 'OH', 'SH', T), tri = S.nom('OSH', T, { etiquette: 'Nom du triangle', max: 3 });
      tri.bons = ['OSH', 'OHS', 'SOH', 'SHO', 'HOS', 'HSO'];
      return {
        champs: Object.assign({ tri: tri, nature: S.mot('rectangle', { etiquette: 'Nature du triangle' }), en: S.nom('H', T, { max: 1, etiquette: 'Sommet de l’angle droit' }) }, py.champs, { res: S.nb('√(' + R + '²−' + d + '²)', { rang: 1, etiquette: 'Longueur HS' }) }),
        groupes: [py.groupe],
        consigne: function (champ) { return [p('Une sphère de centre O a pour rayon ' + R + ' cm. Un plan perpendiculaire à (OH) en H coupe la sphère suivant un cercle de centre H qui passe par S. On donne OH = ' + d + ' cm. Calcule le rayon de la section, arrondi au dixième.'), p(['Le triangle ', champ('tri'), ' est ', champ('nature'), ' en ', champ('en'), '. Donc, d’après le théorème de Pythagore :']), p([S.f('{hyp}² = {c1}² + {c2}²', champ)]), p(['HS ≈ ', S.serre([champ('res'), ' cm'])])]; },
        explication: ['Le triangle OSH est rectangle en H, donc OS² = OH² + HS².', S.f('HS² = ' + R + '²−' + d + '² = ' + (R * R - d * d)), 'HS ≈ ' + S.montrer('√(' + R + '²−' + d + '²)', 1) + ' cm.'],
        figure: function (zone) { S.sphere(zone, 3, 2, ['O', 'H', 'S'], { sansDroit: true, cotes: [['O', 'H', d + ' cm'], ['O', 'S', R + ' cm']] }); }
      };
    },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, ['La section d’une sphère par un plan est un cercle, sauf si le plan ne fait que la toucher. Un grand cercle est un cercle qui a le même centre et le même rayon que la sphère : c’est le plus grand cercle qu’on peut tracer dessus.', 'Demande-toi où est le point H : au centre de la sphère, à l’intérieur, ou sur la sphère ?']);
      const g = MEP.html('div'); zone.append(g);
      S.sphere(g, 5, 3, ['C', 'I', 'M'], { cotes: [['C', 'I', '6 cm'], ['C', 'M', '10 cm']] });
      S.aide(zone, ['La droite (CI) est perpendiculaire au plan de la section, donc à toutes les droites de ce plan qui passent par I. Le rayon [CM] de la sphère joint le centre à un point de la section.', ['Exemple : CM = 10 cm et CI = 6 cm. D’après le théorème de Pythagore, CM² = CI² + IM², donc ', S.f('IM² = 10²−6² = 64'), ' et IM = 8 cm : c’est le rayon de la section.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
