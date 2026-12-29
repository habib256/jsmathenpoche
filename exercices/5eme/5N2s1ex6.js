/*
 * 5N2s1ex6.js — « Simplifications »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const lire = function (t) { const m = /^(\d+)(?:([×÷])(\d+))?$/.exec(t); return m ? { a: Number(m[1]), s: m[2] || '', b: Number(m[3]) } : null; };
  // Méthode écrite en haut et en bas : p × e/p sur p × f/p, dans un ordre ou l'autre, ou e ÷ p sur f ÷ p.
  const methode = function (q, r) {
    if (!r.haut || !r.bas) return r.haut || r.bas ? 'incomplet' : 'vide';
    const h = lire(r.haut), b = lire(r.bas);
    if (!h || !b || /(^|[×÷])0\d/.test(r.haut + ' ' + r.bas) || /[×÷]0\d/.test(r.bas)) return 'ecriture';
    if (!h.s && !b.s) return b.a && h.a * q.f === b.a * q.e ? 'methode' : 'faux';
    if (h.s !== b.s) return 'meme';
    if (h.s === '÷') return h.a !== q.e || b.a !== q.f || h.b !== b.b ? 'faux' : h.b === 1 ? 'diviser1' : h.b === q.p ? 'juste' : 'faux';
    if (h.a * h.b !== q.e || b.a * b.b !== q.f) return 'faux';
    const c = [h.a, h.b].filter(function (x) { return x === b.a || x === b.b; });
    return !c.length ? 'sans' : Math.max.apply(null, c) === 1 ? 'un' : 'juste';
  };

  const exo = {
    id: '5N2s1ex6',
    titre: 'Simplifications',
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !',
      ecriture: 'Écris une seule opération en haut et une seule en bas, par exemple 3 × 5 ou 15 ÷ 3.', un: 'Mettre 1 en facteur ne sert à rien !', diviser1: 'Diviser par 1 ne sert à rien !',
      methode: 'Correct, mais tu dois écrire la méthode utilisée pour simplifier !', non_simplifie: 'C’est égal, mais ta fraction n’est pas simplifiée !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !', sans: 'Correct, mais tu n’as pas fait apparaître de facteur commun !', meme: 'Faux ! Il faut utiliser la même méthode en haut et en bas !' },
    // Un seul diviseur commun, premier.
    tirer: function (numero, alea) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 99), alea.entier(12, 99)]; }, function (c) {
        const p = MEP.fractions.pgcd(c[0], c[1]);
        return p > 1 && MEP.fractions.simplifier.facteur(p) === p && p !== c[0] && p !== c[1];
      });
      return { e: t[0], f: t[1], p: MEP.fractions.pgcd(t[0], t[1]) };
    },
    consigne: function (q) { return MEP.fractions.p(['Simplifie la fraction ', MEP.fractions.fr(q.e, q.f), '.']); },
    temps: function () { return [
      { titre: 'Méthode', echec: 'clore',
        consigne: function (q, champ) { return [MEP.fractions.p('Écris, en haut et en bas, le calcul qui permet de simplifier : une multiplication ou une division.'), MEP.fractions.p([MEP.fractions.fr(q.e, q.f), ' = ', MEP.fraction(champ('haut'), champ('bas'))])]; },
        saisie: { type: 'champs', touches: '1234567890×÷'.split(''), champs: { haut: { max: 6, etiquette: 'Calcul du numérateur' }, bas: { max: 6, etiquette: 'Calcul du dénominateur' } } },
        verifier: methode,
        solution: function (q) { return { haut: q.p + '×' + q.e / q.p, bas: q.p + '×' + q.f / q.p }; },
        autresJustes: function (q) { return [{ haut: q.e / q.p + '×' + q.p, bas: q.p + '×' + q.f / q.p }, { haut: q.e + '÷' + q.p, bas: q.f + '÷' + q.p }]; },
        explication: function (q) { return [q.e + ' et ' + q.f + ' sont divisibles par ' + q.p + ' : ', MEP.fractions.ensemble([MEP.fractions.fr(q.e, q.f), ' = ', MEP.fractions.produits(q.p, q.e / q.p, q.p, q.f / q.p)]), ', ou encore ', MEP.fractions.ensemble([MEP.fractions.fr(q.e, q.f), ' = ', MEP.fraction(q.e + ' ÷ ' + q.p, q.f + ' ÷ ' + q.p)]), '.']; },
        exemples: function (q) {
          const a = q.e / q.p, b = q.f / q.p, l = [[{ haut: q.e + '×2', bas: q.f + '×2' }, 'faux'], [{ haut: '1×' + q.e, bas: '1×' + q.f }, 'un'], [{ haut: q.e + '÷1', bas: q.f + '÷1' }, 'diviser1'], [{ haut: String(a), bas: String(b) }, 'methode'], [{ haut: q.e + '÷' + q.p, bas: q.p + '×' + b }, 'meme'], [{ haut: q.e + '÷', bas: q.f + '÷' }, 'ecriture'], [{ haut: q.e + '÷' + q.p, bas: '' }, 'incomplet']];
          return q.e !== b ? l.concat([[{ haut: '1×' + q.e, bas: q.p + '×' + b }, 'sans']]) : l;
        } },
      { titre: 'Fraction simplifiée', echec: 'clore',
        consigne: function (q, champ, reponses) { const r = reponses[0], e = function (t) { return t.replace(/([×÷])/, ' $1 '); }; return MEP.fractions.p([MEP.fractions.fr(q.e, q.f), ' = ', MEP.fraction(e(r.haut), e(r.bas)), ' = ', MEP.fraction(champ('num'), champ('den'))]); },
        saisie: function () { return MEP.simplif5.saisie(); },
        verifier: function (q, r) { return MEP.simplif5.verifier(r, [q.e, q.f]); },
        fautes: function (q, r) { return MEP.simplif5.fautes(r, [q.e, q.f]); },
        solution: function (q) { return MEP.simplif5.solution([q.e, q.f]); },
        explication: function (q) { return ['On divise le numérateur et le dénominateur par ' + q.p + ' : ', MEP.fractions.ensemble([MEP.fractions.fr(q.e, q.f), ' = ', MEP.fractions.fr(q.e / q.p, q.f / q.p)]), '.']; },
        exemples: function (q) { return MEP.simplif5.exemples([q.e, q.f]); } }
    ]; },
    aide: function (zone) {
      zone.append(MEP.fractions.p('On cherche un nombre, différent de 1, qui divise le numérateur et le dénominateur. Exemple : 14 et 35 sont divisibles par 7.'),
        MEP.fractions.p(['On peut écrire une multiplication : ', MEP.fractions.ensemble([MEP.fractions.fr(14, 35), ' = ', MEP.fractions.produits(7, 2, 7, 5), ' = ', MEP.fractions.fr(2, 5)]), '.']),
        MEP.fractions.p(['On peut aussi écrire une division : ', MEP.fractions.ensemble([MEP.fractions.fr(14, 35), ' = ', MEP.fraction('14 ÷ 7', '35 ÷ 7'), ' = ', MEP.fractions.fr(2, 5)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
