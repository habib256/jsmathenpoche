/*
 * 5N2s4ex3.js — « Simplifier la multiplication »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const chiffres = '1234567890'.split('');
  // Cases du produit écrit par l'élève : numérateurs, dénominateurs.
  const HAUTS = { 1: ['a', 'b'], 2: ['a', 'b'], 3: ['a', 'b', 'c'] }, BAS = { 1: ['x', 'y'], 2: ['x', 'y', 'z'], 3: ['x', 'y'] };
  const valeurs = function (r, noms) { return noms.map(function (n) { return Number(r[n]); }); };
  const produit = function (l) { return l.reduce(function (a, b) { return a * b; }, 1); };
  const pareil = function (l, a, b) { return l[0] === a && l[1] === b || l[0] === b && l[1] === a; };
  const communs = function (h, b) { return h.filter(function (x) { return x > 1 && b.indexOf(x) >= 0; }); };

  const exo = {
    id: '5N2s4ex3',
    titre: 'Simplifier la multiplication',
    essais: 2,
    modules: ['deroulement', 'zones', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    // genre 0 : deux nombres égaux, à toucher ; 1 : produit à écrire ; 2 : dénominateur à décomposer ; 3 : numérateur à décomposer.
    tirer: function (numero, alea) {
      const un = function (a, b) { return MEP.fractions.pgcd(a, b) === 1; }, genre = numero < 3 ? 0 : numero < 6 ? 1 : numero < 9 ? 2 : 3, max = genre < 2 ? 20 : 23;
      const N = function () { return alea.entier(2, max); }, exclus = [4, 9, 12, 16, 18, 20]; // plusieurs décompositions possibles
      const t = MEP.fractions.jusqua(function () { return [N(), N(), N(), N()]; }, function (c) {
        let e = c[0], f = c[1], g = c[2], h = c[3];
        if (!un(e, f) || !un(g, h) || e * g === f * h) return false;
        if (genre < 2) return e === h ? un(g, f) : g === f && un(e, h);
        if (genre === 3) { e = c[1]; f = c[0]; g = c[3]; h = c[2]; } // haut et bas échangés
        if (exclus.indexOf(f) >= 0 || exclus.indexOf(h) >= 0 || e === h || f === g) return false;
        const p = MEP.fractions.pgcd(e, h) === e, k = MEP.fractions.pgcd(g, f) === g;
        return (p || k) && (!p || un(g, f * h / e)) && (!k || un(e, h * f / g));
      });
      return { lettre: MEP.fractions5.lettre(alea), genre: genre, l: [[t[0], t[1]], [t[2], t[3]]] };
    },
    // Le produit attendu : numérateurs, dénominateurs.
    bon: function (q) {
      const e = q.l[0][0], f = q.l[0][1], g = q.l[1][0], h = q.l[1][1];
      if (q.genre === 2) return h % e === 0 ? [[e, g], [f, e, h / e]] : [[e, g], [g, f / g, h]];
      if (q.genre === 3) return e % h === 0 ? [[e / h, h, g], [f, h]] : [[e, g / f, f], [f, h]];
      return [[e, g], [f, h]];
    },
    ecrits: function (q, reponses) { const r = reponses[0]; return q.genre && r ? [valeurs(r, HAUTS[q.genre]), valeurs(r, BAS[q.genre])] : exo.bon(q); },
    consigne: function (q) { return MEP.fractions5.ligne(q.lettre, [MEP.fractions.fr(q.l[0][0], q.l[0][1]), ' × ', MEP.fractions.fr(q.l[1][0], q.l[1][1])]); },
    temps: function (q) {
      const total = MEP.simplif5.total(q.l), H = HAUTS[q.genre], B = BAS[q.genre];
      const texte = function (reponses) { if (!q.genre) return MEP.simplif5.produit(q.l); const v = exo.ecrits(q, reponses); return '(' + v[0].join('×') + ')/(' + v[1].join('×') + ')'; };
      // Rangs des nombres qui se trouvent à la fois au numérateur et au dénominateur.
      const bons = function (reponses) { const v = exo.ecrits(q, reponses), c = communs(v[0], v[1]).map(String); return MEP.elementsExpression(texte(reponses), 'nombres').filter(function (x) { return c.indexOf(x.texte) >= 0; }).map(function (x) { return x.id; }); };
      const liste = [];
      liste.push({
        titre: 'Écrire le produit', si: function (q) { return q.genre > 0; }, echec: 'clore',
        remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', sans: 'Correct, mais tu ne peux pas poursuivre ! Il faut faire apparaître un facteur commun au numérateur et au dénominateur !' },
        messages: { faux: 'Faux ! Ton calcul intermédiaire ne convient pas !' },
        consigne: function (q, champ) {
          const cote = function (l) { return l.reduce(function (t, n, i) { return t.concat(i ? [' × ', champ(n)] : [champ(n)]); }, []); };
          return [MEP.fractions.p('Complète le produit qui va te permettre de calculer ' + q.lettre + ' en simplifiant' + (q.genre === 1 ? ' :' : ', avec un facteur commun au numérateur et au dénominateur :')), MEP.fractions5.ligne(q.lettre, [MEP.fraction(cote(H), cote(B))])];
        },
        saisie: function () {
          const c = {}, rang = ['premier', 'deuxième', 'troisième'];
          H.forEach(function (n, i) { c[n] = { max: 3, etiquette: 'Numérateur, ' + rang[i] + ' facteur' }; });
          B.forEach(function (n, i) { c[n] = { max: 3, etiquette: 'Dénominateur, ' + rang[i] + ' facteur' }; });
          return { type: 'champs', touches: chiffres, champs: c };
        },
        verifier: function (q, r) {
          const noms = H.concat(B), vides = noms.filter(function (n) { return !r[n]; }).length;
          if (vides) return vides === noms.length ? 'vide' : 'incomplet';
          if (noms.some(function (n) { return /^0\d/.test(r[n]); })) return 'zeros';
          if (exo.erreurs(q, r).length) return 'faux';
          return communs(valeurs(r, H), valeurs(r, B)).length ? 'juste' : 'sans';
        },
        fautes: function (q, r) { return exo.erreurs(q, r); },
        solution: function (q) { const b = exo.bon(q), o = {}; H.forEach(function (n, i) { o[n] = String(b[0][i]); }); B.forEach(function (n, i) { o[n] = String(b[1][i]); }); return o; },
        autresJustes: function (q) { const b = exo.bon(q), o = {}; H.forEach(function (n, i) { o[n] = String(b[0][H.length - 1 - i]); }); B.forEach(function (n, i) { o[n] = String(b[1][B.length - 1 - i]); }); return [o]; },
        explication: function (q) {
          const b = exo.bon(q), v = q.genre === 2 ? q.l.map(function (f) { return f[1]; }) : q.l.map(function (f) { return f[0]; });
          const dec = q.genre === 1 ? '' : v.filter(function (x) { return b[q.genre === 2 ? 1 : 0].indexOf(x) < 0; })[0], c = communs(b[0], b[1])[0];
          return q.genre === 1 ? 'On multiplie les numérateurs entre eux et les dénominateurs entre eux.' : dec + ' = ' + c + ' × ' + dec / c + ' : le facteur ' + c + ' est alors au numérateur et au dénominateur.';
        },
        exemples: function (q) {
          const b = exo.bon(q), o = {}, avec = function (x) { return Object.assign({}, o, x); };
          H.forEach(function (n, i) { o[n] = String(b[0][i]); }); B.forEach(function (n, i) { o[n] = String(b[1][i]); });
          const l = [[avec({ a: String(b[0][0] + 1) }), 'faux'], [avec({ x: '' }), 'incomplet'], [avec({ y: '0' + o.y }), 'zeros']];
          if (q.genre === 2) l.push([avec({ x: String(q.l[0][1]), y: String(q.l[1][1]), z: '1' }), 'sans']);
          if (q.genre === 3) l.push([avec({ a: String(q.l[0][0]), b: String(q.l[1][0]), c: '1' }), 'sans']);
          return l;
        }
      }, {
        titre: 'Choisir le facteur', essais: 1, echec: 'clore',
        remarques: { vide: 'Il faut toucher un nombre !' },
        messages: { faux: 'Faux ! Tu n’as pas touché le bon facteur !' },
        consigne: function (q, champ) { return [MEP.fractions.p('Touche un facteur par lequel on peut simplifier avant d’effectuer le produit ' + q.lettre + '.'), MEP.html('p', {}, [champ('zones')])]; },
        saisie: function (q, reponses) { return { type: 'zones:expression', avant: q.lettre + '=', texte: texte(reponses), toucher: 'nombres' }; },
        verifier: function (q, r, reponses) { return !MEP.nombreZones(r) ? 'vide' : bons(reponses).some(function (id) { return MEP.comparerZones(r, id) === 'juste'; }) ? 'juste' : 'faux'; },
        solution: function (q, reponses) { return { zones: bons(reponses)[0] }; },
        autresJustes: function (q, reponses) { return bons(reponses).slice(1).map(function (id) { return { zones: id }; }); },
        explication: function (q, reponses) { const v = exo.ecrits(q, reponses), c = communs(v[0], v[1])[0]; return [c + ' est au numérateur et au dénominateur : ', MEP.fractions5.ligne(q.lettre, [exo.barres(q, reponses), ' = ', MEP.simplif5.fr(MEP.simplif5.reduire(total))])]; }
      }, {
        titre: 'Terminer le calcul', echec: 'clore',
        remarques: Object.assign({}, MEP.simplif5.REMARQUES, { non_simplifie: 'Ta fraction n’est pas la plus simple possible !' }), messages: MEP.simplif5.MESSAGES,
        consigne: function (q, champ, reponses) {
          return [MEP.fractions.p('Achève le calcul en donnant le résultat sous la forme d’une fraction simplifiée.'), MEP.fractions5.ligne(q.lettre, [exo.barres(q, reponses)]), MEP.fractions5.ligne(q.lettre, [MEP.fraction(champ('num'), champ('den'))])];
        },
        saisie: function () { return MEP.simplif5.saisie(); },
        verifier: function (q, r) { return MEP.simplif5.verifier(r, total); },
        fautes: function (q, r) { return MEP.simplif5.fautes(r, [total[0], total[1]]); },
        solution: function () { return MEP.simplif5.solution(total); },
        explication: function (q, reponses) { return ['On multiplie les facteurs qui restent :', MEP.fractions5.ligne(q.lettre, [exo.barres(q, reponses), ' = ', MEP.simplif5.fr(MEP.simplif5.reduire(total))])]; },
        exemples: function () { return MEP.simplif5.exemples(total); }
      });
      return liste;
    },
    barres: function (q, reponses) { const v = exo.ecrits(q, reponses); return q.genre ? MEP.simplif5.egaux([v[0]], [v[1]]) : MEP.simplif5.egaux([[v[0][0]], [v[0][1]]], [[v[1][0]], [v[1][1]]]); },
    // Cases fausses du produit : les nombres donnés sont recopiés, dans un ordre ou l'autre ; l'autre côté a la bonne valeur.
    erreurs: function (q, r) {
      const H = HAUTS[q.genre], B = BAS[q.genre], h = valeurs(r, H), b = valeurs(r, B), e = q.l[0][0], f = q.l[0][1], g = q.l[1][0], k = q.l[1][1];
      const haut = q.genre === 3 ? produit(h) === e * g : pareil(h, e, g), bas = q.genre === 2 ? produit(b) === f * k : pareil(b, f, k);
      return (haut ? [] : H).concat(bas ? [] : B);
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p('Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux. Avant d’effectuer, on cherche un facteur commun au numérateur et au dénominateur.'),
        MEP.fractions.p('Exemple 1 : 7 est en haut et en bas.'), MEP.fractions5.ligne('Y', [MEP.simplif5.egaux([[7, 4]], [[5, 7]]), ' = ', MEP.fractions.fr(4, 5)]),
        MEP.fractions.p('Exemple 2 : pour multiplier 3 quarts par 5 sixièmes, on remplace 6 par 3 × 2.'), MEP.fractions5.ligne('Z', [MEP.simplif5.egaux([[3, 5]], [[4, 3, 2]]), ' = ', MEP.fractions.fr(5, 8)]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
