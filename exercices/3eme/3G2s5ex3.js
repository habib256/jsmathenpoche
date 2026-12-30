/*
 * 3G2s5ex3.js — « Dans l’espace (niveau 1) »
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
  const angle = function (nom) { return function () { return [{ points: nom.split(''), nom: '?' }]; }; };
  const direct = function (texte) { return function () { return [[texte]]; }; };
  // triangle : bout de l'hypoténuse, sommet de l'angle, sommet de l'angle droit.
  const CAS = {
    1: { angle: 'AED', triangle: 'DEA', segments: ['ED'], angles: angle('AED'), droits: ['EAD'], triangles: ['AED'], haut: function (d) { return d.AD; }, bas: function (d) { return d.AE; }, expliquer: direct('Les arêtes [AD] et [EH] ont la même longueur.') },
    2: { angle: 'EGH', triangle: 'EGH', segments: ['EG'], angles: angle('EGH'), droits: ['EHG'], triangles: ['EGH'], haut: function (d) { return d.AD; }, bas: function (d) { return d.AB; }, expliquer: direct('Les arêtes [HG] et [EF] ont la même longueur.') },
    3: { angle: 'AEB', triangle: 'BEA', segments: ['EB'], angles: angle('AEB'), droits: ['EAB'], triangles: ['AEB'], haut: function (d) { return d.AB; }, bas: function (d) { return d.AE; }, expliquer: direct('Les arêtes [AB] et [EF] ont la même longueur.') },
    4: { angle: 'BEC', triangle: 'CEB', etape: 'EB', segments: ['EB', 'EC'], angles: angle('BEC'), droits: ['EBC'], triangles: ['BEC'], haut: function (d) { return d.AD; }, bas: function (d) { return '√(' + (d.AB * d.AB + d.AE * d.AE) + ')'; },
      expliquer: function (d) { return [['Dans le triangle EFB rectangle en F : ', MEP.formule('EB² = EF²+FB² = ' + d.AB + '²+' + d.AE + '² = ' + (d.AB * d.AB + d.AE * d.AE)), '.'], ['(BC) est perpendiculaire à la face ABFE, et BC = EH = ' + d.AD + ' cm.']]; } },
    5: { angle: 'ECD', triangle: 'ECD', etape: 'ED', segments: ['ED', 'EC'], angles: angle('ECD'), droits: ['EDC'], triangles: ['ECD'], haut: function (d) { return '√(' + (d.AD * d.AD + d.AE * d.AE) + ')'; }, bas: function (d) { return d.AB; },
      expliquer: function (d) { return [['Dans le triangle EHD rectangle en H : ', MEP.formule('ED² = EH²+HD² = ' + d.AD + '²+' + d.AE + '² = ' + (d.AD * d.AD + d.AE * d.AE)), '.'], ['(DC) est perpendiculaire à la face ADHE, et DC = EF = ' + d.AB + ' cm.']]; } }
  };
  // Le calcul exact, puis ceux qui partent d'une longueur arrondie à l'unité ou au dixième : ils doivent donner le même résultat.
  Object.keys(CAS).forEach(function (k) {
    CAS[k].calculs = function (d) {
      const c = CAS[k], h = String(c.haut(d)), b = String(c.bas(d)), l = ['atan(' + h + '/' + b + ')'];
      if (k < 4) return l;
      const ec = '√(' + (d.AB * d.AB + d.AD * d.AD + d.AE * d.AE) + ')';
      [0, 1].forEach(function (rang) {
        const a = function (x) { return /√/.test(x) ? MEP.saisi(MEP.reel(x).arrondi(rang)) : x; };
        l.push('atan(' + a(h) + '/' + a(b) + ')', 'asin(' + h + '/' + a(ec) + ')', 'acos(' + b + '/' + a(ec) + ')');
      });
      return l;
    };
  });
  const exo = {
    id: '3G2s5ex3',
    titre: 'Dans l’espace (niveau 1)',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function () { return { lettres: 'ABCDEFGH'.split(''), avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    tirer: function (numero, alea) {
      const R = MEP.trigo3G2s4;
      for (;;) {
        const d = R.dimensions(alea), c = CAS[numero], calculs = c.calculs(d);
        if (R.memeEntier(calculs)) return { rang: numero, d: d, att: { x: MEP.cos4G4.resultat(calculs[0], 0, 'Mesure de l’angle ' + c.angle) } };
      }
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, d = q.d, c = CAS[q.rang];
      return [R.p('ABCDEFGH est un pavé droit. On donne EH = ' + d.AD + ' cm, EF = ' + d.AB + ' cm et EA = ' + d.AE + ' cm.'), R.p('Trouve la mesure de l’angle ', MEP.chapeau(c.angle), ', à l’unité près.'),
        q.rang > 3 ? R.p('Tu peux calculer d’abord ' + c.etape + '. Garde sa valeur exacte ou arrondis à la fin.') : null, R.p(R.f('ang(' + c.angle + ') ≈ {x}"°"', champ))].filter(Boolean);
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, c = CAS[q.rang], l = c.expliquer(q.d), t = c.triangle; // hypoténuse t0t1, angle en t1, angle droit en t2
      return R.lignes(l.concat(R.expliquer({ n: { A: t[0], B: t[1], C: t[2] } }, 'ABC', 'tan', { haut: c.haut(q.d), bas: c.bas(q.d) }, R.solution(q).x)));
    },
    figure: function (q, zone) {
      const c = CAS[q.rang], t = MEP.trigo3G2s4.pave(zone, q.d, { segments: c.segments, angles: c.angles(q) });
      return { corriger: function () { t.changer({ segments: c.segments, angles: c.angles(q), droits: c.droits, polygones: c.triangles }); }, bloquer: function () {} };
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      zone.append(R.p('Fais tourner le pavé pour bien voir l’angle. Cherche un triangle rectangle qui contient cet angle : dans un pavé droit, une arête est perpendiculaire aux faces qu’elle rencontre, donc à toutes les droites de ces faces qui passent par son extrémité.'));
      R.puces(zone, ['Les arêtes parallèles d’un pavé droit ont la même longueur.', 'La diagonale d’une face se calcule avec le théorème de Pythagore.', 'Dans le triangle rectangle, on connaît alors le côté opposé et le côté adjacent : on utilise la tangente, puis la touche tan⁻¹.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
