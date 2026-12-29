/*
 * 5N4s3ex9.js — « Exprimer en fonction de … »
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
    id: '5N4s3ex9',
    titre: 'Exprimer en fonction de …',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_reduite: 'Correct, mais il faut réduire l’expression !', un: 'Correct, mais on n’écrit pas le facteur 1 !', zero: 'Correct, mais on n’écrit pas un terme égal à 0 !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, l = numero < 6 ? 'n' : alea.un(L.LETTRES), i = '_' + l + '_', entier = 'La lettre _n_ désigne un nombre entier quelconque. Exprime en fonction de _n_';
      const une = function (enonce, question, etapes, v, fin) { return { enonce: enonce, question: question, etapes: etapes, champs: { reponse: { v: v } }, fin: fin || '' }; };
      let a = numero === 8 || numero === 9 ? alea.entier(3, 7) : alea.entier(3, 12), b = numero === 8 || numero === 9 ? alea.entier(3, 8) : alea.entier(3, 12);
      if (numero === 9) { const t = L.jusqua(function () { return [alea.entier(3, 7), alea.entier(3, 8)]; }, function (t) { return t[0] * t[1] <= 30; }); a = t[0]; b = t[1]; }
      const sur = ' Exprime en fonction de ' + i + ', sous forme développée et réduite :';
      const q = [
        function () {
          return { enonce: entier + ' les nombres suivants :', questions: ['l’entier qui suit _n_ : ', 'l’entier qui précède _n_ : ', 'le double de l’entier _n_ : '], etapes: ['On ajoute 1 pour passer à l’entier suivant : _n_ + 1. On soustrait 1 pour l’entier précédent : _n_ − 1. Le double de _n_ est 2 × _n_ = 2_n_.'],
            champs: { r1: { v: 'n+1', titre: 'Entier suivant' }, r2: { v: 'n−1', titre: 'Entier précédent' }, r3: { v: '2n', titre: 'Double' } } };
        },
        function () { return une(entier + ', sous forme développée :', 'le double de l’entier qui suit _n_ : ', ['L’entier qui suit _n_ est _n_ + 1. Son double est :', '$2(n+1) = 2n+2'], '2n+2'); },
        function () { return une(entier + ', sous forme réduite :', 'la somme de _n_ et de l’entier suivant : ', ['L’entier suivant est _n_ + 1. La somme est :', '$n+n+1 = 2n+1'], '2n+1'); },
        function () { return une(entier + ', sous forme réduite :', 'la somme de _n_, de l’entier qui le précède et de l’entier qui le suit : ', ['L’entier précédent est _n_ − 1 et l’entier suivant est _n_ + 1. La somme est :', '$n+n−1+n+1 = 3n'], '3n'); },
        function () { return une(entier + ', sous forme réduite :', 'le double de la somme de l’entier qui précède _n_ et de l’entier qui suit _n_ : ', ['L’entier précédent est _n_ − 1 et l’entier suivant est _n_ + 1. Le double de leur somme est :', '$2(n−1+n+1) = 2×2n = 4n'], '4n'); },
        function () { return une(i + ' est un nombre de la table de multiplication par ' + a + '.' + sur, 'le nombre suivant dans cette table : ', ['Dans la table de ' + a + ', on passe d’un nombre au suivant en ajoutant ' + a + '.'], l + '+' + a); },
        function () { return une('Voici trois objets. Le premier pèse ' + i + ' kg. Le deuxième pèse ' + a + ' kg de plus que le premier. Le troisième pèse ' + b + ' fois plus que le premier.' + sur, 'la masse totale des trois objets, en kg : ', ['Les masses sont ' + i + ', ' + i + ' + ' + a + ' et ' + b + i + '. La masse totale est :', '$' + l + '+' + l + '+' + a + '+' + b + l + ' = ' + (b + 2) + l + '+' + a], b + 2 + l + '+' + a); },
        function () { return une('Un magazine coûte ' + i + ' €. Un livre coûte ' + a + ' € de plus que le magazine.' + sur, 'le prix de ' + b + ' livres, en euros : ', ['Un livre coûte ' + i + ' + ' + a + ' euros. Le prix de ' + b + ' livres est :', '$' + b + '(' + l + '+' + a + ') = ' + b + l + '+' + a * b], b + l + '+' + a * b); },
        function () { return une('Matthieu a ' + a + ' ans. Son frère Brian a ' + i + ' années de plus que lui. Leur père Benjamin a ' + b + ' fois l’âge de Brian.' + sur, 'l’âge de Benjamin : ', ['Brian a ' + a + ' + ' + i + ' ans. L’âge de Benjamin est :', '$' + b + '(' + a + '+' + l + ') = ' + a * b + '+' + b + l], b + l + '+' + a * b); },
        function () { return une('Mathilde a ' + a + ' ans de plus que Lucie, mais ' + b + ' ans de moins que Nathalie. On note ' + i + ' l’âge de Lucie.' + sur, 'l’âge de Nathalie : ', ['Mathilde a ' + i + ' + ' + a + ' ans. Nathalie a ' + b + ' ans de plus que Mathilde :', '$' + l + '+' + a + '+' + b + ' = ' + l + '+' + (a + b)], l + '+' + (a + b)); }
      ][numero - 1]();
      return { enonce: q.enonce, questions: q.questions || [q.question], champs: q.champs, correction: q.etapes, lettres: [l], sans: ['×', '(', ')', '²'], lignes: [], note: '' };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) {
      const L = MEP.litteral5N4, noms = Object.keys(q.champs);
      return [L.p(q.enonce)].concat(q.questions.map(function (t, i) { return MEP.html('p', {}, L.italique(t).concat(champ(noms[i]))); }));
    },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    exemples: function (q) {
      const L = MEP.litteral5N4, n = Object.keys(q.champs)[0], v = q.champs[n].v, l = q.lettres[0], avec = function (t) { const c = {}; c[n] = t; return L.avec(q, c); };
      return [[avec(v + '+' + l + '−' + l), 'non_reduite'], [avec(v + '+1'), 'faux'], [avec(l), 'faux'], [avec(v + '+0'), 'zero'], [avec(l + '2'), 'envers'], [avec(v + '+'), 'ecriture']].concat(/^[a-z]/.test(v) ? [[avec('1' + v), 'un']] : [], n === 'r1' ? [[avec(''), 'incomplet'], [L.avec(q, { r2: 'n+1' }), 'faux'], [L.avec(q, { r3: 'n+2' }), 'faux']] : []);
    },
    aide: function (zone) {
      const L = MEP.litteral5N4;
      L.aide(zone, ['Pour passer d’un nombre entier au suivant, on ajoute 1. Pour passer au précédent, on soustrait 1.', 'Exprimer un nombre en fonction de _t_, c’est écrire le calcul qui le donne, avec la lettre _t_.', 'Exemple : un CD coûte _t_ €, un livre coûte 5 € de moins que le CD. Quel est le prix de 4 livres et d’un CD ?', 'Un livre coûte _t_ − 5 euros. On écrit le prix total, puis on développe et on réduit :']);
      zone.append(MEP.lignesFormules([['P', '4(t−5)+t'], ['', '4t−20+t'], ['', '5t−20']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
