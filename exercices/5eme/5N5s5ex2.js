/*
 * 5N5s5ex2.js — « Partages proportionnels »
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
  const d = function (n, r) { return MEP.decimal(n, r); };
  const E = function (n) { return MEP.problemes6N5.euros(n); };
  const jusqua = function (f, si) { return MEP.fractions.jusqua(f, si); };
  // lots(alea) : les parts connues et le coefficient, { p: [...], k } ; u : unité des réponses ; r : nombre de chiffres après la virgule des parts
  const partage = function (lots, texte, noms, lignes, u, r) {
    const N = function (v) { return d(v, r || 0); };
    const somme = function (q) { return q.p.reduce(function (s, v) { return s + v; }, 0); };
    return {
      tirer: lots,
      texte: function (q) { return texte(q.p.map(function (v) { return T(N(v)); }), T(N(somme(q)).fois(q.k))).concat(noms.map(function (n, i) { return n + ' : {r' + i + '} ' + u; })); },
      reponses: function (q) { const o = {}; q.p.forEach(function (v, i) { o['r' + i] = [N(v).fois(q.k), noms[i]]; }); return o; },
      dire: function (q) {
        const t = N(somme(q)), s = t.fois(q.k);
        return ['On cherche d’abord le total de la première ligne : ' + q.p.map(function (v) { return T(N(v)); }).join(' + ') + ' = ' + T(t) + '. Les deux lignes de ce tableau sont proportionnelles :',
          MEP.grandeurs.montrer([[''].concat(noms, 'Total'), [lignes[0]].concat(q.p.map(N), t), [lignes[1]].concat(q.p.map(function (v) { return N(v).fois(q.k); }), s)])]
          .concat(q.p.map(function (v, i) { return noms[i] + ' : ' + T(N(v)) + ' × ' + T(s) + ' ÷ ' + T(t) + ' = ' + T(N(v).fois(q.k)) + ', donc ' + T(N(v).fois(q.k)) + ' ' + u + '.'; }));
      }
    };
  };
  const differents = function (l) { return l.every(function (v, i) { return v > 0 && l.indexOf(v) === i; }); };

  const PROBLEMES = [
    partage(function (alea) { return { p: jusqua(function () { const t = 5 * alea.entier(3, 6), a = 5 * alea.entier(2, 5); return [a, t - a]; }, differents), k: alea.entier(10, 60) }; },
      function (p, s) { return ['Michel et Sébastien ont acheté ensemble des billets de loterie. Ils ont gagné ' + s + ' €. Sébastien avait donné ' + p[0] + ' € et Michel ' + p[1] + ' €.', 'Ils partagent le gain proportionnellement à la somme que chacun a donnée. Combien chacun va-t-il recevoir ?']; }, ['Sébastien', 'Michel'], ['Somme donnée (€)', 'Gain (€)'], '€'),
    partage(function (alea) { return { p: jusqua(function () { const t = alea.entier(20, 50), a = alea.entier(10, t - 5); return [a, t - a]; }, differents), k: alea.entier(8, 13) }; },
      function (p, s) { return ['Un employeur a donné ' + s + ' € à François et Laurent pour un travail. François a travaillé ' + p[0] + ' h et Laurent ' + p[1] + ' h.', 'Ils partagent ce salaire proportionnellement à la durée de leur travail. Combien chacun va-t-il recevoir ?']; }, ['François', 'Laurent'], ['Durée (h)', 'Salaire (€)'], '€'),
    partage(function (alea) { return { p: jusqua(function () { const t = alea.entier(12, 24), a = alea.entier(5, t - 5); return [a, t - a]; }, differents), k: alea.entier(3, 6) }; },
      function (p, s) { return ['Pour leurs vacances, Mathieu et Marion ont loué ensemble une planche à voile pour ' + s + ' €. Mathieu l’a utilisée ' + p[0] + ' jours et Marion ' + p[1] + ' jours.', 'Ils partagent le prix proportionnellement au nombre de jours d’utilisation. Combien chacun doit-il payer ?']; }, ['Mathieu', 'Marion'], ['Utilisation (jours)', 'Prix à payer (€)'], '€'),
    partage(function (alea) { // parts en centièmes de kilogramme
      return { p: jusqua(function () { const t = 5 * alea.entier(3, 9), a = alea.entier(3, t - 5), b = alea.entier(2, Math.max(2, t - a - 2)); return [a, b, t - a - b]; }, differents), k: 2 * alea.entier(10, 40) };
    }, function (p, s) { return ['Un peintre en bâtiment a préparé un échantillon de peinture en mélangeant ' + p[0] + ' kg de blanc, ' + p[1] + ' kg de bleu et ' + p[2] + ' kg de vert.', 'Quelle masse de chaque peinture doit-il mélanger pour obtenir ' + s + ' kg de la même teinte ?']; }, ['Blanc', 'Bleu', 'Vert'], ['Échantillon (kg)', 'Mélange (kg)'], 'kg', 2),
    partage(function (alea) {
      return { p: jusqua(function () { const t = alea.entier(40, 80), a = alea.entier(10, t - 25), b = alea.entier(10, t - a - 10); return [a, b, t - a - b].map(function (v) { return 100 * v; }); }, differents), k: alea.entier(7, 13) };
    }, function (p, s) { return ['Trois communes A, B et C ont fait construire un pont qui a coûté ' + s + ' €. La commune A a ' + p[0] + ' habitants, la commune B en a ' + p[1] + ' et la commune C en a ' + p[2] + '.', 'Elles partagent la dépense proportionnellement au nombre de leurs habitants. Combien chacune doit-elle payer ?']; }, ['Commune A', 'Commune B', 'Commune C'], ['Habitants', 'Coût (€)'], '€')
  ];

  const exo = {
    id: '5N5s5ex2',
    titre: 'Partages proportionnels',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !' },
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
      zone.append(p('Partager proportionnellement, c’est donner deux fois plus à celui qui a, par exemple, travaillé deux fois plus.'), p('Exemple : Zoé a vendu 12 gâteaux et Hugo 8 gâteaux. Ils ont gagné 30 € en tout, à partager proportionnellement au nombre de gâteaux vendus.'),
        p('On ajoute une colonne « Total » : 12 + 8 = 20 gâteaux.'), MEP.grandeurs.montrer([['', 'Zoé', 'Hugo', 'Total'], ['Nombre de gâteaux', '12', '8', '20'], ['Gain (€)', '?', '?', '30']]),
        liste(['Zoé : 12 × 30 ÷ 20 = 18, donc 18 €.', 'Hugo : 8 × 30 ÷ 20 = 12, donc 12 €.', 'On vérifie : 18 + 12 = 30.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
