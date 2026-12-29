/*
 * 5N2s4ex6.js — « Nombres pouvant se simplifier »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const lire = function (t) { const m = /^([1-9]\d*)×([1-9]\d*)$/.exec(t); return m ? [Number(m[1]), Number(m[2])] : null; };

  const exo = {
    id: '5N2s4ex6',
    titre: 'Nombres pouvant se simplifier',
    essais: 2,
    modules: ['deroulement', 'zones', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    // Une seule paire a un diviseur commun, p : q.sens 0, numérateur de la première et dénominateur de la seconde ; 1, l'inverse.
    tirer: function (numero, alea) {
      const N = function () { return alea.entier(2, 10); };
      const t = MEP.fractions.jusqua(function () {
        const a = alea.entier(0, 1) ? N() : 1, b = a === 1 ? N() : 1;
        return [N() * a, N() * b, N() * b, N() * a];
      }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], p = MEP.fractions.pgcd(e, h), k = MEP.fractions.pgcd(f, g);
        return Math.max(e, f, g, h) < 100 && e * g !== f * h && MEP.fractions.pgcd(e, f) === 1 && MEP.fractions.pgcd(g, h) === 1 && (p === 1) !== (k === 1) && p !== e && p !== h && k !== g && k !== f && e < 11 * p && h < 11 * p && f < 11 * k && g < 11 * k;
      });
      const p = MEP.fractions.pgcd(t[0], t[3]), sens = p > 1 ? 0 : 1;
      return { numero: numero, lettre: MEP.fractions5.lettre(alea), l: [[t[0], t[1]], [t[2], t[3]]], sens: sens, p: sens ? MEP.fractions.pgcd(t[1], t[2]) : p, haut: t[sens ? 2 : 0], bas: t[sens ? 1 : 3] };
    },
    // Hauts et bas des deux fractions, où x et y remplacent les deux nombres à décomposer.
    places: function (q, x, y) { const h = [[q.l[0][0]], [q.l[1][0]]], b = [[q.l[0][1]], [q.l[1][1]]]; h[q.sens] = x; b[1 - q.sens] = y; return [h, b]; },
    consigne: function (q) { return MEP.fractions5.ligne(q.lettre, [MEP.fractions.fr(q.l[0][0], q.l[0][1]), ' × ', MEP.fractions.fr(q.l[1][0], q.l[1][1])]); },
    temps: function (q) {
      const texte = MEP.simplif5.produit(q.l), paire = q.sens ? 'd0 n1' : 'n0 d1', court = q.numero < 3;
      const deux = function (r) { return court ? [[Number(r.haut), q.p], [Number(r.bas), q.p]] : [lire(r.haut), lire(r.bas)]; };
      return [
        { titre: 'Choisir', essais: 1, echec: 'clore',
          remarques: { vide: 'Il faut toucher deux nombres !', un_seul: 'Il faut toucher DEUX nombres !', trop: 'Tu as touché TROP de nombres !', meme_niveau: 'Il faut toucher UN nombre au numérateur et UN nombre au dénominateur !' },
          messages: { faux: 'Faux ! Pour qu’ils puissent se simplifier, les deux nombres doivent être dans la même table de multiplication !' },
          consigne: function (q, champ) { return [MEP.fractions.p('Touche les deux nombres qu’il faut décomposer pour simplifier le produit.'), MEP.html('p', {}, [champ('zones')])]; },
          saisie: { type: 'zones:barrer', produit: texte },
          verifier: function (q, r) { const a = MEP.analyserBarres(r, texte); return a.code || (a.commun !== 1 ? 'juste' : 'faux'); },
          solution: function () { return { zones: paire }; },
          explication: function (q) { return [q.haut + ' et ' + q.bas + ' sont tous les deux dans la table de ' + q.p + ' : ', MEP.fractions5.ligne(q.lettre, [exo.barres(q, [q.haut / q.p, q.p], [q.bas / q.p, q.p])])]; },
          exemples: function (q) { return [[{ zones: 'n0' }, 'un_seul'], [{ zones: 'n0 n1' }, 'meme_niveau'], [{ zones: 'n0 d0 n1' }, 'trop'], [{ zones: 'n0 d0' }, 'faux'], [{ zones: 'n1 d1' }, 'faux']]; } },
        { titre: 'Décomposer', echec: 'clore',
          remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Écris un produit de deux nombres, par exemple 3 × 5 !', partiel: 'Correct ! Mais la simplification ne sera pas la meilleure possible ! Utilise d’autres décompositions !' },
          messages: { faux: 'Faux ! Tu n’as pas effectué les bonnes décompositions !' },
          consigne: function (q, champ) {
            const c = function (n) { return court ? [champ(n), ' × ' + q.p] : [champ(n)]; }, v = exo.places(q, c('haut'), c('bas'));
            return [MEP.fractions.p('Complète par les produits qui permettront de simplifier le plus possible.'), MEP.fractions5.ligne(q.lettre, [MEP.fraction(v[0][0], v[1][0]), ' × ', MEP.fraction(v[0][1], v[1][1])])];
          },
          saisie: { type: 'champs', touches: (court ? '1234567890' : '1234567890×').split(''), champs: { haut: { max: court ? 3 : 6, etiquette: 'Décomposition de ' + q.haut }, bas: { max: court ? 3 : 6, etiquette: 'Décomposition de ' + q.bas } } },
          verifier: function (q, r) {
            if (!r.haut || !r.bas) return r.haut || r.bas ? 'incomplet' : 'vide';
            if (court && (/^0\d/.test(r.haut) || /^0\d/.test(r.bas))) return 'zeros';
            const v = deux(r);
            if (!v[0] || !v[1]) return 'ecriture';
            if (v[0][0] * v[0][1] !== q.haut || v[1][0] * v[1][1] !== q.bas) return 'faux';
            return v[0].indexOf(q.p) >= 0 && v[1].indexOf(q.p) >= 0 ? 'juste' : 'partiel';
          },
          fautes: function (q, r) { const v = deux(r); return ['haut', 'bas'].filter(function (n, i) { return !v[i] || v[i][0] * v[i][1] !== q[n]; }); },
          solution: function (q) { return court ? { haut: String(q.haut / q.p), bas: String(q.bas / q.p) } : { haut: q.haut / q.p + '×' + q.p, bas: q.bas / q.p + '×' + q.p }; },
          autresJustes: function (q) { return court ? [] : [{ haut: q.p + '×' + q.haut / q.p, bas: q.bas / q.p + '×' + q.p }]; },
          explication: function (q) { return q.haut + ' = ' + q.haut / q.p + ' × ' + q.p + ' et ' + q.bas + ' = ' + q.bas / q.p + ' × ' + q.p + '.'; },
          exemples: function (q) {
            if (court) return [[{ haut: String(q.haut / q.p + 1), bas: String(q.bas / q.p) }, 'faux'], [{ haut: String(q.haut / q.p), bas: '' }, 'incomplet'], [{ haut: '0' + q.haut / q.p, bas: '2' }, 'zeros']];
            return [[{ haut: q.haut + '×2', bas: q.bas + '×1' }, 'faux'], [{ haut: q.haut + '×1', bas: q.bas + '×1' }, 'partiel'], [{ haut: String(q.haut), bas: q.bas + '×1' }, 'ecriture'], [{ haut: q.haut + '×1', bas: '' }, 'incomplet']];
          } },
        { titre: 'Simplification', observer: true,
          consigne: function (q, champ, reponses) {
            const v = reponses[1] ? deux(reponses[1]) : [[q.haut / q.p, q.p], [q.bas / q.p, q.p]];
            return [MEP.fractions.p('Observe la simplification :'), MEP.fractions5.ligne(q.lettre, [exo.barres(q, v[0], v[1]), ' = ', MEP.simplif5.fr(MEP.simplif5.reduire(MEP.simplif5.total(q.l)))])];
          } }
      ];
    },
    // On ne barre que le facteur p, une fois en haut et une fois en bas.
    barres: function (q, x, y) {
      const v = exo.places(q, x, y), n = (q.sens ? v[0][0].length : 0) + x.indexOf(q.p), d = (q.sens ? 0 : v[1][0].length) + y.indexOf(q.p), g = function (l) { return l.length > 1 ? '(' + l.join('×') + ')' : String(l[0]); };
      return MEP.produitBarre(g(v[0][0]) + '/' + g(v[1][0]) + '×' + g(v[0][1]) + '/' + g(v[1][1]), [['n' + n, 'd' + d]]);
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p('Cherche un nombre au numérateur et un nombre au dénominateur qui sont dans la même table de multiplication, la plus grande possible.'),
        MEP.fractions.p(['Exemple : ', MEP.fractions.ensemble([MEP.fractions.fr(8, 9), ' × ', MEP.fractions.fr(5, 12)]), '. 8 et 12 sont dans la table de 4 : 8 = 2 × 4 et 12 = 3 × 4.']),
        MEP.fractions5.ligne('Z', [MEP.produitBarre('(2×4)/9×5/(3×4)', [['n1', 'd2']]), ' = ', MEP.fractions.fr(10, 27)]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
