/*
 * 4N2s6ex4.js — « Problèmes (niveau 1) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '4N2s6ex4',
    titre: 'Problèmes (niveau 1)',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct, mais simplifie ce résultat !', pourcent: 'Correct, mais il manque quelque chose : le signe % !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', faux: 'Faux !' },

    // Première part a/b (ou a %), puis c/d (ou c %) du reste.
    tirer: function (numero, alea) {
      const D = MEP.divisions4N2, q = { numero: numero, min: alea.entier(3, 8) };
      let n;
      if (numero < 4) {
        do {
          n = alea.entier(20, 36);
          q.b = alea.entier(3, 3 + Math.round(n / 2)); q.d = alea.entier(3, 3 + Math.round(n / 2));
          q.a = alea.entier(1, q.b - 1); q.c = numero === 3 ? 1 : alea.entier(1, q.d - 1);
        } while (q.b > 9 * q.a || n % (q.b * q.d) !== 0);
      } else do { q.a = alea.entier(51, 99); q.c = alea.entier(50, 99); q.b = q.d = 100; } while (q.a * q.c % 100 !== 0);
      q.f = D.reduire([q.c * (q.b - q.a), q.b * q.d]);
      return q;
    },
    // « la moitié », « un tiers »… ou « les 3/4 »
    mots: function (n, d) {
      const f = MEP.divisions4N2.reduire([n, d]);
      return f[0] === 1 ? [['la moitié', 'un tiers', 'un quart', 'un cinquième', 'un sixième', 'un septième', 'un huitième', 'un neuvième', 'un dixième', 'un onzième', 'un douzième'][f[1] - 2]] : ['les ', MEP.divisions4N2.ensemble(f.join('/'))];
    },
    consigne: function (q, champ) {
      const F = exo.mots(q.a, q.b), G = exo.mots(q.c, q.d), h = MEP.html;
      const t = [
        function () { return ['Dans une classe de quatrième d’un collège français, '].concat(F, ' des élèves ont eu la moyenne à un contrôle. Parmi ceux qui n’ont pas eu la moyenne, ', G, ' ont eu moins de ' + q.min + '. Calcule la fraction des élèves de la classe qui ont eu moins de ' + q.min + '.'); },
        function () { return ['Sur la chaîne de télévision préférée de Matthieu, '].concat(F, ' des émissions sont des dessins animés. Parmi les émissions qui ne sont pas des dessins animés, ', G, ' sont des publicités. Calcule la fraction des émissions qui sont des publicités.'); },
        function () { return ['Brian achète une console de jeu vidéo. Il paie '].concat(F, ' du prix au comptant et le reste en ' + q.d + ' mensualités égales. Calcule la fraction du prix total que représente chaque mensualité.'); },
        function () { return ['Marine utilise ' + q.a + ' % d’un paquet de farine pour faire un gâteau. Les ' + q.c + ' % du reste lui servent à faire des crêpes. Calcule le pourcentage du paquet de farine utilisé pour les crêpes.']; },
        function () { return ['La sécurité sociale de Caroline rembourse ' + q.a + ' % des frais de consultation médicale, et sa mutuelle rembourse en plus ' + q.c + ' % de ce qu’il reste à payer. Calcule le pourcentage des frais de consultation médicale remboursés par la mutuelle.']; }
      ][q.numero - 1]();
      return [h('p', {}, t), h('p', {}, ['Réponse : ', q.numero < 4 ? MEP.fraction(champ('num'), champ('den')) : champ('taux')])];
    },
    taux: function (q) { return q.c * (100 - q.a) / 100; },
    saisie: function (q) { return q.numero < 4 ? MEP.etapes4N2.saisieFraction() : { type: 'champs', touches: MEP.divisions4N2.CHIFFRES.concat(',', '%'), max: 6, champs: { taux: { etiquette: 'Pourcentage' } } }; },
    verifier: function (q, r) {
      if (q.numero < 4) return MEP.etapes4N2.verifierFraction(q.f, r);
      const t = r && r.taux || '', m = /^(\d+(?:,\d+)?)(%?)$/.exec(t);
      if (!t) return 'vide';
      if (!m) return 'ecriture';
      if (/^0\d/.test(t) || /,\d*0%?$/.test(t)) return 'zeros';
      return m[1] !== String(exo.taux(q)) ? 'faux' : m[2] ? 'juste' : 'pourcent';
    },
    solution: function (q) { return q.numero < 4 ? MEP.etapes4N2.solutionFraction(q.f) : { taux: exo.taux(q) + '%' }; },
    exemples: function (q) {
      if (q.numero < 4) return MEP.etapes4N2.exemplesFraction(q.f);
      const t = exo.taux(q);
      return [[{ taux: String(t) }, 'pourcent'], [{ taux: q.c + '%' }, 'faux'], [{ taux: '%' }, 'ecriture'], [{ taux: '0' + t + '%' }, 'zeros'], [{ taux: t + ',0%' }, 'zeros']];
    },
    explication: function (q) {
      const D = MEP.divisions4N2, p = D.p, e = D.ensemble, s = D.simple, R = s([q.b - q.a, q.b]), n = q.numero;
      if (n > 3) return [p('Il reste 100 % − ' + q.a + ' % = ' + (100 - q.a) + ' % ' + (n === 4 ? 'de la farine.' : 'des frais à payer.')),
        p([q.c + ' % de ' + (100 - q.a) + ' %, c’est ', e(q.c + '/100×' + (100 - q.a) + '/100=' + exo.taux(q) + '/100'), ', c’est-à-dire ' + exo.taux(q) + ' % ' + (n === 4 ? 'du paquet de farine.' : 'des frais de consultation.')])];
      const reste = D.reduire([q.b - q.a, q.b]), part = D.reduire([q.c, q.d]), x = [reste[0] * part[0], reste[1] * part[1]];
      const calcul = (n === 3 ? R + '÷' + q.d + '=' + R + '×1/' + q.d : s([q.c, q.d]) + '×' + R) + '=' + (D.pgcd(x[0], x[1]) > 1 ? x.join('/') + '=' : '') + s(q.f);
      return [p([['Les élèves qui n’ont pas eu la moyenne : ', 'Les émissions qui ne sont pas des dessins animés : ', 'La part qui reste à payer : '][n - 1], e('1−' + s([q.a, q.b]) + '=' + R), [' des élèves.', ' des émissions.', ' du prix.'][n - 1]]),
        p([['La part des élèves qui ont eu moins de ' + q.min + ' : ', 'La part des publicités : ', 'Une mensualité : '][n - 1], e(calcul), [' des élèves.', ' des émissions.', ' du prix total.'][n - 1]])];
    },
    aide: function (zone) { MEP.etapes4N2.aideProblemes(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
