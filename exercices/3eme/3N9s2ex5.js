/*
 * 3N9s2ex5.js — « Classe et médiane »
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
    const D1 = { classes: 6, haut: 15, max: 15 }, CUMUL = 'Effectif cumulé croissant', rangs = D.suite(1, 6);
    const effectifs = function (alea, o, total) { return D.effectifs(alea, Object.assign({}, o, { total: function () { return total(alea); } })); };
    const D3 = { classes: 6, haut: 89, max: 88, si: function (n) { return n[5] < n[4]; } }, D4 = { classes: 8, haut: [8, 8, 7, 8, 8, 8, 8], max: 8 };
    // o : { tirage, total(alea), bornes, legende, texte(total), remplir }. Les deux valeurs du milieu sont toujours dans la même classe.
    const classe = function (n) { const l = D.milieux(D.deplier(n.map(function (v, i) { return i; }), n)); return l[0] === l[1] ? l[0] : -1; };
    const probleme = function (o) {
      const noms = D.classes(o.bornes, true, ';');
      return {
        tirer: function (alea) { return D.jusqua(function () { return { n: effectifs(alea, o.tirage, o.total) }; }, function (q) { return classe(q.n) >= 0; }); },
        texte: function (q, champ) { return [o.texte(D.somme(q.n)), D.debout([[o.legende].concat(noms), ['Effectif'].concat(q.n)].concat(o.remplir ? [[CUMUL].concat(rangs.map(function (i) { return champ('c' + i); }))] : [])), 'Quelle est la classe médiane de cette série ? {' + (o.remplir ? 'm' : 'reponse') + '}']; },
        rep: function (q) {
          const r = {}, m = { v: noms[classe(q.n)], genre: 'classe', etiquette: 'Classe médiane' };
          if (!o.remplir) return { reponse: m };
          D.cumuls(q.n).forEach(function (v, i) { r['c' + (i + 1)] = { v: v, genre: 'entier', etiquette: 'Effectif cumulé, ' + noms[i] }; });
          r.m = m;
          return r;
        },
        dire: function (q) {
          const c = D.cumuls(q.n), t = c[c.length - 1], k = Math.ceil(t / 2), nom = noms[classe(q.n)];
          return ['Effectifs cumulés croissants : ' + c.join(' ; ') + '. L’effectif total est ' + t + '.', t % 2 ? 'La médiane est la ' + k + 'ᵉ valeur de la série ordonnée. L’effectif cumulé dépasse ou atteint ' + k + ' pour la première fois à la classe ' + nom + '.' : 'La médiane est comprise entre la ' + k + 'ᵉ et la ' + (k + 1) + 'ᵉ valeur de la série ordonnée. Ces deux valeurs sont dans la classe ' + nom + '.', nom + ' est donc la classe médiane de cette série.'];
        }
      };
    };
    const grand = function (alea) { return alea.entier(45, 89); };
    return [
      probleme({ remplir: true, tirage: D1, total: function (alea) { return 41 + 2 * alea.entier(0, 29); }, bornes: D.suite(160, 184, 4), legende: 'Taille (cm)', texte: function (t) { return 'On donne la répartition, selon leur taille en centimètres, d’un groupe de ' + t + ' personnes. Complète les effectifs cumulés croissants.'; } }),
      probleme({ remplir: true, tirage: { classes: 6, haut: [18, 18, 17, 18, 18], max: 15 }, total: function (alea) { return 51 + 2 * alea.entier(0, 24); }, bornes: D.suite(100, 130, 5), legende: 'Vitesse (km/h)', texte: function (t) { return 'Le tableau a été obtenu après avoir contrôlé la vitesse de ' + t + ' véhicules. Complète les effectifs cumulés croissants.'; } }),
      probleme({ remplir: true, tirage: D3, total: function (alea) { return alea.entier(250, 499); }, bornes: D.suite(95, 125, 5), legende: 'Taille (mm)', texte: function () { return 'Dans une usine qui fabrique des bougies, une machine mesure leur taille. On a relevé les résultats, en millimètres, sur une période d’une heure. Complète les effectifs cumulés croissants.'; } }),
      probleme({ tirage: D4, total: grand, bornes: D.suite(0, 40, 5), legende: 'Montant (€)', texte: function () { return 'Une enquête a été réalisée auprès d’un groupe d’adolescents pour connaître le montant mensuel de leur argent de poche.'; } }),
      probleme({ tirage: D4, total: grand, bornes: D.suite(40, 80, 5), legende: 'Diamètre (mm)', texte: function () { return 'Le tableau des effectifs a été obtenu lors d’un relevé statistique effectué sur une machine chargée de calibrer des fruits.'; } })
    ];
  };

  const exo = {
    id: '3N9s2ex5',
    titre: 'Classe et médiane',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !', ecritureClasse: 'Écris la classe comme dans le tableau, par exemple [2;4[ !' },
    messages: { faux: 'Faux !', crochets: 'Regarde bien le sens des crochets de cette classe !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('La classe médiane est la classe qui contient la médiane.'), p('Exemple : voici les âges des 26 membres d’une chorale.'), D.debout([['Âge (ans)', '[10;20[', '[20;30[', '[30;40[', '[40;50]'], ['Effectif', '5', '6', '11', '4'], ['Effectif cumulé croissant', '5', '11', '22', '26']]),
        liste(['L’effectif total est 26 : 26 = 13 + 13. La médiane est comprise entre la 13ᵉ et la 14ᵉ valeur.', '11 membres sont dans les deux premières classes : ce n’est pas assez. 22 membres sont dans les trois premières.', 'Les 13ᵉ et 14ᵉ valeurs sont donc dans la classe [30;40[ : c’est la classe médiane.']), p('Écris la classe avec ses crochets, comme dans le tableau.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
