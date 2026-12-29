/*
 * 5N2s1ex7.js — « Valeurs approchées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Ce que demande chaque question : genre et rang (1 : dixième, 2 : centième, 3 : millième).
  const QUESTIONS = [['exacte', 1], ['exacte', 1], ['arrondi', 1], ['troncature', 2], ['arrondi', 3], ['troncature', 1], ['troncature', 3], ['arrondi', 2], ['encadrement', 1], ['encadrement', 2]];
  const A_PRES = ['', '0,1', '0,01', '0,001'], CHIFFRES = ['unités', 'dixièmes', 'centièmes', 'millièmes', 'dix-millièmes'];

  const exo = {
    id: '5N2s1ex7',
    titre: 'Valeurs approchées',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3arrondi', 'exercices/communs/6N4fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', confusion: 'Tu confonds « troncature » et « arrondi » !',
      rang: 'Faux ! Ta réponse n’a pas le bon nombre de chiffres après la virgule.',
      inverse: 'Faux ! Tu as échangé les deux nombres.', large: 'Faux ! Ton encadrement est juste, mais les deux nombres ne se suivent pas.'
    },
    // a/b : la fraction ; dixiemes : ses termes sont affichés divisés par 10 (question 9).
    tirer: function (numero, alea) {
      const g = QUESTIONS[numero - 1], F = MEP.fractions;
      const t = F.jusqua(function () { return [alea.entier(1, 99), alea.entier(2, 99)]; }, function (c) {
        const a = c[0], b = c[1];
        if (a === 47 && b === 17 || a === 9 && b === 4) return false; // exemples de l'aide
        if (g[0] === 'exacte') return a % b !== 0 && 10 * a % b === 0;
        // La division ne s'arrête pas avant le rang demandé, et la réponse n'est pas nulle.
        return (numero < 9 && numero !== 5 && numero !== 8 ? 1000 : 10000) * a % b !== 0 && 10 * a > b;
      });
      return { genre: g[0], rang: g[1], a: t[0], b: t[1], dixiemes: numero === 9 };
    },
    valeur: function (q, rang, arrondi) { return MEP.arrondir.valeur(q, rang, arrondi); },
    attendu: function (q) { return exo.valeur(q, q.rang, q.genre === 'arrondi'); },
    suivant: function (q) { return exo.valeur(q, q.rang, false).plus(MEP.decimal(1, q.rang)); },
    comparer: function (x, q) { return MEP.quotient(x, 1).compare(MEP.quotient(q.a, q.b)); },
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
      const lu = A.lire(r, q.rang), autre = q.genre === 'arrondi' ? 'troncature' : 'arrondi';
      if (lu.code) return lu.code;
      if (lu.valeur.egale(exo.attendu(q))) return 'juste';
      if (q.genre === 'exacte') return 'faux';
      if (lu.valeur.egale(exo.valeur(q, q.rang, autre === 'arrondi'))) return 'confusion';
      for (let k = 0; k < 5; k++) if (k !== q.rang && (lu.valeur.egale(exo.valeur(q, k, false)) || lu.valeur.egale(exo.valeur(q, k, true)))) return 'rang';
      return 'faux';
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
    haut: function (q) { return q.dixiemes ? MEP.decimal(q.a, 1) : q.a; },
    bas: function (q) { return q.dixiemes ? MEP.decimal(q.b, 1) : q.b; },
    explication: function (q) {
      const F = MEP.fractions, exacte = MEP.nb(q.a).divise(q.b), lu = q.rang + 2;
      const quotient = exacte && exacte.decimales <= lu ? exacte.texte() : exo.valeur(q, lu, false).texte(lu) + '…';
      const debut = 'La calculatrice donne ' + F.texte(exo.haut(q)) + ' ÷ ' + F.texte(exo.bas(q)) + ' = ' + quotient + '. ', au = MEP.arrondir.AU[q.rang];
      const T = exo.valeur(q, q.rang, false).texte(q.rang), c = MEP.arrondir.chiffre(q, q.rang + 1);
      if (q.genre === 'exacte') return debut + 'La division tombe juste : c’est l’écriture décimale de la fraction.';
      if (q.genre === 'troncature') return debut + 'Troncature ' + au + ' : on garde les chiffres jusqu’à celui des ' + CHIFFRES[q.rang] + ' et on supprime les suivants, ce qui donne ' + T + '.';
      if (q.genre === 'encadrement') return debut + 'On garde les chiffres jusqu’à celui des ' + CHIFFRES[q.rang] + ' : ' + T + '. Le nombre suivant est ' + T + ' + ' + A_PRES[q.rang] + ' = ' + exo.suivant(q).texte(q.rang) + '.';
      return debut + 'Arrondi ' + au + ' : le chiffre des ' + CHIFFRES[q.rang + 1] + ' est ' + c + '. ' + (c < 5 ? 'Il est plus petit que 5 : on garde ' : c === 5 ? 'C’est un 5 : on prend la valeur supérieure, ' : 'Il est plus grand que 5 : on prend la valeur supérieure, ') + exo.attendu(q).texte(q.rang) + '.';
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, au = MEP.arrondir.AU[q.rang], nom = q.dixiemes ? 'de cette écriture fractionnaire' : 'de cette fraction', f = F.fr(exo.haut(q), exo.bas(q));
      if (q.genre === 'encadrement') {
        return [F.p(['Trouve un encadrement ', MEP.html('strong', {}, au), ' ' + nom + ' : les deux nombres se suivent et ont ' + (q.rang === 1 ? 'un chiffre' : 'deux chiffres') + ' après la virgule.']),
          F.p(F.ensemble([champ('min'), ' < ', f, ' < ', champ('max')]))];
      }
      const quoi = { exacte: 'l’écriture décimale', arrondi: 'l’arrondi ', troncature: 'la troncature ' }[q.genre];
      return [F.p(['Trouve ', MEP.html('strong', {}, quoi + (q.genre === 'exacte' ? '' : au)), ' ' + nom + ' :']), F.p(q.genre === 'exacte' ? [f, ' = ', champ('reponse')] : [f, ' ≈ ', champ('reponse')])];
    },
    saisie: function (q) {
      const s = { type: 'champs', touches: MEP.TOUCHES.decimal, max: 8 };
      if (q.genre === 'encadrement') s.champs = { min: { etiquette: 'Plus petit nombre' }, max: { etiquette: 'Plus grand nombre' } };
      return s;
    },
    regles: function (zone) {
      const F = MEP.fractions;
      zone.append(F.liste(['Écris la virgule avec la touche « , ».', 'N’écris pas de zéro inutile au début : 7,5 et non 07,5.', 'À la fin, un zéro est permis s’il est au rang demandé : 4,50 pour une valeur au centième.']));
    },
    exemples: function (q) {
      const n = MEP.saisi, s = exo.solution(q);
      if (q.genre === 'encadrement') {
        const T = exo.valeur(q, q.rang, false), S = exo.suivant(q), u = MEP.decimal(1, q.rang), l = [[{ min: s.max, max: s.min }, 'inverse'], [{ min: s.min, max: n(S.plus(u)) }, 'large'], [{ min: s.min, max: '' }, 'incomplet'],
          [{ min: n(S), max: n(S.plus(u)) }, 'faux'], [{ min: ',5', max: s.max }, 'ecriture'], [{ min: '0' + s.min, max: s.max }, 'zeros'], [{ min: n(T), max: n(S) }, 'juste'], [{ min: n(T), max: n(S.plus(MEP.decimal(5, q.rang + 1))) }, 'rang']];
        return l;
      }
      const l = [['0' + s, 'zeros'], [',5', 'ecriture'], [n(exo.attendu(q)), 'juste'], [n(exo.attendu(q).plus(7)), 'faux']], autre = exo.valeur(q, q.rang, q.genre !== 'arrondi');
      if (q.genre === 'exacte') return l;
      if (!autre.egale(exo.attendu(q))) l.push([n(autre), 'confusion']);
      const k = exo.valeur(q, q.rang + 1, false);
      if (k.decimales > q.rang) l.push([n(k), 'rang']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions, fort = function (t) { return MEP.html('strong', {}, t); };
      zone.append(F.p(['Une fraction est un quotient. Exemple : ', F.fr(47, 17), ' = 47 ÷ 17. La calculatrice affiche 2,76470588…']),
        F.liste([[fort('Troncature'), ' : on coupe après le chiffre demandé. Au centième : 2,76. Au millième : 2,764.'],
          [fort('Arrondi'), ' : on regarde le chiffre qui suit. S’il est plus petit que 5, on garde la valeur inférieure ; sinon, on prend la valeur supérieure. Au dixième, le chiffre suivant est 6 : 2,8. Au centième, le chiffre suivant est 4 : 2,76.'],
          [fort('Encadrement'), ' : on place le nombre entre deux nombres qui se suivent. Au dixième : 2,7 < ', F.fr(47, 17), ' < 2,8.'],
          [fort('Écriture décimale'), ' : si la division tombe juste, on écrit le quotient exact. ', F.fr(9, 4), ' = 9 ÷ 4 = 2,25.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
