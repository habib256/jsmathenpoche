/*
 * 4N5s3ex4.js — « Fractions (niveau 1) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Cinq équations (partie.serie) : aux questions impaires on supprime les dénominateurs, aux questions paires on résout.
  // Une équation : { x, e, P (dénominateur commun), n (numérateurs, deux par membre au plus), s1, s2 (signe écrit entre deux fractions), m : [coefficient, constante] de chaque membre }
  const exo = {
    id: '4N5s3ex4',
    titre: 'Fractions (niveau 1)',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut choisir une conclusion et compléter la zone de saisie !', incomplet: 'Il faut compléter la zone de saisie !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !', non_reduite: 'Faux ! Tu n’as pas réduit complètement !' },
    preparer: function (alea) {
      const G = MEP.guide4N5, J = G.jusqua, p = G.pgcd, S = MEP.resolution4N5.somme, e = function () { return alea.entier(2, 10); }, ppcm = function (u, v) { return u * v / p(u, v); };
      const tous = function () { return { a: e(), b: e(), c: e(), d: e(), e: e(), f: e(), g: e(), h: e() }; };
      const l = [0, 1, 2, 3, 4].map(function () { return { x: MEP.ineg.lettre(alea) }; });
      let q, P, x;
      q = tous(); x = l[0].x;
      Object.assign(l[0], { e: '1/' + q.a + x + '−' + q.b + '=' + q.c, P: q.a, n: [x, String(q.a * q.b), String(q.a * q.c)], s1: '−', m: [1, -q.a * q.b, 0, q.a * q.c] });
      q = J(tous, function (t) { return p(t.a, t.b) === 1 && t.b * (t.c + t.d) < 100; }); x = l[1].x;
      Object.assign(l[1], { e: '−' + q.a + '/' + q.b + x + '+' + q.c + '=−' + q.d, P: q.b, n: ['−' + q.a + x, String(q.b * q.c), '−' + q.b * q.d], s1: '+', m: [-q.a, q.b * q.c, 0, -q.b * q.d] });
      q = J(tous, function (t) { return p(t.c, t.d) === 1; }); x = l[2].x; P = ppcm(q.b, q.d);
      Object.assign(l[2], { e: '−' + q.a + x + '−1/' + q.b + '=' + q.c + '/' + q.d, P: P, n: ['−' + q.a * P + x, String(P / q.b), String(q.c * P / q.d)], s1: '−', m: [-q.a * P, -P / q.b, 0, q.c * P / q.d] });
      q = J(tous, function (t) { t.P = ppcm(ppcm(t.a, t.d), t.f); return t.d !== t.a * t.c && p(t.c, t.d) === 1 && p(t.e, t.f) === 1 && t.P !== t.a * t.d * t.f && t.P < 100; }); x = l[3].x; P = q.P;
      Object.assign(l[3], { e: x + '/' + q.a + '−' + q.b + '=(' + q.c + x + ')/' + q.d + '+' + q.e + '/' + q.f, P: P, n: [S([[P / q.a, x]]), String(q.b * P), S([[q.c * P / q.d, x]]), String(q.e * P / q.f)], s1: '−', s2: '+', m: [P / q.a, -q.b * P, q.c * P / q.d, q.e * P / q.f] });
      q = J(tous, function (t) { t.P = ppcm(ppcm(t.b, t.d), ppcm(t.f, t.h)); return t.c * t.h !== t.d * t.g && p(t.a, t.b) === 1 && p(t.c, t.d) === 1 && p(t.e, t.f) === 1 && p(t.g, t.h) === 1 && t.P !== t.b * t.d * t.f * t.h && t.P < 100; }); x = l[4].x; P = q.P;
      Object.assign(l[4], { e: q.a + '/' + q.b + '+(' + q.c + x + ')/' + q.d + '=' + q.e + '/' + q.f + '+(' + q.g + x + ')/' + q.h, P: P, n: [String(q.a * P / q.b), S([[q.c * P / q.d, x]]), String(q.e * P / q.f), S([[q.g * P / q.h, x]])], s1: '+', s2: '+', m: [q.c * P / q.d, q.a * P / q.b, q.g * P / q.h, q.e * P / q.f], k1: true, k2: true });
      return l;
    },
    tirer: function (numero, alea, partie) {
      const S = MEP.resolution4N5.somme, r = (partie && partie.serie || exo.preparer(alea))[Math.floor((numero - 1) / 2)], x = r.x, P = r.P, E = '$' + r.e + '$', k = r.m[0] - r.m[2], h = r.m[3] - r.m[1];
      const membre = function (a, b, avant) { const l = [[a, x], [b]]; return S(avant ? l.reverse() : l); }, g = membre(r.m[0], r.m[1], r.k1), d = membre(r.m[2], r.m[3], r.k2);
      if (numero % 2 === 0) return { lettres: [], t: [{ resoudre: { e: g + '=' + d, s: MEP.resolution4N5.quotient(h, k) }, lignes: ['L’équation ' + E + ' a été transformée en $' + g + '=' + d + '$.'] }] };
      const f = function (t) { return '(' + t + ')/' + P; }, quatre = r.n.length > 3, N = function (i) { return { but: r.n[i], somme: true, max: 10, etiquette: 'Numérateur ' + (i + 1) }; };
      const t = { touches: ['×', '('], echange: ['g', 'd'], lignes: ['On souhaite résoudre l’équation ' + E + '.', 'Réduis d’abord chaque membre au même dénominateur, puis simplifie.', 'On réduit au même dénominateur :', '$' + f('{n0}') + r.s1 + f('{n1}') + '=' + f('{n2}') + (quatre ? r.s2 + f('{n3}') : '') + '$', 'On simplifie, en supprimant les dénominateurs, puis on réduit :', '{g} $=$ {d}'],
        champs: { n0: N(0), n1: N(1), n2: N(2) }, sommes: [{ n: ['n0', 'n1'], signe: r.s1, but: g }, quatre ? { n: ['n2', 'n3'], signe: r.s2, but: d } : { n: ['n2'], but: d }],
        cor: ['Au même dénominateur : $' + f(r.n[0]) + r.s1 + f(r.n[1]) + '=' + f(r.n[2]) + (quatre ? r.s2 + f(r.n[3]) : '') + '$.', 'On multiplie les deux membres par ' + P + ', puis on réduit : $' + g + '=' + d + '$.'] };
      if (quatre) t.champs.n3 = N(3);
      t.champs.g = { but: g, max: 12, etiquette: 'Membre de gauche' };
      t.champs.d = { but: d, max: 12, etiquette: 'Membre de droite' };
      return { lettres: [x], t: [t] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Exemple : $x/12+3=x/15−1/20$.'), I.liste(['Le dénominateur commun est 60 : $(5x)/60+180/60=(4x)/60−3/60$.', 'On multiplie les deux membres par 60 : $5x+180=4x−3$.', 'On résout cette équation, qui n’a plus de dénominateur.'], true));
      MEP.resolution4N5.aide(zone, ['5x+180=4x−3']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
