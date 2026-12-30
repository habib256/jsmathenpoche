/*
 * 4G3s1ex5.js — « Pythagore »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const K = MEP.calculs43, n = K.nom;
    const s = K.s, RELATION = 'BC²=AB²+AC²', lettres = function (q) { return [q.n.A, q.n.B, q.n.C].sort(); };
    return K.exercice({
      id: '4G3s1ex5',
      titre: 'Pythagore',
      parTemps: true,
      modules: ['expressions'],
      calculatrice: { avec: ['√', '²'] },
      remarques: { parenthese: 'Vérifie tes parenthèses !', signes: 'Deux signes se suivent !', relation: 'Il faut écrire une égalité, avec le signe = !', lettres: 'Utilise les lettres de la figure !', double: 'Une longueur se nomme avec deux points différents !', incomplet: 'Ton égalité est incomplète !' },
      messages: { faux: 'Faux !', carre: 'Faux ! Tu as oublié un carré.', hypotenuse: 'Faux ! Tu n’as pas mis l’hypoténuse à la bonne place.', signe: 'Faux ! Regarde bien les signes.', identite: 'Faux ! Cette égalité est toujours vraie : elle ne dit rien du triangle.' },
      preparer: function (alea) { return alea.melange([true, false]); },
      tirer: function (numero, alea, partie) {
        const q = { type: 'triangle', n: K.lettres(alea, 'ABC'), tour: alea.un([0, 90, 180, 270]) + alea.entier(-20, 20), miroir: alea.un([false, true]) }, i = alea.entier(0, 1);
        if (numero > 3) {
          const oui = partie.serie[numero - 4], t = oui ? K.cercle(alea, true) : K.cerclePresque(alea);
          return Object.assign(q, { type: 'trois', genre: 'ouinon', oui: oui, tour: alea.un([0, 180]) + alea.entier(-28, 28), l: { BC: t.OA, AB: i ? t.OB : t.AB, AC: i ? t.AB : t.OB } });
        }
        const t = K.grandTriplet(alea);
        if (numero === 1) return Object.assign(q, { genre: 'relation', l: { BC: t[2], AB: t[i] }, muettes: ['BC', 'AB'] });
        q.genre = 'nombre'; q.tol = '';
        if (numero === 2) { q.l = { AC: t[1 - i], AB: t[i] }; q.calcul = '√(' + s(t[0]) + '²+' + s(t[1]) + '²)'; q.pieges = [s(t[0]) + '+' + s(t[1]), '√(' + s(t[1]) + '²−' + s(t[0]) + '²)']; }
        else { q.l = { BC: t[2], AB: t[i] }; q.calcul = '√(' + s(t[2]) + '²−' + s(t[i]) + '²)'; q.pieges = ['√(' + s(t[2]) + '²+' + s(t[i]) + '²)', s(t[2]) + '−' + s(t[i])]; }
        return q;
      },
      propres: {
        saisie: function (q) { return { type: 'expressions', chiffres: false, lettres: lettres(q), avec: ['='], sans: ['×', '(', ')'], max: 16 }; },
        verifier: function (q, r) { return MEP.comparerLongueurs(r, n(q, RELATION), { lettres: lettres(q), mode: 'equivalente' }).code; },
        solution: function (q) { return n(q, RELATION); },
        autresJustes: function (q) { return ['CB²=AC²+BA²', 'AB²+AC²=BC²', 'AC²=BC²−AB²'].map(function (t) { return n(q, t); }); },
        exemples: function (q) { return [['BC=AB+AC', 'carre'], ['AB²=BC²+AC²', 'hypotenuse'], ['BC²', 'relation'], ['BC²=BC²', 'identite'], ['BC²=AB²−AC²', 'signe'], ['BB²=AB²+AC²', 'double']].map(function (e) { return [n(q, e[0]), e[1]]; }); }
      },
      consigne: function (q, champ) {
        const N = function (r) { return n(q, r); }, d = K.donne(q, Object.keys(q.l));
        if (q.genre === 'relation') return [K.phrase('Le triangle ' + N('ABC') + ' est rectangle en ' + q.n.A + '.'), K.phrase(['D’après le théorème de Pythagore, on a la relation : ', champ('reponse')])];
        if (q.genre === 'ouinon') return [K.phrase('On donne ' + d[0] + ', ' + d[1] + ' et ' + d[2] + '.'), K.phrase('Le triangle ' + N('ABC') + ' est-il rectangle ?'), champ('reponse')];
        return [K.phrase(N('ABC') + ' est un triangle rectangle en ' + q.n.A + ' tel que ' + d.join(' et ') + '.'), q.l.AC ? K.phrase(['La longueur ' + N('BC') + ' est égale à ', K.unite(champ('reponse'))]) : K.distance(q, champ, 'C', 'AB'), K.precision(q)];
      },
      explication: function (q) {
        const N = function (r) { return n(q, r); };
        if (q.genre === 'relation') return K.lignes([['L’angle droit est en ' + q.n.A + ' : l’hypoténuse est [' + N('BC') + '].'], [K.f(N('BC') + '² = ' + N('AB') + '² + ' + N('AC') + '²')]]);
        if (q.genre === 'nombre') return K.lignes((q.l.AC ? [] : [['La distance cherchée est ' + N('AC') + '.']]).concat(K.pythagore(q, 'BAC', q.l.AC ? 'BC' : 'AC')));
        return K.lignes([['Le plus grand côté est [' + N('BC') + '].']].concat(K.comparer(q, 'BC', 'AB', 'AC'), q.oui ? [['Les deux résultats sont égaux : d’après la réciproque du théorème de Pythagore, ' + N('ABC') + ' est rectangle en ' + q.n.A + '.']]
          : [['Les deux résultats sont différents : d’après le théorème de Pythagore, le triangle ' + N('ABC') + ' n’est pas rectangle.']]));
      },
      aide: function (zone) { K.aidePythagore(zone, [K.aideDistance + ' Ici, la distance de Z à la droite (LO) est LZ.'], K.aideReciproque); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/4G3s1calculs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
