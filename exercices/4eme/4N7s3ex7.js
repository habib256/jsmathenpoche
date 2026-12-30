/*
 * 4N7s3ex7.js — « Moyenne de moyenne »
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
    const serie = function (nom) { return function (alea, partie) { return { t: partie.serie[nom] }; }; };
    const moyenne = function (l) { return S.arrondi(S.somme(l), l.length, 2); }, toutes = function (q) { return q.t.reduce(function (a, b) { return a.concat(b); }, []); };
    // Moyenne des trois moyennes, en soixantièmes : 4, 5 et 6 notes ; un[k] : 60 ÷ nombre de notes
    const soixante = function (q) { return S.somme(q.t.map(function (l) { return S.somme(l) * 60 / l.length; })); };
    const finale = function (q) { return S.arrondi(soixante(q), 180, 2); };
    const tableau = function (q, champ) { return V.tab([['Trimestre', 'Trimestre 1', 'Trimestre 2', 'Trimestre 3'], ['Notes'].concat(q.t.map(function (l) { return l.join(' ; '); })), ['Moyenne'].concat(q.t.map(function (l, i) { return champ ? champ('r' + i) : T(moyenne(l)); }))]); };
    const trois = function (q) { const r = {}; q.t.forEach(function (l, i) { r['r' + i] = [moyenne(l), 'Trimestre ' + (i + 1) + ', moyenne']; }); return r; };
    const direTrois = function (q) { return q.t.map(function (l, i) { return 'Trimestre ' + (i + 1) + ' : (' + l.join(' + ') + ') ÷ ' + l.length + ' = ' + S.somme(l) + ' ÷ ' + l.length + ' = ' + T(moyenne(l)) + '.'; }); };
    const direFinale = function (q) { const m = q.t.map(moyenne), s = m.reduce(function (a, b) { return MEP.nb(a).plus(b); }, 0); return ['Moyenne des trois moyennes : (' + m.map(T).join(' + ') + ') ÷ 3 = ' + s.texte() + ' ÷ 3' + S.signe(soixante(q), 180, 2) + '.']; };
    return [
      V.moyenne({ libre: true, rang: 2, tirer: serie('simon'), couples: function (q) { return toutes(q).map(function (v) { return [v, 1]; }); }, dit: 'Somme des 15 notes', nombre: 'le nombre de notes',
        texte: function (q) { return ['Simon a obtenu, cette année en mathématiques, les 15 notes suivantes :', [MEP.html('strong', {}, toutes(q).join(' ; '))], 'Calcule sa moyenne annuelle, en divisant la somme des 15 notes par 15.', 'La moyenne annuelle de Simon est égale à {reponse}.']; } }),
      { tirer: serie('simon'), texte: function (q, champ) { return ['Voici la répartition des notes de Simon par trimestre. Calcule les trois moyennes trimestrielles.', tableau(q, champ)]; }, reponses: trois, dire: direTrois },
      V.nombre({ tirer: serie('simon'), valeur: finale, pieges: function (q) { return V.approches(soixante(q), 180, 2); }, dire: direFinale,
        texte: function (q) { return ['À partir des moyennes trimestrielles, calcule la moyenne des trois moyennes de Simon en mathématiques. Arrondis, si nécessaire, à 0,01 près.', tableau(q), 'Moyenne des trois moyennes : {reponse}']; } }),
      V.nombre({ tirer: serie('simon'), valeur: function (q) { return moyenne(toutes(q)); },
        texte: function (q) { return ['En divisant la somme des 15 notes par 15, la moyenne ainsi calculée est égale à ' + T(moyenne(toutes(q))) + '. En divisant la somme des 3 moyennes trimestrielles par 3, on trouve ' + S.signe(soixante(q), 180, 2).replace(' = ', '').replace(' ≈ ', 'environ ') + '.', 'Calcule maintenant la moyenne annuelle de Simon en pondérant chaque trimestre par le nombre de notes.', tableau(q), 'Moyenne annuelle pondérée : {reponse}']; },
        dire: function (q) { const s = S.somme(toutes(q)); return ['Chaque moyenne a pour coefficient le nombre de notes du trimestre : ' + q.t.map(function (l) { return l.length + ' × ' + T(moyenne(l)); }).join(' + ') + ' = ' + s + '.', 'On divise par le nombre total de notes : ' + s + ' ÷ 15 = ' + T(moyenne(toutes(q))) + '.', 'On retrouve la moyenne de toutes les notes.']; } }),
      { tirer: serie('francois'),
        texte: function (q, champ) { return ['La moyenne annuelle d’un élève se calcule en faisant simplement la moyenne de ses trois moyennes trimestrielles. François a mal calculé sa moyenne annuelle : il a fait la moyenne de toutes ses notes et a trouvé ' + T(moyenne(toutes(q))) + '.', 'Calcule ses moyennes trimestrielles et sa véritable moyenne annuelle, arrondie, si nécessaire, à 0,01 près.', tableau(q, champ), 'Moyenne annuelle : {m}']; },
        reponses: function (q) { return Object.assign(trois(q), { m: [finale(q), 'Moyenne annuelle'] }); }, dire: function (q) { return direTrois(q).concat(direFinale(q)); },
        pieges: function (q) { return V.approches(soixante(q), 180, 2, function (x) { const s = { m: x }; q.t.forEach(function (l, i) { s['r' + i] = MEP.saisi(moyenne(l)); }); return s; }); } }
    ];
  };

  const exo = {
    id: '4N7s3ex7',
    titre: 'Moyenne de moyenne',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', choixVide: 'Il faut aussi répondre à la dernière question !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée à 0,01 près par défaut !', exces: 'Tu as donné la valeur approchée à 0,01 près par excès !', dixieme: 'Tu as donné la valeur arrondie à 0,1 près !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Trois trimestres de 4, 5 et 6 notes, dans le désordre. Les moyennes trimestrielles et la moyenne des 15 notes sont exactes au centième ;
    // la moyenne des trois moyennes en diffère de plus de 0,25.
    preparer: function (alea) {
      const S = MEP.stats, tirer = function (bornes) {
        return MEP.fractions.jusqua(function () {
          return alea.melange([4, 5, 6]).map(function (n) { const b = bornes[n], l = []; for (let i = 0; i < n; i++) l.push(alea.entier(b[0], b[1])); return l; });
        }, function (t) {
          const s = S.somme(t.map(S.somme)), m = S.somme(t.map(function (l) { return S.somme(l) * 60 / l.length; }));
          return t.every(function (l) { return 100 * S.somme(l) % l.length === 0; }) && s % 3 === 0 && Math.abs(m - 12 * s) > 45 && S.net(m, 180, 2);
        });
      };
      return { simon: tirer({ 6: [6, 16], 4: [8, 18], 5: [10, 19] }), francois: tirer({ 6: [6, 16], 4: [8, 16], 5: [5, 14] }) };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : dans un groupe, 2 chiens pèsent 10 kg et 14 kg, et 3 chats pèsent 3 kg, 4 kg et 5 kg.'), V.liste(['Moyenne de tous les animaux : (10 + 14 + 3 + 4 + 5) ÷ 5 = 36 ÷ 5 = 7,2 kg.', 'Moyenne des chiens : 24 ÷ 2 = 12 kg. Moyenne des chats : 12 ÷ 3 = 4 kg.', 'Moyenne de ces deux moyennes : (12 + 4) ÷ 2 = 8 kg. Ce n’est pas la moyenne de tous les animaux, car il n’y a pas autant de chiens que de chats.', 'On retrouve la moyenne de tous les animaux en pondérant par les effectifs : (2 × 12 + 3 × 4) ÷ 5 = 36 ÷ 5 = 7,2 kg.']),
        p('Pour arrondir à 0,01 près, on garde deux chiffres après la virgule. On regarde le chiffre suivant : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au dernier chiffre gardé.'));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
