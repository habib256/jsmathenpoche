/*
 * 5N5s1ex2.js — « Déterminer le coefficient »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  // Nombre v4 de l'original : ses produits par 7 ou 11 ne donnent pas de confusion avec les autres données.
  const V4 = function (alea, min, max) { return MEP.fractions.jusqua(function () { return alea.entier(min, max); }, function (n) { return [7, 11, 14, 20, 21, 22, 28].indexOf(n) < 0; }); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const tirer = function (min, max, si) {
    return function (alea) { return MEP.fractions.jusqua(function () { const v = alea.parmi(2, [2, 3, 4, 5, 6, 7, 8, 9, 10]); return { a: v[0], b: v[1], n: alea.entier(2, 5), c: V4(alea, min, max) }; }, si || function () { return true; }); };
  };
  const NOMS = { k: 'Coefficient de la première ligne à la seconde', m: 'Coefficient de la seconde ligne à la première', v: 'Nombre par lequel on divise' };
  // l : les deux grandeurs ; x, y : les deux nombres de l'énoncé ; k, m : coefficients vers le bas, vers le haut (nombre, ou [haut, bas]) ;
  // v : 'bas' ou 'haut', sens dans lequel on demande aussi de diviser.
  const probleme = function (tirer, phrase, l, nombres, prix) {
    const cle = function (c) { return Array.isArray(c) ? 'fraction' : ''; };
    return {
      tirer: tirer,
      figure: function (q, zone, champ) { // le tableau et ses flèches
        const v = nombres(q), o = {};
        const dessin = function (n) { return cle(v[n]) ? MEP.fraction(champ(n + 'n'), champ(n + 'd')) : champ(n); };
        if (v.k) o.gauche = dessin('k');
        if (v.m) o.droite = dessin('m');
        zone.append(MEP.tableauProportionnel([[l[0], champ('x')], [l[1], champ('y')]], o));
      },
      texte: function (q) {
        const v = nombres(q), t = [phrase(q), 'Complète le tableau avec les nombres de l’énoncé, puis trouve ' + (v.v || v.k && v.m ? 'les deux nombres demandés' : 'le coefficient de proportionnalité') + '.'];
        return v.v ? t.concat('Pour passer de la ' + (v.v === 'bas' ? 'première ligne à la seconde' : 'seconde ligne à la première') + ', on peut aussi diviser par {v}.') : t;
      },
      reponses: function (q) {
        const v = nombres(q), r = { x: [v.x, l[0], prix === 0 ? 'prix' : ''], y: [v.y, l[1], prix === 1 ? 'prix' : ''] };
        ['k', 'm'].forEach(function (n) { if (v[n]) r[n] = cle(v[n]) ? [v[n][0], NOMS[n], 'fraction', v[n][1]] : [v[n], NOMS[n]]; });
        if (v.v) r.v = [v.k || v.m, NOMS.v];
        return r;
      },
      pieges: function (q) {
        const v = nombres(q), s = MEP.problemes6N5.solution({ liste: PROBLEMES }, q), o = Object.assign({}, s);
        ['k', 'm'].forEach(function (n) { if (cle(v[n])) { o[n + 'n'] = s[n + 'd']; o[n + 'd'] = s[n + 'n']; } });
        return JSON.stringify(o) === JSON.stringify(s) ? [] : [[o, 'inverse']];
      },
      dire: function (q) {
        const v = nombres(q), x = (prix === 0 ? MEP.problemes6N5.prix : T)(v.x), y = (prix === 1 ? MEP.problemes6N5.prix : T)(v.y), t = [];
        const sens = function (n, de, a, ou) {
          if (!v[n]) return;
          const c = v[n];
          t.push(cle(c) ? [ou + ', on cherche le nombre qui, multiplié par ' + de + ', donne ' + a + '. C’est le quotient de ' + a + ' par ' + de + ' : ', MEP.fractions.fr(T(a), T(de)), '.'] : ou + ', on multiplie par ' + T(c) + ' : ' + de + ' × ' + T(c) + ' = ' + a + '.');
        };
        sens('k', x, y, 'De la première ligne à la seconde');
        sens('m', y, x, 'De la seconde ligne à la première');
        if (v.v === 'haut') t.push('Dans l’autre sens, on divise par ce même nombre : ' + y + ' ÷ ' + T(v.k) + ' = ' + x + '.');
        if (v.v === 'bas') t.push('Dans l’autre sens, on divise par ce même nombre : ' + x + ' ÷ ' + T(v.m) + ' = ' + y + '.');
        return t;
      }
    };
  };

  const PROBLEMES = [
    probleme(tirer(3, 29), function (q) { return q.a + ' articles identiques coûtent ' + q.n * q.a + ' €.'; }, ['Nombre d’articles', 'Prix (€)'], function (q) { return { x: q.a, y: q.n * q.a, k: q.n }; }, 1),
    probleme(tirer(3, 29), function (q) { return q.a + ' objets identiques pèsent ' + T(d(q.c * q.a, 1)) + ' kg.'; }, ['Nombre d’objets', 'Masse (kg)'], function (q) { return { x: q.a, y: d(q.c * q.a, 1), k: d(q.c, 1) }; }),
    probleme(tirer(8, 29), function (q) { return T(d(q.n * q.a, 1)) + ' kg de légumes ' + (q.n * q.a < 20 ? 'coûte ' : 'coûtent ') + E(d(q.c * q.n * q.a, 2)) + '.'; }, ['Masse (kg)', 'Prix (€)'], function (q) { return { x: d(q.n * q.a, 1), y: d(q.c * q.n * q.a, 2), k: d(q.c, 1), v: 'haut' }; }, 1),
    probleme(tirer(3, 29), function (q) { return q.n * q.a + ' petits cubes identiques ont ensemble un volume de ' + q.a + ' cm³.'; }, ['Nombre de cubes', 'Volume (cm³)'], function (q) { return { x: q.n * q.a, y: q.a, m: q.n }; }),
    probleme(tirer(3, 29), function (q) { return 'Un robinet laisse couler ' + T(d(q.c * q.a, 1)) + ' L d’eau en ' + q.a + ' min.'; }, ['Volume d’eau (L)', 'Durée (min)'], function (q) { return { x: d(q.c * q.a, 1), y: q.a, m: d(q.c, 1) }; }),
    probleme(tirer(3, 12), function (q) { return T(d(q.c * q.n * q.a, 2)) + ' kg de fruits ' + (q.c * q.n * q.a < 200 ? 'coûte ' : 'coûtent ') + E(d(q.n * q.a, 1)) + '.'; }, ['Masse (kg)', 'Prix (€)'], function (q) { return { x: d(q.c * q.n * q.a, 2), y: d(q.n * q.a, 1), m: d(q.c, 1), v: 'bas' }; }, 1),
    probleme(tirer(3, 29), function (q) { return 'On paie ' + q.c + ' € pour 7 objets identiques.'; }, ['Prix (€)', 'Nombre d’objets'], function (q) { return { x: q.c, y: 7, k: [7, q.c] }; }, 0),
    // vitesse comprise entre 10 et 20 km/h
    probleme(tirer(12, 29, function (q) { return 13 * q.c >= 100 * q.n && 13 * q.c <= 200 * q.n; }), function (q) { return 'Un cycliste parcourt ' + T(d(13 * q.c, 1)) + ' km toutes les ' + q.n + ' heures.'; }, ['Distance (km)', 'Durée (h)'], function (q) { return { x: d(13 * q.c, 1), y: q.n, k: [q.n, d(13 * q.c, 1)] }; }),
    // au moins 20 € le litre
    probleme(tirer(3, 29, function (q) { return 130 * q.b >= 20 * q.c * q.a; }), function (q) { return T(d(q.c * q.a, 2)) + ' L d’extrait de vanille ' + (q.c * q.a < 200 ? 'coûte ' : 'coûtent ') + E(d(13 * q.b, 1)) + '.'; }, ['Volume (L)', 'Prix (€)'], function (q) { return { x: d(q.c * q.a, 2), y: d(13 * q.b, 1), m: [d(q.c * q.a, 2), d(13 * q.b, 1)] }; }, 1),
    probleme(tirer(3, 29), function (q) { return 'Du haut d’un phare, un gardien voit passer ' + 13 * q.b + ' bateaux tous les 7 jours.'; }, ['Nombre de bateaux', 'Durée (jours)'], function (q) { return { x: 13 * q.b, y: 7, k: [7, 13 * q.b], m: [13 * q.b, 7] }; })
  ];

  const exo = {
    id: '5N5s1ex2',
    titre: 'Déterminer le coefficient',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', zero: 'Tu ne peux pas diviser par 0 !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', inverse: function (q) { return q.rang === 9 ? 'Attention aux coefficients !' : 'Le coefficient est faux !'; } },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    figure: function (q, zone, champ) { return MEP.problemes6N5.figure(exo, q, zone, champ); },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Place d’abord les deux nombres de l’énoncé, chacun sur la ligne de sa grandeur.'), p('Exemple : 3 kg coûtent 8 €.'), MEP.tableauProportionnel([['Masse (kg)', '3'], ['Prix (€)', '8']], { gauche: '?', droite: '?' }),
        liste([['De la première ligne à la seconde, on cherche le nombre qui, multiplié par 3, donne 8. C’est 8 ÷ 3, que l’on écrit ', MEP.fractions.fr(8, 3), '.'], ['De la seconde ligne à la première, on cherche le nombre qui, multiplié par 8, donne 3. C’est ', MEP.fractions.fr(3, 8), '.']]),
        p('Quand la division tombe juste, le coefficient est un nombre entier ou décimal : de 4 à 10, on multiplie par 10 ÷ 4 = 2,5. Pour revenir de 10 à 4, on divise par 2,5.'), p('Regarde bien le sens de la flèche !'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
