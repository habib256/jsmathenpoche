/*
 * 4N4s1ex4.js — « Substitution par des fractions (niveau 1) »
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
    id: '4N4s1ex4',
    titre: 'Substitution par des fractions (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'exercices/communs/4N4litteral'],
    // Valeur de cx + d (d relatif) pour x = a/b.
    tirer: function (numero, alea) {
      const L = MEP.litteral, x = L.lettre(alea), n = function () { return alea.entier(2, 9); }, signe = alea.signe();
      const t = L.jusqua(function () {
        return { a: numero === 1 ? 1 : numero === 3 || numero === 5 ? -n() : n(), b: n(), c: numero > 3 ? -n() : n(), d: signe * n() };
      }, function (t) {
        const v = exo.valeur(t);
        return L.pgcd(t.a, t.b) === 1 && L.pgcd(t.c, t.b) !== 1 && Math.abs(Number(v.num)) < 100;
      });
      return Object.assign({ x: x, nom: L.nom(alea, [x]) }, t);
    },
    valeur: function (q) { return MEP.quotient(q.c * q.a + q.d * q.b, q.b); },
    remarques: {
      vide: 'Il faut écrire ta réponse : un nombre ou une fraction !', incomplet: 'Il faut compléter le numérateur et le dénominateur !',
      deux: 'Donne une seule réponse : un nombre ou une fraction, pas les deux !', ecriture: 'Un nombre est mal écrit !',
      denominateur: 'Écris la fraction avec un dénominateur positif : le signe − se place au numérateur.', zero: 'Le dénominateur d’une fraction ne peut pas être 0 !'
    },
    messages: { faux: 'Faux !', simplifie: 'Faux ! Le résultat n’est pas simplifié !' },
    verifier: function (q, r) { return MEP.litteral.nombreOuFraction.verifier(r, exo.valeur(q)); },
    solution: function (q) { return MEP.litteral.nombreOuFraction.solution(exo.valeur(q)); },
    autresJustes: function (q) { return MEP.litteral.nombreOuFraction.autresJustes(exo.valeur(q)); },
    exemples: function (q) { return MEP.litteral.nombreOuFraction.exemples(exo.valeur(q)); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat('−', ','), champs: { ent: { max: 10, etiquette: 'Réponse sous forme de nombre' }, num: { max: 6, etiquette: 'Numérateur' }, den: { max: 6, etiquette: 'Dénominateur' } }, ordre: ['ent', 'num', 'den'] },
    explication: function (q) {
      const L = MEP.litteral, produit = MEP.quotient(q.c * q.a, q.b), v = exo.valeur(q), d = MEP.quotient(Math.abs(q.d), 1), signe = q.d < 0 ? ' - ' : ' + ';
      const l = [q.c + q.x + L.plus(q.d), q.c + ' × ' + L.f(MEP.quotient(q.a, q.b), true) + L.plus(q.d), L.f(produit) + L.plus(q.d)];
      if (produit.den !== BigInt(1)) l.push(L.memeDen(produit, d).join(signe));
      l.push(L.f(v));
      return L.lignes(l.map(function (t) { return q.nom + ' = ' + t; }));
    },
    consigne: function (q, champ) {
      const L = MEP.litteral;
      return [L.p(['Donne la valeur de ', L.E(q.nom + ' = ' + q.c + q.x + L.plus(q.d)), ' pour ', L.E(q.x + ' = {' + q.a + '/' + q.b + '}'), '.'])].concat(L.nombreOuFraction.lignes(q.nom, champ));
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('On remplace la lettre par la fraction donnée et on écrit le signe × sous-entendu. On calcule d’abord le produit, en simplifiant.'),
        L.p(['Exemple 1 : ', E('E = 10k - 13'), ' pour ', E('k = {7/15}'), '.']), L.p(L.lignes(['E = 10 × {7/15} - 13', 'E = {14/3} - 13', 'E = {14/3} - {39/3}', 'E = {-25/3}'])),
        L.p(['Exemple 2 : ', E('F = -20n - 3'), ' pour ', E('n = {-11/10}'), '.']), L.p(L.lignes(['F = -20 × ({-11/10}) - 3', 'F = 22 - 3', 'F = 19'])),
        L.p('Quand le résultat est un nombre entier, écris-le comme un nombre. Sinon, donne la fraction simplifiée.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
