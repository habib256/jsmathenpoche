/*
 * 4G2s3ex2.js — « Appliquer »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; };
  const exo = {
    id: '4G2s3ex2',
    titre: 'Appliquer',
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !' },
    messages: { triangle: 'Faux ! Ce n’est pas le nom du grand triangle !', cotes: 'Faux ! Regarde bien sur quel côté se trouve chaque point !', paralleles: 'Faux ! Ces droites ne sont pas les droites parallèles !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    tirer: function (numero, alea) { return Object.assign({ numero: numero }, H().tirer(alea)); },
    // Une question demande la situation (1 à 4), les quotients (5 et 6), les parallèles et les quotients (7 et 8) ou tout (9 et 10).
    places: function (q) {
      const n = q.numero, l = [], P = H().PAIRES, inverse = n === 6 || n === 8;
      if (n !== 2 && (n < 5 || n > 8)) l.push({ genre: 'triangle', nom: 't' });
      if (n > 1 && (n < 5 || n > 8)) l.push({ genre: 'cote', nom: 'c1', juste: 'AB' }, { genre: 'cote', nom: 'c2', juste: 'AC' });
      if (n < 5 || n > 6) l.push({ genre: 'paralleles', noms: ['p1', 'p2'] });
      if (n > 4) l.push({ genre: 'rapports', pose: inverse ? P.map(function (x) { return [x[1], x[0]]; }) : P, fixes: n < 9 ? ['n1', 'd1'] : null });
      return l;
    },
    double: function (q) { const s = exo.solution(q); s.n3 = s.n2; s.d3 = s.d2; return [s, 'double']; },
    croise: function (q) { const s = exo.solution(q), x = s.d3; s.d3 = s.d2; s.d2 = x; return [s, 'rapports']; },
    explication: function (q) {
      const n = function (r) { return MEP.t4.nom(q, r); };
      return 'Le petit triangle ' + n('AIJ') + ' et le grand triangle ' + n('ABC') + ' ont le sommet ' + n('A') + ' en commun. [' + n('AI') + '] correspond à [' + n('AB') + '], [' + n('AJ') + '] à [' + n('AC') + '] et [' + n('IJ') + '] à [' + n('BC') + '].';
    },
    consigne: function (q, champ) {
      const T = MEP.t4, l = exo.places(q), c = {}, n = q.numero;
      l.forEach(function (s) { (s.noms || (s.nom ? [s.nom] : [])).forEach(function (x) { c[x] = true; }); });
      const f = function (a, b) { return MEP.fraction(T.nom(q, a), T.nom(q, b)); }, P = H().PAIRES, egaux = function (k) { return MEP.html('span', { style: 'white-space:nowrap' }, [f(P[0][k], P[0][1 - k]), ' = ', f(P[1][k], P[1][1 - k]), ' = ', f(P[2][k], P[2][1 - k])]); };
      return [T.p('Complète cette application de la propriété de Thalès.'), H().situation(q, champ, c), T.p('Donc, d’après la propriété de Thalès, on a :'),
        n < 5 ? T.p([egaux(0), ' ou ', egaux(1)]) : H().rapports(q, l[l.length - 1], champ)];
    },
    figure: function (q, zone) { H().figure(q, zone); },
    aide: function (zone) { H().aide(zone, ['Pour nommer la situation, cherche le grand triangle, les deux côtés qui portent les points, puis les deux droites parallèles.', 'Dans chaque quotient, on compare un côté du petit triangle avec le côté du grand triangle qui lui correspond. On peut renverser les quotients, à condition de les renverser tous les trois.']); },
    verifier: function (q, r) { return H().verifier(q, exo.places(q), r); },
    fautes: function (q, r) { return H().fautes(q, exo.places(q), r); },
    solution: function (q) { return H().solution(q, exo.places(q)); },
    exemples: function (q) { return H().exemples(q, exo.places(q)).concat(q.numero > 4 ? [exo.double(q), exo.croise(q)] : []); },
    saisie: function (q) { return H().saisie(q, exo.places(q)); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
