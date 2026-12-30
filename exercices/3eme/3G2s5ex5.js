/*
 * 3G2s5ex5.js — « Synthèse (triangle rectangle) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo'];
  const exo = {
    id: '3G2s5ex5',
    titre: 'Synthèse (triangle rectangle)',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function () { return { lettres: ['A', 'B', 'H', 'M'], avec: ['cos(', 'sin(', 'tan(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', accent: 'Un mot est juste, mais vérifie ses accents !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    preparer: function (alea) { return { am: exo.rayon(alea) }; }, // les cinq questions portent sur la même figure
    // AM en dixièmes de centimètre ; AB en est le double, l'angle de sommet B mesure donc 30°.
    rayon: function (alea) { const R = MEP.trigo3G2s4; for (;;) { const n = alea.entier(25, 31), a = MEP.saisi(MEP.decimal(n, 1)); if (R.net(a + '×sin(60)', 1) && R.net('2×' + a + '×cos(30)', 1)) return n; } },
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, R = MEP.trigo3G2s4, n = partie && partie.serie && partie.serie.am || exo.rayon(alea), q = { rang: numero, n: { A: 'A', B: 'B', M: 'M' }, am: MEP.saisi(MEP.decimal(n, 1)), ab: MEP.saisi(MEP.decimal(2 * n, 1)) };
      if (numero === 1) q.att = { i: R.mots('inscrit', 'Position du triangle'), d: R.mots('diamètre', 'Rôle du segment'), s: K.longueur(q, 'AB', 'Nom du segment'), r: R.mots('rectangle', 'Nature du triangle'), p: K.nomPoint(q, 'M') };
      if (numero === 2) q.att = { x: K.resultat('30', 0, 'Mesure de l’angle ABM') };
      if (numero === 3) q.att = { x: K.resultat(q.am + '×sin(60)', 1, 'Longueur MH') };
      if (numero === 4) q.att = { x: K.resultat(q.ab + '×cos(30)', 1, 'Longueur BM') };
      if (numero === 5) q.att = { x: K.nombre(MEP.decimal(5 * n, 2), 'Longueur AH') };
      return q;
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, dit = function (v) { return MEP.nb(v).texte() + ' cm'; }, l = [];
      if (q.rang === 1) return [R.p('(C) est un cercle de diamètre [AB]. M est un point de (C), distinct de A et de B. Complète :'), R.p('Le triangle ABM est ', champ('i')), R.p('dans un cercle de ', champ('d')), R.p('[ ', champ('s'), ' ], donc il est'), R.p(champ('r'), ' en ', champ('p'), '.')];
      l.push(R.p('(C) est un cercle de diamètre [AB], avec AB = ' + dit(q.ab) + '. M est un point de (C) et AM = ' + dit(q.am) + '. Le triangle ABM est rectangle en M.'));
      if (q.rang > 2) l.push(R.p('L’angle ', MEP.chapeau('ABM'), ' mesure 30°. H est le pied de la hauteur issue de M.'));
      if (q.rang === 2) l.push(R.p('Calcule la mesure de l’angle ', MEP.chapeau('ABM'), ', en degrés.'), R.p(R.f('ang(ABM) = {x}"°"', champ)));
      if (q.rang === 3) l.push(R.p('Calcule la longueur MH, au millimètre près.'), R.p(R.f('MH ≈ {x} "cm"', champ)));
      if (q.rang === 4) l.push(R.p('Calcule la longueur BM, au millimètre près. Pars des données de l’énoncé, pas d’un résultat déjà arrondi.'), R.p(R.f('BM ≈ {x} "cm"', champ)));
      if (q.rang === 5) l.push(R.p('Calcule la valeur exacte de la longueur AH.'), R.p(R.f('AH = {x} "cm"', champ)));
      return l;
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, x = q.att.x && R.solution(q).x, comp = ['Les angles aigus du triangle ABM sont complémentaires : ', R.f('ang(MAB) = 90−30 = 60'), ' (en degrés).'];
      if (q.rang === 1) return 'Si un triangle est inscrit dans un cercle de diamètre l’un de ses côtés, alors il est rectangle et ce côté est son hypoténuse.';
      if (q.rang === 2) return R.lignes([['Dans le triangle ABM rectangle en M : ', R.f('sin(ang(ABM)) = AM/AB = ' + q.am + '/' + q.ab + ' = 0,5'), '.'], ['Donc ', R.f('ang(ABM) = asin(0,5) = 30"°"'), '.']]);
      if (q.rang === 3) return R.lignes([comp, ['Dans le triangle AMH rectangle en H : ', R.f('sin(60) = MH/AM'), ', donc ', R.f('MH = ' + q.am + '×sin(60) ≈ ' + x), ' cm.']]);
      if (q.rang === 4) return R.lignes([['Dans le triangle ABM rectangle en M : ', R.f('cos(30) = BM/AB'), ', donc ', R.f('BM = ' + q.ab + '×cos(30) ≈ ' + x), ' cm.']]);
      return R.lignes([comp, ['Dans le triangle AMH rectangle en H : ', R.f('cos(60) = AH/AM'), ', donc ', R.f('AH = ' + q.am + '×cos(60) = ' + q.am + '×0,5 = ' + x), ' cm.']]);
    },
    figure: function (q, zone) {
      const h = q.rang > 2, f = { titre: 'Triangle ABM dans le cercle de diamètre [AB]', points: { O: [0, 0], A: [-2, 0], B: [2, 0], M: [-1, Math.sqrt(3)] }, muets: ['O'], rond: ['O', 2], polygones: ['ABM'], droits: [], angles: [], mesures: [], cadre: [60, 40, 480, 300], lettres: { A: [-18, 4], B: [18, 4], M: [-10, -18] } };
      if (h) { f.points.H = [-1, 0]; f.segments = ['MH']; f.droits.push('MHB'); f.angles.push(['ABM', '30°', 60]); f.lettres.H = [0, 22]; }
      if (q.rang > 1) { f.droits.push('AMB'); f.mesures.push(['AM', MEP.nb(q.am).texte() + ' cm', 'B']); }
      if (q.rang === 2) f.angles.push(['ABM', '?', 60]);
      f.plus = function (svg, P, k) { MEP.g3.ecrire([P.O[0] + 1.75 * k, P.O[1] + 1.35 * k], '(C)', svg); if (q.rang > 1) MEP.t4.fleche(svg, [P.A[0], P.A[1] + (h ? 40 : 24)], [P.B[0], P.B[1] + (h ? 40 : 24)], MEP.nb(q.ab).texte() + ' cm', 0, 16); };
      MEP.cos4G4.figure(zone, { n: {} }, f);
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, [
        'Cherche ce que l’on sait d’un triangle dont les sommets sont sur un cercle, quand un côté est un diamètre.',
        'Choisis un triangle rectangle qui contient la longueur ou l’angle cherché, puis la relation qui convient.',
        ['Les angles aigus d’un triangle rectangle sont complémentaires. Exemple : si l’un mesure 25°, l’autre mesure ', R.f('90−25 = 65'), ' (en degrés).'],
        'La hauteur issue de M est perpendiculaire à (AB) : elle partage le triangle en deux triangles rectangles.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
