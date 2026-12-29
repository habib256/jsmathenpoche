/*
 * 5N5s4ex4.js — « Grandeurs en pourcentage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const jusqua = function (f, test) { return MEP.fractions.jusqua(f, test); };
  // noms : catégories ; effectifs(q) : leurs effectifs ; total : l'élève calcule aussi la colonne « Total » ; k(q) : pour cent par personne = 100 / total
  const probleme = function (tirer, phrase, noms, total) {
    const somme = function (q) { return q.n.reduce(function (s, v) { return s + v; }, 0); };
    const taux = function (q, v) { return MEP.nb(100 * v).divise(somme(q)); };
    return {
      tirer: function (alea) { return { n: tirer(alea) }; },
      texte: function (q, champ) {
        return [phrase(somme(q)), MEP.tableauDonnees([[''].concat(noms, 'Total'), ['Effectif'].concat(q.n.map(T), total ? champ('t') : T(somme(q))), ['Pourcentage'].concat(noms.map(function (x, i) { return champ('p' + i); }), total ? champ('c') : '100')], { debout: true }), 'Complète le tableau.'];
      },
      reponses: function (q) {
        const r = total ? { t: [somme(q), 'Total, effectif'], c: [100, 'Total, pourcentage'] } : {};
        q.n.forEach(function (v, i) { r['p' + i] = [taux(q, v), noms[i] + ', pourcentage']; });
        return r;
      },
      dire: function (q) {
        return (total ? ['Total des effectifs : ' + q.n.map(T).join(' + ') + ' = ' + T(somme(q)) + '. Le total des pourcentages est 100.'] : [])
          .concat('Le pourcentage est proportionnel à l’effectif, et 100 correspond au total ' + T(somme(q)) + ' :', q.n.map(function (v, i) { return (/^\d/.test(noms[i]) ? 'Montant ' : '') + noms[i] + ' : ' + T(v) + ' × 100 ÷ ' + T(somme(q)) + ' = ' + T(taux(q, v)) + '.'; }), 'Vérification : ' + q.n.map(function (v) { return T(taux(q, v)); }).join(' + ') + ' = 100.');
      }
    };
  };
  // Trois parts d'un total : un total de n parts égales, dont a pour la première catégorie et b pour la deuxième.
  const trois = function (alea, diviseurs, de, a, premiere) {
    const n = alea.un(diviseurs), k = Math.round(alea.entier(de, a) / n), p = jusqua(function () { return [premiere ? alea.entier(Math.ceil(.4 * n), Math.floor(.8 * n) - 1) : alea.entier(1, n - 2), alea.entier(1, n - 2)]; }, function (x) { return x[0] !== x[1] && x[0] + x[1] < n; });
    return [p[0] * k, p[1] * k, (n - p[0] - p[1]) * k];
  };

  const PROBLEMES = [
    probleme(function (alea) {
      const x = jusqua(function () { const n = alea.un([4, 5, 10, 20, 25]); return { n: n, k: Math.round(alea.entier(14, 31) / n), a: alea.entier(1, n - 1) }; }, function (v) { return v.k > 0 && v.n * v.k <= 32 && 2 * v.a !== v.n; });
      return [x.a * x.k, (x.n - x.a) * x.k];
    }, function (t) { return 'Voici la répartition des ' + t + ' élèves d’une classe de cinquième : garçons et filles.'; }, ['Garçons', 'Filles']),
    probleme(function (alea) { return trois(alea, [5, 10, 20, 25, 50], 300, 999); }, function (t) { return 'Le tableau indique le régime des ' + T(t) + ' élèves d’un collège.'; }, ['Internes', 'Demi-pensionnaires', 'Externes']),
    probleme(function (alea) { return trois(alea, [10, 20, 25, 50], 100, 800, true); }, function () { return 'Le tableau indique la répartition des salariés d’une entreprise.'; }, ['Ouvriers', 'Techniciens', 'Ingénieurs'], true),
    probleme(function (alea) { return trois(alea, [10, 20, 25, 50], 250, 750, true); }, function () { return 'Le tableau donne la répartition des élèves d’un collège suivant leur moyen de transport.'; }, ['Car', 'Bicyclette', 'À pied'], true),
    probleme(function (alea) { // n parts de 1000 ÷ n millièmes : les pourcentages ont au plus un chiffre après la virgule
      const n = alea.un([8, 10, 20, 25, 40, 50, 100, 125, 200, 250]), k = Math.max(1, Math.round(alea.entier(100, 400) / n));
      const p = jusqua(function () { return [alea.entier(Math.ceil(.2 * n), Math.floor(.4 * n)), alea.entier(1, n - 3), alea.entier(1, n - 3)]; }, function (x) { return x[0] !== x[1] && x[0] !== x[2] && x[1] !== x[2] && x[0] + x[1] + x[2] < n; });
      return [p[0] * k, p[1] * k, p[2] * k, (n - p[0] - p[1] - p[2]) * k];
    }, function () { return 'Le tableau donne la répartition des chèques encaissés par un magasin pendant un mois, suivant leur montant x en euros.'; }, ['0 < x ≤ 20', '20 < x ≤ 40', '40 < x ≤ 60', '60 < x ≤ 80'], true)
  ];

  const exo = {
    id: '5N5s4ex4',
    titre: 'Grandeurs en pourcentage',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    regles: function (zone) { MEP.grandeurs.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('L’effectif total correspond à 100 %. Le pourcentage est proportionnel à l’effectif.'), p('Exemple : une médiathèque a prêté 80 documents, dont 28 films. Quel est le pourcentage de films ?'),
        MEP.grandeurs.montrer([['Effectif', '28', '80'], ['Pourcentage', '?', '100']]), liste(['28 × 100 ÷ 80 = 35 : les films représentent 35 % des documents.', 'Si le total n’est pas donné, additionne d’abord tous les effectifs.', 'Vérifie : la somme des pourcentages doit être égale à 100.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
