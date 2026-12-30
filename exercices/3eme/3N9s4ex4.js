/*
 * 3N9s4ex4.js — « Avec une urne »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const D = MEP.donnees3N9, T = D.T;
    const noeud = function (nom, l) { return l ? { nom: nom, branches: l } : { nom: nom }; };
    const deuxFois = function (x, y) { const s = function () { return [noeud(x), noeud(y)]; }; return { branches: [noeud(x, s()), noeud(y, s())] }; };
    const C = ['rouge', 'noire'], LETTRE = ['R', 'N'];
    const urne = function (n, remise) { return 'Dans une urne, il y a ' + n + ' boules rouges et ' + n + ' boules noires, impossibles à distinguer au toucher. On tire une première boule' + (remise ? ', on la remet dans l’urne, puis on tire une deuxième boule.' : ', on ne la remet pas dans l’urne, puis on tire une deuxième boule.'); };
    const completer = function (remise) {
      return { tirer: function () { return { n: 5 }; }, texte: function (q) { return [urne(q.n, remise), 'Complète l’arbre des résultats possibles avec R (rouge) et N (noire).']; },
        arbre: function () { return { modele: { branches: [noeud('{a}', [noeud('{a1}'), noeud('{a2}')]), noeud('{b}', [noeud('{b1}'), noeud('{b2}')])] }, attendu: deuxFois('R', 'N'), solution: { a: 'R', a1: 'R', a2: 'N', b: 'N', b1: 'R', b2: 'N' }, autres: [{ a: 'N', a1: 'R', a2: 'N', b: 'R', b1: 'N', b2: 'R' }, { a: 'R', a1: 'N', a2: 'R', b: 'N', b1: 'N', b2: 'R' }], touches: ['R', 'N'] }; },
        dire: function () { return ['La première boule est R ou N. Dans les deux cas, la deuxième boule peut encore être R ou N : il y a donc 4 résultats possibles, RR ; RN ; NR ; NN.', remise ? 'Avec remise, l’urne est la même aux deux tirages : ces 4 résultats ont la même probabilité.' : 'Sans remise, il reste 9 boules au deuxième tirage : ces 4 résultats n’ont pas tous la même probabilité.']; } };
    };
    // genre : 'memes' (deux boules de la couleur c), 'differentes', 'suite' (couleur c puis l'autre)
    const proba = function (genre, remise, grand) {
      const n2 = function (q) { return (remise ? 2 * q.n : 2 * q.n - 1); }, haut = function (q) { return genre === 'memes' && !remise ? q.n - 1 : q.n; }, valeur = function (q) { return MEP.quotient(haut(q) * (genre === 'differentes' ? 2 : 1), 2 * n2(q)); };
      return {
        tirer: function (alea) { const q = { n: grand ? alea.entier(6, 20) : 5 }; if (genre !== 'differentes') q.c = alea.entier(0, 1); return q; },
        texte: function (q) { return [].concat(grand ? 'Attention, le nombre de boules a changé !' : [], urne(q.n, remise), 'Quelle est la probabilité d’obtenir ' + (genre === 'memes' ? 'deux boules ' + C[q.c] + 's' : genre === 'differentes' ? 'deux boules de couleurs différentes' : 'une boule ' + C[q.c] + ', puis une boule ' + C[1 - q.c]) + ' ?', 'Réponse : {reponse}'); },
        rep: function (q) { const v = valeur(q); return { reponse: { v: v, texte: v.num + '/' + v.den, genre: 'proba' } }; },
        dire: function (q) {
          const F = MEP.fraction, v = valeur(q), egal = F(T(v.num), T(v.den)), x = q.c || 0, y = genre === 'memes' ? x : 1 - x, chemin = LETTRE[x] + LETTRE[y];
          const debut = ['Au premier tirage, il y a ' + q.n + ' boules ' + C[x] + 's sur ' + 2 * q.n + ' : la probabilité est ', F(q.n, 2 * q.n), ' = ', F('1', '2'), '.'], ensuite = ['Au deuxième tirage, il y a alors ' + haut(q) + ' boules ' + C[y] + 's sur ' + n2(q) + ' : la probabilité est ', F(haut(q), n2(q)), '.'];
          if (genre === 'differentes') { const un = MEP.quotient(q.n, 2 * n2(q)); return [debut, ensuite, ['Probabilité de RN : ', F('1', '2'), ' × ', F(q.n, n2(q)), ' = ', F(T(un.num), T(un.den)), '. Celle de NR est la même.'], ['La probabilité est ', F(T(un.num), T(un.den)), ' + ', F(T(un.num), T(un.den)), ' = ', egal, '.']]; }
          return [debut, ensuite, ['Probabilité de ' + chemin + ' : ', F('1', '2'), ' × ', F(haut(q), n2(q)), ' = ', egal, '.']];
        },
        figure: function (q, zone, champ) { zone.append(MEP.arbreProbabilites(deuxFois('R', 'N'), champ, { titres: ['1er tirage', '2e tirage'] })); return null; }
      };
    };
    return [completer(true), proba('memes', true), proba('differentes', true), proba('suite', true), proba('memes', true, true), completer(false), proba('memes', false), proba('differentes', false), proba('suite', false), proba('memes', false, true)];
  };

  const exo = {
    id: '3N9s4ex4',
    titre: 'Avec une urne',
    questions: 10,
    essais: 1,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !', borne: 'Attention ! La probabilité d’un évènement est toujours comprise entre 0 et 1 !', double: 'La même issue est écrite deux fois au même endroit !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      const n = function (p, nom, l) { return l ? { p: p, nom: nom, branches: l } : { p: p, nom: nom }; };
      zone.append(p('Exemple : un sac contient 1 jeton A et 2 jetons B. On tire deux jetons, sans remettre le premier.'), MEP.arbreProbabilites({ branches: [n('1/3', 'A', [n('1', 'B')]), n('2/3', 'B', [n('1/2', 'A'), n('1/2', 'B')])] }),
        liste(['Au premier tirage, il y a 3 jetons. Au deuxième, il n’en reste que 2. (Si on remettait le premier jeton, il y en aurait encore 3.)', ['La probabilité d’un chemin est le produit des probabilités écrites sur ses branches. B puis B : ', MEP.fraction('2', '3'), ' × ', MEP.fraction('1', '2'), ' = ', MEP.fraction('1', '3'), '.'], ['Si plusieurs chemins conviennent, on ajoute leurs probabilités. Deux jetons différents (A puis B, ou B puis A) : ', MEP.fraction('1', '3'), ' + ', MEP.fraction('1', '3'), ' = ', MEP.fraction('2', '3'), '.']]));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
