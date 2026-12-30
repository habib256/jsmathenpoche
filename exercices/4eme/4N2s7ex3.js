/*
 * 4N2s7ex3.js — « Calcul littéral »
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
    id: '4N2s7ex3',
    titre: 'Calcul littéral',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'expressions', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],

    // Deux fractions u et v, chacune [numérateur, dénominateur] en texte, et les réponses attendues.
    tirer: function (numero, alea) {
      const D = MEP.divisions4N2, n = numero, r = function () { return alea.entier(2, 9); }, un = function (x, y) { return D.pgcd(x, y) === 1; };
      let v;
      do v = [r(), r(), r(), r(), r()]; while (v[0] === v[1] || !un(v[0], v[1]) || !un(v[0], v[2]) || !un(v[1], v[3]) || !un(v[4], v[3]));
      const q = { numero: n, nom: alea.un('ABCDEFGH'.split('')), s: n > 3 ? '+' : alea.un(['+', '−']), l: n === 1 ? alea.melange(['a', 'b']) : n === 2 ? alea.melange(['x', 'y']) : n === 3 ? alea.melange(['m', 'n']) : n === 4 ? ['x'] : ['n'] };
      if (n === 1) { v[0] = 1; v[1] = 1; }
      if (n < 3) { v[2] = 1; v[3] = 1; }
      q.v = v;
      return q;
    },
    // Écritures : énoncé, réponses de la première étape [num, den, num, den], réponses de la seconde [num, den].
    textes: function (q) {
      const a = q.v[0], b = q.v[1], c = q.v[2], d = q.v[3], e = q.v[4], x = q.l[0], y = q.l[1], k = function (n, l) { return (n === 1 ? '' : n) + l; };
      if (q.numero < 4) {
        const den = k(a * b, x + y), u = k(b * c, y), v = k(a * d, x);
        return { enonce: c + '/(' + k(a, x) + ')' + q.s + d + '/(' + k(b, y) + ')', un: [u, den, v, den], deux: [u + q.s + v, den] };
      }
      if (q.numero === 4) {
        const den = a * e + 'x+' + b * e;
        return { enonce: c + '/(' + a + 'x+' + b + ')+' + d + '/' + e, un: [String(c * e), den, a * d + 'x+' + b * d, den], deux: [a * d + 'x+' + (c * e + b * d), den] };
      }
      return { enonce: '(1+1/(n−1))×(1+1/n)', un: ['n', 'n−1', 'n+1', 'n'], deux: ['n+1', 'n−1'] };
    },
    quotient: function (n, d) { return '(' + n + ')/(' + d + ')'; },
    egales: function (x, y) { return MEP.comparerExpressions(x, y).code === 'juste'; },
    // Écriture de chaque case, puis dénominateurs égaux à 0.
    lire: function (r, noms) {
      const vides = noms.filter(function (n) { return !r || !r[n]; });
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const mal = noms.filter(function (n) { return MEP.lireFormule(r[n]).code || /^(vide|ecriture|parenthese|signes)$/.test(MEP.comparerExpressions(r[n], '1').code); });
      if (mal.length) return { code: 'ecriture', fautes: mal };
      const nulles = noms.filter(function (n) { return n[0] === 'd' && exo.egales(r[n], '0'); });
      return nulles.length ? { code: 'denominateur_nul', fautes: nulles } : null;
    },
    jugerUn: function (q, r) {
      const lu = exo.lire(r, ['n1', 'd1', 'n2', 'd2']), t = exo.textes(q).un, Q = exo.quotient;
      if (lu) return lu;
      const u = Q(r.n1, r.d1), v = Q(r.n2, r.d2), U = Q(t[0], t[1]), V = Q(t[2], t[3]), e = exo.egales;
      const droit = [e(u, U), e(v, V)], croise = q.s === '+' && e(u, V) && e(v, U);
      if (!croise && !(droit[0] && droit[1])) return { code: 'faux', fautes: (droit[0] ? [] : ['n1', 'd1']).concat(droit[1] ? [] : ['n2', 'd2']) };
      return q.numero < 5 && !e(r.d1, r.d2) ? { code: 'communs', fautes: ['d1', 'd2'] } : { code: 'juste', fautes: [] };
    },
    jugerDeux: function (q, r) {
      const lu = exo.lire(r, ['n', 'd']), t = exo.textes(q).deux, Q = exo.quotient;
      if (lu) return lu;
      if (!exo.egales(Q(r.n, r.d), Q(t[0], t[1]))) return { code: 'faux', fautes: ['n', 'd'] };
      const forme = q.numero === 5 ? MEP.comparerExpressions(Q(r.n, r.d), Q(t[0], t[1]), { forme: 'reduite' }).code : MEP.comparerExpressions(r.n, r.n, { forme: 'reduite' }).code;
      return { code: forme === 'juste' ? 'juste' : q.numero === 5 ? 'non_simplifie' : 'non_reduite', fautes: [] };
    },
    ecrire: function (q, r) { const Q = exo.quotient; return Q(r[0], r[1]) + (q.numero === 5 ? '×' : q.s) + Q(r[2], r[3]); },
    consigne: function (q) {
      const D = MEP.divisions4N2, l = q.l;
      return [D.p('Écris sous forme d’une seule fraction :'), MEP.lignesFormules([[q.nom, exo.textes(q).enonce]]),
        D.p(q.numero < 4 ? l[0] + ' et ' + l[1] + ' sont des nombres quelconques, différents de 0.' : q.numero === 4 ? 'x est un nombre quelconque tel que ' + q.v[0] + 'x + ' + q.v[1] + ' ≠ 0.' : 'n est un nombre différent de 0 et de 1.')];
    },
    temps: function (q) {
      const D = MEP.divisions4N2, h = MEP.html, t = exo.textes(q), chiffres = D.CHIFFRES.concat(q.l, ['+', '−', '×', '(', ')']);
      const remarques = { vide: 'Il faut compléter le calcul !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Une expression est mal écrite !', non_reduite: 'Correct, mais réduis le numérateur !', non_simplifie: 'Correct, mais simplifie cette fraction !' };
      const champs = function (l) { return l.reduce(function (o, n) { o[n] = { etiquette: (n[0] === 'n' ? 'Numérateur ' : 'Dénominateur ') + n.slice(1), passe: n[0] === 'n' ? { '/': 'd' + n.slice(1) } : undefined }; return o; }, {}); };
      const r = function (l, v) { return l.reduce(function (o, n, i) { o[n] = v[i]; return o; }, {}); }, A = ['n1', 'd1', 'n2', 'd2'], B = ['n', 'd'], change = function (o, n, v) { const c = Object.assign({}, o); c[n] = v; return c; };
      const u = r(A, t.un), w = r(B, t.deux), z = q.l[0];
      return [
        { titre: 'Étape 1', echec: 'clore', essais: 2, remarques: { vide: remarques.vide, incomplet: remarques.incomplet, ecriture: remarques.ecriture },
          messages: Object.assign({ denominateur_nul: D.MESSAGES.denominateur_nul, faux: 'Faux !' }, q.numero < 5 ? { communs: 'Faux ! Les fractions doivent avoir un dénominateur commun !' } : {}),
          consigne: function (q, champ) { return [D.p(q.numero < 5 ? 'Réduis les fractions au même dénominateur.' : 'Calcule les expressions entre parenthèses.'), h('p', {}, [q.nom + ' = ', MEP.formule('{n1}/{d1}' + (q.numero < 5 ? q.s : '×') + '{n2}/{d2}', champ)])]; },
          saisie: { type: 'expressions', touches: chiffres, max: 12, champs: champs(A) },
          verifier: function (q, x) { return exo.jugerUn(q, x).code; }, fautes: function (q, x) { return exo.jugerUn(q, x).fautes; },
          solution: function () { return u; },
          autresJustes: function (q) { return (q.s === '+' ? [r(A, [t.un[2], t.un[3], t.un[0], t.un[1]])] : []).concat(q.numero < 4 ? [r(A, t.un.map(function (x) { return '2×' + x; }))] : []); },
          exemples: function (q) {
            const l = [[change(u, 'n1', '5' + z), 'faux'], [change(u, 'd1', '0'), 'denominateur_nul'], [change(u, 'd2', ''), 'incomplet'], [change(u, 'n1', '3+'), 'ecriture']];
            if (q.numero < 5) l.push([Object.assign({}, u, { n1: '2×(' + u.n1 + ')', d1: '2×(' + u.d1 + ')' }), 'communs']);
            if (q.s === '−') l.push([r(A, [t.un[2], t.un[3], t.un[0], t.un[1]]), 'faux']);
            return l;
          },
          explication: function (q) { return [exo.raison(q), D.bloc(q.nom + '=' + exo.ecrire(q, t.un))]; } },
        { titre: 'Étape 2', echec: 'clore', essais: 2, remarques: Object.assign({ vide: remarques.vide, incomplet: remarques.incomplet, ecriture: remarques.ecriture }, q.numero === 5 ? { non_simplifie: remarques.non_simplifie } : { non_reduite: remarques.non_reduite }),
          messages: { denominateur_nul: D.MESSAGES.denominateur_nul, faux: 'Faux !' },
          consigne: function (q, champ) { return [D.p(q.numero === 5 ? 'Calcule le produit et simplifie-le.' : q.s === '+' ? 'Calcule la somme.' : 'Calcule la différence.'), h('p', {}, [q.nom + ' = ', MEP.fraction(champ('n'), champ('d'))])]; },
          saisie: { type: 'expressions', touches: chiffres, max: 12, champs: champs(B) },
          verifier: function (q, x) { return exo.jugerDeux(q, x).code; }, fautes: function (q, x) { return exo.jugerDeux(q, x).fautes; },
          solution: function () { return w; },
          exemples: function (q) {
            return [[change(w, 'n', '7' + z), 'faux'], [change(w, 'd', '0'), 'denominateur_nul'], [change(w, 'd', ''), 'incomplet'], [change(w, 'n', '3+'), 'ecriture'],
              q.numero === 5 ? [{ n: 'n(n+1)', d: 'n(n−1)' }, 'non_simplifie'] : [change(w, 'n', w.n + '+' + z + '−' + z), 'non_reduite']];
          },
          explication: function (q) {
            const l = [[q.nom, t.enonce], ['', exo.ecrire(q, t.un)]];
            if (q.numero === 4) l.push(['', '(' + t.un[0] + '+' + t.un[2] + ')/(' + t.un[1] + ')']);
            if (q.numero === 5) l.push(['', '(n×(n+1))/((n−1)×n)']);
            return [MEP.lignesFormules(l.concat([['', exo.quotient(t.deux[0], t.deux[1])]]))];
          } }];
    },
    raison: function (q) {
      const D = MEP.divisions4N2, t = exo.textes(q).un;
      return q.numero === 5 ? D.p(['On écrit 1 sous la forme ', D.ensemble('(n−1)/(n−1)'), ' dans la première parenthèse et ', D.ensemble('n/n'), ' dans la seconde.']) : D.p(['Un dénominateur commun est ', D.ensemble(t[1]), q.numero === 4 ? '.' : ', le produit des deux dénominateurs.']);
    },
    aide: function (zone) {
      const D = MEP.divisions4N2, p = D.p, l = MEP.lignesFormules;
      zone.append(p('On calcule avec des lettres comme avec des nombres. Pour additionner ou soustraire deux fractions, il faut un dénominateur commun, par exemple le produit des dénominateurs. On multiplie le numérateur et le dénominateur par le même nombre :'),
        l([['K', '11/(3t)+13/(7u)'], ['', '(11×7u)/(3t×7u)+(13×3t)/(7u×3t)'], ['', '(77u)/(21tu)+(39t)/(21tu)'], ['', '(77u+39t)/(21tu)']]),
        p('Un nombre entier s’écrit aussi comme une fraction :'), l([['L', '1+2/(t+5)'], ['', '(t+5)/(t+5)+2/(t+5)'], ['', '(t+7)/(t+5)']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
