/*
 * tests/demos/demo54.js — nombres relatifs et fractions de relatifs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const montrer = function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); };
  const exo = {
    id: 'demo54',
    titre: 'Relatifs et fractions relatives',
    questions: 8,
    essais: 2,
    modules: ['nombres-reels'],
    remarques: {
      vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton nombre est mal écrit !', signes: 'Tu as mal placé un signe !', parenthese: 'Pas de parenthèses ici !', plus: 'Il faut utiliser l’écriture simplifiée, sans le signe « + » !',
      virgule: 'Il manque des chiffres à côté de la virgule !', espaces: 'Les espaces sont mal placées !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'C’est juste, mais simplifie ta fraction !', entier: 'C’est juste, mais ce nombre peut s’écrire sans fraction !',
      moins_un: 'C’est juste, mais simplifie les deux signes « − » !', denominateur: 'C’est juste, mais écris un dénominateur positif !', denominateur_nul: 'On ne divise pas par zéro !'
    },
    messages: { faux: 'Faux !', signe: 'Attention au signe !', somme: 'Tu as ajouté au lieu de multiplier !', inverse: 'Tu as inversé la fraction !' },
    tirer: function (numero, alea) {
      const relatif = function (min, max) { return alea.entier(min, max) * alea.signe(); };
      if (numero < 5) { let a, b; do { a = relatif(2, 9); b = relatif(2, 9); } while (Math.abs(a + b) === Math.abs(a * b)); return { a: a, b: b }; }
      const f = alea.un([[2, 3], [3, 4], [2, 5], [5, 6], [7, 4], [8, 3]]), k = relatif(2, 7), s = alea.signe();
      return { num: f[0] * k * s, den: f[1] * k };
    },
    verifier: function (q, r) {
      if (q.a) return MEP.comparerNombreRelatif(r, q.a * q.b, { confusions: { somme: q.a + q.b } });
      return MEP.comparerFractions(r, MEP.quotient(q.num, q.den)); // r : { signe, num, den }
    },
    solution: function (q) {
      if (q.a) return MEP.saisi(q.a * q.b);
      const f = MEP.quotient(q.num, q.den), n = MEP.nb(f.num);
      return { signe: n.signe() < 0 ? '−' : '+', num: MEP.saisi(n.signe() < 0 ? n.oppose() : n), den: String(f.den) };
    },
    explication: function (q) {
      if (q.a) return MEP.ecrireNombreRelatif(q.a) + ' × ' + MEP.ecrireNombreRelatif(q.b, { parentheses: 'negatifs' }) + ' = ' + MEP.nb(q.a * q.b).texte() + '.';
      const p = function (n) { return '(' + MEP.saisi(n) + ')'; };
      return [MEP.formule(p(q.num) + '/' + p(q.den) + ' = ' + MEP.reel(MEP.quotient(q.num, q.den)).texte({ fraction: true })), '.'];
    },
    consigne: function (q, champ) {
      if (q.a) return ['Calcule : ' + MEP.ecrireNombreRelatif(q.a) + ' × ' + MEP.ecrireNombreRelatif(q.b, { parentheses: 'negatifs' }) + ' = ', champ('reponse')];
      return ['Simplifie, avec un dénominateur positif : ', MEP.formule('(' + MEP.saisi(q.num) + ')/(' + MEP.saisi(q.den) + ')'), ' = ', champ('signe'), ' ', MEP.fraction(champ('num'), champ('den'))];
    },
    saisie: function (q) {
      if (q.a) return { type: 'champs', touches: MEP.touchesReel(',+−()'), max: 6 };
      return { type: 'champs', touches: MEP.touchesReel('−'), champs: { signe: { choix: [['+', '+'], ['−', '−']], etiquette: 'Signe de la fraction', invite: '±' }, num: { max: 4, etiquette: 'Numérateur' }, den: { max: 4, etiquette: 'Dénominateur' } } };
    },
    exemples: function (q) {
      if (q.a) {
        const p = q.a * q.b, t = MEP.saisi(p), d = String(Math.abs(p));
        return [[MEP.saisi(-p), 'signe'], [MEP.saisi(q.a + q.b), 'somme'], ['+' + d, 'plus'], ['−−' + d, 'signes'], ['(' + t + ')', 'parenthese'], ['(' + t, 'parenthese'], [t + ',', 'virgule'], [t + ',0', 'zeros'], ['(', 'parenthese'], [d + '()', 'ecriture']];
      }
      const s = this.solution(q), autre = s.signe === '+' ? '−' : '+', avec = function (x) { return Object.assign({}, s, x); };
      const l = [[avec({ signe: autre }), 'signe'], [avec({ num: s.den, den: s.num }), 'inverse'], [avec({ num: MEP.saisi(s.num * 2), den: MEP.saisi(s.den * 2) }), 'non_simplifie'],        [avec({ num: '−' + s.num, den: '−' + s.den }), 'moins_un'], [avec({ den: '0' }), 'denominateur_nul'], [avec({ den: '' }), 'incomplet'], [avec({ num: '−' }), 'ecriture']];
      if (s.signe === '−') l.push([avec({ signe: '+', den: '−' + s.den }), 'denominateur']);
      return l;
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Deux signes différents : le résultat est négatif. Exemple : ', MEP.formule('12/(−18) = −2/3'), ' (on divise par 6).'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
