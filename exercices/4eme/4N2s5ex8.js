/*
 * 4N2s5ex8.js — « Divisions de fractions »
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
    id: '4N2s5ex8',
    titre: 'Divisions de fractions',
    essais: 2,
    modules: ['deroulement', 'champs', 'expressions', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    outils: ['calculatrice'],

    tirer: function (numero, alea, partie) { return MEP.divisions4N2.tirer(numero, alea, partie, { bornes: true, communs: true, signes: true }); },
    consigne: function (q) { return [MEP.divisions4N2.p('Écris l’étape intermédiaire, puis donne le résultat de ce calcul :'), MEP.divisions4N2.enonce(q)]; },
    // Les deux facteurs écrits de part et d'autre du signe × qui n'est pas entre parenthèses ; null sinon.
    facteurs: function (texte) {
      const l = [''];
      let n = 0;
      texte.split('').forEach(function (c) { n += c === '(' ? 1 : c === ')' ? -1 : 0; if (c === '×' && !n) l.push(''); else l[l.length - 1] += c; });
      if (l.length !== 2) return null;
      const v = l.map(function (t) { const lu = MEP.lireFraction(/^\([^()]*\)$/.test(t) ? t.slice(1, -1) : t); return lu.code ? null : lu.valeur; });
      return v[0] && v[1] ? v : null;
    },
    verifierEtape: function (q, r) {
      const D = MEP.divisions4N2, lu = r ? MEP.lireFormule(r) : { code: 'vide' }, f = D.resultat(q);
      if (lu.code) return lu.code === 'vide' || lu.code === 'parenthese' || lu.code === 'signes' ? lu.code : 'ecriture';
      if (/(^|[^\d,])0\d/.test(r)) return 'zeros';
      const v = MEP.reel(r);
      if (v.erreur) return v.erreur === 'zero' ? 'denominateur_nul' : 'ecriture';
      if (!v.egale(D.q(f))) return 'faux';
      const l = exo.facteurs(r), x = [q.a, q.b], y = D.inverse(q), meme = function (a, b) { return l[0].egale(D.q(a)) && l[1].egale(D.q(b)); }, moins = function (a) { return [-a[0], a[1]]; };
      return l && (meme(x, y) || meme(y, x) || meme(moins(x), moins(y)) || meme(moins(y), moins(x))) ? 'juste' : 'forme';
    },
    temps: function () {
      const D = MEP.divisions4N2;
      return [
        { titre: 'Étape intermédiaire', echec: 'clore',
          remarques: { vide: 'Il faut écrire un calcul !', ecriture: 'Le calcul n’est pas écrit correctement !', parenthese: 'Le calcul n’est pas écrit correctement : vérifie les parenthèses !', signes: 'Le calcul n’est pas écrit correctement : un nombre négatif écrit après le signe × doit être entre parenthèses !', zeros: 'Supprime les zéros inutiles !', forme: 'Ton calcul a la bonne valeur, mais on te demande un produit de deux facteurs : le premier nombre, puis l’inverse du second.' },
          messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', faux: 'Faux ! Le calcul intermédiaire n’est pas celui attendu !' },
          consigne: function (q, champ) { return [D.p('Écris d’abord ce quotient sous la forme d’un produit, sans calculer. La touche a/b écrit une barre de fraction :'), MEP.html('p', {}, [q.nom + ' = ', champ('reponse')])]; },
          saisie: { type: 'expressions', touches: function () { return D.CHIFFRES.concat('×', [['/', 'a/b', 'barre de fraction']], '−', '(', ')'); }, max: 22 },
          verifier: function (q, r) { return exo.verifierEtape(q, r); },
          solution: function (q) { return D.produitDe([q.a, q.b], D.inverse(q)); },
          autresJustes: function (q) { return D.autresProduits(q); },
          exemples: function (q) {
            const x = [q.a, q.b], y = D.inverse(q), f = D.resultat(q);
            return [[D.produitDe(x, [q.c, q.d]) + '×2', D.q([2 * q.a * q.c, q.b * q.d]).egale(D.q(f)) ? 'forme' : 'faux'], [D.fr(f), 'forme'], ['5×(3', 'parenthese'], ['5×', 'ecriture'], ['3/0×5', 'denominateur_nul'], ['5×−3', 'signes'], ['05×3', 'zeros']];
          },
          explication: function (q) { return [D.phrase(q), D.lignes(q, true)]; } },
        D.tempsResultat()];
    },
    aide: function (zone) { MEP.divisions4N2.aideDivision(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
