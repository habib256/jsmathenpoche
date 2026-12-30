/*
 * 4N7s3ex1.js — « Moyenne simple »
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
    const NOMBRE = { 4: 'quatre', 5: 'cinq', 6: 'six' }, ecrire = function (v, d) { return T(MEP.decimal(v, d || 0)); };
    // Les huit séries : dit(nombre de valeurs), titre de la liste, début de la réponse, unité, decimales des valeurs, rang et note de l'arrondi
    const SERIES = [
      { dit: function (n) { return 'Voici les ' + NOMBRE[n] + ' notes sur 20 de Cyprien aux devoirs surveillés de maths du premier trimestre.'; }, titre: 'Notes', rep: 'Sa moyenne est égale à ', unite: '', rang: 2 },
      { dit: function () { return 'Pendant une semaine du mois de janvier, Simon a relevé chaque matin la température extérieure.'; }, titre: 'Températures relevées, en degrés Celsius', rep: 'La moyenne de ces températures est égale à ', unite: ' °C', rang: 0, relatif: true },
      { dit: function () { return 'Pendant une année, la famille Mangetout a noté à la fin de chaque mois ses dépenses pour la nourriture.'; }, titre: 'Dépenses mensuelles, en euros', rep: 'La dépense mensuelle moyenne est égale à ', unite: ' €', rang: 0 },
      { dit: function () { return 'Pendant une semaine, la maman d’Aline a noté la durée que consacre chaque jour sa fille à ses devoirs.'; }, titre: 'Durées quotidiennes, en minutes', rep: 'La durée quotidienne moyenne est égale à ', unite: ' min', rang: 0 },
      { dit: function () { return 'Simon a noté la durée passée devant la télévision du lundi au vendredi.'; }, titre: 'Durées quotidiennes, en minutes', rep: 'La durée moyenne est égale à ', unite: ' min', rang: 0 },
      { dit: function (n) { return 'Le professeur de maths a demandé à ' + n + ' élèves la distance qui sépare leur domicile du collège.'; }, titre: 'Distances, en km', rep: 'La distance moyenne est égale à ', unite: ' km', note: 'Arrondis, si nécessaire, à 0,1 près.' },
      { dit: function (n) { return 'Voici les âges d’un groupe de ' + n + ' élèves de quatrième.'; }, titre: 'Âges, en années', rep: 'L’âge moyen du groupe est égal à ', unite: ' ans', note: 'Arrondis, si nécessaire, à 0,1 près.' },
      { dit: function (n) { return 'Voici les tailles d’un groupe de ' + n + ' élèves de quatrième.'; }, titre: 'Tailles, en mètres', rep: 'La taille moyenne est égale à ', unite: ' m', decimales: 2, rang: 2, note: 'Arrondis, si nécessaire, à 0,01 près.' }
    ];
    const valeurs = function (s, l) { return l.map(function (v) { return ecrire(v, s.decimales); }).join(' ; '); };
    const problemes = SERIES.map(function (s, k) {
      const pb = V.moyenne({ libre: true, tirer: function (alea, partie) { return { l: partie.serie.series[k] }; }, couples: function (q) { return q.l.map(function (v) { return [v, 1]; }); }, rang: s.rang, decimales: s.decimales, approche: !!s.note, nombre: 'le nombre de valeurs',
        texte: function (q) { return [s.dit(q.l.length), [s.titre + ' : ', MEP.html('strong', {}, valeurs(s, q.l))]].concat(s.note || [], s.rep + '{reponse}' + s.unite); } });
      pb.relatif = s.relatif;
      return pb;
    });
    // Les huit énoncés précédents, à relire l'un après l'autre
    const relire = function (q, zone) {
      const h = MEP.html, panneau = h('div', { 'aria-live': 'polite', style: 'min-height:9em' });
      let k = 0;
      const montrer = function () {
        const s = SERIES[k], l = q.series[k], m = S.somme(l), n = l.length * Math.pow(10, s.decimales || 0), r = s.rang === undefined ? 1 : s.rang;
        while (panneau.firstChild) panneau.removeChild(panneau.firstChild);
        [h('strong', {}, 'Énoncé ' + (k + 1) + ' sur 8'), s.dit(l.length), s.titre + ' : ' + valeurs(s, l), 'La moyenne est' + (m < 0 ? ' = −' + T(-m / n) : S.signe(m, n, r)).replace(' = ', ' égale à ').replace(' ≈ ', ' environ égale à ') + s.unite + '.'].forEach(function (t) { panneau.appendChild(V.p([t])); });
      };
      const bouton = function (texte, pas) { return h('button', { type: 'button', 'class': 'touche', style: 'min-height:44px;padding:4px 14px;margin-right:8px', clic: function () { k = (k + pas + 8) % 8; montrer(); } }, texte); };
      zone.append(h('div', {}, [h('p', {}, 'Utilise les boutons pour relire les huit énoncés précédents.'), bouton('◄ Précédent', -1), bouton('Suivant ►', 1), panneau]));
      montrer();
      return null;
    };
    const question = function (texte, oui, dire) {
      return V.choix({ essais: 1, tirer: function (alea, partie) { return { series: partie.serie.series }; }, texte: function () { return [texte]; }, choix: ['OUI', 'NON'], bonne: function () { return oui ? 0 : 1; }, dire: function () { return dire; }, figure: relire });
    };
    return problemes.concat(
      question('La moyenne d’une série de nombres figure-t-elle forcément dans les données ?', false, ['Exemple : la moyenne de 10 et 13 est 11,5, et 11,5 ne figure pas dans les données.']),
      question('La moyenne est-elle toujours comprise entre la plus petite et la plus grande donnée ?', true, ['Si on remplace chaque donnée par la plus petite, la somme diminue ou ne change pas ; par la plus grande, elle augmente ou ne change pas. La moyenne est donc entre les deux.']));
  };

  const exo = {
    id: '4N7s3ex1',
    titre: 'Moyenne simple',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', defaut: 'Tu as donné la valeur approchée par défaut !', exces: 'Tu as donné la valeur approchée par excès !', dixieme: 'Tu as donné la valeur arrondie à 0,1 près !', unite: 'Tu as donné la valeur arrondie à l’unité !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // Les huit séries sont tirées au début : les deux dernières questions les montrent toutes. Tailles en centimètres.
    preparer: function (alea) {
      const S = MEP.stats, serie = function (n, tirage, condition) { return MEP.fractions.jusqua(function () { const l = []; for (let i = 0; i < n; i++) l.push(tirage(i)); return l; }, function (l) { return condition(S.somme(l), n); }); };
      const divisible = function (s, n) { return s % n === 0; }, n = [alea.entier(4, 6), alea.entier(10, 16), alea.entier(10, 16), alea.entier(10, 16)];
      return { series: [
        serie(n[0], function () { return alea.entier(6, 18); }, function (s, k) { return 100 * s % k === 0; }),
        serie(7, function (i) { return i ? alea.entier(-5, 7) : alea.entier(0, 10); }, divisible),
        serie(12, function () { return 10 * alea.entier(35, 50); }, divisible),
        serie(7, function () { return 10 * alea.entier(2, 8); }, divisible),
        serie(5, function () { return 5 * alea.entier(4, 16); }, divisible),
        serie(n[1], function () { return alea.entier(2, 20); }, function (s, k) { return S.net(s, k, 1); }),
        serie(n[2], function () { return alea.entier(12, 15); }, function (s, k) { return S.net(s, k, 1); }),
        serie(n[3], function () { return alea.entier(155, 180); }, function (s, k) { return S.net(s, k, 0); })
      ] };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Pour calculer la moyenne d’une série, on additionne toutes les valeurs, puis on divise par le nombre de valeurs.'), p('Exemple : les masses de quatre chats sont 3 kg ; 5 kg ; 4 kg et 6 kg.'), V.liste(['Somme : 3 + 5 + 4 + 6 = 18.', 'Il y a 4 valeurs : 18 ÷ 4 = 4,5. La masse moyenne est 4,5 kg.', 'Une valeur égale à 0 compte aussi dans le nombre de valeurs.']),
        p('Avec des nombres relatifs : la moyenne de −4 ; 3 et −5 est (−4 + 3 − 5) ÷ 3 = −6 ÷ 3 = −2.'), p('Pour arrondir à 0,1 près, on garde un chiffre après la virgule. On regarde le chiffre suivant : si c’est 5, 6, 7, 8 ou 9, on ajoute 1 au dernier chiffre gardé.'));
    }
  };

  // Certaines questions n'ont qu'un essai : chaque question est un temps, avec les fonctions de 5N6commun.js.
  exo.tirer = function (numero, alea, partie) { return MEP.stats.tirer(exo, numero, alea, partie); };
  exo.temps = function (q) { return MEP.series4N7.temps(exo, q); };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
