/*
 * 6N2divisibilite.js — critères de divisibilité par 2, 3, 5 et 9
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const texte = function (n) { return MEP.nb(n).texte(); };
  const chiffres = function (n) { return String(n).split('').map(Number); };
  const somme = function (n) { return chiffres(n).reduce(function (s, c) { return s + c; }, 0); };
  const COMBIEN = ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !'];
  const tous = function (liste) { return function (n) { return chiffres(n).every(function (c) { return liste.indexOf(c) >= 0; }); }; };

  // Pour chaque diviseur : critere (la première proposition est la bonne) ; oui et non : raisons (la première est la bonne).
  // suffit : la dernière raison, fausse en général, suffit pour certains nombres ; elle n'est alors pas proposée.
  const CRITERES = {
    2: {
      critere: ['le nombre se termine par 0, 2, 4, 6 ou 8', 'la somme de ses chiffres soit divisible par 2', 'le chiffre des unités soit 2', 'tous les chiffres du nombre soient pairs'],
      oui: ['car le chiffre des unités est pair', 'car la somme de ses chiffres est divisible par 2', 'car le nombre est impair', 'car tous les chiffres du nombre sont pairs'],
      non: ['car le chiffre des unités est impair', 'car la somme de ses chiffres n’est pas divisible par 2', 'car le nombre est pair', 'car tous les chiffres du nombre sont impairs'],
      suffit: { oui: tous([0, 2, 4, 6, 8]), non: tous([1, 3, 5, 7, 9]) }
    },
    5: {
      critere: ['le nombre se termine par 0 ou 5', 'la somme de ses chiffres soit divisible par 5', 'le chiffre des unités soit 5', 'le chiffre des unités soit 0'],
      oui: ['car le chiffre des unités est 0 ou 5', 'car la somme de ses chiffres est divisible par 5', 'car le nombre commence par 0 ou 5', 'car tous les chiffres du nombre sont égaux à 0 ou 5'],
      non: ['car le chiffre des unités est différent de 0 et de 5', 'car la somme de ses chiffres n’est pas divisible par 5', 'car le nombre ne commence pas par 0 ou 5', 'car aucun chiffre n’est égal à 0 ou 5'],
      suffit: { oui: tous([0, 5]), non: tous([1, 2, 3, 4, 6, 7, 8, 9]) }
    },
    3: {
      critere: ['la somme de ses chiffres soit divisible par 3', 'le nombre se termine par 0, 3, 6 ou 9', 'le chiffre des unités soit 3', 'la somme de ses chiffres soit égale à 3'],
      oui: ['car la somme de ses chiffres est divisible par 3', 'car le nombre se termine par 0, 3, 6 ou 9', 'car le chiffre des unités est égal à 3', 'car la somme de ses chiffres est égale à 3'],
      non: ['car la somme de ses chiffres n’est pas divisible par 3', 'car le nombre ne se termine pas par 0, 3, 6 ou 9', 'car le chiffre des unités n’est pas égal à 3', 'car la somme de ses chiffres n’est pas égale à 3'],
      suffit: { oui: function (n) { return somme(n) === 3; }, non: function () { return false; } }
    },
    9: {
      critere: ['la somme de ses chiffres soit divisible par 9', 'le nombre se termine par 0 ou 9', 'le chiffre des unités soit 9', 'la somme de ses chiffres soit égale à 9'],
      oui: ['car la somme de ses chiffres est divisible par 9', 'car le nombre se termine par 0 ou 9', 'car le chiffre des unités est égal à 9', 'car la somme de ses chiffres est égale à 9'],
      non: ['car la somme de ses chiffres n’est pas divisible par 9', 'car le nombre ne se termine pas par 0 ou 9', 'car le chiffre des unités n’est pas égal à 9', 'car la somme de ses chiffres n’est pas égale à 9'],
      suffit: { oui: function (n) { return somme(n) === 9; }, non: function () { return false; } }
    }
  };

  const D = MEP.divisibilite = {
    divise: function (q, n) { return n % q.d === 0; },
    // Cinq nombres différents, de 10 à 1 000 000 : les premiers sont divisibles par d, les autres non.
    cinq: function (d, combien, alea) {
      const l = [];
      while (l.length < 5) {
        const p = Math.round(Math.pow(10, alea.entier(200, 600) / 100)); // ordre de grandeur, puis tout en entiers
        const n = d * alea.entier(Math.ceil(p / (10 * d)), Math.floor(p / d)) + (l.length < combien ? 0 : alea.entier(1, d - 1));
        if (l.indexOf(n) < 0) l.push(n);
      }
      return alea.melange(l);
    },
    // Question 1 : le critère ; 2 et 3 : oui ou non, et pourquoi ; 4 et 5 : oui ou non ; 6 à 8 : tous les cocher ; 9 et 10 : l'intrus.
    tirer: function (d, numero, alea) {
      if (numero === 1) return { genre: 'critere', d: d, ordre: alea.melange([0, 1, 2, 3]) };
      if (numero > 8) return { genre: 'intrus', d: d, nombres: D.cinq(d, 4, alea) };
      if (numero > 5) return { genre: 'tous', d: d, nombres: D.cinq(d, alea.entier(1, 4), alea) };
      const max = Math.pow(10, numero < 4 ? numero + 1 : numero), min = max / 10;
      // Par 2, le nombre est tiré sans condition ; sinon il est divisible une fois sur deux.
      const n = d === 2 ? alea.entier(min, max) : d * alea.entier(Math.ceil(min / d), Math.floor(max / d)) + (alea.entier(0, 1) ? alea.entier(1, d - 1) : 0);
      if (numero > 3) return { genre: 'ouinon', d: d, n: n };
      const c = CRITERES[d], bon = n % d === 0 ? 'oui' : 'non';
      const autre = function (sens) { return alea.un(sens === bon && c.suffit[sens](n) ? [1, 2] : [1, 2, 3]); };
      const ordre = alea.melange([0, 1]), fausse = { oui: autre('oui'), non: autre('non') };
      return { genre: 'justifie', d: d, n: n, raisons: ['oui', 'non'].reduce(function (l, s) { return l.concat(ordre.map(function (i) { return s + (i ? fausse[s] : 0); })); }, []) };
    },
    choix: function (q) {
      const c = CRITERES[q.d];
      if (q.genre === 'critere') return q.ordre.map(function (i) { return [String(i), c.critere[i]]; });
      if (q.genre === 'justifie') return q.raisons.map(function (r) { const s = r.slice(0, 3); return [r, s.toUpperCase() + ', ' + c[s][Number(r[3])]]; });
      if (q.genre === 'ouinon') return [['oui', 'OUI'], ['non', 'NON']];
      return q.nombres.map(function (n) { return [String(n), texte(n)]; });
    },
    saisie: function (q) {
      const s = { type: q.genre === 'tous' ? 'cases' : 'choix', choix: D.choix(q) };
      if (q.genre === 'ouinon') s.colonnes = 2;
      return s;
    },
    solution: function (q) {
      if (q.genre === 'critere') return '0';
      if (q.genre === 'ouinon') return D.divise(q, q.n) ? 'oui' : 'non';
      if (q.genre === 'justifie') return (D.divise(q, q.n) ? 'oui' : 'non') + '0';
      const bons = q.nombres.filter(function (n) { return D.divise(q, n) === (q.genre === 'tous'); }).map(String);
      return q.genre === 'tous' ? bons : bons[0];
    },
    erreurs: function (q, reponse) { // nombres cochés à tort ou oubliés
      const s = D.solution(q);
      return q.nombres.map(String).filter(function (n) { return (s.indexOf(n) >= 0) !== (reponse.indexOf(n) >= 0); }).length;
    },
    verifier: function (q, reponse) {
      if (!reponse || !reponse.length) return 'vide';
      if (q.genre === 'tous') return D.erreurs(q, reponse) ? 'compte' : 'juste';
      const s = D.solution(q);
      if (reponse === s) return 'juste';
      return q.genre === 'justifie' && reponse.slice(0, 3) === s.slice(0, 3) ? 'justification' : 'faux';
    },
    vide: function (q) {
      return { critere: 'Il faut choisir une réponse !', justifie: 'Il faut choisir OUI ou NON, avec une justification !', ouinon: 'Il faut choisir entre OUI et NON !',
        tous: 'Il faut cocher au moins un nombre !', intrus: 'Il faut cocher le nombre qui n’est pas divisible par ' + q.d + ' !' }[q.genre];
    },
    compte: function (q, reponse) { return COMBIEN[D.erreurs(q, reponse)]; },
    exemples: function (q) {
      if (q.genre === 'justifie') return q.raisons.map(function (r) { const s = D.solution(q); return [r, r === s ? 'juste' : r.slice(0, 3) === s.slice(0, 3) ? 'justification' : 'faux']; });
      return q.genre === 'tous' ? [[q.nombres.map(String), 'compte']] : [];
    },
    consigne: function (q) {
      const h = MEP.html, p = function (c) { return h('p', {}, c); };
      if (q.genre === 'critere') return p('Pour qu’un nombre soit divisible par ' + q.d + ', il faut que…');
      if (q.genre === 'tous') return p(['Coche ', h('strong', {}, 'tous'), ' les nombres qui sont divisibles par ' + q.d + '.']);
      if (q.genre === 'intrus') return p('Quel est le nombre qui n’est pas divisible par ' + q.d + ' ?');
      return p(['Le nombre ', h('strong', {}, texte(q.n)), ' est-il divisible par ' + q.d + ' ?']);
    },
    // Pourquoi n est, ou n'est pas, divisible par d.
    raison: function (d, n) {
      const oui = n % d === 0, fin = texte(n) + (oui ? ' est divisible par ' : ' n’est pas divisible par ') + d + '.';
      if (d === 2 || d === 5) return 'Le chiffre des unités de ' + texte(n) + ' est ' + n % 10 + ' : ' + fin;
      return chiffres(n).join(' + ') + ' = ' + somme(n) + ', et ' + somme(n) + (oui ? ' est' : ' n’est pas') + ' divisible par ' + d + ' : ' + fin;
    },
    explication: function (q) {
      if (q.genre === 'critere') return 'Pour savoir si un nombre est divisible par ' + q.d + ', on regarde ' + (q.d === 2 || q.d === 5 ? 'seulement son chiffre des unités.' : 'la somme de ses chiffres.');
      if (q.genre === 'intrus') return D.raison(q.d, Number(D.solution(q))) + ' Les quatre autres nombres sont divisibles par ' + q.d + '.';
      if (q.nombres) return q.nombres.map(function (n) { return MEP.html('span', { style: 'display: block' }, D.raison(q.d, n) + ' '); });
      return D.raison(q.d, q.n);
    },
    aide: function (zone, regle, exemples) {
      const h = MEP.html;
      zone.append(h('p', {}, h('strong', {}, regle)), h('p', {}, 'Exemples :'), h('ul', {}, exemples.map(function (t) { return h('li', {}, t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + String.fromCharCode(160))); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
