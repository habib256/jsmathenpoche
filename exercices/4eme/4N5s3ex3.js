/*
 * 4N5s3ex3.js — « Avec des parenthèses »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Cinq équations (partie.serie) : aux questions impaires on développe, aux questions paires on résout.
  const exo = {
    id: '4N5s3ex3',
    titre: 'Avec des parenthèses',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut choisir une conclusion et compléter la zone de saisie !', incomplet: 'Il faut compléter la zone de saisie !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !', non_reduite: 'Faux ! Tu n’as pas réduit complètement !' },
    preparer: function (alea) {
      const J = MEP.guide4N5.jusqua, R = MEP.resolution4N5, S = R.somme, e = function (min, max) { return alea.entier(min, max); }, x = function () { return MEP.ineg.lettre(alea); };
      const tous = function () { return { a: e(2, 10), b: e(2, 10), c: e(2, 10), d: e(2, 10), e: e(2, 10), f: e(2, 10) }; };
      // m : coefficients [de l'inconnue, constant] de chaque membre développé et réduit
      const faire = function (y, e1, brut, m, ordre) {
        const p = [[m[0], y], [m[1]]], q = [[m[2], y], [m[3]]], g = m[0] - m[2], h = m[3] - m[1];
        return { e: e1, brut: brut, g: S(ordre[0] ? p.reverse() : p), d: S(ordre[1] ? q.reverse() : q), s: g ? R.quotient(h, g) : h ? 'aucune' : 'toutes' };
      };
      let y = x(), q = J(function () { const t = tous(); t.c = e(1, 9); t.e = e(1, 9); return t; }, function (t) { return t.a * t.b !== t.d * t.f; });
      const l = [faire(y, q.a + '(' + q.b + y + '+' + q.c + ')=' + q.d + '(' + q.e + '+' + q.f + y + ')', [q.a + '×' + q.b + y + '+' + q.a + '×' + q.c, q.d + '×' + q.e + '+' + q.d + '×' + q.f + y], [q.a * q.b, q.a * q.c, q.d * q.f, q.d * q.e], [0, 1])];
      y = x(); q = tous();
      l.push(faire(y, '−' + q.a + '(' + y + '−' + q.b + ')=' + q.c + '(' + y + '+' + q.d + ')', ['−' + q.a + '×' + y + '+' + q.a + '×' + q.b, q.c + '×' + y + '+' + q.c + '×' + q.d], [-q.a, q.a * q.b, q.c, q.c * q.d], [0, 0]));
      y = x(); q = J(tous, function (t) { return t.d !== t.a * t.b; });
      l.push(faire(y, q.a + '(1−' + q.b + y + ')=' + q.c + '−(' + q.d + y + '+' + q.e + ')', [q.a + '×1−' + q.a + '×' + q.b + y, q.c + '−' + q.d + y + '−' + q.e], [-q.a * q.b, q.a, -q.d, q.c - q.e], [1, 1]));
      y = x(); q = J(function () { return { a: e(2, 9), b: e(2, 9), c: e(2, 9), d: e(2, 10) }; }, function (t) { return t.a !== t.b * t.c; });
      l.push(faire(y, q.a + '(' + y + '−1)−' + q.b + '(' + q.c + y + '+1)=' + q.d, [q.a + '×' + y + '−' + q.a + '×1−' + q.b + '×' + q.c + y + '−' + q.b + '×1', String(q.d)], [q.a - q.b * q.c, -q.a - q.b, 0, q.d], [0, 0]));
      y = x(); q = J(function () { const t = { d: e(2, 10), e: e(2, 10), f: e(2, 10), a: e(2, 20) }; t.b = t.d * t.f; t.c = t.d * t.e - t.a; return t; }, function (t) { return t.b < 51 && t.c > 1 && t.c < 21; });
      l.push(faire(y, q.a + '−(' + q.b + y + '−' + q.c + ')=' + q.d + '(' + q.e + '−' + q.f + y + ')', [q.a + '−' + q.b + y + '+' + q.c, q.d + '×' + q.e + '−' + q.d + '×' + q.f + y], [-q.b, q.a + q.c, -q.b, q.d * q.e], [0, 1]));
      return l;
    },
    tirer: function (numero, alea, partie) {
      const i = Math.floor((numero - 1) / 2), r = (partie && partie.serie || exo.preparer(alea))[i], y = /[a-z]/.exec(r.e)[0], E = '$' + r.e + '$';
      if (numero % 2 === 0) return { lettres: [], t: [{ resoudre: { e: r.g + '=' + r.d, s: r.s }, lignes: ['L’équation ' + E + ' a été transformée en $' + r.g + '=' + r.d + '$.'] }] };
      return { lettres: [y], t: [{ touches: ['×'], echange: ['g', 'd'], lignes: ['On souhaite résoudre l’équation ' + E + '.', 'Tu vas tout d’abord développer chaque membre' + (numero > 3 ? ', puis réduire.' : '.'), 'Étape facultative, non évaluée :', '{b1} $=$ {b2}', 'Ta réponse :', '{g} $=$ {d}'],
        champs: { b1: { but: r.brut[0], facultatif: true, max: 22, etiquette: 'Étape facultative, membre de gauche' }, b2: { but: r.brut[1], facultatif: true, max: 18, etiquette: 'Étape facultative, membre de droite' }, g: { but: r.g, max: 12, etiquette: 'Membre de gauche' }, d: { but: r.d, max: 12, etiquette: 'Membre de droite' } },
        cor: ['On développe : $' + r.brut[0] + '=' + r.brut[1] + '$.', 'On obtient : $' + r.g + '=' + r.d + '$.'] }] };
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('On développe avec la distributivité : $k(a+b)=ka+kb$ et $k(a−b)=ka−kb$.'), I.liste(['Exemple : $20(3x+11)=20×3x+20×11=60x+220$.', 'Un signe − devant une parenthèse change les signes : $12−(5x−1)=12−5x+1=−5x+13$.']), I.para('On résout ensuite l’équation obtenue.'));
      MEP.resolution4N5.aide(zone, ['60x+220=20x−20']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
