/*
 * tests/demos/demo48.js — fraction littérale tapée avec la barre de fraction, forme simplifiée exigée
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
    id: 'demo48',
    titre: 'Additionner des fractions littérales',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
    messages: { non_reduite: 'C’est égal, mais écris une seule fraction, la plus simple possible !', ajout: 'On n’ajoute pas les dénominateurs !' },
    tirer: function (numero, alea) { const a = alea.entier(1, 9), b = alea.entier(1, 9), n = alea.entier(2, 5); return numero % 2 ? { depart: a + '/x+' + b, ajout: (a + b) + '/(x+1)' } : { depart: '(x+' + a + ')/' + n + '+x/' + 2 * n, ajout: '(2x+' + a + ')/' + 3 * n }; },
    verifier: function (q, r) {
      const n = MEP.lireFormule(r).arbre, c = MEP.comparerExpressions(r, q.depart, { forme: 'reduite', pieges: { ajout: q.ajout } }).code;
      return c === 'non_developpee' || c === 'juste' && n.t !== 'fraction' ? 'non_reduite' : c;
    },
    solution: function (q) { return MEP.developper(q.depart, { barre: true }); },
    explication: function (q) { return ['On écrit les deux termes avec le même dénominateur : ', MEP.formule(q.depart + '=' + exo.solution(q)), '.']; },
    consigne: function (q, champ) { return ['Écris sous la forme d’une seule fraction : ', MEP.formule(q.depart), ' = ', champ('reponse')]; },
    saisie: { type: 'expressions', lettres: ['x'], avec: ['/'], sans: ['²'] },
    exemples: function (q) { return [[q.depart, 'non_reduite'], [q.ajout, 'ajout'], ['x/', 'ecriture'], ['(x/2', 'parenthese']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Exemple : ', MEP.formule('2/y+5=2/y+(5y)/y=(5y+2)/y'), '.']), MEP.html('p', {}, 'Pour taper une fraction, écris le numérateur et le dénominateur entre parenthèses s’ils contiennent une somme.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
