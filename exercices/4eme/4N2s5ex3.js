/*
 * 4N2s5ex3.js — « Inverses »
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
    id: '4N2s5ex3',
    titre: 'Inverses',
    essais: 2,
    note: 'dernier', // comme à l'origine, le second temps donne le point, même si le premier est raté
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur: 'Correct ! Mais écris la fraction avec un dénominateur positif !' },
    messages: { non_simplifie: 'Correct ! Mais le résultat n’est pas simplifié !', denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', oppose: 'Attention ! Tu confonds inverse et opposé !', approche: 'Ce n’est qu’une valeur approchée : écris une fraction !', faux: 'Faux !' },

    // Le nombre de l'énoncé, N, est l'inverse de v/f ; moins : le signe est devant la barre (question 6).
    tirer: function (numero, alea, partie) {
      const D = MEP.divisions4N2;
      let e, f, cle;
      do {
        f = alea.entier(2, 29);
        e = numero < 3 || numero === 7 || numero === 9 ? 1 : alea.entier(2, 29);
        cle = D.reduire([e, f]).join('/');
      } while (D.pgcd(e, f) !== 1 || !D.nouveau(partie, cle));
      return { numero: numero, cle: cle, v: numero === 6 || numero === 8 || numero === 9 ? -e : e, f: f, moins: numero === 6, lettre: numero === 10 };
    },
    ecrire: function (q) { return q.lettre ? '1/(x/y)' : q.numero < 3 ? '1/' + q.f : q.moins ? '−1/(' + -q.v + '/' + q.f + ')' : '1/(' + MEP.divisions4N2.fr([q.v, q.f]) + ')'; },
    // n/d : la réponse attendue ; oppose : le nombre dont on cherche l'inverse (premier temps).
    unTemps: function (q, n, d, oppose, champs) {
      const D = MEP.divisions4N2, o = { positif: true, entier: true, oppose: oppose }, t = Object.assign({}, champs);
      if (q.lettre) {
        t.saisie = { type: 'champs', touches: ['x', 'y'], champs: { num: { max: 1, etiquette: 'Numérateur' }, den: { max: 1, etiquette: 'Dénominateur' } } };
        t.verifier = function (q, r) { return D.cases(r, ['num', 'den'], function (v) { return { code: v.num === n && v.den === d ? 'juste' : 'faux' }; }).code; };
        t.solution = function () { return { num: n, den: d }; };
        t.exemples = function () { return [[{ num: d, den: n }, 'faux'], [{ num: n, den: '' }, 'incomplet']]; };
        return t;
      }
      t.saisie = { type: 'deroulement:forme', formes: D.FORMES };
      t.verifier = function (q, r) { return D.juger(r, [n, d], o); };
      t.solution = function () { return D.simple([n, d]); };
      t.autresJustes = function () { return D.autres([n, d]); };
      t.exemples = function () { return D.exemplesForme([n, d], o); };
      return t;
    },
    place: function (q, champ) { return q.lettre ? MEP.fraction(champ('num'), champ('den')) : champ('reponse'); },
    temps: function (q) {
      const D = MEP.divisions4N2, N = exo.ecrire(q);
      if (q.numero < 3) return [exo.unTemps(q, q.f, 1, [1, q.f], {
        consigne: function (q, champ) { return [D.p('Complète. Choisis d’abord la forme que tu souhaites donner à ta réponse.'), MEP.html('p', {}, [D.ensemble(N), ' est l’inverse du nombre : ', champ('reponse')])]; },
        explication: function () { return [D.ensemble(N + '×' + q.f + '=1'), ', donc ', D.ensemble(N), ' est l’inverse de ' + q.f + '.']; }
      })];
      const x = q.lettre ? 'x/y' : D.simple([q.v, q.f]), y = q.lettre ? 'y/x' : D.simple([q.f, q.v]), dy = q.lettre ? null : D.decimal([q.f, q.v]), dx = q.lettre ? null : D.decimal([q.v, q.f]);
      return [
        exo.unTemps(q, q.lettre ? 'x' : q.v, q.lettre ? 'y' : q.f, q.lettre ? null : [q.f, q.v], {
          titre: 'Inverse de quel nombre ?',
          consigne: function (q, champ) { return [D.p(q.lettre ? 'x et y sont deux nombres non nuls quelconques. Complète :' : 'Complète. Choisis d’abord la forme que tu souhaites donner à ta réponse.'), MEP.html('p', {}, [D.ensemble(N), ' est l’inverse du nombre : ', exo.place(q, champ)])]; },
          explication: function () { return ['L’inverse d’un nombre a s’écrit ', D.ensemble('1/a'), '. Ici, ', D.ensemble(N), ' est l’inverse de ', D.ensemble(x + (dx ? '=' + dx : '')), '.']; }
        }),
        exo.unTemps(q, q.lettre ? 'y' : q.f, q.lettre ? 'x' : q.v, null, {
          titre: 'Écriture simplifiée', essais: function (q, reponses, etat) { return etat.echecs ? 1 : 2; },
          consigne: function (q, champ) { return [D.p('Complète la suite :'), MEP.html('p', {}, ['donc ', D.ensemble(N), ' = ', exo.place(q, champ)])]; },
          explication: function () { return [D.ensemble(x + '×' + (q.v < 0 ? '(' + y + ')' : y) + '=1'), ', donc ', D.ensemble(N + '=' + y + (dy ? '=' + dy : '')), '.']; }
        })];
    },
    aide: function (zone) {
      const D = MEP.divisions4N2;
      D.aideInverse(zone);
      zone.append(D.p([D.ensemble('1/(31/40)'), ' est le quotient de 1 par ', D.ensemble('31/40'), ' : c’est l’inverse de ', D.ensemble('31/40'), ', donc ', D.ensemble('1/(31/40)=40/31'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
