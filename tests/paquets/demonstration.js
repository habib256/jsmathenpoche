/*
 * tests/paquets/demonstration.js — essais des calculs du paquet demonstration : node tests/paquets/demonstration.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert'), { MEP } = require('../commun.js');
for (let l = ['demonstration'], i = 0; i < l.length; i++) { require('../../' + l[i] + '.js'); l = MEP.modulesDeclares(l); }
let n = 0, echecs = 0;
const est = (vu, attendu, ou) => { n++; try { assert.deepStrictEqual(vu, attendu); } catch (e) { echecs++; console.error('ÉCHEC', ou || '', '\n  obtenu ', JSON.stringify(vu), '\n  attendu', JSON.stringify(attendu)); } };

/* Quotients égaux */
const Q = t => t.split(' ').reduce((r, x, i) => { const [a, b] = x.split('/'); r['n' + (i + 1)] = a; r['d' + (i + 1)] = b; return r; }, {});
const T = { petit: 'AMN', grand: 'ABC' }, V = Object.assign({ valeurs: { AM: '3', AB: '4,5', AN: '4', AC: '6', BC: '3' } }, T);
[['AM/AB AN/AC MN/BC', 'juste'], ['NM/CB MA/BA NA/CA', 'juste'], ['AB/AM AC/AN BC/MN', 'juste'], ['AM/AB AC/AN MN/BC', 'renverse', 'n2 d2'], ['AB/AM AC/AN MN/BC', 'renverse', 'n3 d3'],
  ['AM/AB AN/AC AM/AB', 'double', 'n3 d3'], ['AM/AB AN/AC BC/NM', 'renverse', 'n3 d3'], ['AM/AC AN/AB MN/BC', 'faux', 'n1 d1 n2 d2'], ['AM/MB AN/AC MN/BC', 'faux', 'n1 d1'], ['AM/AB AN/AC ME/BC', 'lettres', 'n3'],
  ['AA/AB AN/AC MN/BC', 'lettres', 'n1'], ['A/AB AN/AC MN/BC', 'lettres', 'n1'], ['3+/AB AN/AC MN/BC', 'ecriture', 'n1'], ['3/AB AN/AC MN/BC', 'faux', 'n1 d1'], ['/AB AN/AC MN/BC', 'incomplet', ''], ['/ / /', 'vide', '']
].forEach(([t, c, f]) => { const v = MEP.verifierRapports(Q(t), T); est([v.code, v.fautes.join(' ')], [c, f || ''], t); });
[['3/4,5 4/6 MN/3', 'juste'], ['3/AB AN/6 MN/BC', 'juste'], ['MN/3 6/4 3/4,5', 'renverse', 'n2 d2'], ['MN/3 6/9 3/4,5', 'faux', 'n2 d2'], ['4,50/3 6/4 3/MN', 'juste'], ['3/4,5 4/6 3/MN', 'renverse', 'n3 d3'], ['4/4,5 3/6 MN/3', 'faux', 'n1 d1 n2 d2']
].forEach(([t, c, f]) => { const v = MEP.verifierRapports(Q(t), V); est([v.code, v.fautes.join(' ')], [c, f || ''], t); });
est(MEP.verifierRapports(Q('3/AB 4/6 MN/3'), Object.assign({ remplacer: true }, V)).code, 'remplacer');
est(MEP.verifierRapports(Q('AB/AM AC/AN BC/MN'), Object.assign({ sens: 'direct' }, T)).code, 'renverse');
est(MEP.verifierRapports(Q('AM/AN AB/AC'), T).code, 'faux');
est(MEP.verifierRapports(Q('AM/AN AB/AC'), Object.assign({ moyens: true }, T)).code, 'juste');
est(MEP.verifierRapports(Q('AM/AC AB/AN'), Object.assign({ moyens: true }, T)).code, 'faux');
est(MEP.verifierRapports({ d1: 'AC', n2: 'AM', d2: 'AB' }, Object.assign({ fixes: { n1: 'AN' } }, T)).code, 'juste');
est(MEP.verifierRapports({ d1: 'AC', n2: 'AB', d2: 'AM' }, Object.assign({ fixes: { n1: 'AN' } }, T)).fautes, ['n2', 'd2'], 'le quotient imposé donne le sens');
est(MEP.verifierRapports(Q('AM’/AB A’N/AC'), { petit: 'AM’N', grand: 'ABC' }).code, 'lettres');
est(MEP.verifierRapports(Q('AM’/AB AN/AC'), { petit: 'AM’N', grand: 'ABC' }).code, 'juste');
est(MEP.verifierRapports(Q('x/AB 4/6'), { rapports: [['AM', 'AB'], ['AN', 'AC']], valeurs: { AM: 'x', AN: '4', AC: '6' } }).code, 'juste');
est(MEP.verifierRapports(Q('2+x/AB 4/6'), { rapports: [['AM', 'AB'], ['AN', 'AC']], valeurs: { AM: 'x+2', AN: '4', AC: '6' } }).code, 'juste');
est(MEP.verifierRapports(Q('−c+a/b−d c/d'), { rapports: [['a', 'b'], ['c', 'd'], ['a−c', 'b−d']] }).code, 'juste', 'quotients littéraux');
est(MEP.verifierRapports(Q('a+c/b−d c/d'), { rapports: [['a', 'b'], ['c', 'd'], ['a−c', 'b−d']] }).fautes, ['n1', 'd1']);
est(MEP.comparerLongueurs('MA×CA=NA×AB', 'AM×AC=AB×AN').code, 'juste', 'produits en croix');

/* Texte à compléter */
const S = { i: 'I', s1: 'AB', s2: 'AC', m: 'médiane' }, O = { noms: { s1: 'segment', s2: 'segment' }, echangeables: [['s1', 's2']], variantes: { m: ['médianes'] } }, F = (r, o) => MEP.fautesRedaction(Object.assign({}, S, r), S, Object.assign({}, O, o));
est(F({}).code, 'juste');
est(F({ s1: 'CA', s2: 'BA', m: 'médianes' }).code, 'juste');
est(F({ s1: 'AB', s2: 'AB' }).nombre, 1, 'deux fois le même');
est([F({ s1: 'BC', m: 'hauteur' }).fautes, F({ s1: 'BC', m: 'hauteur' }).nombre], [['s1', 'm'], 2]);
est(F({ m: 'mediane' }).detail, { m: 'accent' });
est([F({ s1: '' }).code, F({ s1: '' }).vides], ['incomplet', ['s1']]);
est(F({ s1: '' }, { facultatifs: ['s1', 's2'] }).code, 'juste');
est(MEP.fautesRedaction({ i: '', s1: '' }, { i: 'I', s1: 'AB' }).code, 'vide');
est(MEP.fautesRedaction({ a: '3', b: '4', c: '1', d: '2' }, { a: '1', b: '2', c: '3', d: '4' }, { branches: [['a', 'b'], ['c', 'd']] }).code, 'juste');
est(MEP.fautesRedaction({ a: '3', b: '2', c: '1', d: '4' }, { a: '1', b: '2', c: '3', d: '4' }, { branches: [['a', 'b'], ['c', 'd']] }).nombre, 2);
est(MEP.fautesRedaction({ a: 'milieu', b: 'x' }, [{ a: 'droite', b: 'y' }, { a: 'milieu', b: 'x' }]).code, 'juste', 'plusieurs rédactions');
est(MEP.fautesRedaction({ a: 'c', b: 'y' }, [{ a: 'c', b: '' }]).fautes, ['b'], 'place qui doit rester vide');
const M = { a: '3x', b: '3x', c: '5', d: '5' }, OM = { expressions: { a: 'reduite', b: 'reduite', c: 'reduite', d: 'reduite' }, echangeables: [['a', 'd'], ['b', 'c']] }; // a²+2×b×c+d²
est(MEP.fautesRedaction({ a: '5', b: '3x', c: '5', d: '3x' }, M, OM).code, 'juste');
est(MEP.fautesRedaction({ a: '5', b: '3x', c: '5', d: '3' }, M, OM).fautes, ['d']);
est(MEP.direFautes(2) + MEP.direFautes(1), 'Deux erreurs !Une erreur !');
Object.keys(MEP.proprietes).forEach(id => est(/^Si .+, alors .+[^.]\.$/.test(MEP.direPropriete(id)), true, id));

/* Lignes */
const D = '3(x+2)−5', L = (r, o, d) => { const v = MEP.verifierLignes(r, d || D, o || { fin: 'reduite' }); return v.code + ' ' + v.ligne; };
[['3x+6−5 ; 3x+1', 'juste 0'], ['3x+1', 'juste 0'], ['3x+6−5', 'non_reduite 1'], ['3x+2−5 ; 3x−3', 'faux 1'], ['3x+6−5 ; 3x+2', 'faux 2'], ['3x+6− ; 3x+1', 'ecriture 1'], ['… ; 3x+1', 'incomplet 1'], ['', 'vide 0'], ['3(x+2−5 ; 3x+1', 'parenthese 1']].forEach(([t, c]) => est(L(t), c, t));
est(MEP.verifierLignes({ A: '3x+2−5 ; 3x+1' }, D, { fin: 'reduite' }).fautes, ['A_1'], 'ligne juste après une ligne fausse');
est(L('3x+1', { fin: 'reduite', min: 2 }), 'trop_tot 1');
const E = { fin: 'reduite', etapes: [{ forme: 'termes', attendue: '3x+6−5' }, { forme: 'reduite' }] };
[['3x+6−5 ; 3x+1', 'juste 0'], ['3x+1', 'trop_tot 1'], ['3x+6−5', 'incomplet 2'], ['3(x+2)−5 ; 3x+1', 'non_developpee 1']].forEach(([t, c]) => est(L(t, E), c, t));
const E2 = { fin: 'reduite', etapes: [{ forme: 'termes', attendue: '3x+6−5', facultative: true }, { forme: 'reduite' }] };
est([L('3x+1', E2), L('3x+6−5 ; 3x+1', E2)], ['juste 0', 'juste 0']);
est(L('(2×1+3)/4×2 ; 5/2', { fin: 'reduite' }, '(1/2+3/4)×2'), 'juste 0');
est(L('5/4×2 ; 10/4', { fin: 'reduite' }, '(1/2+3/4)×2'), 'non_reduite 2');
est(L('3x=6 ; x=2', { fin: 'reduite' }, '3x+2=8'), 'juste 0');
est(L('3x=10 ; x=2', { fin: 'reduite' }, '3x+2=8'), 'faux 1');
est(L('3x ; x=2', {}, '3x+2=8'), 'relation 1');
est(L('(x+3)²', { fin: 'factorisee', finale: '(x+3)²' }, 'x²+6x+9'), 'juste 0');
est(L('x²+2×3×x+3² ; x²+6x+9', { fin: 'factorisee', finale: '(x+3)²' }, 'x²+6x+9'), 'non_factorisee 2');

/* Priorités */
const P = (c, o, s) => MEP.verifierPriorites(o, c, s).code;
est([MEP.priorites('3+4×(7−2)').ordre, MEP.priorites('3+4×(7−2)').valeur], ['2 1 0', '23']);
est([P('3+4×(7−2)', '2 1 0'), P('3+4×(7−2)', '2 1'), P('3+4×(7−2)', '0'), P('3+4×(7−2)', '2 0'), P('3+4×(7−2)', '')], ['juste', 'incomplet', 'faux', 'faux', 'vide']);
est([P('2×3+4×5', '2 0 1'), P('2×3+4×5', '0 2 1'), P('2×3+4×5', '1')], ['juste', 'juste', 'faux']);
est([P('9−4+3', '1 0'), P('9−4+3', '0 1'), P('9+4−3', '1 0'), P('9+4−3', '1 0', { strict: true })], ['faux', 'juste', 'juste', 'faux']);
est([P('8÷2×4', '1 0'), P('8×2÷4', '1 0')], ['faux', 'juste']);
est(MEP.priorites('−3×[4−(−2)]+5÷2').suivre('1 0 3 2').etats.map(e => e.texte), ['−3×[4−(−2)]+5÷2', '−3×6+5÷2', '−18+5÷2', '−18+2,5', '−15,5']);
est(MEP.priorites('7−(2−5)').suivre('1').etats[1].texte, '7−(−3)');
est(MEP.priorites('7−(2−5)').suivre('1 0').calculs, [{ texte: '2−5', resultat: '−3' }, { texte: '7−(−3)', resultat: '10' }]);
est(MEP.priorites('−(2+3)×4').suivre('0').etats[1].texte, '−5×4');
assert.throws(() => MEP.priorites('2x+3'));

/* Rédactions */
const juge = (m, r) => { const v = m.analyser(Object.assign({}, m.solution, r)); return v.code + ' ' + v.nombre + ' ' + v.fautes.join(' '); };
const py = MEP.modelePythagore({ triangle: 'ABC', droit: 'A', cherche: 'BC', valeurs: { AB: '3', AC: '4' } });
est(py.solution, { t: 'ABC', s: 'A', h: 'BC', a: 'AB', b: 'AC', h2: 'BC', a2: '3', b2: '4', c: '25', r: '5' });
est([juge(py, {}), juge(py, { t: 'CAB', h: 'CB', a: 'CA', b: 'BA', a2: '4', b2: '3' })], ['juste 0 ', 'juste 0 ']);
est(juge(py, { h: 'AB', a: 'BC', a2: 'AB', c: '7' }), 'faux 4 h a a2 c');
const p2 = MEP.modelePythagore({ triangle: 'ABC', droit: 'A', cherche: 'AB', valeurs: { CB: '7,5', AC: '4' }, rang: 1 });
est([p2.solution.c, p2.solution.r, p2.solution.a2, juge(p2, {}), juge(p2, { m: '4', n: '7,5' })], ['40,25', '6,3', 'AB', 'juste 0 ', 'faux 2 m n']);
est(juge(p2, { a2: '4', b2: 'BA' }), 'juste 0 ');
const cos = c => MEP.modeleTrigo(Object.assign({ triangle: 'ABC', droit: 'A', angle: 'B' }, c));
const c1 = cos({ cherche: 'hypotenuse', mesure: '14', valeurs: { AB: '24' } }), c2 = cos({ cherche: 'angle', valeurs: { AB: '3', BC: '5' } }), c3 = cos({ cherche: 'oppose', fonction: 'sin', mesure: '30', valeurs: { BC: '7' } });
est([c1.solution.r, c1.solution.k, c2.solution.r, c3.solution.r, c3.solution.n], ['24,7', 'c1', '53', '3,5', 'AC']);
est([juge(c1, { g: 'B', n: 'BA' }), juge(c1, { g: 'CBA', n: 'BC', d: 'AB' }), juge(c1, { n2: 'AB' }), juge(c2, { r: '54' })], ['juste 0 ', 'faux 2 n d', 'faux 1 n2', 'faux 1 r']);
const th = MEP.modeleThales({ petit: 'AMN', grand: 'ABC', valeurs: { AM: '3', AB: '4,5', AC: '6', BC: '4' }, cherche: ['MN', 'AN'] });
est([th.solution.r1, th.solution.r2, juge(th, {})], ['2,7', '4', 'juste 0 ']);
est([juge(th, { k1: '3×4÷4,5', p1: 'BC', p2: 'NM' }), juge(th, { k1: '2,7' }), juge(th, { n1: 'AB', d1: 'AM' }), juge(th, { k1: '4,5×4/3' })], ['juste 0 ', 'faux 1 k1', 'faux 2 n1 d1', 'faux 1 k1']);
/* Relecture */
est([L('3(x+2)−5 ; 3x+1', { fin: 'reduite', min: 2 }), L('3x+1 ; 3x+1', { fin: 'reduite', min: 2 }), L('3x+6−5 ; 3x+1', { fin: 'reduite', min: 2 })], ['trop_tot 2', 'trop_tot 2', 'juste 0'], 'recopier ou répéter une ligne n’est pas une étape');
est(L('3(x+2)−5 ; 3x+1', { fin: 'reduite', min: 2, recopie: true }), 'juste 0');
est([L('3×x+3×2−5 ; 3x+6−5 ; 3x+1', E), L('3×x+3×2−5 ; 3x+1', E)], ['juste 0', 'non_reduite 1'], 'ligne en plus avant l’étape exigée');
est([L('x>−3', { fin: 'reduite' }, '−2x<6'), L('x<−3', { fin: 'reduite' }, '−2x<6')], ['juste 0', 'sens 1']);
est(['3×1,5', '6÷4×3', '18÷4', '4,5', '3×4/6'].map(k => juge(MEP.modeleThales({ petit: 'AMN', grand: 'ABC', valeurs: { AM: '3', AN: '4', AC: '6' }, cherche: ['AB'] }), { k1: k })), ['juste 0 ', 'juste 0 ', 'juste 0 ', 'faux 1 k1', 'faux 1 k1']);
est(['2,50', '2,', '5/2', '2,6'].map(x => MEP.fautesRedaction({ n: x }, { n: '2,5' }, { nombres: { n: true } }).code), ['ecriture', 'ecriture', 'juste', 'faux']);
est(MEP.fautesRedaction({ n: '2,', s: 'AC' }, { n: '2,5', s: 'AB' }, { nombres: { n: true }, noms: { s: 'segment' } }).fautes, ['n']);
[['tan', 'angle', { AC: '3', AB: '4' }, '37'], ['tan', 'adjacent', { AC: '3' }, '3,6'], ['sin', 'hypotenuse', { AC: '3' }, '4,7'], ['sin', 'angle', { AC: '3', BC: '7' }, '25'], ['cos', 'adjacent', { BC: '7' }, '5,4']].forEach(([f, c, v, x]) => est(cos({ fonction: f, cherche: c, mesure: c === 'angle' ? undefined : '40', valeurs: v }).solution.r, x, f + ' ' + c));
console.log(echecs ? echecs + ' échec(s) sur ' + n : 'Paquet demonstration : OK (' + n + ' essais)');
process.exitCode = echecs ? 1 : 0;
