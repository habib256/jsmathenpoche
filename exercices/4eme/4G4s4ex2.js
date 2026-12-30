/*
 * 4G4s4ex2.js — « Dans divers triangles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  const exo = {
    id: '4G4s4ex2',
    titre: 'Dans divers triangles',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // A : sommet principal ; [BD] : base ; C : pied de la hauteur issue de A. Questions impaires : rédaction guidée ; paires : résultat seul.
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, cas = Math.ceil(numero / 2), guide = numero % 2 === 1;
      return K.nouveau(partie, function () {
        const v = { rang: numero, cas: cas, guide: guide, n: K.noms(alea, 4) };
        let x;
        if (cas === 1) { const c = K.quotient(alea, 2, 22); v.adj = c.a; v.hyp = c.h; v.cle = 'a' + c.a; x = K.resultat('acos(' + c.a + '/' + c.h + ')', 0); }
        else if (cas === 5) {
          for (;;) {
            v.hyp = alea.entier(4, 22); v.m = alea.entier(31, 37); v.m2 = 89 - v.m;
            const h = v.hyp + '×cos(' + (90 - v.m) + ')', k = MEP.saisi(MEP.arrondiReel(h + '/cos(' + (90 - v.m2) + ')', 1)); // AD, au dixième
            v.k = k; v.calcul = v.hyp + '×cos(' + v.m + ')+' + k + '×cos(' + v.m2 + ')';
            // Avec la longueur AD arrondie, tous les chemins possibles doivent donner le même résultat.
            const autres = [v.hyp + '×cos(' + v.m + ')+' + h + '/cos(' + (90 - v.m2) + ')×cos(' + v.m2 + ')', k + '×cos(' + v.m2 + ')+' + k + '×cos(' + (90 - v.m2) + ')/cos(' + (90 - v.m) + ')×cos(' + v.m + ')'], but = MEP.arrondiReel(v.calcul, 1);
            if (K.net(v.calcul, 1) && autres.every(function (c) { return MEP.arrondiReel(c, 1).egale(but); })) break;
          }
          v.cle = 'q' + v.hyp; x = K.resultat(v.calcul, 1);
        } else {
          do {
            if (cas === 2) { v.hyp = alea.entier(3, 22); v.s = 2 * alea.entier(20, 65); v.m = 90 - v.s / 2; }
            if (cas === 3) { v.adj = alea.entier(2, 22); v.m = K.angle(alea, 25, 70); }
            if (cas === 4) { v.hyp = alea.entier(3, 22); v.m = 30; }
            x = K.resultat(cas === 2 ? '2×' + v.hyp + '×cos(' + v.m + ')' : cas === 3 ? v.adj + '/cos(' + v.m + ')' : v.hyp + '×cos(30)', 1);
          } while (v.m === 60 || !K.net(x.calcul, 1));
          v.cle = cas + ':' + (v.hyp || v.adj);
        }
        v.att = guide ? exo.attendus(v, x) : { x: x };
        return K.pose(v, alea);
      });
    },
    attendus: function (q, x) {
      const K = MEP.cos4G4, sommet = q.cas === 4 ? 'A' : 'B', lettres = { n: K.longueur(q, 'C' + sommet, 'Numérateur'), d: K.longueur(q, 'AB', 'Dénominateur') };
      if (q.cas === 1) return Object.assign(lettres, { n2: K.nombre(q.adj, 'Numérateur'), d2: K.nombre(q.hyp, 'Dénominateur'), x: x });
      if (q.cas === 3) return Object.assign(lettres, { l: K.nombre(q.adj, 'Longueur'), m: K.nombre(q.m, 'Mesure de l’angle'), x: x });
      if (q.cas === 5) return { l: K.nombre(q.hyp, 'Longueur'), m: K.nombre(q.m, 'Mesure de l’angle'), l2: K.nombre(q.k, 'Longueur'), m2: K.nombre(q.m2, 'Mesure de l’angle'), x: x };
      return Object.assign({ u: K.nombre(q.m, 'Mesure de l’angle') }, lettres, { l: K.nombre(q.hyp, 'Longueur'), m: K.nombre(q.m, 'Mesure de l’angle'), x: x });
    },
    verifier: function (q, r) { return MEP.cos4G4.verifier(q, r); },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { return MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    consigne: function (q, champ) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, cm = ' cm', fr = function (a, x, y) { return K.p(K.cos(MEP.chapeau(n(a)), champ(x), champ(y))); };
      const t = 'Le triangle ' + n('ABD'), iso = t + ' est isocèle en ' + n('A') + ', avec ', pied = '. Le point ' + n('C') + ' est le pied de la hauteur issue de ' + n('A') + '.', l = [];
      if (q.cas === 1) {
        l.push(K.p('Trouve la mesure de l’angle ', MEP.chapeau(n('ABD')), '.'), K.p(iso + n('AB') + ' = ' + q.hyp + cm + ' et ' + n('BD') + ' = ' + 2 * q.adj + cm + pied));
        if (q.guide) l.push(fr('ABD', 'n', 'd'), fr('ABD', 'n2', 'd2'));
        return l.concat(K.p(K.f(K.ang(q, 'ABD') + ' ≈ {x}"°"', champ), K.auDegre));
      }
      if (q.cas === 2) {
        l.push(K.p('Trouve la longueur du segment [' + n('BD') + '].'), K.p(iso, K.f(K.ang(q, 'BAD') + ' = ' + q.s + '"°"'), ' et ' + n('AB') + ' = ' + q.hyp + cm + pied));
        if (q.guide) l.push(K.p(K.f(K.ang(q, 'ABD') + ' = {u}"°"', champ)), fr('ABD', 'n', 'd'), K.p(K.f(n('BD') + ' = 2×{l}×cos({m}"°")', champ)));
        return l.concat(K.p(K.f(n('BD') + ' ≈ {x} "cm"', champ), K.auMm));
      }
      if (q.cas === 3) {
        l.push(K.p('Trouve la longueur du segment [' + n('AB') + '].'), K.p(iso, K.f(K.ang(q, 'ABD') + ' = ' + q.m + '"°"'), ' et ' + n('BD') + ' = ' + 2 * q.adj + cm + pied));
        if (q.guide) l.push(fr('ABD', 'n', 'd'), K.p(MEP.html('span', { style: 'display:inline-block' }, [n('AB') + ' = ', MEP.fraction(champ('l'), MEP.html('span', {}, ['cos( ', champ('m'), '° )']))])));
        return l.concat(K.p(K.f(n('AB') + ' ≈ {x} "cm"', champ), K.auMm));
      }
      if (q.cas === 4) {
        l.push(K.p('Trouve la longueur de la hauteur [' + n('AC') + '].'), K.p(t + ' est équilatéral, avec ' + n('AB') + ' = ' + q.hyp + cm + pied));
        if (q.guide) l.push(K.p(K.f(K.ang(q, 'BAC') + ' = {u}"°"', champ)), fr('BAC', 'n', 'd'), K.p(K.f(n('AC') + ' = {l}×cos({m}"°")', champ)));
        return l.concat(K.p(K.f(n('AC') + ' ≈ {x} "cm"', champ), K.auMm));
      }
      l.push(K.p('Trouve la longueur du segment [' + n('BD') + '].'), K.p('Dans le triangle ' + n('ABD') + ', on a ' + n('AB') + ' = ' + q.hyp + cm + ', ' + n('AD') + ' = ' + MEP.nb(q.k).texte() + cm + ', ', K.f(K.ang(q, 'ABD') + ' = ' + q.m + '"°"'), ' et ', K.f(K.ang(q, 'ADB') + ' = ' + q.m2 + '"°"'), pied));
      if (q.guide) l.push(K.p(K.f(n('BC') + ' = {l}×cos({m}"°")', champ)), K.p(K.f(n('CD') + ' = {l2}×cos({m2}"°")', champ)));
      return l.concat(K.p(K.f(n('BD') + ' ≈ {x} "cm"', champ), K.auMm));
    },
    explication: function (q) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, x = K.solution(q).x, milieu = 'La hauteur issue du sommet principal est aussi une médiane : ' + n('C') + ' est le milieu de [' + n('BD') + '].';
      if (q.cas === 1) return K.lignes([[milieu + ' Donc ' + n('BC') + ' = ' + q.adj + ' cm.']].concat(K.expliquer(q, 'ABC', { adj: q.adj, hyp: q.hyp }, x)));
      if (q.cas === 2) return K.lignes([['Les angles à la base sont égaux : ', K.f(K.ang(q, 'ABD') + ' = (180−' + q.s + ')/2 = ' + q.m), ' (en degrés).'], [milieu], [K.f(n('BC') + ' = ' + q.hyp + '×cos(' + q.m + ')'), ', donc ', K.f(n('BD') + ' = 2×' + q.hyp + '×cos(' + q.m + ') ≈ ' + x), '.']]);
      if (q.cas === 3) return K.lignes([[milieu + ' Donc ' + n('BC') + ' = ' + q.adj + ' cm.']].concat(K.expliquer(q, 'ABC', { adj: q.adj, m: q.m }, x)));
      if (q.cas === 4) return K.lignes([['Chaque angle d’un triangle équilatéral mesure 60° et la hauteur est aussi une bissectrice : ', K.f(K.ang(q, 'BAC') + ' = 60/2 = 30'), ' (en degrés).']].concat(K.expliquer(q, 'BAC', { hyp: q.hyp, m: 30 }, x)));
      return K.lignes([['Dans les triangles rectangles ' + n('ABC') + ' et ' + n('ADC') + ' : ', K.f(n('BC') + ' = ' + q.hyp + '×cos(' + q.m + ')'), ' et ', K.f(n('CD') + ' = ' + q.k + '×cos(' + q.m2 + ')'), '.'], [K.f(n('BD') + ' = ' + n('BC') + '+' + n('CD') + ' ≈ ' + x), ' : on n’arrondit qu’à la fin.']]);
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, r = Math.PI / 180, m = q.m || Math.acos(q.adj / q.hyp) / r, mB = q.cas === 4 ? 60 : m, hyp = q.hyp || q.adj / Math.cos(mB * r), h = hyp * Math.sin(mB * r), bc = hyp * Math.cos(mB * r), cd = q.cas === 5 ? h / Math.tan(q.m2 * r) : bc;
      const f = { points: { A: [0, h], B: [-bc, 0], C: [0, 0], D: [cd, 0] }, polygones: ['ABD'], segments: ['AC'], droits: ['ACB'], tour: q.tour, cote: 1, titre: 'Triangle ' + MEP.t4.nom(q, 'ABD') + ' et sa hauteur issue de ' + q.n.A, mesures: [], angles: [], marques: q.cas === 5 ? {} : { AB: 2, AD: 2 } };
      if (q.cas === 5) { f.mesures = [['AB', K.cm(q.hyp), 'D'], ['AD', K.cm(q.k), 'B']]; f.angles = [['ABD', q.m + '°'], ['ADB', q.m2 + '°']]; }
      else {
        if (q.hyp) f.mesures.push(['AB', K.cm(q.hyp), 'D']); else f.mesures.push(['AB', '?', 'D']);
        if (q.cas < 4) f.longue = ['BD', q.adj ? K.cm(2 * q.adj) : '?', 'A'];
        f.cadre = [95, 80, 410, 220];
        if (q.cas === 1) f.angles.push(['ABD', '?']);
        if (q.cas === 2) f.angles.push(['BAD', q.s + '°', 34, true]);
        if (q.cas === 3) f.angles.push(['ABD', q.m + '°']);
      }
      K.figure(zone, q, f);
    },
    aide: function (zone) {
      const K = MEP.cos4G4, G = MEP.g3, P = { E: [170, 40], F: [50, 160], H: [170, 160], G: [290, 160] }, svg = G.feuille(zone, [0, 0, 340, 200], 'Triangle EFG isocèle en E et sa hauteur [EH]', 'schema');
      G.dessiner(svg, { points: P, polygones: ['EFG'], segments: ['EH'], droits: ['EHF'], marques: { EF: 2, EG: 2 } });
      K.liste(zone, [
        'La hauteur [EH] partage le triangle EFG en deux triangles rectangles en H.',
        'Si EFG est isocèle en E, cette hauteur est aussi une médiane et une bissectrice : H est le milieu de [FG], et l’angle de sommet E est partagé en deux angles égaux.',
        ['Dans le triangle EFH rectangle en H : ', K.f('cos(ang(EFH)) = FH/EF'), ' et ', K.f('cos(ang(FEH)) = EH/EF'), '.'],
        'La somme des angles d’un triangle est égale à 180°. Si le triangle est isocèle, ses deux angles à la base sont égaux.',
        'Dans un triangle quelconque, calcule FH puis HG, chacun dans son triangle rectangle : FG = FH + HG.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
