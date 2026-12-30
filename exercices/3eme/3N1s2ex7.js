/*
 * 3N1s2ex7.js — « Fractions irréductibles »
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
    id: '3N1s2ex7',
    titre: 'Fractions irréductibles',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'tableaux', 'exercices/communs/3N1s1arithmetique'],
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', non_simplifie: 'Faux ! Ta fraction est égale à celle de départ, mais elle n’est pas irréductible.' },
    // Une fraction par couple de questions : PGCD, puis simplification.
    preparer: function (alea) {
      const A = MEP.arithmetique3N1, l = [];
      [0, 1, 2, 3, 4].forEach(function (i) {
        const b = i < 3 ? [10, 99, 10] : [200, 999, 40];
        let n, m;
        do { n = alea.entier(b[0], b[1]); m = alea.entier(b[0], b[1]); } while (A.divise(n, m) || A.euclide(n, m).length > 3 || A.pgcd(n, m) <= b[2] || l.some(function (x) { return x[0] === n && x[1] === m; }));
        l.push([n, m]);
      });
      return l;
    },
    tirer: function (numero, alea, partie) { const c = partie.serie[Math.ceil(numero / 2) - 1]; return { numero: numero, n: c[0], m: c[1], pgcd: numero % 2 === 1 }; },
    attendu: function (q) {
      const g = MEP.arithmetique3N1.pgcd(q.n, q.m);
      return q.pgcd ? { g: [g, 'PGCD'], d: [g, 'Diviseur du numérateur et du dénominateur'] } : { num: [q.n / g, 'Numérateur', { max: 3, passe: { '/': 'den' } }], den: [q.m / g, 'Dénominateur', { max: 3 }] };
    },
    consigne: function (q, champ) {
      const A = MEP.arithmetique3N1, f = '$' + q.n + '/' + q.m + '$', G = 'PGCD(' + q.n + ' ; ' + q.m + ')';
      if (q.pgcd) return A.ps((q.numero === 1 ? ['On rappelle qu’une fraction est irréductible lorsque son numérateur et son dénominateur sont premiers entre eux.'] : []).concat('Calcule le PGCD de ' + q.n + ' et de ' + q.m + ' : {g}', 'Par quel nombre faut-il diviser le numérateur et le dénominateur de ' + f + ' pour rendre cette fraction irréductible ? {d}'), champ);
      return [A.p('On a trouvé précédemment que ' + G + ' = ' + A.pgcd(q.n, q.m) + '. Effectue la simplification de ' + f + ' pour obtenir une fraction irréductible :'), MEP.html('p', {}, [MEP.fraction(String(q.n), String(q.m)), ' = ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: function (q) { return MEP.arithmetique3N1.saisie(exo.attendu(q)); },
    verifier: function (q, r) {
      const c = MEP.arithmetique3N1.juger(r, exo.attendu(q)).code;
      return c === 'faux' && !q.pgcd && Number(r.den) && Number(r.num) * q.m === Number(r.den) * q.n ? 'non_simplifie' : c;
    },
    fautes: function (q, r) { return MEP.arithmetique3N1.juger(r, exo.attendu(q)).fautes; },
    solution: function (q) { return MEP.arithmetique3N1.solution(exo.attendu(q)); },
    exemples: function (q) { return MEP.arithmetique3N1.exemples(exo.attendu(q)).concat(q.pgcd ? [] : [[{ num: String(q.n), den: String(q.m) }, 'non_simplifie']]); },
    explication: function (q) {
      const A = MEP.arithmetique3N1, g = A.pgcd(q.n, q.m), f = [q.n + ' ÷ ' + g + ' = ' + q.n / g + ' et ' + q.m + ' ÷ ' + g + ' = ' + q.m / g + ', donc $' + q.n + '/' + q.m + '=' + q.n / g + '/' + q.m / g + '$.'];
      return q.pgcd ? A.parEuclide(q.n, q.m).concat(A.p('En divisant le numérateur et le dénominateur par leur PGCD, ' + g + ', on obtient une fraction irréductible.')) : A.ps(f);
    },
    aide: function (zone) {
      const A = MEP.arithmetique3N1;
      zone.append(A.p('Pour rendre une fraction irréductible en une seule étape, on divise son numérateur et son dénominateur par leur PGCD.'),
        A.p('Exemple : PGCD(1911 ; 1183) = 91 ; 1911 ÷ 91 = 21 et 1183 ÷ 91 = 13. Donc $1911/1183=21/13$. 21 et 13 sont premiers entre eux : la fraction est irréductible.'));
      A.aideEuclide(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
