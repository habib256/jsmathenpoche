/*
 * 6N1decimaux.js — ce que partagent les exercices sur les nombres décimaux (6N1, séries 2 à 4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « exercices/communs/numeration ».
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BLANC = String.fromCharCode(160);
  const SOUS = ['dixièmes', 'centièmes', 'millièmes', 'dix-millièmes', 'cent-millièmes', 'millionièmes', 'dix-millionièmes', 'cent-millionièmes'];

  const D = MEP.decimaux = {
    MODULES: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux'],

    // Nom d'un rang : 0 unités, 1 dizaines… -1 dixièmes, -2 centièmes…
    rang: function (r) { return r < 0 ? SOUS[-r - 1] : MEP.numeration.RANGS[r]; },

    // Tire un chiffre par lettre du modèle : n de 1 à 9 ; c de 0 à 9 ; m et z : la même chose, mais 0 une fois sur deux.
    tirer: function (modele, alea) {
      return modele.split('').map(function (l) { return (l === 'm' || l === 'z') && alea.entier(0, 1) ? 0 : alea.entier(l === 'n' || l === 'm' ? 1 : 0, 9); }).join('');
    },
    // Le même tirage, lu comme un entier supérieur à min (sinon on recommence).
    tirerEntier: function (modele, alea, min) {
      let n;
      do n = Number(D.tirer(modele, alea)); while (n <= (min || 0));
      return n;
    },

    // Lecture d'une réponse, avec les règles de l'original : la partie entière se groupe par trois, la partie
    // décimale peut être collée ou groupée. code : 'vide', 'ecriture', 'zeros' ou ''.
    lire: function (texte) {
      const t = texte.trim();
      if (!t) return { code: 'vide', valeur: null };
      const p = t.split(','), e = p[0], f = p[1];
      if (p.length > 2 || !/^\d{1,3}( \d{3})*$/.test(e) || f !== undefined && !/^(\d+|(\d{3} )*\d{1,3})$/.test(f)) return { code: 'ecriture', valeur: null };
      return { code: /^0[\d ]/.test(e) || f && /0$/.test(f) ? 'zeros' : '', valeur: MEP.nb(t) };
    },
    verifier: function (texte, attendu) {
      const lu = D.lire(texte);
      return lu.code || (lu.valeur.egale(attendu) ? 'juste' : 'faux');
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    // Écritures refusées sans perte d'essai, pour les tests.
    malEcrits: function (n) {
      const p = MEP.nb(n).texte(0, false).split(','), t = MEP.numeration.espacer(p[0]) + (p[1] ? ',' + p[1] : '');
      return [[t.indexOf(',') < 0 ? t + ',' : t + ',5', 'ecriture'], [',5', 'ecriture'], ['0' + MEP.nb(n).tronque(0).texte(0, false).slice(-2), 'zeros'], [t.indexOf(',') < 0 ? t + ',0' : t + '0', 'zeros']];
    },

    // Écriture telle quelle (zéros compris), chiffres groupés par trois de part et d'autre de la virgule.
    espacer: function (brut) {
      const p = brut.split(',');
      return p[0].replace(/\B(?=(\d{3})+$)/g, BLANC) + (p[1] ? ',' + p[1].replace(/(\d{3})(?=\d)/g, '$1' + BLANC) : '');
    },
    // n × 10^k, exact, k positif ou négatif.
    decaler: function (n, k) { n = MEP.nb(n); return k > 0 ? n.fois('1' + '0'.repeat(k)) : MEP.decimal(n.entier, n.decimales - k); },

    regles: function (zone) {
      const h = MEP.html, exemple = function (bon, faux) { return h('li', {}, ['On écrit ', h('strong', {}, MEP.nb(bon).texte()), ' et non ' + faux + '.']); };
      zone.append(h('ul', {}, [
        h('li', {}, 'La virgule sépare la partie entière et la partie décimale. Il faut au moins un chiffre avant la virgule, et un après.'),
        h('li', {}, 'Dans la partie entière, on groupe les chiffres par trois en partant de la virgule vers la gauche.'),
        exemple('45210,7', '45210,7'),
        h('li', {}, 'On n’écrit pas de zéros inutiles.'),
        exemple('58,3', '058,30'),
        h('li', {}, 'Dans la partie décimale, l’espace n’est pas obligatoire : 2,718\u00a02 et 2,7182 sont acceptés.')
      ]));
    },

    // Tableau d'aide. entetes : une ou plusieurs lignes ; virgule : rang de la colonne suivie de la virgule.
    tableau: function (entetes, chiffres, virgule) {
      const h = MEP.html, style = function (i) { return 'padding:6px 2px;font-size:16px' + (i === virgule ? ';border-right:4px solid #1c2733' : ''); };
      const ligne = function (balise, l) { return h('tr', {}, l.map(function (c, i) { return h(balise, { style: style(i) }, c); })); };
      return h('table', { 'class': 'tableau' }, entetes.map(function (l) { return ligne('th', l); })
        .concat(ligne('td', chiffres.map(function (c, i) { return h('strong', { style: 'font-size:22px' }, i === virgule ? c + ',' : c); }))));
    },
    aideRangs: function (zone) { // tableau commun : 305,276
      zone.append(D.tableau([['centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']], ['3', '0', '5', '2', '7', '6'], 2));
    },

    /* ---------- En toutes lettres ---------- */

    // lettres(5, 4, -1) : « cinq unités et quatre dixièmes ». Partie entière absente si elle vaut 0.
    lettres: function (entier, numerateur, rang) {
      const l = [];
      if (entier) {
        const t = MEP.enLettres(entier);
        l.push(/(million|milliard)s?$/.test(t) ? t + ' d’unités' : t.replace(/(^|[ -])un$/, '$1une') + (entier > 1 ? ' unités' : ' unité'));
      }
      if (numerateur) l.push(MEP.enLettres(numerateur) + ' ' + (numerateur > 1 ? D.rang(rang) : D.rang(rang).replace(/s$/, '')));
      return l.join(' et ');
    },
    entier: function (n) { return Number(MEP.nb(n).tronque(0).texte(0, false)); },
    decouper: function (n) { // 5,004 -> [5, 4, -3]
      n = MEP.nb(n);
      return [D.entier(n), Number(n.moins(n.tronque(0)).entier), -n.decimales];
    },
    enLettres: function (n) { return D.lettres.apply(null, D.decouper(n)); },

    /* ---------- Fractions décimales (série 3) ---------- */

    // Partie entière et fraction décimale des exercices 2, 3 et 4 : { entier, num, zeros } pour entier + num / 10^zeros.
    tirerSomme: function (numero, alea) {
      const m = [['n', 0, 'n', 1, 1], ['n', 0, 'n', 1, 2], ['zz', 0, 'nn', 2, 2], ['n', 0, 'mn', 2, 3], ['zz', 0, 'mmn', 3, 3], ['zz', 9, 'mn', 2, 4],
        [100, 0, 'mmn', 3, 5], [100, 0, 'nmmn', 4, 5], ['mzz', 10, 'mnn', 4, 5], [100, 0, 'nmn', 4, 6]][numero - 1];
      return { entier: m[0] === 100 ? alea.entier(1, 100) : D.tirerEntier(m[0], alea, m[1]), num: Number(D.tirer(m[2], alea)), zeros: alea.entier(m[3], m[4]) };
    },
    somme: function (q) { return MEP.nb(q.entier).plus(MEP.decimal(q.num, q.zeros)); },
    puissance: function (n) { return MEP.nb('1' + '0'.repeat(n)); },
    // Dénominateur : 1, 10 ou 100, puis des groupes de trois zéros.
    denominateur: function (texte) { return /^(1|10|100)( 000)*$/.test(texte.trim()); },
    apresVirgule: function (n) { return n === 1 ? 'un chiffre' : ['', '', 'deux', 'trois', 'quatre', 'cinq', 'six'][n] + ' chiffres'; },
    avecZeros: function (n) { return n === 1 ? 'un zéro' : ['', '', 'deux', 'trois', 'quatre', 'cinq', 'six'][n] + ' zéros'; },

    /* ---------- Entier suivant, encadrement (série 4, exercices 1 et 2) ---------- */

    tirerEncadre: function (numero, alea, zerosDes) { // zerosDes : nombre de zéros possibles à la question 2
      const T = D.tirer, zeros = function (a, b) { return '0'.repeat(alea.entier(a, b)); };
      const dix = function () { return alea.entier(1, 9) * alea.un([10, 100]); };
      const neuf = function () { return 9 * alea.un([10, 100]) + alea.entier(9, 10); }; // 99, 100, 909 ou 910
      const p = [
        function () { return [alea.entier(0, 9), T('n', alea)]; },
        function () { return [alea.entier(0, 9), zeros(0, zerosDes) + T('n', alea)]; },
        function () { return [alea.entier(1, 99), zeros(0, 2) + T('n', alea)]; },
        function () { return [alea.entier(1, 99) * 10, zeros(0, 1) + T('nn', alea)]; },
        function () { return [dix() + 9, zeros(0, 2) + T('nn', alea)]; },
        function () { return [dix(), zeros(0, 2) + T('nn', alea)]; },
        function () { return [alea.entier(0, 9), zeros(0, 1) + T('ccn', alea)]; },
        function () { return [alea.entier(0, 1), zeros(0, 1) + '9' + T('cn', alea)]; },
        function () { return [neuf(), zeros(2, 4) + T('n', alea)]; },
        function () { return [neuf(), zeros(2, 4) + T('n', alea)]; }
      ][numero - 1]();
      return { nombre: p.join(','), entier: p[0] };
    },
    // Code d'un entier attendu : 'vide', 'decimal' (une virgule), 'ecriture', 'zeros' ou ''.
    lireEntier: function (texte) {
      const lu = D.lire(texte);
      return lu.valeur && texte.indexOf(',') >= 0 ? 'decimal' : lu.code;
    },

    // Phrase de correction : 4,05 et 4,5 -> « On écrit autant de chiffres après la virgule : 4,05 et 4,50. Donc 4,05 < 4,5. »
    comparer: function (a, b) {
      const x = MEP.nb(a), y = MEP.nb(b), c = x.compare(y), signe = '\u00a0' + (c < 0 ? '<' : c > 0 ? '>' : '=') + '\u00a0', ecrits = D.espacer(a) + signe + D.espacer(b);
      if (D.entier(x) !== D.entier(y)) return 'On compare les parties entières : ' + D.entier(x) + signe + D.entier(y) + '. Donc ' + ecrits + '.';
      const longueur = function (t) { return (t.split(',')[1] || '').length; }, d = Math.max(longueur(a), longueur(b));
      if (longueur(a) === longueur(b)) return 'Les parties entières sont égales. On compare les parties décimales, rang par rang : ' + ecrits + '.';
      return 'Les parties entières sont égales. Avec autant de chiffres après la virgule : ' + x.texte(d) + signe + y.texte(d) + '. Donc ' + ecrits + '.';
    },

    /* ---------- Conversions (série 2, exercices 7 et 8) ---------- */

    // q : { nombre, de: [symbole, rang], vers: [symbole, rang] } ; un rang vaut dix fois le précédent.
    conversion: {
      resultat: function (q) { return D.decaler(q.nombre, q.de[1] - q.vers[1]); },
      verifier: function (q, reponse) { return D.verifier(reponse, D.conversion.resultat(q)); },
      solution: function (q) { return MEP.saisi(D.conversion.resultat(q)); },
      explication: function (q) {
        const k = q.de[1] - q.vers[1], p = D.puissance(Math.abs(k)).texte(), n = MEP.nb(q.nombre).texte(), r = D.conversion.resultat(q).texte();
        return (k > 0 ? '1 ' + q.de[0] + ' = ' + p + ' ' + q.vers[0] + '. On multiplie par ' : p + ' ' + q.de[0] + ' = 1 ' + q.vers[0] + '. On divise par ') + p + ' : ' + n + ' ' + q.de[0] + ' = ' + r + ' ' + q.vers[0] + '.';
      },
      consigne: function (q, champ) {
        const h = MEP.html;
        return [h('p', {}, 'Complète la conversion ci-dessous :'), h('p', {}, [MEP.nb(q.nombre).texte() + BLANC + q.de[0] + ' = ', champ('reponse'), ' ' + q.vers[0]])];
      }
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
