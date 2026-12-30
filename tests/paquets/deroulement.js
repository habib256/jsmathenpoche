/*
 * tests/paquets/deroulement.js — essais avec Node : temps d’une question, remarques gratuites, formes, listes, mots, durées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/deroulement.js
'use strict';
const assert = require('assert');
const { MEP } = require('../commun.js');
['champs', 'choix', 'etiquettes', 'deroulement'].forEach(m => require('../../' + m + '.js'));
const egal = (a, b, m) => assert.deepStrictEqual(a, b, m);

/* ---------- Formes ---------- */
const formes = [
  ['entier', { n: '−7' }, '−7'], ['decimal', { n: '−0,6' }, '−0,6'], ['fraction', { num: '−3', den: '5' }, '−3/5'], ['fraction', { num: '3', den: '−5' }, '3/(−5)'],
  ['signe-fraction', { s: '−', num: '3', den: '5' }, '−(3/5)'], ['signe-fraction', { s: '+', num: '3', den: '5' }, '3/5'], ['pourcentage', { n: '12,5' }, '12,5/100'],
  ['puissance', { base: '10', exp: '−3' }, '10^(−3)'], ['puissance', { base: '(−2)', exp: '4' }, '(−2)^(4)'], ['radical', { a: '2', b: '3' }, '2√3'], ['radical', { a: '', b: '3' }, '√3'], ['radical', { a: '−', b: '3' }, '−√3'],
  ['somme-radical', { a: '4', s: '−', b: '2', c: '7' }, '4−2√7'], ['somme-radical', { a: '−4', s: '+', b: '', c: '7' }, '−4+√7'], ['pi', { k: '2,5' }, '2,5π'], ['pi-fraction', { num: '4', den: '3' }, '(4π)/3'], ['pi-fraction', { num: '', den: '3' }, '(π)/3'],
  ['produit', { a: '3', b: '−2,5' }, '3×(−2,5)'], ['quotient', { num: '1,2', den: '3' }, '1,2/3'], ['produit-fractions', { a: '−2', b: '3', c: '−5', d: '7' }, '−2/3×(−5)/7']
];
formes.forEach(([f, v, t]) => {
  egal(MEP.ecrireForme(f, v), t, f);
  egal(MEP.rangerForme(t, [f]), { forme: f, valeurs: v }, f + ' relue');
  assert.strictEqual(MEP.lireFormule ? MEP.lireFormule(t).code : '', '', t + ' suit syntaxe.js');
});
require('../../syntaxe.js');
formes.forEach(([, , t]) => assert.strictEqual(MEP.lireFormule(t).code, '', t + ' suit syntaxe.js'));
egal(MEP.ecrireForme('fraction', { num: '3', den: '' }), '3/…');
egal([MEP.ecrireForme('fraction', { num: '3−1', den: '5' }), MEP.ecrireForme('fraction', { num: '3', den: '5+1' })], ['(3−1)/5', '3/(5+1)'], 'un calcul dans une fraction garde son sens');
egal(MEP.rangerForme('π/3', ['pi-fraction']).valeurs, { num: '', den: '3' });
egal(MEP.ecrireForme('fraction', { num: '', den: '' }), '');
egal([MEP.incomplet('3/…'), MEP.incomplet('3/4'), MEP.incomplet('')], [true, false, false]);
egal(MEP.rangerForme('√3', ['decimal', 'fraction']), null);
egal(MEP.rangerForme('5', ['fraction', 'decimal']).forme, 'decimal');
[['−3/5', '−0,6'], ['3/(−5)', '−0,6'], ['−(3/5)', '−0,6'], ['1/3', null], ['7/1', '7'], ['1/8', '0,125'], ['0/−4', '0'], ['5/0', null], ['1/1048576', '0,00000095367431640625'], ['1/9999999', null], ['−3/(−4)', '0,75']].forEach(([f, d]) => egal(MEP.fractionEnDecimal(f), d, f));

/* ---------- Listes ---------- */
egal(MEP.elementsListe('2 ; 3 ; 7'), ['2', '3', '7']);
egal(MEP.elementsListe('3|5 ; …|2'), [['3', '5'], ['', '2']]);
egal(MEP.elementsListe(''), []);
[['', 'vide'], ['… ; 3', 'incomplet'], ['3 ; 2 ; 7', 'juste'], ['2 ; 3', 'manque'], ['2 ; 3 ; 7 ; 5', 'trop'], ['2 ; 3 ; 3', 'double'], ['2 ; 3 ; 5', 'faux'], ['2 ; 03 ; 7', 'zeros']]
  .forEach(([r, c]) => egal(MEP.comparerLignes(r, ['2', '3', '7']), c, r));
egal(MEP.comparerLignes('3 ; 2 ; 7', ['2', '3', '7'], { ordre: true }), 'faux');
egal(MEP.comparerLignes('5 ; 5 ; 5', ['5', '5', '5']), 'juste');
egal(MEP.comparerLignes('4 ; 4 ; 4', ['5', '5', '5']), 'faux');
[['5|3 ; 1|15', 'juste'], ['5|3 ; 3|5', 'double'], ['5|3', 'manque'], ['5|3 ; 1|…', 'incomplet']].forEach(([r, c]) => egal(MEP.comparerLignes(r, [['1', '15'], ['3', '5']], { commute: true }), c, r));
egal(MEP.comparerLignes('5|3 ; 1|15', [['1', '15'], ['3', '5']]), 'faux');

/* ---------- Mots ---------- */
[['médiane', 'juste'], ['Médianes', 'juste'], [' MÉDIANE ', 'juste'], ['mediane', 'accent'], ['mèdiane', 'accent'], ['', 'vide'], ['médiatrice', 'faux'], ['m', 'faux']].forEach(([r, c]) => egal(MEP.comparerMot(r, ['médiane', 'médianes']), c, r));
egal(MEP.comparerMot("l'angle  droit", 'l’angle droit'), 'juste');
egal(MEP.comparerMot('coeur', 'cœur'), 'juste');
egal(MEP.comparerMot('médiane'.normalize('NFD'), 'médiane'), 'juste');
egal(MEP.comparerMot('θ', 'π'), 'faux');

/* ---------- Durées ---------- */
[['2 h 05 min', 7500, 'juste'], ['2 h 5 min', 7500, 'juste'], ['02 h 05 min', 7500, 'juste'], ['125 min', 7500, 'juste'], ['1 h 65 min', 7500, 'soixante'], ['1 h 60 min', 7500, 'faux'], ['2 h … min', 7500, 'incomplet'],
  ['', 7500, 'vide'], ['2,5 h', 9000, 'juste'], ['2,1 h', 7560, 'juste'], ['2,05 h', 7500, 'faux'], ['2 h', 7200, 'juste'], ['2 h 00 min', 7200, 'juste'], ['2, h', 7200, 'ecriture'], ['002 h', 7200, 'ecriture'],
  ['5 min 2 h', 7500, 'ecriture'], ['deux heures', 7200, 'ecriture'], ['1 min 90 s', 150, 'soixante'], ['90 s', 90, 'juste'], ['1 j 2 h', 93600, 'juste'], ['1 j 26 h', 180000, 'soixante'], ['26 h', 93600, 'juste']]
  .forEach(([r, s, c]) => egal(MEP.comparerDuree(r, s), c, r + ' / ' + s));
[['24 h 00 min', 0, 'juste'], ['0 h 00 min', 86400, 'juste'], ['1 h 10 min', 86400 + 4200, 'juste'], ['25 h 10 min', 4200, 'faux']].forEach(([r, s, c]) => egal(MEP.comparerDuree(r, s, { heure: true }), c, r));
egal([MEP.ecrireDuree(7500), MEP.ecrireDuree(7200), MEP.ecrireDuree(7200, ['h', 'min']), MEP.ecrireDuree(300, ['min']), MEP.ecrireDuree(3605), MEP.ecrireDuree(0), MEP.ecrireDuree(300, ['h', 'min'])], ['2 h 05 min', '2 h', '2 h 00 min', '5 min', '1 h 05 s', '0 s', '0 h 05 min']);

/* ---------- Champs qui dépendent d'un choix ---------- */
const s = { champ: 'nb', valeurs: { zero: [], un: ['x1'], deux: 'x = {x1} ou x = {x2}', autre: c => ['a', c('x2')] } };
egal(['zero', 'un', 'deux', 'autre', 'inconnu', ''].map(v => MEP.champsSelon(s, v)), [[], ['x1'], ['x1', 'x2'], ['x2'], [], []]);
egal([{ nb: '' }, { nb: 'zero' }, { nb: 'deux', x1: '', x2: '' }, { nb: 'deux', x1: '3', x2: '' }, { nb: 'deux', x1: '3', x2: '4' }].map(r => MEP.etatSelon(s, r)), ['vide', '', 'vide', 'incomplet', '']);

const cases = { champ: 'c', valeurs: { 'a b': ['x'], a: [] } }; // cases à cocher
egal([{ c: [], x: '' }, { c: ['a', 'b'], x: '' }, { c: ['a', 'b'], x: '1' }, { c: ['a'], x: '' }].map(r => MEP.etatSelon(cases, r)), ['vide', 'vide', '', '']);

/* ---------- Remarque gratuite un nombre limité de fois ---------- */
const simple = { id: 'x', questions: 2, essais: 2, tirer: n => ({ n }), verifier: (q, r) => r || 'vide', solution: () => 'juste', gratuites: { non_simplifie: 2 }, remarques: { non_simplifie: (q, r, reste) => reste ? 'Simplifie !' : 'Dernière chance !' }, messages: { non_simplifie: 'Pas simplifiée !' } };
let p = MEP.creerPartie(simple, MEP.creerAlea(1));
p.suivante();
egal(['', 'non_simplifie', 'non_simplifie', 'non_simplifie', 'juste'].map(r => { const v = p.valider(r); return [v.type, v.texte.split(' ').slice(0, 2).join(' ')]; }),
  [['remarque', 'Il faut'], ['remarque', 'Simplifie !'], ['remarque', 'Dernière chance'], ['essai', 'Pas simplifiée'], ['juste', 'Bien !']]);
p.suivante();
egal(p.valider('non_simplifie').type, 'remarque', 'le compte repart à la question suivante');

/* ---------- Temps ---------- */
const t = (nom, plus) => Object.assign({ consigne: nom, verifier: (q, r) => r === undefined || r === '' ? 'vide' : /^ok/.test(r) ? 'juste' : r, solution: 'ok ' + nom, explication: '' }, plus);
const jouer = (exo, reponses) => {
  const p = MEP.creerPartie(Object.assign({ id: 'x', questions: 1, tirer: () => ({}) }, exo), MEP.creerAlea(1));
  p.suivante();
  return { p, types: reponses.map(r => (p.valider(r) || { type: null }).type) };
};
let j = jouer({ temps: () => [t('a'), t('b')] }, ['', 'ok', 'ok', 'ok']);
egal([j.types, j.p.score, j.p.close], [['remarque', 'etape', 'juste', null], 1, true]);
j = jouer({ essais: 2, temps: () => [t('a'), t('b', { essais: 1 })] }, ['non', 'ok', 'ok']);
egal([j.types, j.p.score, j.p.premieresErreurs], [['essai', 'etape', 'juste'], 1, 1], 'erreur corrigée : le point est gagné');
j = jouer({ temps: () => [t('a'), t('b')] }, ['non', 'ok']);
egal([j.types, j.p.score, j.p.reponses], [['etape-ratee', 'juste'], 0, ['ok a', 'ok']], 'un temps raté : la bonne réponse sert à la suite, pas de point');
j = jouer({ note: 'dernier', temps: () => [t('a'), t('b')] }, ['non', 'ok']);
egal(j.p.score, 1, 'seul le dernier temps compte');
j = jouer({ echec: 'clore', temps: () => [t('a'), t('b'), t('c')] }, ['non']);
egal([j.types, j.p.close, j.p.score], [['faux'], true, 0]);
j = jouer({ echec: 'clore', temps: () => [t('a'), t('b', { observer: true }), t('c')] }, ['non']);
egal(j.p.reponses, ['ok a', undefined, 'ok c'], 'rien pour un temps à observer, même quand la question est close');
j = jouer({ temps: () => [t('a', { echec: 'clore' }), t('b')] }, ['ok', 'non']);
egal([j.types, j.p.close], [['etape', 'faux'], true]);
j = jouer({ pointParTemps: true, temps: () => [t('a'), t('b', { si: (q, r) => r[0] === 'ok1' }), t('c', { observer: true }), t('d')] }, ['ok2', undefined, 'non']);
egal([j.types, j.p.score, j.p.points, j.p.reponses[1]], [['etape', 'etape', 'faux'], 1, 2, undefined], 'temps sauté, temps à observer, un point par temps');
j = jouer({ temps: () => [t('a'), t('b', { essais: (q, r, etat) => etat.echecs ? 1 : 2 })] }, ['non', 'non']);
egal(j.types, ['etape-ratee', 'faux'], 'essais selon le temps précédent');
j = jouer({ gratuites: { proche: 1 }, remarques: { proche: 'Presque' }, messages: { proche: (q, r, reponses) => 'Proche ' + reponses[0] }, temps: () => [t('a'), t('b')] }, ['ok1', 'proche']);
egal(j.p.valider('proche').texte, 'Proche ok1 Regarde bien la correction.');
/* ---------- toujoursExpliquer : la question et la réponse ; un texte remplace « Bravo ! » ---------- */
const simplifiable = { essais: 2, messages: {}, remarques: {}, solution: () => '1/2', verifier: (q, r) => (/^(1\/2|2\/4)$/.test(r) ? 'juste' : 'faux'), toujoursExpliquer: (q, r) => r !== '1/2' && 'Bien, mais…' };
egal([jouer(simplifiable, []).p.valider('2/4').texte, jouer(simplifiable, []).p.valider('1/2').texte, jouer(simplifiable, ['1']).p.valider('1/2').texte], ['Bien, mais…', 'Bravo !', 'Bien ! Tu as corrigé ton erreur !']);
/* ---------- Temps non noté, mais à réussir ---------- */
j = jouer({ pointParTemps: true, remarques: { non: 'Encore !' }, temps: () => [t('a', { observer: true, reussir: true }), t('b')] }, ['', 'non']);
egal([j.types, j.p.refus, j.p.points, j.p.premieresErreurs], [['remarque', 'remarque'], 2, 0, 0], 'refusé sans rien coûter');
egal([j.p.valider('ok').type, j.p.valider('ok').type, j.p.score, j.p.points], ['etape', 'juste', 1, 1], 'réussi : la suite vient, sans point en plus');
/* ---------- essais : nombre, ou fonction de la question et de la réponse ---------- */
const selon = (essais, r) => { const p = MEP.creerPartie({ id: 'x', questions: 3, essais, tirer: n => ({ n }), verifier: (q, r) => r === 'oui' ? 'juste' : 'faux' }, MEP.creerAlea(1)); return [1, 2, 3].map(() => { p.suivante(); let n = 0; while (!p.close) { p.valider(r); n++; } return n; }); };
egal([selon(undefined, 'a'), selon(2, 'a'), selon(q => q.n === 2 ? 1 : 2, 'a'), selon((q, r) => r === 'genre' ? 1 : 3, 'genre'), selon((q, r) => r === 'genre' ? 1 : 3, 'a')], [[1, 1, 1], [2, 2, 2], [2, 1, 2], [1, 1, 1], [3, 3, 3]], 'essais');
j = jouer({ essais: () => 2, temps: () => [t('a'), t('b', { essais: 1 })] }, ['non', 'non', 'non']);
egal(j.types, ['essai', 'etape-ratee', 'faux'], 'essais fonction, valeur par défaut des temps');
console.log('Déroulement : OK');
