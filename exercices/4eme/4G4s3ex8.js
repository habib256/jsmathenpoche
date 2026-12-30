/*
 * 4G4s3ex8.js — « Figures complexes »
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
  const FAIT = ['', 'hypotenuse', 'angle', 'adjacent', 'hypotenuse', 'angle', 'adjacent', 'adjacent', 'angle', 'hypotenuse', 'angle'];
  // Autres noms du même angle, quand un point de la figure est sur l'un de ses côtés.
  const numeros = function (rang) { return rang === 4 ? ['DBC'] : rang === 7 || rang === 8 ? ['ABE'] : []; };
  // Place du nom du point d'intersection des diagonales, dans l'angle opposé au codage de l'angle droit.
  const coin = function (q) { const p = MEP.cos4G4.polaire(24, 45), c = Math.cos(q.tour * Math.PI / 180), s = Math.sin(q.tour * Math.PI / 180), y = p[1] * q.cote; return [p[0] * c - y * s, p[0] * s + y * c]; };
  const exo = {
    id: '4G4s3ex8',
    titre: 'Figures complexes',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !' },
    // Une figure par question, tirée à l'échelle ; les autres données sont inutiles mais ne se contredisent pas.
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4;
      return K.nouveau(partie, function () {
        const v = { rang: numero, n: K.noms(alea, numero < 7 ? 4 : 5) }, cas = FAIT[numero];
        if (cas === 'angle') {
          let c;
          do c = numero === 10 ? K.quotient(alea, 9, 29, 94) : numero === 2 ? K.quotient(alea, 6, 22, 50) : K.quotient(alea, 5, 22, 60); while (c.a / c.h < ({ 8: .6, 10: .62 }[numero] || 0) || numero >= 8 && c.a / c.h > .87); // place pour les mesures
          v.adj = c.a; v.hyp = c.h; v.cle = 'a' + c.a;
        } else {
          do {
            v.m = numero === 1 ? K.angle(alea, 25, 48) : numero === 6 ? K.angle(alea, 25, 60) : numero === 9 ? K.angle(alea, 32, 45) : K.angle(alea, 25, 65);
            v[cas === 'adjacent' ? 'hyp' : 'adj'] = alea.entier(8, 82);
          } while (!K.net(cas === 'adjacent' ? v.hyp + '×cos(' + v.m + ')' : v.adj + '/cos(' + v.m + ')', 1));
          v.cle = 'l' + (v.adj || v.hyp);
        }
        const hyp = v.hyp || v.adj / Math.cos(v.m * Math.PI / 180), adj = v.adj || v.hyp * Math.cos(v.m * Math.PI / 180);
        if (numero === 1) v.m2 = alea.entier(30, 42);
        if (numero === 2) { v.u = v.hyp + alea.entier(10, 22); if (Math.sqrt(v.u * v.u - v.hyp * v.hyp) > 2.2 * v.hyp) return exo.tirer(numero, alea, partie); }
        if (numero === 3) v.u = Math.max(1, Math.round(adj * alea.entier(50, 110) / 100));
        if (numero === 5) { v.u = v.adj + 3; if (v.u >= .95 * v.hyp) return exo.tirer(numero, alea, partie); }
        if (numero === 6) v.m2 = v.m + 9;
        if (numero === 7) v.u = Math.ceil(adj / Math.cos(alea.entier(25, 40) * Math.PI / 180));
        if (numero === 8) { v.u = v.hyp + 3; v.w = v.adj + 3; }
        if (numero === 9) { v.u = Math.round(hyp * alea.entier(35, 55) / 100); v.m2 = alea.entier(50, 66); }
        if (numero === 10) { v.u = Math.round(adj * alea.entier(52, 62) / 100); v.w = Math.round(Math.sqrt(adj * adj - v.u * v.u) * alea.entier(55, 68) / 100); }
        v.att = exo.attendus(v);
        return K.pose(v, alea);
      });
    },
    attendus: function (q) {
      const K = MEP.cos4G4, autre = numeros(q.rang), b = q.rang === 10 ? 'A' : 'B', a = q.rang === 10 ? 'B' : 'A';
      return { t: K.nomTriangle(q, 'ABC'), s: K.nomPoint(q, 'C'), a: K.nomAngle(q, [a + b + 'C'].concat(autre)), n: K.longueur(q, 'C' + b, 'Numérateur'), d: K.longueur(q, a + b, 'Dénominateur'),
        x: K.resultat(q.m ? q.hyp ? q.hyp + '×cos(' + q.m + ')' : q.adj + '/cos(' + q.m + ')' : 'acos(' + q.adj + '/' + q.hyp + ')', q.m ? 1 : 0) };
    },
    verifier: function (q, r) { return MEP.cos4G4.verifier(q, r); },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { return MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    cible: function (q) { const c = FAIT[q.rang]; return MEP.t4.nom(q, c === 'angle' ? q.rang === 10 ? 'BAC' : 'ABC' : c === 'adjacent' ? 'CB' : 'AB'); },
    but: function (q) { return q.m ? ['Trouve la longueur du segment [' + exo.cible(q) + '].'] : ['Trouve la mesure de l’angle ', MEP.chapeau(exo.cible(q)), '.']; },
    fin: function (q, champ) {
      const K = MEP.cos4G4;
      return MEP.html('span', {}, [q.m ? K.f(exo.cible(q) + ' ≈ {x} "cm"', champ) : K.f('ang(' + exo.cible(q) + ') ≈ {x}"°"', champ), q.m ? K.auMm : K.auDegre]);
    },
    consigne: function (q, champ) {
      const K = MEP.cos4G4;
      return [K.p.apply(null, exo.but(q)), K.p('Le triangle ', champ('t'), ' est rectangle en ', champ('s'), '. On a :'), K.p(K.cos(champ('a'), champ('n'), champ('d'))), K.p('Donc : ', exo.fin(q, champ))];
    },
    explication: function (q) {
      const K = MEP.cos4G4;
      return K.lignes(K.expliquer(q, q.rang === 10 ? 'BAC' : 'ABC', { adj: q.adj, hyp: q.hyp, m: q.m }, K.solution(q).x));
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, r = Math.PI / 180, m = q.m || Math.acos(q.adj / q.hyp) / r, hyp = q.hyp || q.adj / Math.cos(m * r), adj = q.adj || q.hyp * Math.cos(m * r), pol = K.polaire, cm = K.cm;
      const pyt = function (h, c) { return Math.sqrt(h * h - c * c); }, haut = pyt(hyp, adj), f = { tour: q.tour, cote: q.cote, mesures: [], angles: [] }, B = [0, 0];
      if (q.rang === 1) Object.assign(f, { points: { A: [adj, haut], B: B, C: [adj, 0], D: pol(adj * Math.cos(q.m2 * r), -q.m2) }, polygones: ['ABC'], segments: ['BD', 'DC'], droits: ['ACB', 'BDC'], mesures: [['BC', cm(q.adj), 'D', .68]], angles: [['ABC', q.m + '°'], ['CBD', q.m2 + '°', 46]] });
      if (q.rang === 2) Object.assign(f, { points: { A: [hyp, 0], B: B, C: pol(adj, m), D: [hyp, -pyt(q.u, hyp)] }, polygones: ['ABC'], segments: ['BD', 'DA'], droits: ['ACB', 'BAD'], mesures: [['BC', cm(q.adj), 'A'], ['AB', cm(q.hyp), 'C'], ['BD', cm(q.u), 'A']] });
      if (q.rang === 3) Object.assign(f, { points: { A: [adj, haut], B: B, C: [adj, 0], D: [adj, -q.u] }, polygones: ['ABD'], segments: ['BC'], droits: ['ACB'], mesures: [['AB', cm(q.hyp), 'C'], ['CD', cm(q.u), 'B']], angles: [['ABC', q.m + '°']] });
      if (q.rang === 4) Object.assign(f, { points: { A: [hyp, 0], B: B, C: pol(adj, m), D: [adj * Math.cos(m * r), 0] }, polygones: ['ABC'], segments: ['CD'], droits: ['ACB', 'BDC'], mesures: [['BC', cm(q.adj), 'A']], angles: [['ABC', q.m + '°'], ['BAC', 90 - q.m + '°']] });
      if (q.rang === 5) Object.assign(f, { points: { A: [hyp, 0], B: B, C: pol(adj, m), D: pol(q.u, -Math.acos(q.u / hyp) / r), O: [hyp / 2, 0] }, muets: ['O'], rond: ['O', hyp / 2], polygones: ['ABC'], segments: ['BD', 'DA'], droits: ['ACB', 'BDA'], mesures: [['BC', cm(q.adj), 'A'], ['AB', cm(q.hyp), 'C'], ['BD', cm(q.u), 'A']] });
      if (q.rang === 6) Object.assign(f, { points: { A: [hyp, 0], B: B, C: pol(adj, m), D: pol(hyp * Math.cos(q.m2 * r), -q.m2), O: [hyp / 2, 0] }, muets: ['O'], rond: ['O', hyp / 2], polygones: ['ABC'], segments: ['BD', 'DA'], droits: ['ACB', 'BDA'], mesures: [['AB', cm(q.hyp), 'C']], angles: [['ABC', q.m + '°'], ['ABD', q.m2 + '°', 46]] });
      if (q.rang === 7) Object.assign(f, { points: { A: [adj, haut], B: B, C: [adj, 0], D: [adj, -pyt(q.u, adj)], E: [adj + .55 * hyp, 0] }, polygones: ['ABDE'], segments: ['AD', 'BE'], droits: ['ACB'], mesures: [['AB', cm(q.hyp), 'C'], ['BD', cm(q.u), 'C']], angles: [['ABC', q.m + '°']], lettres: { C: coin(q, 1) } });
      if (q.rang === 8) Object.assign(f, { points: { A: [adj, haut], B: B, C: [adj, 0], D: [adj, -pyt(q.u, adj)], E: [adj + q.w, 0] }, polygones: ['ABDE'], segments: ['AD', 'BE'], droits: ['ACB'], mesures: [['AB', cm(q.hyp), 'C'], ['BD', cm(q.u), 'C'], ['BC', cm(q.adj), 'A'], ['CE', cm(q.w), 'D']], lettres: { C: coin(q, 1) } });
      if (q.rang === 9) {
        const A = pol(hyp, m), e = pol(q.u, m + 90), t = 90 - q.m2;
        Object.assign(f, { points: { A: A, B: B, C: [adj, 0], D: pol(adj * Math.cos(t * r), -t), E: [A[0] + e[0], A[1] + e[1]] }, polygones: ['ABC'], segments: ['AE', 'EB', 'BD', 'DC'], droits: ['ACB', 'BDC', 'BAE'], mesures: [['BC', cm(q.adj), 'D', .78], ['AE', cm(q.u), 'B']], angles: [['ABC', q.m + '°', 34], ['BCD', q.m2 + '°']] });
      }
      if (q.rang === 10) { // angle demandé en A
        const t = Math.asin(q.u / adj) / r, ad = pyt(adj, q.u), u = Math.asin(q.w / ad) / r;
        Object.assign(f, { points: { A: B, C: [adj, 0], B: [adj, haut], D: pol(ad, -t), E: pol(Math.sqrt(ad * ad - q.w * q.w), -t - u) }, polygones: ['ABC'], segments: ['CD', 'DA', 'DE', 'EA'], droits: ['ACB', 'ADC', 'AED'], mesures: [['AC', cm(q.adj), 'D', .62], ['AB', cm(q.hyp), 'C'], ['CD', cm(q.u), 'A'], ['DE', cm(q.w), 'A']] });
      }
      f.titre = 'Figure formée de plusieurs triangles';
      K.figure(zone, q, f);
    },
    aide: function (zone) {
      const K = MEP.cos4G4, G = MEP.g3, P = { G: [30, 160], H: [170, 160], K: [170, 35], L: [270, 160] }, svg = G.feuille(zone, [0, 0, 320, 200], 'Triangle GKL et sa hauteur [KH]', 'schema');
      G.dessiner(svg, { points: P, polygones: ['GKL'], segments: ['KH'], droits: ['GHK'] });
      K.liste(zone, [
        ['Cherche d’abord le triangle rectangle où l’on connaît deux des trois informations : un angle aigu, son côté adjacent, l’hypoténuse. Les autres données sont inutiles.'],
        ['Exemple : dans cette figure, si l’on connaît HG et KG, on utilise le triangle GHK, rectangle en H : ', K.f('cos(ang(HGK)) = HG/KG'), '.'],
        ['Tu peux nommer le triangle, les longueurs et l’angle dans l’ordre que tu veux ; le sommet de l’angle se place au milieu.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
