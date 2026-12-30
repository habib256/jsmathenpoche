/*
 * 4N5s3ex5.js — « Fractions (niveau 2) »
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
    id: '4N5s3ex5',
    titre: 'Fractions (niveau 2)',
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
      Object.assign(l[0], { e: '(' + x + '−' + q.a + ')/' + q.b + '−' + q.c + '=' + q.d + x + '+' + q.e, P: q.b, n: [x + '−' + q.a, String(q.b * q.c), q.b * q.d + x, String(q.b * q.e)], s1: '−', s2: '+', m: [1, -q.a - q.b * q.c, q.b * q.d, q.b * q.e] });
      q = J(tous, function (t) { t.P = ppcm(t.c, t.e); return t.P !== t.c && t.P !== t.e && t.a !== t.f && p(t.b, t.c) === 1 && p(t.d, t.e) === 1; }); x = l[1].x; P = q.P;
      Object.assign(l[1], { e: q.a + '−(' + x + '+' + q.b + ')/' + q.c + '=' + q.f + '+(' + q.d + '−' + x + ')/' + q.e, P: P, n: [String(q.a * P), P / q.c + x + '+' + q.b * P / q.c, String(q.f * P), q.d * P / q.e + '−' + P / q.e + x], s1: '−', s2: '+', m: [-P / q.c, q.a * P - q.b * P / q.c, -P / q.e, q.d * P / q.e + q.f * P], k1: true, k2: true });
      q = J(tous, function (t) { return p(t.a, t.b) === 1 && p(t.d, t.e) === 1; }); x = l[2].x; P = ppcm(q.b, q.e);
      Object.assign(l[2], { e: q.a + '/' + q.b + '−' + q.c + x + '=(' + q.d + x + ')/' + q.e + '+' + q.f, P: P, n: [String(q.a * P / q.b), q.c * P + x, S([[q.d * P / q.e, x]]), String(q.f * P)], s1: '−', s2: '+', m: [-q.c * P, q.a * P / q.b, q.d * P / q.e, q.f * P], k1: true });
      q = J(tous, function (t) { t.P = ppcm(ppcm(t.b, t.e), t.g); return t.P < 61 && p(t.a, t.b) === 1 && p(t.c, t.e) === 1 && p(t.d, t.e) === 1 && p(t.f, t.g) === 1; }); x = l[3].x; P = q.P;
      Object.assign(l[3], { e: q.a + '/' + q.b + '−(' + q.c + x + '−' + q.d + ')/' + q.e + '=(' + q.f + x + ')/' + q.g + '+' + q.h, P: P, n: [String(q.a * P / q.b), q.c * P / q.e + x + '−' + q.d * P / q.e, S([[q.f * P / q.g, x]]), String(q.h * P)], s1: '−', s2: '+', m: [-q.c * P / q.e, q.a * P / q.b + q.d * P / q.e, q.f * P / q.g, q.h * P], k1: true });
      q = J(tous, function (t) { t.P = ppcm(ppcm(t.c, t.e), ppcm(t.g, t.h)); return t.P !== t.g && t.P < 71 && p(t.a, t.c) === 1 && p(t.b, t.c) === 1 && p(t.d, t.e) === 1 && p(t.f, t.g) === 1; }); x = l[4].x; P = q.P;
      Object.assign(l[4], { e: '(' + q.a + '−' + q.b + x + ')/' + q.c + '+' + q.d + '/' + q.e + '=' + q.f + '/' + q.g + '−' + x + '/' + q.h, P: P, n: [q.a * P / q.c + '−' + q.b * P / q.c + x, String(q.d * P / q.e), String(q.f * P / q.g), S([[P / q.h, x]])], s1: '+', s2: '−', m: [-q.b * P / q.c, q.a * P / q.c + q.d * P / q.e, -P / q.h, q.f * P / q.g], k1: true, k2: true });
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
      zone.append(I.para('Exemple : $11−(x+5)/12=(2−x)/15$.'), I.liste(['Le dénominateur commun est 60 : $660/60−(5x+25)/60=(8−4x)/60$.', 'On multiplie les deux membres par 60. Attention au signe − devant la fraction : $660−(5x+25)=8−4x$, soit $635−5x=8−4x$.', 'On résout cette équation, qui n’a plus de dénominateur.'], true));
      MEP.resolution4N5.aide(zone, ['635−5x=8−4x']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
