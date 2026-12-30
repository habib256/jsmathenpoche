/*
 * 4N3s2ex6.js — « Synthèse des notations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const FORMES = [{ id: 'decimal', titre: 'Réponse décimale' }, { id: 'puissance', titre: 'Notation puissance' }];

  const exo = {
    id: '4N3s2ex6',
    titre: 'Synthèse des notations',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    get remarques() { return Object.assign({}, MEP.puissances4N3.REMARQUES_VALEUR, { inutiles: 'Les parenthèses autour d’un nombre positif sont inutiles !', existe_pas: 'Ce nombre n’existe pas !' }); },
    messages: { approche: function (q) { return 'Ce n’est qu’une valeur approchée : ' + (q.formes ? 'écris une fraction !' : 'utilise la notation puissance !'); }, faux: 'Faux !' },
    tirer: function (numero, alea) {
      const P = MEP.puissances4N3, r = function (a, b) { return alea.entier(a, b); }, reduire = MEP.divisions4N2.reduire;
      if (numero < 5) return numero === 1 ? P.valeur(String(r(2, 10)), -1) : numero === 2 ? P.valeur(String(r(2, 10)), -2) : numero === 3 ? P.valeur('−' + r(2, 5), -3) : P.valeur('−' + r(2, 3), -r(4, 5));
      let f;
      if (numero === 5) { do f = reduire([r(2, 8), r(2, 8)]); while (f[1] === 1); return P.valeur(f[0] + '/' + f[1], -r(1, 2)); }
      // Sans fraction : (n/d)^expo = b^m, avec b = d/n et m = −expo.
      const d = r(2, 10);
      if (numero === 6) return { calcul: '1/' + d, b: String(d), m: -1, expl: ['$1/' + d + '$ est l’inverse de ' + d + '.'] };
      if (numero === 7) return { calcul: '(1/' + d + ')^(−1)', b: String(d), m: 1, expl: ['L’inverse de $1/' + d + '$ est ' + d + '.'] };
      if (numero === 8) { const e = r(4, 9); return { calcul: '(1/' + d + ')^(' + e + ')', b: String(d), m: -e, expl: ['$1/' + d + ' = ' + d + '^(−1)$ : on multiplie ' + e + ' facteurs égaux à l’inverse de ' + d + '.'] }; }
      if (numero === 9) {
        do f = reduire([alea.un([2, 4, 5]), r(2, 9)]); while (f[1] === 1);
        const e = r(2, 3), b = P.v(f[1] + '/' + f[0]);
        return { calcul: '(' + f[0] + '/' + f[1] + ')^(−' + e + ')', b: b, m: e, expl: ['L’inverse de $' + f[0] + '/' + f[1] + '$ est $' + f[1] + '/' + f[0] + (f[0] === 1 ? '' : ' = ' + b) + '$.'] };
      }
      const e = alea.un([1, 3]);
      return { calcul: '((−1)/' + d + ')^(−' + e + ')', b: '−' + d, m: e, expl: ['L’inverse de $(−1)/' + d + '$ est −' + d + '.'] };
    },
    verifier: function (q, r) {
      const P = MEP.puissances4N3, but = q.formes ? '' : P.puissance(q.b, q.m);
      if (q.formes) return P.verifierValeur(r, q.f);
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      const p = /^(.*)\^\((.*)\)$/.exec(r);
      if (!p) { const x = P.controler({ r: r }, { r: '0' }).code; return x !== 'faux' && x !== 'juste' ? x : MEP.nb(r).egale(MEP.reel(but).nombre() || 0) ? 'juste' : MEP.comparerReels(r, q.b.replace('−', '') === q.b && q.m < 0 ? '1/(' + q.b + '^(' + -q.m + '))' : but, { forme: 'exacte' }) === 'valeur_exacte' ? 'approche' : 'faux'; }
      const b = P.controler({ r: p[1] }, { r: '0' }), m = P.controler({ r: p[2] }, { r: '0' });
      if ([b.code, m.code].indexOf('ecriture') >= 0 || /,/.test(p[2])) return 'ecriture';
      if (b.code === 'zeros' || m.code === 'zeros') return 'zeros';
      if (b.code === 'inutiles') return 'inutiles';
      const n = Number(p[2].replace(/[()]/g, '').replace('−', '-'));
      if (b.code === 'juste') return n < 0 ? 'existe_pas' : 'faux';
      return Math.abs(n) <= 40 && MEP.comparerReels(r, but) === 'juste' ? 'juste' : 'faux'; // toute puissance égale est juste : 8 exposant −5 ou 2 exposant −15
    },
    solution: function (q) { return q.formes ? MEP.divisions4N2.simple(q.f) : q.m === 1 ? q.b : MEP.puissances4N3.puissance(q.b, q.m); },
    exemples: function (q) {
      const P = MEP.puissances4N3;
      if (q.formes) return P.exemplesValeur(q.f);
      const x = P.puissance, b = q.b.replace('−', ''), l = [[x(q.b, q.m + (q.m === -1 ? -1 : 1)), 'faux'], [x(q.b, -q.m), 'faux'], [b + '^(…)', 'incomplet'], ['0^(−3)', 'existe_pas'], ['(' + b + ')^(3)', 'inutiles'], ['0' + b + '^(3)', 'zeros'], ['(5^(3)', 'ecriture'], ['07', 'zeros']];
      return P.v(x(q.b, q.m)) === null && q.m === -1 ? l.concat([[MEP.saisi(MEP.arrondiReel('1/' + q.b, 3)), 'approche']]) : l;
    },
    autresJustes: function (q) {
      const P = MEP.puissances4N3;
      if (q.formes) return P.autresValeurs(q.f);
      const x = P.puissance(q.b, q.m), v = P.v(x), carre = MEP.nb(q.b).fois(MEP.nb(q.b));
      return [x].concat(v && v.length < 15 ? [v] : [], q.m % 2 === 0 ? [P.puissance(MEP.saisi(carre), q.m / 2)] : [], q.b === '8' ? ['2^(' + P.n(3 * q.m) + ')'] : [], /^−/.test(q.b) ? [q.b + '^(' + q.m + ')'] : []);
    },
    consigne: function (q, champ) { return MEP.puissances4N3.corps([q.formes ? 'Écris sans utiliser la notation puissance :' : 'Écris sans utiliser la notation fractionnaire :', '$' + q.calcul + ' = …$']).concat(MEP.html('p', {}, [champ('reponse')])); },
    saisie: function (q) {
      const C = '1234567890'.split('');
      return { type: 'deroulement:forme', formes: q.formes ? MEP.puissances4N3.FORMES : FORMES, champs: q.formes ? {} : { n: { max: 14 }, base: { touches: C.concat(',', '−', '(', ')') } } };
    },
    explication: function (q) {
      const P = MEP.puissances4N3;
      if (q.formes) return P.expliquer(q.expl);
      const x = P.puissance(q.b, q.m), v = P.v(x);
      return P.expliquer(q.expl.concat('=' + q.calcul + (q.m === 1 ? '' : ' = ' + x) + (v && v.length < 13 ? ' = ' + v : '')));
    },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      P.aideInverse(zone);
      zone.append(P.p('Pour écrire sans fraction, utilise l’inverse dans l’autre sens : $1/12 = 12^(−1)$ ; $1/(12^(4)) = 12^(−4)$ ; $(4/50)^(−2) = (50/4)^(2) = 12,5^(2)$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
