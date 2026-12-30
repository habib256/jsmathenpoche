/*
 * 3N2s1ex5.js — « Équations de type ax + b = 0 »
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
    id: '3N2s1ex5',
    titre: 'Équations de type ax + b = 0',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'nombres-reels', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    remarques: {
      vide: 'Il faut compléter les cases !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes se suivent : il manque des parenthèses !', zeros: 'Supprime les zéros inutiles !',
      calculer: 'Effectue le calcul : un seul nombre est attendu dans chaque case !', entier: 'La solution peut s’écrire sous la forme d’un nombre entier !', non_simplifie: 'Simplifie ta fraction !', moins_un: 'Simplifie ta fraction par −1 !', denominateur: 'Modifie ta fraction afin d’obtenir un dénominateur positif !'
    },
    messages: {
      faux: 'Faux !', nul: 'Tu ne peux pas diviser par 0 !', ligne: 'La première ligne est fausse !', quotient: 'Le quotient est faux !', solution: 'La solution est fausse !', signe: 'Attention au signe de la solution !',
      arrondi: 'Cette solution n’a pas d’écriture décimale exacte : donne-la sous forme de fraction !'
    },
    // Équation a × lettre + b = 0. Solution entière à la question 1, décimale aux questions 2 et 3, sans écriture décimale ensuite.
    tirer: function (numero, alea) {
      const M = MEP.lignesLitterales, x = 'xxayx'[numero - 1];
      let a, b;
      if (numero === 1) { a = alea.entier(2, 9); b = -a * alea.entier(2, 5); }
      else {
        do { a = alea.entier(2, 9); b = alea.entier(1, 10); } while (numero < 4 ? b % a === 0 || 100 * b % a !== 0 : 10000 * b % a === 0);
        if (numero === 3 || numero === 5) a = -a;
        if (numero === 4) b = -b;
      }
      const t = [[a, x], [b, '']];
      return { numero: numero, lettres: [x], a: a, b: b, gauche: M.S(numero === 5 ? t.reverse() : t), ax: M.mono([a, x]) };
    },
    quotient: function (q) { return MEP.quotient(q.a < 0 ? q.b : -q.b, Math.abs(q.a)); },
    ecrit: function (q) { return MEP.developper(MEP.lignesLitterales.mono([q.a < 0 ? q.b : -q.b, '']) + '/' + Math.abs(q.a), { fractions: true }); },
    codes: function (q, r) { // { champ: code }
      const c = {}, nombre = function (v) { const lu = MEP.lireFormule(v), p = MEP.polynome(v); return lu.code || (!p || p.lettres().length ? 'ecriture' : /^\(?−?\d+(,\d+)?\)?$/.test(v) ? '' : 'calculer'); }, egale = function (a, b) { return MEP.polynome(a).egale(b); };
      const m = MEP.lignesLitterales.mono;
      c.n1 = nombre(r.n1) || (egale(r.n1, m([-q.b, ''])) ? 'juste' : 'ligne');
      const n = nombre(r.num), d = nombre(r.den);
      c.num = n || 'juste'; c.den = d || (egale(r.den, '0') ? 'nul' : 'juste');
      if (c.num === 'juste' && c.den === 'juste' && !egale('(' + r.num + ')×(' + m([q.a, '']) + ')', '(' + m([-q.b, '']) + ')×(' + r.den + ')')) c.num = c.den = 'quotient';
      const v = r.sol.replace(/^\(([^()]*)\)$/, '$1').replace(/^\((−?\d+)\)\//, '$1/').replace(/\/\((\d+)\)$/, '/$1'), s = MEP.lireFormule(r.sol).code || MEP.comparerFractions(v, exo.quotient(q));
      c.sol = s === 'denominateur_nul' ? 'nul' : s === 'incomplet' || s === 'vide' ? 'ecriture' : /^(faux|inverse|signe)$/.test(s) ? (q.numero > 3 && /,/.test(v) && !/\//.test(v) ? 'arrondi' : s === 'signe' ? 'signe' : 'solution') : s;
      return c;
    },
    verifier: function (q, r) {
      const noms = ['n1', 'num', 'den', 'sol'], vides = noms.filter(function (n) { return !(r[n] || '').trim(); });
      if (vides.length) return vides.length === 4 ? 'vide' : 'incomplet';
      const c = exo.codes(q, r), l = noms.map(function (n) { return c[n]; }).filter(function (k) { return k !== 'juste'; });
      return l.filter(function (k) { return exo.remarques[k]; })[0] || l[0] || 'juste';
    },
    fautes: function (q, r) { const c = exo.codes(q, Object.assign({ n1: '', num: '', den: '', sol: '' }, r)); return Object.keys(c).filter(function (n) { return c[n] !== 'juste'; }); },
    solution: function (q) { const m = MEP.lignesLitterales.mono; return { n1: m([-q.b, '']), num: m([-q.b, '']), den: m([q.a, '']), sol: q.numero < 4 ? String(-q.b / q.a).replace('.', ',').replace('-', '−') : exo.ecrit(q) }; },
    autresJustes: function (q) { const s = exo.solution(q), m = MEP.lignesLitterales.mono; return [Object.assign({}, s, { num: m([-2 * q.b, '']), den: m([2 * q.a, '']) })].concat(q.numero > 1 ? [Object.assign({}, s, { sol: '(' + exo.ecrit(q).replace('/', ')/(') + ')' })] : [], q.numero === 2 || q.numero === 3 ? [Object.assign({}, s, { sol: exo.ecrit(q) })] : []); },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, e = exo.ecrit(q).replace('−', '').split('/').map(Number), g = -q.b / q.a < 0 ? '−' : '', d = e[1] || 1, faux = q.numero > 3 ? [[a({ sol: g + '0,37' }), 'arrondi']] : [];
      return faux.concat([[a({ n1: '137' }), 'ligne'], [a({ num: '137' }), 'quotient'], [a({ den: '0' }), 'nul'], [a({ sol: '137' }), 'solution'], [a({ sol: '' }), 'incomplet'], [a({ n1: '3+' }), 'ecriture'], [a({ n1: s.n1 + '+0' }), 'calculer'],
        [a({ sol: g + 2 * e[0] + '/' + 2 * d }), d === 1 ? 'entier' : 'non_simplifie'], [a({ sol: '3/0' }), 'nul'], [a({ sol: (g ? '' : '−') + e[0] + (d > 1 ? '/' + d : '') }), 'signe']]);
    },
    consigne: function (q, champ) {
      const I = MEP.identites3N2, x = q.lettres[0];
      return [I.p('Résous l’équation suivante :'), MEP.lignesFormules([[null, q.gauche + ' = 0'], [null, q.ax + ' = {n1}'], [null, x + ' = ({num})/({den})']], champ), MEP.html('p', {}, ['La solution est : ', champ('sol')]), I.p('Donne la solution sous sa forme la plus simple : un nombre entier, un nombre décimal ou une fraction.')];
    },
    saisie: function (q) { return { type: 'expressions', lettres: [], avec: ['/', ','], sans: ['²', '×', '+', '(', ')'], champs: { n1: { etiquette: 'Deuxième membre', max: 6 }, num: { etiquette: 'Numérateur', max: 6 }, den: { etiquette: 'Dénominateur', max: 6 }, sol: { etiquette: 'Solution', max: 12 } } }; },
    explication: function (q) {
      const I = MEP.identites3N2, s = exo.solution(q), x = q.lettres[0], e = exo.ecrit(q), sol = q.numero === 1 || q.numero > 3 ? s.sol : e + ' = ' + s.sol, change = q.b < 0 ? 'On ajoute $' + -q.b + '$ aux deux membres' : 'On soustrait $' + q.b + '$ aux deux membres';
      return [I.p(change + ', puis on les divise par $' + s.den + '$ :'), MEP.lignesFormules([[null, q.gauche + ' = 0'], [null, q.ax + ' = ' + s.n1], [null, x + ' = (' + s.num + ')/(' + s.den + ')'], [null, x + ' = ' + sol]]), I.p('La solution est $' + s.sol + '$.')];
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On isole le terme qui contient la lettre, puis on divise les deux membres par le nombre qui la multiplie.', [[null, '12n+15 = 0'], [null, '12n = −15', 'on soustrait 15 aux deux membres'], [null, 'n = (−15)/(12)', 'on divise les deux membres par 12'], [null, 'n = −5/4 = −1,25']],
        'Simplifie la fraction autant que possible. Si la division ne tombe pas juste, garde la fraction : une valeur arrondie n’est pas la solution.', 'Si le nombre qui multiplie la lettre est négatif, on divise par ce nombre négatif : $−3n=−36$ donne $n=(−36)/(−3)=12$.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
