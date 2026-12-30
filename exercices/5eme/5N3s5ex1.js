/*
 * 5N3s5ex1.js — « Sommes d’argent (activité) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5N3s5ex1',
    titre: 'Sommes d’argent (activité)',
    essais: 2,
    note: 'dernier', // comme dans l'original : la première étape prépare le calcul, le calcul seul est noté
    modules: ['champs', 'choix', 'deroulement', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut donner une réponse et faire un choix !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', signe: 'N’oublie pas le signe !' },
    messages: { faux: 'Faux !', deux: 'Tes deux propositions sont fausses !', choix: 'Ton choix est incorrect !', somme: 'Ta réponse est fausse !' },
    preparer: function (alea) {
      const suite = function () { const l = []; for (let i = 1; i <= 19; i++) l.push(i); return alea.parmi(10, l); };
      return { a: suite(), b: suite() };
    },
    tirer: function (numero, alea, partie) {
      const a = partie.serie.a[numero - 1], b = partie.serie.b[numero - 1];
      return { a: a * alea.un([1, -1]), b: (b === a ? b + 1 : b) * alea.un([1, -1]) };
    },
    consigne: function (q) {
      const verbe = function (n) { return n > 0 ? 'gagne ' : 'perd '; };
      return MEP.html('p', {}, 'On ' + verbe(q.a) + Math.abs(q.a) + ' €, puis on ' + verbe(q.b) + (q.a * q.b > 0 ? 'encore ' : 'ensuite ') + Math.abs(q.b) + ' €.');
    },
    temps: function (q) {
      const total = q.a + q.b, sens = total > 0 ? 'gain' : 'perte';
      return [{
        titre: 'Avec des sommes d’argent',
        essais: 1,
        consigne: function (q, champ) { return MEP.html('p', {}, ['Cela revient à ', champ('sens'), ' de ', champ('somme'), ' €.']); },
        saisie: { type: 'champs', max: 2, champs: { sens: { choix: [['gain', 'un gain'], ['perte', 'une perte']], etiquette: 'Gain ou perte' }, somme: { etiquette: 'Somme en euros' } } },
        verifier: function (q, r) {
          const lu = MEP.sommesRelatifs.lire(r.somme);
          if (!r.sens || lu.code === 'vide') return !r.sens && lu.code === 'vide' ? 'vide' : 'incomplet';
          if (lu.code) return lu.code;
          const bonne = lu.valeur.egale(Math.abs(total));
          return r.sens === sens ? bonne ? 'juste' : 'somme' : bonne ? 'choix' : 'deux';
        },
        solution: function () { return { sens: sens, somme: String(Math.abs(total)) }; },
        explication: function (q) {
          const x = Math.abs(q.a), y = Math.abs(q.b);
          if (q.a * q.b > 0) return (q.a > 0 ? 'Deux gains' : 'Deux pertes') + ' : on ajoute. ' + x + ' + ' + y + ' = ' + (x + y) + '.';
          return 'Un gain et une perte : on soustrait. ' + Math.max(x, y) + ' − ' + Math.min(x, y) + ' = ' + Math.abs(total) + '. ' + (total > 0 ? 'Le gain est plus grand que la perte.' : 'La perte est plus grande que le gain.');
        },
        exemples: function () {
          const n = String(Math.abs(total)), autre = sens === 'gain' ? 'perte' : 'gain';
          return [[{ sens: autre, somme: n }, 'choix'], [{ sens: sens, somme: '99' }, 'somme'], [{ sens: autre, somme: '99' }, 'deux'], [{ sens: '', somme: n }, 'incomplet'], [{ sens: sens, somme: '0' + n }, 'zeros']];
        }
      }, {
        titre: 'Avec des nombres relatifs',
        consigne: function (q, champ) { const S = MEP.sommesRelatifs; return MEP.html('p', { 'class': 'bilan' }, [S.affiche(q.a) + ' + ' + S.affiche(q.b) + ' = ', S.bloc(['( ', champ('reponse'), ' )'])]); },
        saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 4 },
        verifier: function (q, r) { const lu = MEP.sommesRelatifs.lire(r, { plus: 'exige' }); if (lu.code === 'signe') return lu.valeur.egale(Math.abs(total)) ? 'signe' : 'faux'; return lu.code || (lu.valeur.egale(total) ? 'juste' : 'faux'); }, // sans signe : remarque pour la bonne somme seulement, comme dans l'original
        solution: function () { return MEP.sommesRelatifs.signe(total); },
        explication: function () { return 'Un gain s’écrit avec le signe +, une perte avec le signe −. ' + (total > 0 ? 'Un gain' : 'Une perte') + ' de ' + Math.abs(total) + ' € s’écrit ' + MEP.sommesRelatifs.signe(total) + '.'; },
        exemples: function () { const n = Math.abs(total); return [[(total > 0 ? '−' : '+') + n, 'faux'], [String(n), 'signe'], [String(n + 1), 'faux'], ['+−3', 'ecriture'], ['+0' + n, 'zeros']]; }
      }];
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Pour trouver le gain ou la perte au total :'), h('ul', {}, [
        l('avec deux gains, ou deux pertes, on fait une addition ;'), l('avec un gain et une perte, on fait une soustraction : la plus grande somme moins la plus petite. C’est un gain si le gain est le plus grand, une perte sinon.')]),
        h('p', {}, 'Un gain de 17 € s’écrit +17. Une perte de 13 € s’écrit −13.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
