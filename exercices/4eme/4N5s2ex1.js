/*
 * 4N5s2ex1.js — « Formes ax = b et x + a = b »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Cinq équations (partie.serie) ; chacune sert à deux questions : résolution mentale, puis opération sur les deux membres.
  const exo = {
    id: '4N5s2ex1',
    titre: 'Formes ax = b et x + a = b',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', operation: 'Écris aussi l’opération devant le nombre !' },
    messages: { faux: 'Faux !', non_reduite: 'Faux ! Termine le calcul !' },
    preparer: function (alea) {
      const J = MEP.guide4N5.jusqua, e = function (min, max) { return alea.entier(min, max); }, somme = function () { return { a: e(3, 22), b: e(5, 24) }; };
      return [J(somme, function (q) { return q.a < q.b; }), J(somme, function (q) { return q.a > q.b; }), somme(), J(function () { return { a: e(3, 12), b: e(5, 84) }; }, function (q) { return q.b % q.a === 0 && q.b > q.a && q.b / q.a < 11; }), { a: e(3, 12), b: e(2, 11) }]
        .map(function (q, i) { q.x = MEP.ineg.lettre(alea); q.genre = i; return q; });
    },
    tirer: function (numero, alea, partie) {
      const G = MEP.guide4N5, d = (partie && partie.serie || exo.preparer(alea))[Math.floor((numero - 1) / 2)], a = d.a, b = d.b, x = d.x, i = d.genre;
      const s = G.n(i < 2 ? b - a : i === 2 ? a + b : i === 3 ? b / a : a * b), g = i < 2 ? x + '+' + a : i === 2 ? x + '−' + a : i === 3 ? a + x : x + '/' + a, eq = '$' + g + '=' + b + '$';
      const inverse = i < 2 ? '−' + a : i === 2 ? '+' + a : '×' + a, S = { but: s, max: 4 }, q = { lettres: [] };
      if (numero % 2) {
        const preuve = i < 2 ? G.n(b - a) + '+' + a : i === 2 ? s + '−' + a : i === 3 ? a + '×' + s : s + '÷' + a;
        q.t = [{ lignes: ['Le but de cette question est de calculer la valeur de l’inconnue $' + x + '$, solution de l’équation ' + eq + ', c’est-à-dire la valeur du nombre $' + x + '$ pour laquelle l’égalité ' + eq + ' est vérifiée.', 'Observe le schéma, puis détermine mentalement la solution de cette équation : {s}'],
          champs: { s: S }, figure: { schema: [x, i < 2 ? '+ ' + a : i === 2 ? '− ' + a : i === 3 ? '× ' + a : '÷ ' + a, String(b)] }, cor: ['La solution est $' + x + '=' + s + '$, car $' + preuve + '=' + b + '$.'] }];
      } else {
        const quoi = i < 2 ? 'soustraire un même nombre aux' : i === 2 ? 'ajouter un même nombre aux' : i === 3 ? 'diviser par un même nombre différent de 0 les' : 'multiplier par un même nombre différent de 0 les', O = { but: i === 3 ? String(a) : inverse, signe: i !== 3, max: 4 };
        const devient = i === 3 ? '$(' + a + x + ')/{o1}=' + b + '/{o2}$' : '$' + g + '{o1}=' + b + '{o2}$', fait = i === 3 ? '$(' + a + x + ')/' + a + '=' + b + '/' + a + '$' : '$' + g + inverse + '=' + b + inverse + '$';
        q.t = [{ lignes: ['Pour trouver la solution de l’équation ' + eq + ' de la question ' + (numero - 1) + ', on peut appliquer une autre méthode, utile pour les équations plus complexes.', 'On peut ' + quoi + ' deux membres de cette égalité, pour qu’elle reste vérifiée et que le membre de gauche devienne égal à $' + x + '$.',
          'L’équation ' + eq + ' devient ' + devient + ', soit $' + x + '=$ {s1}.', 'On retrouve la solution de l’équation ' + eq + ', qui est {s2}.'],
          touches: i === 4 ? ['×'] : [], plus: true, champs: { o1: O, o2: O, s1: S, s2: S }, cor: ['On obtient ' + fait + ', soit $' + x + '=' + s + '$.', 'La solution de l’équation ' + eq + ' est donc $' + s + '$.'] }];
      }
      return q;
    },
    temps: function (q) { return MEP.guide4N5.temps(q); },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('Une égalité reste vérifiée quand on fait la même opération sur ses deux membres. On choisit l’opération qui laisse l’inconnue seule.'), I.liste([
        '$t+40=65$ : on soustrait 40. $t+40−40=65−40$, donc $t=25$.', '$t−40=65$ : on ajoute 40. $t−40+40=65+40$, donc $t=105$.', '$20t=300$ : on divise par 20. $(20t)/20=300/20$, donc $t=15$.', '$t/20=30$ : on multiplie par 20. $t/20×20=30×20$, donc $t=600$.']),
      I.para('Vérifie toujours en remplaçant l’inconnue par ta réponse.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
