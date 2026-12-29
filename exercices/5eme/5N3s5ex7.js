/*
 * 5N3s5ex7.js — « Soustraction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Signes des deux nombres, question par question.
  const FORMES = ['+-', '-+', '-+', '+-', '--', '-+', '+-', '--', '-+', '++'];
  const ENVERS = { '+': '−', '−': '+' };

  const exo = {
    id: '5N3s5ex7',
    titre: 'Soustraction',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut tout compléter !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', oppose: 'Le signe du second nombre est faux !', resultat: 'Le résultat est faux !' },
    preparer: function (alea) {
      const suite = function () { const l = []; for (let i = 10; i <= 24; i++) l.push(i); return alea.parmi(10, l); };
      return { a: suite(), b: suite() };
    },
    tirer: function (numero, alea, partie) {
      const f = FORMES[numero - 1], petit = numero < 3, a = petit ? alea.entier(10, 15) : partie.serie.a[numero - 1], b = petit ? alea.entier(10, 15) : partie.serie.b[numero - 1];
      return { a: f[0] === '-' ? -a : a, b: f[1] === '-' ? -b : b };
    },
    solution: function (q) { return { second: q.b < 0 ? '+' : '−', resultat: MEP.saisi(q.a - q.b) }; },
    verifier: function (q, r) {
      const lu = MEP.sommesRelatifs.lire(r.resultat, { parentheses: true });
      if (!r.second || lu.code === 'vide') return !r.second && lu.code === 'vide' ? 'vide' : 'incomplet';
      if (lu.code) return lu.code;
      const signe = r.second === exo.solution(q).second, resultat = lu.valeur.egale(q.a - q.b);
      return signe ? resultat ? 'juste' : 'resultat' : resultat ? 'oppose' : 'faux';
    },
    explication: function (q) {
      const S = MEP.sommesRelatifs, h = MEP.html;
      return [h('p', {}, 'Soustraire ' + S.affiche(q.b) + ', c’est ajouter son opposé ' + S.affiche(-q.b) + ' : ' + S.affiche(q.a) + ' − ' + S.affiche(q.b) + ' = ' + S.affiche(q.a) + ' + ' + S.affiche(-q.b) + '.'), h('p', {}, S.expliquerDeux(q.a, -q.b))];
    },
    consigne: function (q, champ) {
      const h = MEP.html, S = MEP.sommesRelatifs;
      return [h('p', {}, 'Complète pour effectuer le calcul.'), h('p', { 'class': 'bilan' }, [S.affiche(q.a) + ' − ' + S.affiche(q.b) + ' = ' + S.affiche(q.a) + ' + ', S.bloc(['( ', champ('second'), ' ' + Math.abs(q.b) + ' )']), ' ', S.bloc(['= ', champ('resultat')])])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−', '(', ')']), max: 6, champs: { second: { max: 1, classe: 'chiffre', etiquette: 'Signe du second nombre' }, resultat: { etiquette: 'Résultat' } } },
    exemples: function (q) {
      const s = exo.solution(q), autre = ENVERS[s.second], n = q.a - q.b, e = [[{ second: autre, resultat: s.resultat }, 'oppose'], [{ second: s.second, resultat: MEP.saisi(q.a + q.b) }, 'resultat'], [{ second: autre, resultat: MEP.saisi(q.a + q.b) }, 'faux'],
        [{ second: s.second, resultat: '(' + s.resultat + ')' }, 'juste'], [{ second: s.second, resultat: '' }, 'incomplet'], [{ second: s.second, resultat: '−−3' }, 'ecriture']];
      if (n > 0) e.push([{ second: s.second, resultat: '+' + s.resultat }, 'juste']);
      return e;
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, h('strong', {}, 'Soustraire un nombre revient à ajouter son opposé.')), h('ul', {}, [
        l('(+8) − (−3) = (+8) + (+3) = +11, car −3 a pour opposé +3.'), l('(−8) − (−3) = (−8) + (+3) = −5, car −3 a pour opposé +3.'), l('(−8) − (+3) = (−8) + (−3) = −11, car +3 a pour opposé −3.')]),
        h('p', {}, 'Le premier nombre ne change pas. On termine comme pour une addition.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
