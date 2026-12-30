/*
 * 3G2s5ex4.js — « Dans l’espace (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo', 'solides'];
  const F = function (t) { return MEP.trigo3G2s4.f(t); };
  const angles = function (noms) { return function (v) { return noms.map(function (n) { return { points: n.split(''), nom: n === 'ECG' ? '?' : v[n] + '°' }; }); }; };
  const carres = function (a, b) { return a + '²+' + b + '² = ' + (a * a + b * b); };
  const hauteur = function (d, v, u) { return ['Dans le triangle EHD rectangle en H : ', F('tan(ang(HED)) = HD/EH'), ', donc ', F('HD = ' + d.AD + '×tan(' + v.HED + ') ≈ ' + u), ' cm.']; };
  const diagonale = function (d, u) { return ['Dans le triangle EFG rectangle en F : ', F('EG² = EF²+FG² = ' + carres(d.AB, d.AD)), u ? ', donc EG ≈ ' + u + ' cm.' : '.']; };
  // un : premier résultat ; deux : second résultat, à partir de la valeur exacte ou arrondie du premier.
  const CAS = {
    1: { donnees: ['EH', 'EF', 'EA'], segments: ['EG', 'EC'], angles: angles(['ECG']), droits: ['EGC'], triangles: ['EGC'],
      expliquer: function (d, v, u, x) { const n = d.AB * d.AB + d.AD * d.AD; return [diagonale(d), ['Dans le triangle ECG rectangle en G, avec CG = EA : ', F('tan(ang(ECG)) = EG/CG = √(' + n + ')/' + d.AE), '.'], ['Donc ', F('ang(ECG) = atan(√(' + n + ')/' + d.AE + ') ≈ ' + x + '"°"'), '.']]; } },
    2: { donnees: ['EH', 'GEC', 'HED'], noms: ['HD', 'EG'], segments: ['ED', 'EG', 'EC'], angles: angles(['GEC', 'HED']), droits: ['EHD', 'EGC'], triangles: ['EHD', 'EGC'],
      un: function (d, v) { return d.AD + '×tan(' + v.HED + ')'; }, deux: function (u, d, v) { return u + '/tan(' + v.GEC + ')'; },
      expliquer: function (d, v, u, x) { return [hauteur(d, v, u), ['Dans le triangle EGC rectangle en G, avec GC = HD : ', F('tan(ang(GEC)) = GC/EG'), ', donc ', F('EG = GC/tan(' + v.GEC + ') ≈ ' + x), ' cm.']]; } },
    3: { donnees: ['EH', 'GEC', 'HED'], noms: ['HD', 'EC'], segments: ['ED', 'EG', 'EC'], angles: angles(['GEC', 'HED']), droits: ['EHD', 'EGC'], triangles: ['EHD', 'EGC'],
      un: function (d, v) { return d.AD + '×tan(' + v.HED + ')'; }, deux: function (u, d, v) { return u + '/sin(' + v.GEC + ')'; },
      expliquer: function (d, v, u, x) { return [hauteur(d, v, u), ['Dans le triangle EGC rectangle en G, avec GC = HD : ', F('sin(ang(GEC)) = GC/EC'), ', donc ', F('EC = GC/sin(' + v.GEC + ') ≈ ' + x), ' cm.']]; } },
    4: { donnees: ['EF', 'EA', 'BEC'], noms: ['EB', 'BC'], segments: ['EB', 'EC'], angles: angles(['BEC']), droits: ['EFB', 'EBC'], triangles: ['EFB', 'EBC'],
      un: function (d) { return '√(' + (d.AB * d.AB + d.AE * d.AE) + ')'; }, deux: function (u, d, v) { return u + '×tan(' + v.BEC + ')'; },
      expliquer: function (d, v, u, x) { return [['Dans le triangle EFB rectangle en F, avec FB = EA : ', F('EB² = EF²+FB² = ' + carres(d.AB, d.AE)), ', donc EB ≈ ' + u + ' cm.'], ['Dans le triangle EBC rectangle en B : ', F('tan(ang(BEC)) = BC/EB'), ', donc ', F('BC = EB×tan(' + v.BEC + ') ≈ ' + x), ' cm.']]; } },
    5: { donnees: ['EF', 'EH', 'AEC'], noms: ['EG', 'EC'], segments: ['EG', 'AC', 'EC'], angles: angles(['AEC']), droits: ['EFG', 'EAC'], triangles: ['EFG', 'EAC'],
      un: function (d) { return '√(' + (d.AB * d.AB + d.AD * d.AD) + ')'; }, deux: function (u, d, v) { return u + '/sin(' + v.AEC + ')'; },
      expliquer: function (d, v, u, x) { return [diagonale(d, u), ['Dans le triangle AEC rectangle en A, avec AC = EG : ', F('sin(ang(AEC)) = AC/EC'), ', donc ', F('EC = AC/sin(' + v.AEC + ') ≈ ' + x), ' cm.']]; } }
  };
  const exo = {
    id: '3G2s5ex4',
    titre: 'Dans l’espace (niveau 2)',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function () { return { lettres: 'ABCDEFGH'.split(''), avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' },
    // q.d : dimensions ; q.v : angles donnés, au degré.
    tirer: function (numero, alea) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, c = CAS[numero], rond = function (x) { return Math.round(Math.atan(x) * 180 / Math.PI); };
      for (;;) {
        const d = R.dimensions(alea), eg = Math.sqrt(d.AB * d.AB + d.AD * d.AD), v = { GEC: rond(d.AE / eg), HED: rond(d.AE / d.AD), BEC: rond(d.AD / Math.sqrt(d.AB * d.AB + d.AE * d.AE)), AEC: rond(eg / d.AE) };
        const un = c.un && c.un(d, v), calculs = un ? [c.deux(un, d, v), c.deux(R.entier(un), d, v), c.deux(MEP.saisi(MEP.reel(un).arrondi(1)), d, v)] : ['atan(√(' + (d.AB * d.AB + d.AD * d.AD) + ')/' + d.AE + ')', 'atan(' + R.entier('√(' + (d.AB * d.AB + d.AD * d.AD) + ')') + '/' + d.AE + ')'];
        if (v.HED === 45 || v.AEC === 45 || un && !R.net(un, 0) || !R.memeEntier(calculs)) continue;
        const att = {};
        if (un) att.u = K.resultat(un, 0, 'Longueur ' + c.noms[0]);
        att.x = K.resultat(calculs[0], 0, un ? 'Longueur ' + c.noms[1] : 'Mesure de l’angle ECG');
        return { rang: numero, d: d, v: v, att: att };
      }
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, c = CAS[q.rang], L = { EH: q.d.AD, EF: q.d.AB, EA: q.d.AE }, l = [];
      c.donnees.forEach(function (s, i) { if (i) l.push(i === c.donnees.length - 1 ? ' et ' : ', '); l.push(L[s] ? s + ' = ' + L[s] + ' cm' : R.f('ang(' + s + ') = ' + q.v[s] + '"°"')); });
      return [R.p.apply(null, ['ABCDEFGH est un pavé droit. On donne '].concat(l, '.')), R.p('Trouve ' + (c.noms ? 'les longueurs ' + c.noms[0] + ' puis ' + c.noms[1] : 'la mesure de l’angle '), c.noms ? '' : MEP.chapeau('ECG'), ', à l’unité près.')]
        .concat(c.noms ? [R.p(R.f(c.noms[0] + ' ≈ {u} "cm"', champ)), R.p(R.f(c.noms[1] + ' ≈ {x} "cm"', champ))] : [R.p(R.f('ang(ECG) ≈ {x}"°"', champ))]);
    },
    explication: function (q) { const s = MEP.trigo3G2s4.solution(q); return MEP.trigo3G2s4.lignes(CAS[q.rang].expliquer(q.d, q.v, s.u, s.x)); },
    figure: function (q, zone) {
      const c = CAS[q.rang], t = MEP.trigo3G2s4.pave(zone, q.d, { segments: c.segments, angles: c.angles(q.v) });
      return { corriger: function () { t.changer({ segments: c.segments, angles: c.angles(q.v), droits: c.droits, polygones: c.triangles }); }, bloquer: function () {} };
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      zone.append(R.p('Fais tourner le pavé. Cherche deux triangles rectangles qui ont un côté commun, ou des côtés de même longueur : le premier donne une longueur utile dans le second.'));
      R.puces(zone, ['Une arête d’un pavé droit est perpendiculaire aux faces qu’elle rencontre, donc à toutes les droites de ces faces qui passent par son extrémité.', 'Les arêtes parallèles ont la même longueur.', 'Deux côtés connus : le théorème de Pythagore donne le troisième.', 'Un angle et un côté connus : choisis entre le sinus, le cosinus et la tangente.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
