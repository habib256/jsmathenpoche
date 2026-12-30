/*
 * 3G2s7ex2.js — « Quart de cercle trigonométrique (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo', 'figure-dynamique'];
  const exo = {
    id: '3G2s7ex2',
    titre: 'Quart de cercle trigonométrique (Tracenpoche)',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', ob: 'Cette longueur convient, mais elle n’est pas dans le triangle OAM : place-toi dans ce triangle !' },
    messages: { faux: function (q, r) { return MEP.trigo3G2s4.erreurs(q, r); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' },
    // 1 à 3 : les longueurs égales au cosinus, au sinus et à la tangente ; 4 à 6 : lire ces nombres ; 7 à 10 : retrouver l'angle.
    tirer: function (numero, alea, partie) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, q = { rang: numero, n: { O: 'O', I: 'I', J: 'J', M: 'M', A: 'A', B: 'B', N: 'N' } };
      if (numero === 1) q.att = { c: K.longueur(q, 'OA', 'Longueur égale au cosinus'), s: K.longueur(q, 'AM', 'Longueur égale au sinus') };
      if (numero === 2) q.att = { s: K.longueur(q, 'OB', 'Longueur égale au sinus') };
      if (numero === 3) q.att = { t: K.longueur(q, 'IN', 'Longueur égale à la tangente') };
      if (q.att) return q;
      q.n = {};
      return R.nouveau(partie, function () {
        if (numero < 7) {
          for (;;) {
            const a = alea.entier(20, 69);
            if (a !== 30 && a !== 45 && a !== 60 && R.FONCTIONS.every(function (f) { return R.net(f + '(' + a + ')', 1); })) return Object.assign({}, q, { cle: 'a' + a, a: a, att: { c: K.resultat('cos(' + a + ')', 1, 'Cosinus'), s: K.resultat('sin(' + a + ')', 1, 'Sinus'), t: K.resultat('tan(' + a + ')', 1, 'Tangente') } });
          }
        }
        const f = alea.un(R.FONCTIONS), v = alea.entier(2, 8);
        if (v === 5 && f !== 'tan') return R.nouveau(partie, function () { return exo.tirer(numero, alea, partie); });
        const calcul = 'a' + f + '(0,' + v + ')', juste = MEP.reel(calcul).arrondi(0), p = Object.assign({}, q, { cle: f + v, f: f, v: '0,' + v, att: { x: K.resultat(calcul, 0, 'Mesure de l’angle') } });
        // Tout près d'un demi-degré, la lecture sur la figure peut donner l'autre entier : on l'accepte aussi.
        const bas = MEP.reel(calcul).tronque(0), dixiemes = Number(MEP.saisi(MEP.reel(calcul).moins(bas).fois(MEP.nb('100')).arrondi(0)).replace(/\s/g, ''));
        if (Math.abs(dixiemes - 50) < 11) p.variantes = [{ x: K.nombre(MEP.saisi(juste.egale(bas) ? bas.plus(MEP.nb('1')) : bas), 'Mesure de l’angle') }];
        return p;
      });
    },
    // À la question 1, OB est égale au sinus et BM au cosinus, mais on demande de rester dans le triangle OAM : simple remarque.
    corriger: function (q, r) {
      if (q.rang !== 1 || !r || !/^(OB|BO)$/.test(r.s) && !/^(BM|MB)$/.test(r.c)) return r;
      return { c: /^(BM|MB)$/.test(r.c) ? 'OA' : r.c, s: /^(OB|BO)$/.test(r.s) ? 'AM' : r.s };
    },
    verifier: function (q, r) { const s = exo.corriger(q, r), c = MEP.trigo3G2s4.verifier(q, s); return c === 'juste' && s !== r ? 'ob' : c; },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, exo.corriger(q, r)); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return (q.rang === 1 ? [[{ c: 'OA', s: 'OB' }, 'ob'], [{ c: 'MB', s: 'AM' }, 'ob'], [{ c: 'AM', s: 'OB' }, 'faux']] : []).concat(MEP.trigo3G2s4.exemples(q).filter(function (e) { return !q.variantes || e[0].x !== MEP.trigo3G2s4.autresJustes(q)[0].x; })); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, bloc = function () { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [].slice.call(arguments)); }, frac = function (n, d) { return MEP.fraction(n, d); }, iom = MEP.chapeau('IOM');
      const debut = R.p('Le quart de cercle a pour centre O et pour rayon OI = 1. On note α l’angle ', iom, '.');
      if (q.rang === 1) return [debut, R.p('Dans le triangle OAM, rectangle en A, complète avec une longueur :'), R.p(bloc('cos α = ', champ('c'))), R.p(bloc('sin α = ', champ('s')))];
      if (q.rang === 2) return [debut, R.p('Dans le triangle OAM, sin α = AM. À quelle autre longueur, prise sur l’axe [OJ), le sinus est-il donc égal ?'), R.p(bloc('sin α = AM = ', champ('s')))];
      if (q.rang === 3) return [debut, R.p('La droite (IN) est perpendiculaire à (OI). Dans le triangle OIN, complète avec une longueur :'), R.p(bloc('tan α = ', champ('t')))];
      if (q.rang < 7) return [R.p('Place le point M pour que l’angle α mesure ' + q.a + '°. Lis ensuite, au dixième près :'), R.p(bloc('cos(' + q.a + '°) ≈ ', champ('c'))), R.p(bloc('sin(' + q.a + '°) ≈ ', champ('s'))), R.p(bloc('tan(' + q.a + '°) ≈ ', champ('t')))];
      return [R.p('Place le point M pour trouver l’angle dont ' + R.LE[q.f] + ' est ' + q.v + '. Donne sa mesure, à l’unité près.'), R.p(bloc('α ≈ ', champ('x'), '°'))];
    },
    explication: function (q) {
      const R = MEP.trigo3G2s4, f = R.f, s = R.solution(q);
      if (q.rang === 1) return R.lignes([['L’hypoténuse est [OM] et OM = 1 : ', f('cos(α) = OA/OM = OA'), ' et ', f('sin(α) = AM/OM = AM'), '.']]);
      if (q.rang === 2) return 'OAMB est un rectangle, donc AM = OB : le sinus de l’angle se lit sur l’axe [OJ).';
      if (q.rang === 3) return R.lignes([['Le triangle OIN est rectangle en I et OI = 1 : ', f('tan(α) = IN/OI = IN'), '.']]);
      if (q.rang < 7) return R.lignes([['cos α = OA, sin α = OB et tan α = IN.'], ['Pour ' + q.a + '° : OA ≈ ' + s.c + ', OB ≈ ' + s.s + ' et IN ≈ ' + s.t + '.']]);
      return R.lignes([['On place M pour que ' + { cos: 'OA', sin: 'OB', tan: 'IN' }[q.f] + ' soit le plus près possible de ' + q.v + '. La calculatrice le confirme : ', f('a' + q.f + '(' + q.v + ') ≈ ' + s.x + '"°"'), '.']]);
    },
    figure: function (q, zone) {
      const grand = q.rang < 4, x0 = grand ? 170 : 260, y0 = 392, r = grand ? 290 : 140, pas = r / 10, haut = grand ? 12 : 26, muet = { cache: true }, angle = function (g) { const m = g.point('M'); return Math.atan2(y0 - m[1], m[0] - x0) * 180 / Math.PI; }, long = function (a, b) { return function (g) { return g.distance(a, b) / r; }; }, place = function (g) { return angle(g) <= (grand ? 51.4 : 69.4); };
      const f = MEP.creerFigure(zone, {
        objets: {
          O: ['point', x0, y0, { lettre: [-14, 14] }], I: ['point', x0 + r, y0, { lettre: [14, 14] }], J: ['point', x0, y0 - r, { lettre: [-16, -8] }], X: ['point', x0 + r + 90, y0, muet], Y: ['point', x0, 20, muet], T: ['point', x0 + r, 16, muet],
          ox: ['segment', 'O', 'X', { style: 'fin' }], oy: ['segment', 'O', 'Y', { style: 'fin' }], k: ['arc', 'O', 'I', 'J'], u: ['segment', 'I', 'T', { style: 'fin' }],
          M: ['sur', 'k', grand ? 325 : 310, { lettre: [-4, -22] }], A: ['projete', 'M', 'ox', { lettre: [0, 16] }], B: ['projete', 'M', 'oy', { lettre: [-16, 0] }],
          s: ['segment', 'M', 'A', { style: 'tirets' }], t: ['segment', 'M', 'B', { style: 'tirets' }], om: ['segment', 'O', 'M'], N: ['intersection', 'OM', 'u', { lettre: [18, 0], si: place }], on: ['segment', 'M', 'N', { style: 'tirets', si: place }], a: ['angle', 'I', 'O', 'M', { rayon: 34 }], d: ['angle', 'O', 'A', 'M', { droit: true }]
        },
        mobiles: ['M'], pas: q.rang < 7 ? 1 : .1, accepte: function (g) { const a = angle(g); return a >= 4 && a <= 84; }, titre: 'Quart de cercle de centre O et de rayon 1, avec le point mobile M',
        mesures: [{ nom: 'α', valeur: angle, unite: '°', arrondi: q.rang < 7 ? 0 : 1 }, { nom: 'OA', valeur: long('O', 'A'), arrondi: 3 }, { nom: 'OB', valeur: long('O', 'B'), arrondi: 3 }, { nom: 'IN', valeur: long('I', 'N'), arrondi: 3, si: place }],
        dessin: function (g, groupe) { // quadrillage au dixième
          for (let i = 0; i <= haut; i++) {
            const gros = i % 5 === 0, trait = { stroke: gros ? '#9fb0c0' : '#dbe3ea', 'stroke-width': 1, fill: 'none' };
            MEP.svg('path', Object.assign({ d: 'M' + x0 + ' ' + (y0 - pas * i) + 'H' + (x0 + r + 70) }, trait), groupe);
            if (i * pas <= r + 70) MEP.svg('path', Object.assign({ d: 'M' + (x0 + pas * i) + ' ' + y0 + 'V' + (y0 - pas * haut) }, trait), groupe);
            if (gros && i && i !== 10) MEP.g3.ecrire([x0 - 40, y0 - pas * i], MEP.nb(MEP.decimal(i, 1)).texte(), groupe);
          }
        }
      });
      return { bloquer: f.bloquer, corriger: function () { if (q.rang > 3) f.placer({ M: 360 - (q.a || Number(MEP.saisi(MEP.reel(q.att.x.calcul).arrondi(1)).replace(',', '.'))) }); } };
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      R.puces(zone, [
        'Le rayon du cercle est égal à 1 : quand le dénominateur vaut 1, le quotient est égal au numérateur.',
        'Fais glisser M sur le quart de cercle. La mesure de l’angle et les longueurs s’affichent au-dessus de la figure.',
        'Demande-toi quelle longueur est égale au cosinus, au sinus ou à la tangente, puis lis-la.',
        'Pour finir au plus juste, utilise les flèches.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
