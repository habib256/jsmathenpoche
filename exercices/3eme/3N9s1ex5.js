/*
 * 3N9s1ex5.js — « Moyenne et classes d’effectifs »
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
    // Centres en demi-unités : des entiers, même pour [150 ; 155[ (centre 152,5).
    const doubles = function (b) { return b.slice(1).map(function (x, i) { return x + b[i]; }); }, demi = function (n) { return MEP.nb(n).divise(2); };
    // o : { bornes, tirer(alea) -> effectifs, texte, legende, demande, unite, haut, bas, dit, titreX }
    const parClasses = function (o) {
      const c = doubles(o.bornes), noms = D.classes(o.bornes);
      return {
        tirer: function (alea) { return D.jusqua(function () { return { n: o.tirer(alea) }; }, function (q) { return D.exact(D.produits(c, q.n), 2 * D.somme(q.n), 3); }); },
        texte: function (q) { return [].concat(o.texte, o.titreX ? [] : D.tableau([[o.legende].concat(noms), ['Effectif'].concat(q.n)]), o.demande + ' Prends pour chaque classe la valeur de son centre. Donne la valeur exacte.', 'Réponse : {reponse}' + (o.unite ? ' ' + o.unite : '')); },
        rep: function (q) { return { reponse: { v: MEP.quotient(D.produits(c, q.n), 2 * D.somme(q.n)), genre: 'quotient' } }; },
        dire: function (q) {
          const s = demi(D.produits(c, q.n)), n = D.somme(q.n);
          return ['Centres des classes : ' + c.map(function (x) { return T(demi(x)); }).join(' ; ') + '. Par exemple, (' + o.bornes[0] + ' + ' + o.bornes[1] + ') ÷ 2 = ' + T(demi(c[0])) + '.', 'Somme des produits : ' + c.map(function (x, i) { return q.n[i] ? q.n[i] + ' × ' + T(demi(x)) : ''; }).filter(Boolean).join(' + ') + ' = ' + T(s) + '.', o.dit + ' : ' + q.n.filter(Boolean).join(' + ') + ' = ' + n + '.', D.moyenne('somme des produits (effectif × centre)', o.bas, s, n, o.unite)];
        },
        figure: o.titreX ? function (q, zone) { return D.graphe(zone, { genre: 'classes', valeurs: o.bornes, n: q.n, titreX: o.titreX }); } : undefined
      };
    };
    const tirage = function (o) { return function (alea) { return D.effectifs(alea, Object.assign({}, o, { total: function () { return o.total(alea); } })); }; };
    // Effectifs qui montent (ou non), puis qui descendent ; le dernier complète le total. null si le total ne convient pas.
    const suite = function (alea, premier, montees, descentes, total, ok) {
      return D.jusqua(function () { const n = [premier()]; for (let i = 0; i < montees; i++) n.push(n[n.length - 1] + alea.entier(1, 9)); for (let i = 0; i < descentes; i++) n.push(Math.abs(n[n.length - 1] - alea.entier(1, 8))); return n.concat(total() - D.somme(n)); }, ok);
    };
    return [
      parClasses({ bornes: D.suite(70, 130, 10), tirer: tirage({ classes: 6, bas: 2, haut: 26, min: 3, max: 19, total: function (alea) { return 70 + 2 * alea.entier(0, 29); } }), legende: 'Vitesse (km/h)', texte: 'Le tableau suivant a été obtenu par des gendarmes à la suite d’un contrôle de vitesse.', demande: 'Calcule la vitesse moyenne des véhicules contrôlés.', unite: 'km/h', dit: 'Nombre total de véhicules', bas: 'nombre total de véhicules' }),
      parClasses({ bornes: D.suite(150, 180, 5), tirer: tirage({ classes: 6, bas: 2, haut: 6, min: 2, max: 3, total: function (alea) { return 16 + 2 * alea.entier(0, 3); } }), legende: 'Taille (cm)', texte: 'Brian veut calculer la taille moyenne des élèves de sa classe. Il a obtenu les réponses suivantes.', demande: 'Quelle est la taille moyenne des camarades de Brian ?', unite: 'cm', dit: 'Effectif total', bas: 'effectif total' }),
      parClasses({ bornes: D.suite(6, 34, 4), tirer: tirage({ classes: 7, bas: 5, haut: 19, min: 2, max: 3, total: function (alea) { return alea.entier(30, 79); } }), legende: 'Âge (ans)', texte: 'Le tableau donne les âges des licenciés d’un club de volley-ball.', demande: 'Calcule l’âge moyen des licenciés.', unite: 'ans', dit: 'Nombre total de licenciés', bas: 'nombre total de licenciés' }),
      parClasses({ bornes: D.suite(13, 21), titreX: 'Âge (ans)', texte: 'L’histogramme donne le nombre de jeunes conducteurs de cyclomoteurs accidentés en 2005 dans un département.', demande: 'Calcule l’âge moyen des conducteurs de cyclomoteurs victimes d’un accident.', unite: 'ans', dit: 'Nombre total d’accidentés', bas: 'nombre total d’accidentés',
        tirer: function (alea) { return suite(alea, function () { return alea.entier(2, 5); }, 3, 3, function () { return alea.entier(30, 79); }, function (n) { return n[7] > 1 && n[7] < 4 && n[3] < 30; }); } }),
      parClasses({ bornes: D.suite(0, 20, 4), titreX: 'Note', texte: 'L’histogramme donne la répartition des notes sur 20 obtenues par les élèves d’une classe de troisième lors d’un contrôle de mathématiques.', demande: 'Calcule la note moyenne de la classe.', dit: 'Nombre total de notes', bas: 'nombre total de notes',
        tirer: function (alea) { return suite(alea, function () { return alea.entier(1, 8); }, 0, 3, function () { return alea.entier(20, 36); }, function (n) { return n[4] > 1 && 3 * n[4] < D.somme(n); }); } })
    ];
  };

  const exo = {
    id: '3N9s1ex5',
    titre: 'Moyenne et classes d’effectifs',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Quand les données sont regroupées en classes, on ne connaît pas chaque valeur. On remplace alors chaque classe par son centre : la moyenne des deux nombres qui la délimitent.'), p('Exemple : voici les masses de 20 colis.'), D.tableau([['Masse (kg)', '[0 ; 2[', '[2 ; 4[', '[4 ; 6['], ['Centre', '1', '3', '5'], ['Effectif', '9', '7', '4']]),
        liste(['Centre de la classe [2 ; 4[ : (2 + 4) ÷ 2 = 3.', 'Masse totale : 9 × 1 + 7 × 3 + 4 × 5 = 50 kg.', 'Effectif total : 9 + 7 + 4 = 20.', ['Masse moyenne = ', MEP.fraction('50', '20'), ' = 2,5 kg.']]));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
