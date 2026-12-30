/*
 * 4N2s1ex1.js — « Arrondis, troncatures et encadrements »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const CHIFFRES = ['unités', 'dixièmes', 'centièmes', 'millièmes', 'dix-millièmes'], PAS = ['1', '0,1', '0,01', '0,001'];

  const exo = {
    id: '4N2s1ex1',
    titre: 'Arrondis, troncatures et encadrements',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3arrondi', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', confusion: 'Tu confonds « troncature » et « arrondi » !',
      rang: 'Faux ! Ta réponse n’a pas le bon nombre de chiffres après la virgule.',
      inverse: 'Faux ! Tu as échangé les deux nombres.', large: 'Faux ! Ton encadrement est juste, mais les deux nombres ne se suivent pas.'
    },
    // a/b : la fraction ; dixiemes : ses termes sont affichés divisés par 10 (questions 7 à 10).
    tirer: function (numero, alea) {
      const rang = alea.entier(0, 3), p = Math.pow(10, rang), t = MEP.fractions.jusqua(function () { return [alea.entier(1, 99), alea.entier(1, 99)]; }, function (c) {
        return p * c[0] % c[1] !== 0 && (numero < 7 || 10 * c[0] > c[1]); // la division ne s'arrête pas au rang demandé
      });
      return { genre: numero < 3 ? 'troncature' : numero < 7 ? 'arrondi' : 'encadrement', rang: rang, a: t[0], b: t[1], dixiemes: numero > 6 };
    },
    valeur: function (q, rang, arrondi) { return MEP.arrondir.valeur(q, rang, arrondi); },
    attendu: function (q) { return exo.valeur(q, q.rang, q.genre === 'arrondi'); },
    suivant: function (q) { return exo.valeur(q, q.rang, false).plus(MEP.decimal(1, q.rang)); },
    comparer: function (x, q) { return MEP.quotient(x, 1).compare(MEP.quotient(q.a, q.b)); },
    // L'élève a-t-il donné la valeur approchée à un autre rang ?
    autreRang: function (q, v) { return [0, 1, 2, 3, 4].some(function (k) { return k !== q.rang && (v.egale(exo.valeur(q, k, false)) || v.egale(exo.valeur(q, k, true))); }); },
    verifier: function (q, r) {
      const A = MEP.arrondir;
      if (q.genre === 'encadrement') {
        const x = A.lire(r.min, q.rang), y = A.lire(r.max, q.rang), T = exo.valeur(q, q.rang, false), S = exo.suivant(q);
        if (x.code === 'vide' || y.code === 'vide') return x.code === y.code ? 'vide' : 'incomplet';
        if (x.code || y.code) return x.code === 'ecriture' || y.code === 'ecriture' ? 'ecriture' : 'zeros';
        if (x.valeur.egale(T) && y.valeur.egale(S)) return 'juste';
        if (x.valeur.egale(S) && y.valeur.egale(T)) return 'inverse';
        const au = function (n) { return n.decimales <= q.rang; };
        return exo.comparer(x.valeur, q) < 0 && exo.comparer(y.valeur, q) > 0 ? au(x.valeur) && au(y.valeur) ? 'large' : 'rang' : 'faux';
      }
      const lu = A.lire(r, q.rang);
      if (lu.code) return lu.code;
      if (lu.valeur.egale(exo.attendu(q))) return 'juste';
      if (lu.valeur.egale(exo.valeur(q, q.rang, q.genre !== 'arrondi'))) return 'confusion';
      return exo.autreRang(q, lu.valeur) ? 'rang' : 'faux';
    },
    fautes: function (q, r) {
      if (q.genre !== 'encadrement') return ['reponse'];
      const bon = function (t, n) { const lu = MEP.arrondir.lire(t, q.rang); return lu.valeur && lu.valeur.egale(n); };
      return (bon(r.min, exo.valeur(q, q.rang, false)) ? [] : ['min']).concat(bon(r.max, exo.suivant(q)) ? [] : ['max']);
    },
    solution: function (q) {
      const e = function (n) { return MEP.arrondir.ecrire(n, q.rang); };
      return q.genre === 'encadrement' ? { min: e(exo.valeur(q, q.rang, false)), max: e(exo.suivant(q)) } : e(exo.attendu(q));
    },
    terme: function (q, n) { return MEP.fractions.texte(q.dixiemes ? MEP.decimal(n, 1) : n); },
    explication: function (q) {
      const exacte = MEP.nb(q.a).divise(q.b), lu = q.rang + 2;
      const quotient = exacte && exacte.decimales <= lu ? exacte.texte() : exo.valeur(q, lu, false).texte(lu) + '…';
      const debut = 'La calculatrice donne ' + exo.terme(q, q.a) + ' ÷ ' + exo.terme(q, q.b) + ' = ' + quotient + (/…$/.test(quotient) ? ' ' : '. '), au = MEP.arrondir.AU[q.rang];
      const T = exo.valeur(q, q.rang, false).texte(q.rang), c = MEP.arrondir.chiffre(q, q.rang + 1);
      if (q.genre === 'troncature') return debut + 'Troncature ' + au + ' : on garde les chiffres jusqu’à celui des ' + CHIFFRES[q.rang] + ' et on supprime les suivants, ce qui donne ' + T + '.';
      if (q.genre === 'encadrement') return debut + 'On garde les chiffres jusqu’à celui des ' + CHIFFRES[q.rang] + ' : ' + T + '. Le nombre suivant est ' + T + ' + ' + PAS[q.rang] + ' = ' + exo.suivant(q).texte(q.rang) + '.';
      return debut + 'Arrondi ' + au + ' : le chiffre des ' + CHIFFRES[q.rang + 1] + ' est ' + c + '. ' + (c < 5 ? 'Il est plus petit que 5 : on garde ' : c === 5 ? 'C’est un 5 : on prend la valeur supérieure, ' : 'Il est plus grand que 5 : on prend la valeur supérieure, ') + exo.attendu(q).texte(q.rang) + '.';
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, au = MEP.html('strong', {}, MEP.arrondir.AU[q.rang]), f = MEP.fraction(exo.terme(q, q.a), exo.terme(q, q.b));
      if (q.genre === 'encadrement') {
        return [F.p(['Avec la calculatrice, trouve un encadrement ', au, ' de cette écriture fractionnaire. ' + (q.rang ? 'Les deux nombres se suivent et ont ' + ['', 'un chiffre', 'deux chiffres', 'trois chiffres'][q.rang] + ' après la virgule.' : 'Les deux nombres sont des entiers qui se suivent.')]),
          F.p(F.ensemble([champ('min'), ' < ', f, ' < ', champ('max')]))];
      }
      return [F.p(['Trouve ' + (q.genre === 'arrondi' ? 'l’arrondi ' : 'la troncature '), au, ' de cette fraction. Tu peux utiliser la calculatrice.']), F.p([f, ' ≈ ', champ('reponse')])];
    },
    saisie: function (q) {
      const s = { type: 'champs', touches: MEP.TOUCHES.decimal, max: 8 };
      if (q.genre === 'encadrement') s.champs = { min: { etiquette: 'Plus petit nombre' }, max: { etiquette: 'Plus grand nombre' } };
      return s;
    },
    regles: function (zone) {
      zone.append(MEP.fractions.liste(['Écris la virgule avec la touche « , ».', 'N’écris pas de zéro inutile au début : 7,5 et non 07,5.', 'À la fin, un zéro est permis s’il est au rang demandé : 4,50 pour une valeur au centième.']));
    },
    exemples: function (q) {
      const n = MEP.saisi, s = exo.solution(q), u = MEP.decimal(1, q.rang);
      if (q.genre === 'encadrement') {
        const T = exo.valeur(q, q.rang, false), S = exo.suivant(q);
        return [[{ min: s.max, max: s.min }, 'inverse'], [{ min: s.min, max: n(S.plus(u)) }, 'large'], [{ min: s.min, max: '' }, 'incomplet'], [{ min: n(S), max: n(S.plus(u)) }, 'faux'],
          [{ min: ',5', max: s.max }, 'ecriture'], [{ min: '0' + s.min, max: s.max }, 'zeros'], [{ min: n(T), max: n(S) }, 'juste'], [{ min: n(T), max: n(S.plus(MEP.decimal(5, q.rang + 1))) }, 'rang']];
      }
      const l = [['0' + s, 'zeros'], [',5', 'ecriture'], [n(exo.attendu(q)), 'juste'], [n(exo.attendu(q).plus(7)), 'faux']], autre = exo.valeur(q, q.rang, q.genre !== 'arrondi'), k = exo.valeur(q, q.rang + 1, false);
      if (!autre.egale(exo.attendu(q))) l.push([n(autre), 'confusion']);
      if (k.decimales > q.rang) l.push([n(k), 'rang']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions, fort = function (t) { return MEP.html('strong', {}, t); };
      zone.append(F.p(['Une fraction est un quotient. Exemple : ', F.fr(151, 14), ' = 151 ÷ 14. La calculatrice affiche 10,785714…']),
        F.liste([[fort('Troncature'), ' : on coupe après le chiffre demandé. À l’unité : 10. Au millième : 10,785.'],
          [fort('Arrondi'), ' : on regarde le chiffre qui suit. S’il vaut 0, 1, 2, 3 ou 4, on garde la valeur inférieure ; s’il vaut 5, 6, 7, 8 ou 9, on prend la valeur supérieure. Au millième, le chiffre suivant est 7 : 10,786.'],
          [fort('Encadrement'), ' : on place le nombre entre deux nombres qui se suivent. À l’unité : 10 < ', F.fr(151, 14), ' < 11. Au centième : 10,78 < ', F.fr(151, 14), ' < 10,79.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
