/*
 * tests/modules.js — nombres exacts, écriture en lettres, opérations posées, calculatrice : node tests/modules.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const { MEP } = require('./commun.js');
['nombres', 'champs', 'operation', 'calculatrice', 'parametres'].forEach(m => require('../' + m + '.js'));
const nb = MEP.nb, propre = t => t.replace(/\s/g, ' '), alea = MEP.creerAlea(1);

assert(nb('0,1').plus('0,2').egale('0,3'));
assert.strictEqual(propre(nb('1234567,89012').texte()), '1 234 567,890 12');
assert.strictEqual(nb('12,50').texte(), '12,5');
assert.strictEqual(nb('12,5').texte(2), '12,50');
assert.strictEqual(nb('-0,05').texte(), '−0,05');
assert.strictEqual(nb('3').divise('8').texte(), '0,375');
assert.strictEqual(nb('1').divise('3'), null);
assert.strictEqual(nb('1').divise('0'), null);
assert.strictEqual(nb('2,345').arrondi(2).texte(), '2,35');
assert.strictEqual(nb('-2,345').arrondi(2).texte(), '−2,35');
assert.strictEqual(nb('99,99').arrondi(1).texte(), '100');
assert.strictEqual(nb('2,345').tronque(1).texte(), '2,3');
assert.strictEqual(nb('1745').arrondi(-2).texte(0, false), '1700');
assert.throws(() => nb(0.1));
assert.strictEqual([3, 2, 1, 0, -1, -2, -3].map(r => nb('5074,06').chiffre(r)).join(''), '5074060');
assert.strictEqual(nb('0,06').chiffre(0), 0);
[['', 'vide'], ['12 345', ''], ['12345', 'colle'], ['12 34', 'espaces'], ['1  234', 'espaces'], ['012', 'zeros'], ['1,50', 'zeros'], ['1,', 'virgule'], [',5', 'virgule'], ['1,2,3', 'signes'], ['a', 'signes'], ['0,5', ''], ['0', ''],
  ['3,141 59', ''], ['-4', '']].forEach(c => assert.strictEqual(MEP.lireNombre(c[0]).code, c[1], c[0]));
assert(MEP.lireNombre('012').valeur.egale(12));
// Contrôle croisé avec les entiers de JavaScript.
for (let i = 0; i < 5000; i++) {
  const a = alea.entier(-99999, 99999), b = alea.entier(1, 9999), x = MEP.decimal(a, 2), y = MEP.decimal(b, 2);
  assert(x.plus(y).egale(MEP.decimal(a + b, 2)) && x.moins(y).egale(MEP.decimal(a - b, 2)) && x.fois(y).egale(MEP.decimal(a * b, 4)));
  assert.strictEqual(x.compare(y), Math.sign(a - b));
  assert(nb(x.texte()).egale(x));
  assert.strictEqual(MEP.lireNombre(MEP.saisi(x)).code, '');
  const q = MEP.quotient(a, b);
  assert(q.fois(b).egale(a) && q.plus(q).egale(MEP.quotient(2 * a, b)) && q.divise(q.num ? q : 1).egale(q.num ? 1 : 0));
}
assert.strictEqual(String(MEP.quotient(6, -4)), '-3/2');
assert(MEP.quotient('0,5').egale(MEP.quotient(1, 2)));

// Écriture en lettres : cas connus, puis relecture par un second programme, écrit à l'envers.
[[71, 'soixante et onze'], [80, 'quatre-vingts'], [81, 'quatre-vingt-un'], [91, 'quatre-vingt-onze'], [200, 'deux cents'], [203, 'deux cent trois'], [1000, 'mille'], [80000, 'quatre-vingt mille'],
  [200000, 'deux cent mille'], [80000000, 'quatre-vingts millions'], [1000001, 'un million un'], [78000000814, 'soixante-dix-huit milliards huit cent quatorze'], [21, 'vingt et un'], [1100, 'mille cent']]
  .forEach(c => assert.strictEqual(MEP.enLettres(c[0]), c[1]));
const V = { et: 0, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
const relire = t => {
  let total = 0, classe = 0;
  t.split(/[ -]/).forEach(m => {
    if (/^milliards?$/.test(m)) { total += classe * 1e9; classe = 0; }
    else if (/^millions?$/.test(m)) { total += classe * 1e6; classe = 0; }
    else if (m === 'mille') { total += (classe || 1) * 1000; classe = 0; }
    else if (/^cents?$/.test(m)) classe = (classe || 1) * 100;
    else if (/^vingts?$/.test(m) && classe % 100 === 4) classe += 76;
    else { assert(m in V, 'mot inconnu ' + m); classe += V[m]; }
  });
  return total + classe;
};
for (let n = 1; n < 100000; n++) assert.strictEqual(relire(MEP.enLettres(n)), n);
for (let i = 0; i < 20000; i++) { const n = alea.entier(1, 999999) * 1e6 + alea.entier(0, 999999); assert.strictEqual(relire(MEP.enLettres(n, i % 2 === 0)), n); }

// Opérations posées : la solution, case par case, redonne le résultat ; les retenues sont celles de la colonne.
const lireCases = (op, prefixe) => Object.keys(op.solution).filter(n => n.startsWith(prefixe)).reduce((s, n) => s + Number(op.solution[n]) * Math.pow(10, Number(n.slice(prefixe.length))), 0);
for (let i = 0; i < 2000; i++) {
  const a = alea.entier(1, 99999), b = alea.entier(1, 9999), c = alea.entier(1, 999);
  const s = MEP.addition([String(a), String(b), String(c)], { retenues: true });
  assert.strictEqual(lireCases(s, 'chiffre'), a + b + c);
  assert.strictEqual(MEP.fautesOperation(s, s.solution).length, 0);
  Object.keys(s.solution).filter(n => /^retenue/.test(n)).forEach(n => {
    const p = Math.pow(10, Number(n.slice(7)));
    assert.strictEqual(Number(s.solution[n] || 0), Math.floor((a % p + b % p + c % p) / p), n);
  });
  const x = MEP.decimal(a, 2), y = MEP.decimal(b, 1), d = MEP.addition([x, y]);
  assert(d.resultat.egale(MEP.decimal(a + 10 * b, 2)));
  assert.strictEqual(lireCases(MEP.soustraction(String(a + b), String(b)), 'chiffre'), a);
  const m = MEP.multiplication(String(b), String(c));
  assert.strictEqual(lireCases(m, 'chiffre'), b * c);
  const v = MEP.division(String(a), String(c));
  assert.strictEqual(Number(v.solution.quotient) * c + Number(v.solution.reste), a);
}
[['2+3×4', '14'], ['1÷3', '0,33333333'], ['2÷3', '0,66666667'], ['0,1+0,2', '0,3'], ['5−8', '−3'], ['12÷4×3', '9'], ['1÷0', 'Division par zéro impossible']].forEach(c => assert.strictEqual(MEP.calculer(c[0]).texte.replace(/(\d)\s(?=\d)/g, '$1'), c[1]));
assert.strictEqual(MEP.calculer('2+'), null);
for (let t = 1; t <= 20; t++) for (let s = 0; s <= t; s++) {
  const a = MEP.appreciation(s, t).join(' ');
  assert(!/catastrophe/i.test(a));
  if (/Une étourderie/.test(a)) assert.strictEqual(t - s, 1);
  if (/Deux fautes/.test(a)) assert.strictEqual(t - s, 2);
  if (/Une seule réponse/.test(a)) assert.strictEqual(s, 1);
}
console.log('Modules : OK');
