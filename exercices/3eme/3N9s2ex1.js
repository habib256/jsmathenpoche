/*
 * 3N9s2ex1.js — « Découverte de la médiane »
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
    const tirer = function (alea, partie) { return Object.assign({}, partie.serie); }, groupes = function (q) { return ['Groupe 1 :', D.serie(q.a), 'Groupe 2 :', D.serie(q.b)]; };
    const moyenne = function (l) { return T(MEP.nb(D.somme(l)).divise(15)); }, med = function (l) { return l[7]; };
    const rappel = function (q) { return ['On vient de calculer la moyenne des notes d’un contrôle noté sur 20 pour deux groupes de 15 élèves : elle est égale à ' + moyenne(q.a) + ' pour les deux groupes. On a aussi cherché la note médiane : ' + med(q.ra) + ' pour le groupe 1 et ' + med(q.rb) + ' pour le groupe 2.'].concat(groupes(q)); };
    const mediane = function (n, cle) {
      return { tirer: tirer, texte: function (q) { return [(n === 1 ? 'Regardons de plus près le groupe 1 : on' : 'De même pour le groupe 2, on') + ' cherche la note d’un élève telle qu’autant d’élèves ont eu moins que cette note que d’élèves ont eu plus.', 'Groupe ' + n + ' :', D.serie(q[cle]), 'Indication : commence par ranger ces notes dans l’ordre croissant sur une feuille de brouillon.', 'La note cherchée pour le groupe ' + n + ' est {reponse}.']; },
        rep: function (q) { return { reponse: { v: med(q['r' + cle]), genre: 'nombre' } }; },
        dire: function (q) { const r = q['r' + cle]; return ['Notes du groupe ' + n + ' dans l’ordre croissant : ' + r.join(' ; ') + '.', 'La 8ᵉ note est ' + r[7] + ' : 7 notes sont plus petites et 7 notes sont plus grandes. Cette note est appelée la médiane.']; } };
    };
    return [
      { tirer: tirer, texte: function (q) { return ['Voici les notes d’un contrôle noté sur 20 pour deux groupes de 15 élèves.'].concat(groupes(q), 'Moyenne exacte des notes du groupe 1 : {m1}', 'Moyenne exacte des notes du groupe 2 : {m2}'); },
        rep: function (q) { const m = function (l, n) { return { v: MEP.quotient(D.somme(l), 15), genre: 'quotient', etiquette: 'Moyenne du groupe ' + n }; }; return { m1: m(q.a, 1), m2: m(q.b, 2) }; },
        dire: function (q) { const s = D.somme(q.a); return ['Dans les deux groupes, la somme des notes est ' + s + ' et l’effectif est 15.', D.moyenne('somme des notes', 'effectif total', s, 15), 'Les deux groupes ont la même moyenne.']; } },
      mediane(1, 'a'), mediane(2, 'b'),
      { tirer: tirer, colonnes: 2, texte: function (q) { return rappel(q).concat('Les moyennes sont identiques. En observant les médianes, réponds : dans quel groupe au moins la moitié des élèves ont-ils obtenu ' + Math.min(med(q.ra), med(q.rb)) + ' ou moins ?'); },
        rep: function (q) { return { reponse: { genre: 'choix', choix: [['g1', 'Le groupe 1'], ['g2', 'Le groupe 2']], bonne: med(q.ra) < med(q.rb) ? 'g1' : 'g2' } }; },
        dire: function (q) { const p = med(q.ra) < med(q.rb), a = med(q.ra), b = med(q.rb); return 'C’est le groupe ' + (p ? 1 : 2) + ' : 8 élèves sur 15 y ont eu ' + (p ? a : b) + ' ou moins, alors que dans le groupe ' + (p ? 2 : 1) + ', 8 élèves sur 15 ont eu ' + (p ? b : a) + ' ou plus.'; } },
      { tirer: tirer, colonnes: 2, texte: function (q) { const r = q.g ? q.rb : q.ra; return rappel(q).concat('Dans le groupe ' + (q.g + 1) + ', si la meilleure note avait été ' + r[13] + ' au lieu de 19, la médiane aurait-elle été différente ?'); },
        rep: function () { return { reponse: { genre: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], bonne: 'non' } }; },
        dire: function (q) { const m = med(q.g ? q.rb : q.ra); return 'Non : dans le groupe ' + (q.g + 1) + ', il y aurait toujours autant de notes inférieures à ' + m + ' que de notes supérieures à ' + m + '. La médiane ne dépend pas de la valeur de la meilleure note.'; } }
    ];
  };

  const exo = {
    id: '3N9s2ex1',
    titre: 'Découverte de la médiane',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'fonctions-et-donnees', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/3N9s1stats'],
    outils: ['calculatrice', 'brouillon'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il reste des cases vides !', ecriture: 'Ce nombre est mal écrit !', approche: 'C’est une valeur approchée. Donne la valeur exacte !' },
    messages: { faux: 'Faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Deux groupes de 15 notes, de même moyenne : note la plus basse 1, la plus haute 19, médianes écartées de plus de 2 points et présentes une seule fois
    preparer: function (alea) {
      const D = MEP.donnees3N9, seule = function (b) { return b[6] < b[7] && b[7] < b[8]; };
      const s = D.jusqua(function () {
        const a = [1, 19], b = [1, 19];
        for (let i = 0; i < 13; i++) a.push(alea.entier(2, 18));
        for (let i = 0; i < 12; i++) b.push(alea.entier(2, 18));
        b.push(D.somme(a) - D.somme(b));
        return { a: a, b: b, ra: D.ranger(a), rb: D.ranger(b) };
      }, function (x) { return D.somme(x.a) % 3 === 0 && x.b[14] > 1 && x.b[14] < 19 && Math.abs(x.ra[7] - x.rb[7]) > 2 && seule(x.ra) && seule(x.rb); });
      return { a: alea.melange(s.a), b: alea.melange(s.b), ra: s.ra, rb: s.rb, g: alea.entier(0, 1) };
    },
    aide: function (zone) {
      const D = MEP.donnees3N9, p = D.p, liste = function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, D.ligne(t)); })); };
      zone.append(p('Exemple : voici le nombre de matchs joués par les sept membres de deux clubs de tennis.'), D.debout([['Club', 'Les As', 'Le Filet'], ['Matchs joués', '3 ; 24 ; 9 ; 27 ; 11 ; 28 ; 24', '15 ; 20 ; 14 ; 25 ; 16 ; 19 ; 17']]),
        liste(['Dans les deux clubs, la moyenne est 126 ÷ 7 = 18 matchs.', 'On range les nombres dans l’ordre croissant. Les As : 3 ; 9 ; 11 ; 24 ; 24 ; 27 ; 28. Le Filet : 14 ; 15 ; 16 ; 17 ; 19 ; 20 ; 25.', 'On cherche le 4ᵉ joueur : il partage chaque club en deux groupes de 3 joueurs. Le nombre médian de matchs est 24 pour Les As et 17 pour Le Filet.', 'Les moyennes sont égales, mais la moitié la plus expérimentée est chez Les As.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 3N9s1stats.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'autresJustes', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.donnees3N9[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
