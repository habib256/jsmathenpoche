/*
 * 5N4equations.js — équations à une opération, résolues avec un schéma (5N4, séries 4 et 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « expressions », « nombres-reels », « formules » et « fonctions-et-donnees ».
// Question : { g: genre, a, b (entiers), r: décimales de a et b, frac: true si la solution s'écrit en fraction }.
// Genres : x+a  a+x  x-a  a-x  x*a  ax  x/a  a/x ; l'équation est « genre = b ».
// Réponses : op (l'opération), res (son résultat) et sol (la solution), ou op, num et den.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const pgcd = function (a, b) { return b ? pgcd(b, a % b) : a; };
  const par = function (t) { return t[0] === '−' ? '(' + t + ')' : t; };
  const p = function (c) { return MEP.html('p', {}, c); };

  const G = MEP.equations5N4 = {
    pgcd: pgcd,
    REMARQUES: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', operation: 'Dans la première case, il faut écrire une opération avec ses deux nombres !',
      ecriture: 'Un nombre ou une opération est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    // tirer(f, si) : recommence jusqu'à ce que la condition soit vraie
    jusqua: function (f, si) { for (;;) { const q = f(); if (si(q)) return q; } },
    // a et b en toutes lettres : « 2,5 », « −3 »
    a: function (q) { return MEP.saisi(MEP.decimal(q.a, q.r || 0)); },
    b: function (q) { return MEP.saisi(MEP.decimal(q.b, q.r || 0)); },
    // L'équation : e(q) avec x, ou avec un nombre à sa place
    membre: function (q, x) {
      const a = G.a(q), v = x === undefined ? 'x' : x;
      return { 'x+a': v + '+' + a, 'a+x': a + '+' + par(v), 'x-a': v + '−' + a, 'a-x': a + '−' + par(v), 'x*a': v + '×' + a, ax: a + (x === undefined ? 'x' : '×' + v), 'x/a': v + (x === undefined ? '/' : '÷') + a, 'a/x': a + (x === undefined ? '/' : '÷') + v }[q.g];
    },
    equation: function (q) { return G.membre(q) + ' = ' + G.b(q); },
    // Opérations acceptées, la meilleure en premier (l'ordre d'une somme ou d'un produit est libre)
    operations: function (q) {
      const a = G.a(q), b = G.b(q), pos = b[0] !== '−', c = pos ? b : b.slice(1);
      if (q.g === 'x+a' || q.g === 'a+x') return [b + '−' + a];
      if (q.g === 'x-a') return [b + '+' + a];
      if (q.g === 'a-x') return pos ? [a + '−' + b] : [a + '−(' + b + ')', a + '+' + c];
      if (q.g === 'x*a' || q.g === 'ax') return [b + '÷' + a];
      return q.g === 'x/a' ? [b + '×' + a] : [a + '÷' + b];
    },
    // Même calcul avec les deux termes négatifs regroupés : −(19+6) pour −6−19
    regroupees: function (q) { return (q.g === 'x+a' || q.g === 'a+x') && q.b < 0 ? ['−(' + G.b(q).slice(1) + '+' + G.a(q) + ')'] : []; },
    // Solution exacte ; decimale : null si elle ne s'écrit pas avec un nombre décimal
    decimale: function (q) {
      const a = MEP.decimal(q.a, q.r || 0), b = MEP.decimal(q.b, q.r || 0);
      if (q.g === 'x+a' || q.g === 'a+x') return b.moins(a);
      if (q.g === 'x-a') return b.plus(a);
      if (q.g === 'a-x') return a.moins(b);
      if (q.g === 'x/a') return b.fois(a);
      return q.g === 'a/x' ? a.divise(b) : b.divise(a);
    },
    fraction: function (q) { const n = q.g === 'a/x' ? q.a : q.b, d = q.g === 'a/x' ? q.b : q.a, k = pgcd(n, d); return { n: n, d: d, sn: n / k, sd: d / k }; },

    juger: function (q, r) {
      const noms = q.frac ? ['op', 'num', 'den'] : ['op', 'res', 'sol'], vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      const op = MEP.comparerExpressions(r.op, G.operations(q).concat(G.regroupees(q)), { forme: 'calcul' }).code;
      if (/^(ecriture|parenthese|signes)$/.test(op)) return 'ecriture';
      if (!/[+−×÷]/.test(r.op.replace(/^[−(]*/, ''))) return 'operation';
      if (q.frac) {
        if (/^0\d/.test(r.num) || /^0\d/.test(r.den)) return 'zeros';
        const f = G.fraction(q), n = Number(r.num), d = Number(r.den);
        if (op !== 'juste' || !d || n * f.d !== d * f.n) return 'faux';
        return q.simple && n !== f.sn ? 'non_simplifie' : 'juste';
      }
      const lus = [r.res, r.sol].map(function (t) { return MEP.lireRelatif(t, { plus: true, parentheses: true }); });
      if (lus.some(function (l) { return !l.valeur; })) return 'ecriture';
      if (lus.some(function (l) { return l.code === 'zeros'; })) return 'zeros';
      const s = G.decimale(q);
      return op === 'juste' && lus.every(function (l) { return MEP.nb(l.valeur).egale(s); }) ? 'juste' : 'faux';
    },
    solution: function (q) {
      const op = G.operations(q)[0];
      if (q.frac) { const f = G.fraction(q); return { op: op, num: String(f.sn), den: String(f.sd) }; }
      const s = MEP.saisi(G.decimale(q)).replace(/ /g, ''); // toujours moins de 1 000
      return { op: op, res: s, sol: s };
    },
    explication: function (q) {
      const f = MEP.formule, a = G.a(q), b = G.b(q), debut = { 'x+a': 'auquel il faut ajouter ' + a + ' pour obtenir ' + b, 'a+x': 'qu’il faut ajouter à ' + a + ' pour obtenir ' + b, 'x-a': 'qui, diminué de ' + a + ', donne ' + b,
        'a-x': 'qu’il faut enlever à ' + a + ' pour obtenir ' + b, 'x/a': 'qui, divisé par ' + a + ', donne ' + b, 'a/x': 'par lequel il faut diviser ' + a + ' pour obtenir ' + b }[q.g] || 'qui, multiplié par ' + a + ', donne ' + b;
      const l = ['On cherche le nombre ' + debut + ' : '], ops = G.operations(q);
      if (q.frac) {
        const x = G.fraction(q), s = x.sn + '/' + x.sd;
        return l.concat(f(ops[0] + ' = ' + x.n + '/' + x.d + (x.n === x.sn ? '' : ' = ' + s)), '. La solution est ', f(s), '.');
      }
      const s = MEP.saisi(G.decimale(q));
      return l.concat(f(ops.join(' = ') + ' = ' + s), '. On vérifie : ', f(G.membre(q, s) + ' = ' + b), '.');
    },
    consigne: function (q, champ) {
      const e = G.equation(q), f = MEP.formule;
      return [p(['Calcule la valeur du nombre ', f('x'), ', solution de l’équation ', f(e), '. C’est la valeur de ', f('x'), ' pour laquelle cette égalité est vérifiée.']), p('Observe le schéma, puis complète.'), G.schema(q),
        p(['Pour retrouver la valeur de ', f('x'), ', il faut effectuer l’opération : ', champ('op')])].concat(
        q.frac ? p(['Donc le nombre ', MEP.fraction(champ('num'), champ('den')), ' est la solution de l’équation ', f(e), '.'])
          : [p(['Le résultat de cette opération est ', champ('res')]), p(['donc le nombre ', champ('sol'), ' est la solution de l’équation ', f(e), '.'])]);
    },
    schema: function (q) {
      const a = G.a(q), s = { x: ' ', '+': '+ ', '-': '− ', '*': '× ', '/': '÷ ' }, x0 = q.g[0] === 'x', signe = q.g === 'ax' ? '*' : q.g[1];
      return MEP.schemaOperateurs([x0 ? 'x' : a, s[signe] + (x0 ? a : 'x'), G.b(q)], null, { titre: 'Schéma de l’équation' });
    },
    saisie: function (q) {
      const chiffres = '1234567890'.split(''), nombre = chiffres.concat(',', q.relatif ? ['−'] : []), ops = chiffres.concat(',', '+', '−', '×', '÷', q.relatif ? ['(', ')'] : []);
      const champs = { op: { max: 14, touches: ops, etiquette: 'Opération à effectuer', classe: 'long' } };
      if (q.frac) { champs.num = { max: 3, touches: chiffres, etiquette: 'Numérateur de la solution' }; champs.den = { max: 3, touches: chiffres, etiquette: 'Dénominateur de la solution' }; }
      else { champs.res = { max: 8, touches: nombre, etiquette: 'Résultat de l’opération' }; champs.sol = { max: 8, touches: nombre, etiquette: 'Solution de l’équation' }; }
      return { type: 'champs', touches: ops, champs: champs, curseur: true };
    },
    exemples: function (q) {
      const s = G.solution(q), a = G.a(q), b = G.b(q), avec = function (o) { return Object.assign({}, s, o); }, n = q.frac ? 'num' : 'res', autre = { 'x/a': b + '÷' + a, 'x*a': b + '×' + a, ax: b + '×' + a, 'a/x': a + '×' + b, 'x-a': a + '−' + par(b) }[q.g] || a + '+' + par(b); // la mauvaise opération
      const l = [[avec({ op: '99+98' }), 'faux'], [avec({ op: autre }), 'faux'], [avec({ op: '12' }), 'operation'], [avec({ op: '12+' }), 'ecriture'], [avec({ op: '' }), 'incomplet']];
      if (q.frac) {
        const f = G.fraction(q);
        l.push([avec({ num: s.den, den: s.num }), f.n === f.d ? 'juste' : 'faux'], [avec({ num: '0', den: '0' }), 'faux'], [avec({ num: '0' + s.num }), 'zeros'], [avec({ num: String(2 * f.sn), den: String(2 * f.sd) }), q.simple ? 'non_simplifie' : 'juste']);
      } else l.push([avec({ res: MEP.saisi(MEP.decimal(777)) }), 'faux'], [avec({ sol: '777' }), 'faux'], [avec({ res: '777', sol: '777' }), 'faux'], [avec({ sol: '3,' }), 'ecriture'], [avec({ sol: '1,50' }), 'zeros']);
      return l.map(function (c) { return [Object.assign({}, c[0]), c[1]]; });
    },
    autresJustes: function (q) {
      const s = G.solution(q), a = G.a(q), b = G.b(q), avec = function (o) { return Object.assign({}, s, { op: o }); };
      const l = { 'x+a': ['−' + a + '+' + par(b)], 'a+x': ['−' + a + '+' + par(b)], 'x-a': [a + '+' + par(b)], 'x/a': [a + '×' + b] }[q.g] || [];
      return l.concat(q.g === 'a-x' ? G.operations(q).slice(1) : [], G.regroupees(q)).map(avec);
    },
    // Aide : une ligne par exemple [équation, phrase, calcul, vérification]
    aide: function (zone, exemples) {
      const f = MEP.formule;
      exemples.forEach(function (e) {
        zone.append(p(['Équation ', MEP.html('strong', {}, f(e[0])), ' : ' + e[1]]), p([f(e[2]), e[3] ? '. On vérifie : ' : '.', e[3] ? f(e[3]) : '', e[3] ? '.' : '']));
      });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
