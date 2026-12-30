/*
 * 4N3s7ex4.js — « Somme en puissances de 10 »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Dernière réponse examinée : à la correction, un nombre de lignes qui convenait n'est pas remplacé par l'autre.
  let dernier = null;

  const exo = {
    id: '4N3s7ex4',
    titre: 'Somme en puissances de 10',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut compléter le calcul !', incomplet: 'Réponse incomplète !', etape: 'Choisis le nombre de lignes dont tu as besoin pour le résultat !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', memes: 'Les deux termes ne sont pas écrits avec la même puissance de 10 !' },
    get messages() { return Object.assign({ pas_scientifique: 'La dernière ligne n’est pas une écriture scientifique !' }, MEP.ecritures4N3.erreurs(8)); },
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, op = numero === 2 || numero === 5 ? '−' : '+', p = numero < 3 ? alea.entier(8, 15) : numero < 5 ? alea.entier(-16, -8) : alea.entier(-3, -2);
      const s = numero === 2 ? p - alea.entier(1, 2) : p + alea.signe() * (numero === 5 ? 1 : alea.entier(1, 2)), bas = Math.min(p, s);
      const m = numero === 1 ? String(alea.entier(2, 9)) : numero === 3 ? E.v(alea.entier(11, 99), -1) : numero === 4 ? E.v(alea.entier(2, 9), -1) : E.v(alea.entier(1, 9) * 10 + alea.entier(1, 9), -1), n = String(alea.entier(2, 9));
      const a = E.fois(m, p - bas), b = E.fois(n, s - bas), r = P.v(a + op + b), f = MEP.scientifique(r), e = P.n(f.exposant + bas), une = f.exposant === 0;
      return { nom: 'ABCDE'[numero - 1], op: op, x: E.ecrire(m, p) + op + E.ecrire(n, s), une: une,
        t: { m1: a, e1: P.n(bas), m2: b, e2: P.n(bas), etape: une ? 'une' : 'deux', m3: r, e3: P.n(bas), m4: MEP.saisi(f.mantisse), e4: e },
        detail: [E.ecrire(a, bas) + op + E.ecrire(b, bas), '(' + a + op + b + ')×' + E.dix(bas), E.ecrire(r, bas)].concat(une ? [] : E.ecrire(MEP.saisi(f.mantisse), f.exposant + bas)),
        phrase: 'Le plus petit exposant est ' + P.n(bas) + ' : on écrit les deux termes avec $' + E.dix(bas) + '$. ' };
    },
    SELON: { champ: 'etape', valeurs: { une: ['m3', 'e3'], deux: ['m3', 'e3', 'm4', 'e4'] } },
    // La réponse est ramenée à un calcul à compléter : voir MEP.ecritures4N3.grille.
    examiner: function (q, r) {
      const E = MEP.ecritures4N3, noms = ['m1', 'e1', 'm2', 'e2'].concat(r.etape === 'deux' ? ['m3', 'e3', 'm4', 'e4'] : r.etape === 'une' ? ['m3', 'e3'] : []), pris = {}, t = {};
      noms.forEach(function (k) { pris[k] = r[k]; t[k] = r.etape === 'une' && /3/.test(k) ? q.t[k[0] + '4'] : q.t[k]; });
      if (!r.etape) return { code: noms.every(function (k) { return !r[k]; }) ? 'vide' : noms.some(function (k) { return !r[k]; }) ? 'incomplet' : 'etape', fautes: [] };
      if (noms.every(function (k) { return !r[k]; })) return { code: 'vide', fautes: [] };
      const x = E.grille.examiner({ t: t, libres: [['m1', 'e1'], ['m2', 'e2']].concat(r.etape === 'deux' ? [['m3', 'e3']] : []), sci: r.etape === 'deux' ? ['m4', 'e4'] : ['m3', 'e3'], echange: q.op === '+' ? [['m1', 'e1'], ['m2', 'e2']] : null }, pris);
      if (['vide', 'incomplet', 'ecriture', 'zeros'].indexOf(x.code) >= 0) return x;
      return MEP.nb(r.e1).egale(MEP.nb(r.e2)) ? x : { code: 'memes', fautes: ['e1', 'e2'] };
    },
    verifier: function (q, r) { const x = exo.examiner(q, r); dernier = { q: q, etape: r.etape, fautes: x.fautes }; return x.code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) {
      const s = exo.modele(q), d = dernier && dernier.q === q ? dernier : {}, sans = function (n) { return d.fautes.indexOf(n) < 0; };
      if (q.une && d.etape === 'deux') return Object.assign(s, { etape: 'deux', m4: s.m3, e4: s.e3 });
      if (!q.une && d.etape === 'une' && sans('m3') && sans('e3')) return Object.assign(s, { etape: 'une', m3: s.m4, e3: s.e4, m4: '', e4: '' });
      return s;
    },
    modele: function (q) { return Object.assign({}, q.t, q.une ? { m4: '', e4: '' } : {}); },
    autresJustes: function (q) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, s = exo.modele(q), a = function (o) { return Object.assign({}, s, o); }, l = [a({ m1: E.fois(s.m1, 1), m2: E.fois(s.m2, 1), e1: P.decaler(s.e1, -1), e2: P.decaler(s.e2, -1) })];
      if (q.op === '+') l.push(a({ m1: s.m2, m2: s.m1 }));
      l.push(q.une ? a({ etape: 'deux', m4: s.m3, e4: s.e3 }) : a({ etape: 'une', m3: s.m4, e3: s.e4, m4: '', e4: '' }));
      return l;
    },
    exemples: function (q) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, s = Object.assign({}, q.t, { etape: 'deux' }), a = function (o) { return Object.assign({}, s, o); }, plus = function (l) { const o = {}; l.forEach(function (k) { o[k] = P.decaler(s[k], 1); }); return a(o); };
      return [[plus(['m1']), 'e1'], [plus(['m1', 'm2']), 'e2'], [plus(['m1', 'm2', 'm3']), 'e3'], [plus(['m1', 'm2', 'm3', 'm4']), 'e4'], [plus(['m1', 'm2', 'e1', 'e2', 'm3']), 'e5'], [plus(['m1', 'm2', 'e1', 'e2', 'm3', 'm4']), 'e6'], [plus(['m1', 'm2', 'e1', 'e2', 'm3', 'm4', 'e4']), 'e7'], [plus(['m1', 'm2', 'e1', 'e2', 'm3', 'e3', 'm4', 'e4']), 'e8'],
        [plus(['e1']), 'memes'], [a({ m4: E.fois(s.m4, 1), e4: P.decaler(s.e4, -1) }), 'pas_scientifique'], [a({ m4: '' }), 'incomplet'], [a({ m1: '05' }), 'zeros'], [a({ m1: '5,' }), 'ecriture'], [a({ etape: '', m3: '', e3: '', m4: '', e4: '' }), 'etape'],
        [a({ etape: 'une', m3: P.decaler(s.m4, 1), e3: s.e4, m4: '', e4: '' }), 'e1']].concat(q.une ? [] : [[a({ etape: 'une', m4: '', e4: '' }), 'pas_scientifique']]);
    },
    consigne: function (q, champ) {
      return MEP.puissances4N3.corps(['Écris d’abord les deux termes avec la même puissance de 10, puis donne le résultat en écriture scientifique :']).concat(
        MEP.lignesFormules([[q.nom, q.x], ['', '{m1}×10^({e1})' + q.op + '{m2}×10^({e2})']], champ),
        MEP.html('p', {}, ['Ton premier résultat : ', champ('etape')]), champ('zone:selon'));
    },
    saisie: function (q) {
      const c = MEP.ecritures4N3.grille.champ, ligne = function (champ, k) { return [q.nom, '{m' + k + '}×10^({e' + k + '})']; }, lignes = function (l) { return function (champ) { return [MEP.lignesFormules(l.map(function (k) { return ligne(champ, k); }), champ)]; }; };
      const champs = { m1: c('m1'), e1: c('e1'), m2: c('m2'), e2: c('e2'), etape: { choix: [['une', 'il est en écriture scientifique'], ['deux', 'il faut une ligne de plus']], boutons: true, etiquette: 'Nombre de lignes' }, m3: c('m3'), e3: c('e3'), m4: c('m4'), e4: c('e4') };
      return { type: 'champs', touches: '1234567890'.split('').concat(',', '−', ' '), selon: { champ: 'etape', valeurs: { une: lignes([3]), deux: lignes([3, 4]) } }, champs: champs };
    },
    explication: function (q) { return MEP.puissances4N3.corps([q.phrase]).concat(MEP.lignesFormules([[q.nom, q.x]].concat(q.detail.map(function (t) { return ['', t]; })))); },
    aide: function (zone) {
      const P = MEP.puissances4N3;
      zone.append(P.p('On modifie l’écriture du terme qui a le plus grand exposant, pour que les deux puissances de 10 soient les mêmes. On peut alors mettre cette puissance de 10 en facteur.'),
        MEP.lignesFormules([['K', '7,2×10^(−10)+8×10^(−9)'], ['', '7,2×10^(−10)+80×10^(−10)'], ['', '(7,2+80)×10^(−10)'], ['', '87,2×10^(−10)'], ['', '8,72×10^(−9)', 'écriture scientifique']]),
        MEP.lignesFormules([['L', '2,7×10^(3)−4×10^(5)'], ['', '2,7×10^(3)−400×10^(3)'], ['', '−397,3×10^(3)'], ['', '−3,973×10^(5)', 'écriture scientifique']]), P.p('Si le premier résultat est déjà en écriture scientifique, la dernière ligne est inutile.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
