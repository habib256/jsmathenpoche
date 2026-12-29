/*
 * 5N6s4ex2.js — « Indices »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.stats.T(n); };
  const AGRI = 'Le tableau ci-dessous donne les indices des revenus d’une exploitation agricole entre 2000 et 2005.';
  const ANS = ['2000', '2001', '2002', '2003', '2004', '2005'];
  const tableau = function (lignes) { return MEP.tableauDonnees(lignes); };
  // Valeur après une variation de p %, exacte.
  const apres = function (prix, p) { return MEP.decimal(prix * (100 + p), 2); };
  const indice = function (n) { return MEP.decimal(n, 1); }; // questions 9 et 10 : indices tirés en dixièmes
  // Deux dates : calcul de l'indice, puis pourcentage d'évolution lu dans l'indice (même tableau).
  const deux = function (cle, dates, legende, phrase, question) {
    return {
      tirer: function (alea, partie) { return partie.serie[cle]; },
      texte: function (q) { return [phrase, tableau([[legende, dates[0], dates[1]], ['Prix (€)', T(q.prix), T(apres(q.prix, q.p))]]), question, 'Réponse : {reponse} €']; },
      reponses: function (q) { return { reponse: [100 + q.p] }; },
      dire: function (q) { const fin = apres(q.prix, q.p); return ['Les prix évoluent dans les mêmes proportions : 100 × ' + T(fin) + ' ÷ ' + T(q.prix) + ' = ' + (100 + q.p) + '.', 'Ce prix de ' + (100 + q.p) + ' € est appelé l’indice en ' + dates[1] + ', en prenant pour base 100 en ' + dates[0] + '.']; }
    };
  };
  const lire = function (cle, dates, legende, question, choix) {
    return {
      tirer: function (alea, partie) { return partie.serie[cle]; },
      texte: function (q) { return ['Voici le même tableau, complété avec les indices.', tableau([[legende, dates[0], dates[1]], ['Prix (€)', T(q.prix), T(apres(q.prix, q.p))], ['Indices', '100', String(100 + q.p)]]), question]; },
      choix: function (q) { return { reponse: { choix: choix(q).map(function (n) { return [MEP.saisi(n), T(n) + ' %']; }), bonne: String(Math.abs(q.p)) } }; },
      dire: function (q) { const i = 100 + q.p; return ['L’indice passe de 100 à ' + i + ' : il ' + (q.p > 0 ? 'augmente de ' + i + ' − 100 = ' + q.p : 'diminue de 100 − ' + i + ' = ' + -q.p) + '.', 'Comme l’indice de départ est 100, le prix a ' + (q.p > 0 ? 'augmenté' : 'diminué') + ' de ' + Math.abs(q.p) + ' %.']; }
    };
  };
  // Quatre dates : cherche 'indice' (le dernier), 'prix' (le troisième) ou 'base' (le premier prix).
  const CADRE = { dates: ['2002', '2003', '2004', '2005'], legende: 'Années', grandeur: 'Salaires (€)', phrase: 'Le tableau ci-dessous donne l’évolution du salaire mensuel d’un cadre dans une entreprise depuis 2002.', prix: [13, 16, 100], p: [[2, 4], [6, 8], [10, 14]], sens: 1 };
  const ORDINATEUR = { dates: ['Trim. 1', 'Trim. 2', 'Trim. 3', 'Trim. 4'], legende: 'Trimestres', grandeur: 'Prix (€)', phrase: 'Le tableau ci-dessous donne l’évolution du prix d’un ordinateur portable, d’un trimestre à l’autre, pendant une année.', prix: [25, 30, 50], p: [[8, 11], [12, 17], [20, 30]], sens: -1 };
  const quatre = function (d, cherche, question) {
    const prix = function (q, i) { return i ? apres(q.prix, q.p[i - 1]) : MEP.nb(q.prix); }, ind = function (q, i) { return i ? 100 + q.p[i - 1] : 100; };
    return {
      tirer: function (alea) { return { prix: alea.entier(d.prix[0], d.prix[1]) * d.prix[2], p: d.p.map(function (b) { return d.sens * alea.entier(b[0], b[1]); }) }; },
      texte: function (q) {
        const n = [0, 1, 2, 3];
        return [d.phrase, tableau([[d.legende].concat(d.dates), [d.grandeur].concat(n.map(function (i) { return cherche === 'prix' && i === 2 || cherche === 'base' && !i ? '?' : MEP.problemes6N5.prix(prix(q, i)); })), ['Indices'].concat(n.map(function (i) { return cherche === 'indice' && i === 3 ? '?' : String(ind(q, i)); }))]),
          question, 'Réponse : {reponse}' + (cherche === 'indice' ? '' : ' €')];
      },
      reponses: function (q) { return { reponse: cherche === 'indice' ? [ind(q, 3)] : [cherche === 'prix' ? prix(q, 2) : q.prix, '', 'prix'] }; },
      dire: function (q) {
        const P = MEP.problemes6N5.prix, i = cherche === 'indice' ? 3 : cherche === 'prix' ? 2 : 1;
        return ['Les nombres de la ligne « ' + d.grandeur.replace(' (€)', '') + ' » et les indices sont proportionnels. On utilise les colonnes « ' + d.dates[0] + ' » et « ' + d.dates[i] + ' » :',
          cherche === 'indice' ? '100 × ' + P(prix(q, 3)) + ' ÷ ' + P(q.prix) + ' = ' + ind(q, 3) + '. L’indice est ' + ind(q, 3) + '.'
            : cherche === 'prix' ? P(q.prix) + ' × ' + ind(q, 2) + ' ÷ 100 = ' + P(prix(q, 2)) + '. Le salaire était de ' + P(prix(q, 2)) + ' €.'
              : '100 × ' + P(prix(q, 1)) + ' ÷ ' + ind(q, 1) + ' = ' + P(q.prix) + '. Le prix était de ' + P(q.prix) + ' €.'];
      }
    };
  };
  const revenus = function (q) { return tableau([['Années'].concat(ANS), ['Indices'].concat(q.n.map(function (v) { return T(indice(v)); }))]); };

  const PROBLEMES = [
    deux('terrain', ['2000', '2005'], 'Années', 'Le tableau ci-dessous donne l’évolution du prix du mètre carré de terrain constructible dans une commune.', 'Si le prix du mètre carré avait été de 100 € en 2000 et avait évolué dans les mêmes proportions, quel aurait été son prix en 2005 ?'),
    lire('terrain', ['2000', '2005'], 'Années', 'Entre 2000 et 2005, quel est le pourcentage d’augmentation du prix du mètre carré de terrain dans cette commune ?', function (q) { return [100 + q.p, q.p, apres(q.prix, q.p)]; }),
    deux('camescope', ['janvier', 'juin'], 'Mois', 'Le tableau ci-dessous donne l’évolution du prix d’un caméscope numérique dans un magasin.', 'Si le prix du caméscope avait été de 100 € en janvier et avait évolué dans les mêmes proportions, quel aurait été son prix en juin ?'),
    lire('camescope', ['janvier', 'juin'], 'Mois', 'Entre janvier et juin, quel est le pourcentage de diminution du prix de ce caméscope dans ce magasin ?', function (q) { return [100 + q.p, MEP.nb(q.prix).moins(apres(q.prix, q.p)), -q.p]; }),
    quatre(CADRE, 'indice', 'Calcule l’indice du salaire en 2005, en prenant l’année 2002 comme année de référence.'),
    quatre(ORDINATEUR, 'indice', 'Calcule l’indice du prix au dernier trimestre, en prenant le premier trimestre comme référence.'),
    quatre(CADRE, 'prix', 'Calcule son salaire en 2004.'),
    quatre(ORDINATEUR, 'base', 'Quel était son prix de vente au premier trimestre ?'),
    {
      tirer: function (alea, partie) { return partie.serie.revenus; },
      texte: function (q, champ) { return [AGRI, revenus(q), 'Quelle est l’année de référence ? {annee}', 'Coche toutes les années où les revenus étaient inférieurs à ceux de l’année de référence.', champ('moins')]; },
      reponses: function (q) { return { annee: [ANS[q.ref], 'Année de référence', 'annee'] }; },
      choix: function (q) { return { moins: { choix: ANS.map(function (a) { return [a, a]; }), bonne: ANS.filter(function (a, i) { return q.n[i] < 1000; }), etiquette: 'Années où les revenus étaient inférieurs' } }; },
      dire: function (q) { const l = ANS.filter(function (a, i) { return q.n[i] < 1000; }); return ['L’année de référence est celle dont l’indice est 100 : c’est ' + ANS[q.ref] + '.', 'Les revenus étaient inférieurs quand l’indice est plus petit que 100 : en ' + l.join(' et en ') + '.']; }
    },
    {
      tirer: function (alea, partie) { return partie.serie.revenus; },
      texte: function (q) { const b = q.ref === 1 ? 2 : 5; return [AGRI, revenus(q), 'Entre ' + ANS[q.ref] + ' et ' + ANS[b] + ', quel a été le pourcentage ' + (b === 2 ? 'de diminution' : 'd’augmentation') + ' des revenus ?', 'Réponse : {reponse} %']; },
      reponses: function (q) { return { reponse: [indice(Math.abs(q.n[q.ref === 1 ? 2 : 5] - 1000))] }; },
      dire: function (q) { const v = q.n[q.ref === 1 ? 2 : 5], e = T(indice(Math.abs(v - 1000))); return ['En ' + ANS[q.ref] + ', l’indice est 100. ' + (v < 1000 ? '100 − ' + T(indice(v)) : T(indice(v)) + ' − 100') + ' = ' + e + '.', 'Les revenus ont ' + (v < 1000 ? 'diminué' : 'augmenté') + ' de ' + e + ' %.']; }
    }
  ];

  const exo = {
    id: '5N6s4ex2',
    titre: 'Indices',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', choixVide: 'Il faut aussi cocher des années !' },
    messages: { faux: 'Faux !', e1: 'L’année de référence est fausse !', choixFaux: 'Les années cochées ne sont pas les bonnes !' },
    liste: PROBLEMES,
    // Les questions 1 et 2, 3 et 4, 9 et 10 portent sur les mêmes données.
    preparer: function (alea) {
      const jusqua = MEP.fractions.jusqua, r = alea.entier(1, 3), d = function (a, b) { return 10 * alea.entier(a, b); };
      const n = r === 1 ? [50 * alea.entier(18, 19), 1000, d(97, 99) + 5, d(101, 106), d(101, 104), d(103, 106)]
        : r === 2 ? [50 * alea.entier(18, 19), d(97, 99) + 5, 1000, d(101, 104), d(101, 106), d(103, 106)]
          : [d(101, 103), 50 * alea.entier(18, 19), d(95, 98) + 5, 1000, d(101, 104), d(103, 108)];
      return {
        terrain: jusqua(function () { return { p: 5 * alea.entier(3, 6), prix: 10 * alea.entier(2, 5) }; }, function (q) { const f = q.prix * (100 + q.p); return f % 100 === 0 && f !== 100 * q.p; }),
        camescope: jusqua(function () { return { p: -alea.entier(11, 30), prix: 10 * alea.entier(45, 60) }; }, function (q) { return q.prix * q.p % 100 === 0; }),
        revenus: { ref: r, n: n }
      };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Pour suivre l’évolution d’un prix, on le compare à celui d’une date choisie, la référence. On fait comme si le prix valait 100 à cette date : c’est l’indice 100. Les autres indices se calculent par proportionnalité.'),
        p('Exemple : un vélo coûtait 250 € en 2010 et 280 € en 2015.'), tableau([['Années', '2010', '2015'], ['Prix (€)', '250', '280'], ['Indices', '100', '?']]),
        liste(['Indice en 2015 : 100 × 280 ÷ 250 = 112.', 'L’indice passe de 100 à 112 : entre 2010 et 2015, le prix a augmenté de 12 %.', 'Un indice plus petit que 100 indique une diminution : l’indice 93 correspond à une baisse de 7 %.', 'Si on connaît l’indice, on retrouve le prix : 250 × 112 ÷ 100 = 280.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
