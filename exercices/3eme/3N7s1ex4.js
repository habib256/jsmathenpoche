/*
 * 3N7s1ex4.js — « Notations pour des fonctions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  // x : la variable, y : son image ; Φ, X, Y sont remplacés par les lettres tirées. g : groupes [bonne réponse, autre réponse] ; l : lettres imposées
  const CAS = {
    1: { t: 'La vitesse $V$ d’un véhicule est une fonction $Φ$ de la distance parcourue $D$. On note alors :', l: 'DV', g: ['egal'] },
    2: { t: '$Φ$ est la fonction qui représente l’évolution de la puissance $P$ fournie par une centrale hydraulique en fonction du temps $T$. On note alors :', l: 'TP', g: ['fleche'] },
    3: { t: 'On note $F$ la température en degrés Fahrenheit et $C$ la température en degrés Celsius. La fonction $Φ : C ↦ F$ représente :', l: 'CF', g: [['les degrés Fahrenheit en fonction des degrés Celsius', 'les degrés Celsius en fonction des degrés Fahrenheit']] },
    4: { t: 'Une entreprise fabrique et commercialise un produit. La quantité produite est notée $x$ et le coût de production $C$. La fonction $Φ$ telle que $Φ(x) = C$ représente :', l: 'xC', g: [['le coût de production en fonction de la quantité produite', 'la quantité produite en fonction du coût de production']] },
    5: { t: 'L’allongement $L$ d’un ressort est fonction du poids $P$ que l’on suspend. On note $Φ$ cette fonction. On a alors :', l: 'PL', g: ['egal', 'inverse'] },
    6: { t: '$Φ$ étant une fonction, la notation $Φ : X ↦ Y$ signifie :', g: ['egal'] },
    7: { t: '$Φ$ est une fonction. On pose $Φ(X) = Y$. Laquelle de ces deux notations est correcte ?', g: ['fleche'] },
    8: { t: 'On note $Φ$ la fonction qui à $X$ associe $Y$. On obtient alors :', g: ['egal', 'inverse'] },
    9: { t: 'Lorsqu’on a une fonction $Φ$ qui à $X$ associe $Y$, on note :', g: ['fleche'] },
    10: { t: 'Lorsqu’on note $Φ : X ↦ Y$, on dit que $Φ$ est :', g: [['une fonction qui à $X$ associe $Y$', 'une fonction qui à $Y$ associe $X$']] },
    11: { t: 'La fonction $Φ$ associe à chaque instant $t$ la hauteur $h$ de la mer dans un port. On note alors :', l: 'th', g: ['egal'] },
    12: { t: 'Un objet est lancé d’un avion volant à haute altitude. $Φ$ est la fonction qui représente la distance $d$ parcourue par l’objet en fonction du temps $t$. On note alors :', l: 'td', g: ['fleche'] },
    13: { t: '$H$ représente le prix hors taxe d’un produit et $T$ son prix toutes taxes comprises. La fonction $Φ : H ↦ T$ représente :', l: 'HT', g: [['le prix toutes taxes comprises en fonction du prix hors taxe', 'le prix hors taxe en fonction du prix toutes taxes comprises']] },
    14: { t: 'Le nombre $N$ de noyaux radioactifs présents dans un échantillon de plutonium à la date $t$ est représenté par la fonction $Φ$. On note alors :', l: 'tN', g: ['egal', 'inverse'] }
  };
  const lettres = function (q, t) { return t.replace(/\$[^$]+\$/g, function (m) { return m.replace(/[ΦXY]/g, function (c) { return { Φ: q.f, X: q.x, Y: q.y }[c]; }); }); };
  const proposer = function (q, g) {
    const l = { egal: ['$Φ(X) = Y$', '$Φ(Y) = X$'], inverse: ['$Y = Φ(X)$', '$X = Φ(Y)$'], fleche: ['$Φ : X ↦ Y$', '$Φ : Y ↦ X$'] }[g] || g;
    return l.map(function (t) { return lettres(q, t); });
  };

  const exo = {
    id: '3N7s1ex4',
    titre: 'Notations pour des fonctions',
    questions: 10,
    essais: 1,
    modules: ['choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut cocher une case !', deux: 'Il faut cocher deux cases, une sur chaque ligne !' },
    messages: { faux: 'Non !' },
    preparer: function (alea) {
      const a = alea.parmi(2, [1, 2, 11, 12]), b = alea.parmi(2, [3, 4, 13]), tour = function (l, pas) { const k = alea.entier(0, l.length - 1); return l.map(function (v, i) { return l[(k + i * pas) % l.length]; }); };
      return tour(a.concat(b), alea.un([1, 3])).concat(alea.un([5, 14]), tour([6, 7, 8, 9, 10], alea.entier(1, 4)));
    },
    tirer: function (numero, alea, partie) {
      const n = partie.serie[numero - 1], c = CAS[n], l = c.l ? c.l.split('') : alea.parmi(2, alea.un([['a', 'b', 'c'], ['x', 'y', 'z']]));
      return { n: n, f: alea.un(n === 11 || n === 12 ? ['f', 'g'] : ['f', 'g', 'h']), x: l[0], y: l[1], ordres: c.g.map(function () { return alea.un(['ab', 'ba']); }) };
    },
    // Dans chaque groupe, la première case est « a » ; la bonne réponse est la première lettre de l'ordre tiré.
    verifier: function (q, r) {
      if (q.ordres.length === 1) return !r ? 'vide' : r === q.ordres[0][0] ? 'juste' : 'faux';
      if (!r.r1 && !r.r2) return 'vide';
      if (!r.r1 || !r.r2) return 'deux';
      return r.r1 === q.ordres[0][0] && r.r2 === q.ordres[1][0] ? 'juste' : 'faux';
    },
    solution: function (q) { return q.ordres.length === 1 ? q.ordres[0][0] : { r1: q.ordres[0][0], r2: q.ordres[1][0] }; },
    exemples: function (q) { return q.ordres.length === 1 ? [] : [[{ r1: 'a', r2: '' }, 'deux'], [{ r1: '', r2: 'b' }, 'deux']]; },
    explication: function (q) { return F().blocs([lettres(q, 'La fonction $Φ$ associe $Y$ à $X$ : $Y$ est exprimé en fonction de $X$.'), lettres(q, 'On note $Φ(X) = Y$, $Y = Φ(X)$ ou $Φ : X ↦ Y$.')]); },
    consigne: function (q) { return F().blocs([lettres(q, CAS[q.n].t)].concat(q.ordres.length > 1 ? 'On donnera deux réponses : une sur chaque ligne.' : [])); },
    saisie: function (q) {
      const groupe = function (i) { const l = proposer(q, CAS[q.n].g[i]); return { etiquette: 'Réponse ' + (i + 1), choix: ['a', 'b'].map(function (v) { return [v, F().riche(l[v === q.ordres[i][0] ? 0 : 1])]; }) }; };
      return { type: 'choix', groupes: q.ordres.length === 1 ? { reponse: groupe(0) } : { r1: groupe(0), r2: groupe(1) }, colonnes: typeof CAS[q.n].g[0] === 'string' ? 2 : undefined };
    },
    aide: function (zone) {
      const G = F();
      G.blocs(['Une fonction $k$ associe à un nombre $u$ un nombre $v$ : on dit que $v$ est exprimé en fonction de $u$.', 'On écrit alors $k(u) = v$, ou $v = k(u)$. On lit « $k$ de $u$ égale $v$ ».', 'On écrit aussi $k : u ↦ v$. On lit « $k$ est la fonction qui à $u$ associe $v$ ».',
        'Exemple : le périmètre $p$ d’un carré est fonction de son côté $c$. À chaque côté $c$, on associe le périmètre $p$ : $k : c ↦ p$ et $k(c) = p$.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
