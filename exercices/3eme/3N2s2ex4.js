/*
 * 3N2s2ex4.js — « Connaître les identités »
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
    id: '3N2s2ex4',
    titre: 'Connaître les identités',
    questions: 10,
    essais: 2,
    modules: ['etiquettes', 'expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    remarques: { vide: function (q) { return q.rang < 5 ? 'Tu dois placer les 3 étiquettes !' : 'Il faut saisir une réponse !'; }, incomplet: 'Tu dois placer les 3 étiquettes !', ecriture: 'Écriture incorrecte !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes se suivent : il manque des parenthèses !', un: 'C’est juste, mais on n’écrit pas le facteur 1 devant une lettre !', zero: 'Supprime le terme égal à 0 : il est inutile !' },
    messages: {
      faux: function (q, r) { const n = q.rang < 5 ? exo.fautes(q, r).length : 0; return !n ? 'Faux !' : n === 1 ? 'Une erreur !' : n === 2 ? 'Deux erreurs !' : 'Trois erreurs !'; },
      double: 'Tu as oublié le double produit !', somme: 'Tu as développé le carré d’une somme ou d’une différence !', encore: 'Ton expression est encore factorisée !', reduire: 'Il faut réduire l’expression !',
      identite: 'Relis bien tes identités remarquables !', piege: 'Attention : le carré d’une différence a un double produit !', recopie: 'Tu as réécrit l’expression développée !', factoriser: 'Il faut factoriser l’expression !'
    },
    // Ordre des trois identités ('+', '−', 'c') aux questions 5 à 7, puis 8 à 10.
    preparer: function (alea) { return alea.melange(['+', '−', 'c']).concat(alea.melange(['+', '−', 'c'])); },
    ecritures: function (u, v) { // [factorisée, développée]
      return { '+': ['(' + u + '+' + v + ')²', u + '²+2' + u + v + '+' + v + '²'], '−': ['(' + u + '−' + v + ')²', u + '²−2' + u + v + '+' + v + '²'], c: ['(' + u + '+' + v + ')(' + u + '−' + v + ')', u + '²−' + v + '²'] };
    },
    tirer: function (numero, alea, partie) {
      const T = ['+', '−', 'c'], q = { rang: numero };
      if (numero < 5) {
        const e = numero < 3 ? { '+': ['(□ + ○)²', '□² + 2 × □ × ○ + ○²'], '−': ['(□ − ○)²', '□² − 2 × □ × ○ + ○²'], c: ['(□ + ○) × (□ − ○)', '□² − ○²'] } : exo.ecritures(numero === 3 ? 'a' : 'x', numero === 3 ? 'b' : 'y');
        if (numero === 3) e['+'][1] = 'a²+b²+2ab';
        if (numero === 4) e['+'][1] = 'x²+y²+2xy';
        if (numero > 2) e.c[0] = numero === 3 ? '(a+b)(a−b)' : '(x+y)(x−y)';
        return Object.assign(q, { ecritures: e, donne: numero % 2 ? 0 : 1, rangs: alea.melange(T), jetons: alea.melange(T) });
      }
      const type = partie.serie[numero - 5], l = { '+': ['a', 'b'], '−': ['x', 'y'], c: ['c', 'd'] }[type], e = exo.ecritures(l[0], l[1])[type], u = l[0], v = l[1], dev = numero < 8;
      q.lettres = l; q.donne = dev ? (type === 'c' ? '(c−d)(c+d)' : e[0]) : e[1]; q.attendue = dev ? e[1] : e[0]; q.type = type;
      const plus = u + '²+2' + u + v + '+' + v + '²', moins = u + '²−2' + u + v + '+' + v + '²', diff = u + '²−' + v + '²', somme = u + '²+' + v + '²';
      q.pieges = dev ? (type === 'c' ? [['somme', plus], ['somme', moins]] : [['double', somme], ['double', diff]]) : type === 'c' ? [['piege', moins], ['identite', plus]] : [['identite', diff], ['identite', type === '+' ? moins : plus]];
      return q;
    },
    controle: function (q) { return { controles: [{ n: 'r', genre: q.rang < 8 ? 'reduite' : 'factorisee', attendue: q.attendue, pieges: q.pieges, codes: q.rang < 8 ? { non_developpee: 'encore', non_reduite: 'reduire' } : { non_factorisee: 'factoriser', non_reduite: 'factoriser' } }] }; },
    fautes: function (q, r) { return q.rang > 4 ? ['reponse'] : q.rangs.map(function (t, i) { return r['p' + (i + 1)] === t ? '' : 'p' + (i + 1); }).filter(Boolean); },
    verifier: function (q, r) {
      if (q.rang > 4) return MEP.identites3N2.verifier(exo.controle(q), { r: r || '' });
      const n = ['p1', 'p2', 'p3'].filter(function (p) { return r[p]; }).length;
      return !n ? 'vide' : n < 3 ? 'incomplet' : exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    solution: function (q) { return q.rang > 4 ? q.attendue : { p1: q.rangs[0], p2: q.rangs[1], p3: q.rangs[2] }; },
    autresJustes: function (q) {
      if (q.rang < 5) return [];
      const u = q.lettres[0], v = q.lettres[1];
      if (q.rang < 8) return q.type === 'c' ? ['−' + v + '²+' + u + '²'] : [u + '²+' + v + '²' + q.type + '2' + v + u];
      return q.type === '+' ? ['(' + v + '+' + u + ')²', '(' + u + '+' + v + ')(' + u + '+' + v + ')'] : q.type === '−' ? ['(' + v + '−' + u + ')²', '(' + u + '−' + v + ')×(' + u + '−' + v + ')'] : ['(c−d)(c+d)', '(d+c)×(c−d)'];
    },
    exemples: function (q) {
      if (q.rang < 5) return [[{ p1: q.rangs[1], p2: q.rangs[0], p3: q.rangs[2] }, 'faux'], [{ p1: q.rangs[1], p2: q.rangs[2], p3: q.rangs[0] }, 'faux'], [{ p1: q.rangs[0], p2: '', p3: q.rangs[2] }, 'incomplet']];
      const u = q.lettres[0], v = q.lettres[1], l = [[q.attendue + '+', 'ecriture'], [q.attendue + ')', 'parenthese'], [u + '+' + v, 'faux']];
      if (q.rang < 8) return l.concat(q.pieges.map(function (p) { return [p[1], p[0]]; }), [[q.donne, 'encore'], [q.attendue + '+' + u + '−' + u, 'reduire'], ['0' + u + '+' + q.attendue, 'zero'], ['1' + q.attendue, 'un']]);
      return l.concat([[q.donne, 'recopie'], [q.donne + '+' + u + '−' + u, 'factoriser']], q.type === 'c' ? [['(c−d)²', 'piege'], ['(c+d)²', 'identite']] : [['(' + u + '+' + v + ')(' + u + '−' + v + ')', 'identite']]);
    },
    // □ et ○ sont dessinés : ces caractères manquent dans certaines polices.
    dessines: function (t) {
      return t.split(/([□○])/).filter(Boolean).map(function (m) { return m === '□' || m === '○' ? MEP.html('span', { style: 'display:inline-block;box-sizing:border-box;width:.72em;height:.72em;border:2px solid;vertical-align:-.04em' + (m === '○' ? ';border-radius:50%' : '') }) : m; });
    },
    symboles: function (q, t) { return q.rang < 3 ? MEP.html('span', { 'class': 'phrase', role: 'img', style: 'white-space:nowrap;font-size:1.25em', 'aria-label': t.replace(/□/g, 'carré').replace(/○/g, 'rond').replace(/²/g, ' au carré').replace(/−/g, 'moins') }, exo.dessines(t)) : MEP.formule(t); },
    consigne: function (q, champ) {
      const I = MEP.identites3N2, h = MEP.html;
      if (q.rang > 4) return [I.p('Donne l’expression ' + (q.rang < 8 ? 'développée et réduite' : 'factorisée') + ' de $' + q.donne + '$.'), I.p(I.quelconque(q.lettres)), MEP.lignesFormules([[null, q.donne + ' = {reponse}']], champ)];
      return [I.p('Place chaque étiquette pour que les trois égalités soient toujours vraies.'), q.rang < 3 ? h('p', { 'aria-label': 'Les symboles carré et rond désignent deux nombres quelconques.' }, exo.dessines('Les symboles □ et ○ désignent deux nombres quelconques.')) : I.p(I.quelconque(q.rang === 3 ? ['a', 'b'] : ['x', 'y']))]
        .concat(q.rangs.map(function (t, i) { return h('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;margin:8px 0' }, [h('span', { style: 'min-width:190px;margin-right:8px' }, [exo.symboles(q, q.ecritures[t][q.donne]), ' = ']), champ('p' + (i + 1))]); }));
    },
    saisie: function (q) {
      if (q.rang > 4) return { type: 'expressions', lettres: q.lettres, max: 24 };
      return { type: 'etiquettes', cibles: { p1: { etiquette: 'Première égalité' }, p2: { etiquette: 'Deuxième égalité' }, p3: { etiquette: 'Troisième égalité' } }, etiquettes: q.jetons.map(function (t) { return [t, exo.symboles(q, q.ecritures[t][1 - q.donne])]; }) };
    },
    explication: function (q) {
      const I = MEP.identites3N2, u = q.lettres && q.lettres[0], v = q.lettres && q.lettres[1];
      if (q.rang < 5) return I.p('Le carré d’une somme et le carré d’une différence ont un double produit. Le produit d’une somme par la différence est égal à la différence des carrés.');
      const nom = q.type === '+' ? 'le carré d’une somme' : q.type === '−' ? 'le carré d’une différence' : 'le produit d’une somme par une différence';
      return [I.p('On reconnaît ' + (q.rang < 8 ? nom : 'le développement du' + nom.slice(2)) + ' :'), MEP.lignesFormules([[null, q.donne + ' = ' + q.attendue]])].concat(q.rang < 8 && q.type !== 'c' ? I.p('Le double produit est $2×' + u + '×' + v + '=2' + u + v + '$.') : []);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Pour tous nombres $m$ et $n$ :', [[null, '(m+n)² = m²+2mn+n²'], [null, '(m−n)² = m²−2mn+n²'], [null, '(m+n)(m−n) = m²−n²']], 'Lues de gauche à droite, ces égalités servent à développer ; lues de droite à gauche, elles servent à factoriser.', 'En cas de doute, essaie avec des nombres : avec $m=5$ et $n=3$, $(5+3)²=64$, alors que $5²+3²=34$.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
