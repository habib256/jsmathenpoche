/*
 * 4N2s3ex1.js — « Règles d’addition et de soustraction »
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
    id: '4N2s3ex1',
    titre: 'Règles d’addition et de soustraction',
    essais: 2,
    modules: ['etiquettes', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    remarques: { videPhrase: 'Tu dois placer deux étiquettes !', incompletPhrase: 'La phrase est incomplète !', vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !' },
    messages: { faux: 'Faux !' },
    // Questions 1 et 2 : la règle ; 3 à 10 : un calcul, avec le dénominateur donné ou à écrire.
    tirer: function (numero, alea) {
      const S = MEP.sommes4N2;
      if (numero < 3) return { genre: 'phrase', plus: numero === 1, ordre: alea.melange(Object.keys(MEP.fractions5.NOMS)) };
      const s = numero > 8 ? numero === 9 ? [1, 1, -1] : [1, -1, 1] : [1, numero === 5 || numero === 6 || numero === 8 ? -1 : 1];
      const t = S.jusqua(function () {
        const e = alea.entier(numero === 10 ? 5 : 2, 49), f = alea.entier(2, 50), g = numero === 10 ? alea.entier(3, e) : alea.entier(2, 50), l = [[e, f], [g, f]];
        if (numero > 8) l.push([numero === 9 ? alea.entier(2, e + g - 1) : alea.entier(2, 50), f]);
        return l;
      }, function (t) {
        const n = numero === 8 ? t[0][0] + t[1][0] : t.reduce(function (x, f, i) { return x + s[i] * f[0]; }, 0);
        return S.irreductibles(t) && S.pgcd(n, t[0][1]) === 1 && (numero !== 5 && numero !== 6 || n > 0);
      });
      if (numero > 6 && numero < 9) t[0][0] *= -1;
      if (numero === 7) t[1][0] *= -1;
      return { genre: 'calcul', t: t, s: s, bas: numero === 4 || numero === 6 || numero === 8 || numero === 10, parenthese: numero === 7 };
    },
    noms: function (q) { return q.t.map(function (f, i) { return 'n' + i; }).concat(q.bas ? 'd' : [], 'num', q.bas ? 'den' : []); },
    examiner: function (q, r) {
      const S = MEP.sommes4N2, noms = exo.noms(q), v = {}, vides = noms.filter(function (n) { return !r[n]; }), d = q.t[0][1], N = S.total(q);
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const mal = noms.filter(function (n) { const l = S.lire(r[n]); v[n] = l && l.v; return !l || !l.simple; });
      if (mal.length) return { code: 'ecriture', fautes: mal };
      // Deux termes ajoutés peuvent être échangés.
      let fautes = null;
      const essayer = function (place, reste) {
        if (!reste.length) { const f = place.filter(function (k, i) { return v['n' + i] !== q.t[k][0]; }).map(function (k) { return 'n' + place.indexOf(k); }); if (!fautes || f.length < fautes.length) fautes = f; return; }
        reste.forEach(function (k) { if (q.s[k] === q.s[place.length]) essayer(place.concat(k), reste.filter(function (x) { return x !== k; })); });
      };
      essayer([], q.t.map(function (f, i) { return i; }));
      if (q.bas && v.d !== d) fautes.push('d');
      const den = q.bas ? v.den : d;
      if (den === 0 || v.num * d !== N * den) { if (den !== d) fautes.push('den'); if (den === d || v.num !== N) fautes.push('num'); }
      return { code: fautes.length ? 'faux' : 'juste', fautes: fautes };
    },
    verifier: function (q, r) { return q.genre === 'phrase' ? MEP.fractions5.verifierPhrase(r, { x: 'num', y: 'den' }) : exo.examiner(q, r).code; },
    fautes: function (q, r) { return q.genre === 'phrase' ? ['x', 'y'].filter(function (p) { return r[p] !== (p === 'x' ? 'num' : 'den'); }) : exo.examiner(q, r).fautes; },
    solution: function (q) {
      if (q.genre === 'phrase') return { x: 'num', y: 'den' };
      const S = MEP.sommes4N2, o = {}, d = String(q.t[0][1]);
      q.t.forEach(function (f, i) { o['n' + i] = S.saisi(f[0]); });
      if (q.bas) o.d = d;
      o.num = S.saisi(S.total(q));
      if (q.bas) o.den = d;
      return o;
    },
    autresJustes: function (q) {
      if (q.genre === 'phrase') return [];
      const s = exo.solution(q), i = q.s.lastIndexOf(1);
      return i > 0 ? [Object.assign({}, s, { n0: s['n' + i] }, i === 1 ? { n1: s.n0 } : { n2: s.n0 })] : [];
    },
    saisie: function (q) {
      if (q.genre === 'phrase') return MEP.fractions5.etiquettes(q.ordre, { x: true, y: false });
      const c = {}, dits = { d: 'Dénominateur commun', num: 'Numérateur du résultat', den: 'Dénominateur du résultat' };
      exo.noms(q).forEach(function (n) { c[n] = { max: 4, etiquette: dits[n] || 'Nombre ' + (Number(n[1]) + 1) + ' du numérateur' }; });
      return { type: 'champs', touches: '1234567890−'.split(''), champs: c };
    },
    consigne: function (q, champ) {
      const S = MEP.sommes4N2;
      if (q.genre === 'phrase') {
        return [S.p('Complète la phrase suivante à l’aide des étiquettes :'), S.p('Pour ' + (q.plus ? 'additionner' : 'soustraire') + ' des fractions de même dénominateur :'),
          MEP.html('p', { 'class': 'phrase' }, ['on calcule la ' + (q.plus ? 'somme' : 'différence') + ' des ', champ('x'), ' ; on conserve le ', champ('y'), ' commun.'])];
      }
      const d = q.bas ? '{d}' : q.t[0][1], haut = q.t.map(function (f, i) { const c = '{n' + i + '}'; return (i ? S.signe(q.s[i]) : '') + (i && q.parenthese ? '(' + c + ')' : c); }).join('');
      return [S.p(q.t.length > 2 ? 'Complète le calcul.' : q.s[1] > 0 ? 'Complète l’addition.' : 'Complète la soustraction.'),
        MEP.html('div', { 'class': 'calcul5' }, MEP.lignesFormules([[S.calcul(q), '(' + haut + ')/' + d], ['', '{num}/' + (q.bas ? '{den}' : d)]], champ))];
    },
    explication: function (q) {
      const S = MEP.sommes4N2;
      if (q.genre === 'phrase') return S.p(['Exemple : ', MEP.formule(q.plus ? '5/12 + 2/12 = (5+2)/12 = 7/12' : '7/12 − 2/12 = (7−2)/12 = 5/12'), '. Le dénominateur reste 12.']);
      return MEP.html('div', { 'class': 'calcul5' }, MEP.lignesFormules([[S.calcul(q), S.redaction(q, 2)[0]], ['', S.redaction(q, 2)[1]]]));
    },
    exemples: function (q) {
      if (q.genre === 'phrase') return [[{ x: 'num', y: '' }, 'incompletPhrase'], [{ x: 'den', y: 'num' }, 'faux'], [{ x: 'facteur', y: 'den' }, 'faux']];
      const S = MEP.sommes4N2, s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); }, l = [[avec({ num: '' }), 'incomplet'], [avec({ num: '5−' }), 'ecriture'], [avec({ num: S.saisi(S.total(q) + 1) }), 'faux']];
      if (q.bas) l.push([avec({ den: '0' }), 'faux'], [avec({ d: String(2 * q.t[0][1]), den: String(2 * q.t[0][1]) }), 'faux']);
      return l;
    },
    aide: function (zone) {
      const S = MEP.sommes4N2, l = function (t) { return MEP.html('p', { 'class': 'calcul5' }, MEP.formule(t)); };
      zone.append(S.p('Une fraction de dénominateur 11 compte des onzièmes. 5 onzièmes et encore 3 onzièmes, cela fait 8 onzièmes ; on compte toujours des onzièmes.'), l('5/11 + 3/11 = (5+3)/11 = 8/11'),
        S.p('Avec des nombres relatifs, on calcule de la même façon. Quand on ajoute un nombre négatif, on l’écrit entre parenthèses :'), l('(−7)/11 + (−5)/11 = (−7+(−5))/11 = (−12)/11'), l('(−15)/7 − 8/7 = (−15−8)/7 = (−23)/7'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
