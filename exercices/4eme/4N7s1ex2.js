/*
 * 4N7s1ex2.js — « Tableaux »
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
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    // Effectifs des notes de 0 à 20, comme dans l'original. Quatre groupes (0 à 5, 6 à 10, 11 à 15, 16 à 20) de k + 2, k, k − 1 et k − 1 élèves ;
    // beaucoup de notes sont placées exactement sur une limite de classe (debut) et juste après, pour faire réfléchir à « strictement ».
    const CAS = [ // [groupe de k + 2 élèves, groupe de k élèves, debut]
      [0, 1, 15], [0, 3, 10], [1, 0, 15], [3, 0, 10], [3, 2, 5], [2, 3, 5]];
    const notes = function (alea) {
      const k = 5 + alea.entier(0, 3), cas = alea.un(CAS), grand = 5 * cas[0] + 1, moyen = 5 * cas[1] + 1, debut = cas[2], n = [], v = Math.round((k + 2) / 5);
      const verser = function (reste, rangs) { for (; reste > 0; reste--) n[alea.un(rangs)]++; };
      for (let i = 0; i <= 20; i++) n.push(i >= grand && i < grand + 5 ? v : 0);
      n[alea.entier(grand, grand + 4)] = k + 2 - 4 * v;
      n[debut] = Math.floor(k / 2) + 1 + (k % 2 ? alea.entier(0, 1) : 0);
      n[debut + 1] = k + 2 - n[debut];
      verser(k - 1 - n[debut], [debut - 4, debut - 3, debut - 2, debut - 1]);
      verser(k - 1 - n[debut + 1], [debut + 2, debut + 3, debut + 4, debut + 5]);
      n[moyen + 2] = [5, 5 + alea.entier(0, 1), 6 + alea.entier(0, 1), 6 + alea.entier(0, 2)][k - 5];
      verser(k - n[moyen + 2], [moyen, moyen + 1, moyen + 3, moyen + 4]);
      return n;
    };
    const PAR4 = [0, 4, 8, 12, 16, 20], PAR5 = [0, 5, 10, 15, 20], noms = function (b) { return ['0 ≤ N ≤ ' + b[1]].concat(V.classes(b.slice(1), 'N', true)); };
    const regrouper = function (n, b) { return b.slice(1).map(function (fin, i) { return S.somme(n.slice(i ? b[i] + 1 : 0, fin + 1)); }); };
    const suite = function (a, b) { return S.suite(a, b); };
    // Les trois tableaux ; celui des notes est en deux morceaux, pour rester lisible.
    const montrer = function (q, zone) {
      const bande = function (a, b) { return MEP.tableauDonnees([['Note N'].concat(suite(a, b)), ['Effectif'].concat(q.n.slice(a, b + 1))]); }, classes = function (b) { return MEP.tableauDonnees([['Classe'].concat(noms(b)), ['Effectif'].concat(regrouper(q.n, b))]); };
      zone.append(V.p('Tableau 1 : chaque note, de 0 à 20'), bande(0, 10), bande(11, 20), V.p('Tableau 2 : classes de 4 points'), classes(PAR4), V.p('Tableau 3 : classes de 5 points'), classes(PAR5));
      return null;
    };
    // o : { c: bornes du tirage, demande(q), tableau: numéro du plus commode, bornes, de(q), a(q) : rangs des classes à compter }
    const pb = function (o) {
      const garder = function (q) { return (o.bornes ? regrouper(q.n, o.bornes) : q.n).slice(o.de(q), o.a(q) + 1); };
      return V.nombre({
        tirer: function (alea, partie) { return MEP.fractions.jusqua(function () { return { n: partie.serie, c: o.c ? alea.entier(o.c[0], o.c[1]) : 0 }; }, function (q) { return S.somme(garder(q)) > 0; }); },
        texte: function (q) { return ['Voici trois tableaux présentant la répartition des notes sur 20 obtenues à un devoir par les élèves d’une classe de quatrième.', o.demande(q), 'Réponse : {reponse}']; },
        valeur: function (q) { return S.somme(garder(q)); }, figure: montrer,
        dire: function (q) {
          const l = garder(q), ou = o.bornes ? noms(o.bornes).slice(o.de(q), o.a(q) + 1).map(function (x) { return '« ' + x + ' »'; }) : ['« ' + q.c + ' »'];
          return ['Le plus simple est d’utiliser le tableau ' + o.tableau + ', ' + (ou.length > 1 ? 'colonnes ' : 'colonne ') + ou.join(', ') + '.', l.length > 1 ? 'On additionne les effectifs : ' + l.join(' + ') + ' = ' + S.somme(l) + '.' : 'L’effectif est ' + l[0] + '.'];
        }
      });
    };
    const zero = function () { return 0; }, rang = function (q) { return q.c; };
    const liste = [
      pb({ tableau: 3, bornes: PAR5, demande: function () { return 'Quel est le nombre total d’élèves dans cette classe ?'; }, de: zero, a: function () { return 3; } }),
      pb({ tableau: 1, c: [0, 20], demande: function (q) { return 'Combien d’élèves ont obtenu ' + q.c + ' sur 20 ?'; }, de: rang, a: rang }),
      pb({ tableau: 2, bornes: PAR4, c: [0, 3], demande: function (q) { return 'Combien d’élèves ont une note ' + (q.c ? 'strictement supérieure à ' + 4 * q.c + ' et inférieure ou égale à ' : 'inférieure ou égale à ') + 4 * (q.c + 1) + ' ?'; }, de: rang, a: rang }),
      pb({ tableau: 3, bornes: PAR5, c: [1, 2], demande: function (q) { return 'Combien d’élèves ont une note strictement supérieure à ' + 5 * q.c + ' ?'; }, de: rang, a: function () { return 3; } }),
      pb({ tableau: 2, bornes: PAR4, c: [2, 3], demande: function (q) { return 'Combien d’élèves ont une note inférieure ou égale à ' + 4 * q.c + ' ?'; }, de: zero, a: function (q) { return q.c - 1; } })
    ];
    liste.notes = notes;
    return liste;
  };

  const exo = {
    id: '4N7s1ex2',
    titre: 'Tableaux',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Les mêmes trois tableaux servent aux cinq questions.
    preparer: function (alea) { return exo.liste.notes(alea); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : des élèves ont noté un film sur 6. Les mêmes notes sont présentées de deux façons.'), MEP.tableauDonnees([['Note N', '0', '1', '2', '3', '4', '5', '6'], ['Effectif', '1', '0', '2', '4', '3', '5', '1']]), MEP.tableauDonnees([['Classe', '0 ≤ N ≤ 2', '2 < N ≤ 4', '4 < N ≤ 6'], ['Effectif', '3', '7', '6']]),
        V.liste(['Le premier tableau donne l’effectif de chaque note : 4 élèves ont donné la note 3.', 'Dans le second, les notes sont regroupées en classes. « 2 < N ≤ 4 » : 2 n’est pas compris, 4 est compris. Donc 4 + 3 = 7 élèves.', 'Choisis le tableau qui donne la réponse avec le moins de calculs.', 'Nombre total d’élèves : 3 + 7 + 6 = 16.', '« Strictement supérieure à 2 » : on additionne 7 et 6, donc 13 élèves.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
