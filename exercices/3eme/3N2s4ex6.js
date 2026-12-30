/*
 * 3N2s4ex6.js — « Différence de deux carrés (niveau 2) »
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
    id: '3N2s4ex6',
    titre: 'Différence de deux carrés (niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    get remarques() { return MEP.factoriser3N2.remarques(['un', 'zero', 'reduire']); },
    get messages() { return MEP.factoriser3N2.messages(['ligne1', 'autre1', 'final', 'autre_final', 'faux', 'autre', 'partiel', 'identite', 'moins']); },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, S = MEP.lignesLitterales.S, p = F.p, s = F.s, nom = 'ABCDE'[numero - 1], M = '−';
      const t = numero === 1 ? [1, alea.entier(3, 9)] : numero === 5 ? F.paire(alea, 2, 9, 2, 9) : F.paire(alea, 3, 9, 3, 9);
      const a = t[0], b = (numero === 2 || numero === 4 ? -1 : 1) * t[1], c = F.autre(alea, numero === 5 ? 2 : 3, 9, [t[1]]), carre = p(a, b) + '²';
      let depart, brut, net, moins; // brut : facteurs avec parenthèses ; net : facteurs réduits ; moins : facteurs avec l'erreur de signe
      if (numero === 3) { depart = c * c + M + carre; brut = [c + M + p(a, b), c + '+' + p(a, b)]; net = [S([[c - b, ''], [-a, 'x']]), S([[c + b, ''], [a, 'x']])]; moins = [c + M + a + 'x+' + b, net[1]]; }
      else if (numero === 5) { depart = carre + M + p(1, -c) + '²'; brut = [p(a, b) + M + p(1, -c), p(a, b) + '+' + p(1, -c)]; net = [s(a - 1, b + c), s(a + 1, b - c)]; moins = [s(a, b) + M + 'x' + M + c, net[1]]; }
      else { depart = carre + M + c * c; brut = [p(a, b) + M + c, p(a, b) + '+' + c]; net = [s(a, b - c), s(a, b + c)]; }
      const fin = '(' + net[0] + ')(' + net[1] + ')', ligne = '[' + brut[0] + '][' + brut[1] + ']', pieges = moins ? [['moins', '(' + moins[0] + ')(' + moins[1] + ')']] : [['identite', '(' + net[0] + ')²']];
      const o = { textes: { identite: 'Attention ! a²−b² = (a−b)(a+b)' }, dire: 'On utilise $a²−b²=(a−b)(a+b)$ avec $a=' + (numero === 3 ? c : s(a, b)) + '$ et $b=' + (numero === 3 ? s(a, b) : numero === 5 ? s(1, -c) : c) + '$ :', justes: [{ r: '(' + net[1] + ')(' + net[0] + ')' }], essais: [[{ r: '(' + net[0] + '+0)(' + net[1] + ')' }, 'reduire'], [{ r: ligne }, 'reduire']] };
      if (numero > 3) return F.direct(nom, depart, fin, [ligne, fin], Object.assign(o, { ligne: { pieges: pieges } }));
      o.phrase = 'Factorise l’expression $' + nom + '$.'; o.note = '$' + c * c + '$ est le carré de $' + c + '$, donc $' + nom + '=' + (numero === 3 ? c + '²' + M + carre : carre + M + c + '²') + '$.' + (numero === 3 ? ' Attention aux signes !' : '');
      o.justes.push({ f: brut[1], g: brut[0] }, { f: net[0], g: net[1] });
      return F.question(nom, depart, [
        { n: ['f', 'g'], genre: 'deux', facteurs: 'libres', t: '[{f}][{g}]', sol: brut, attendue: fin, pieges: pieges, dire: 'Écris $' + nom + '$ sous la forme d’un produit.', nom: 'Première ligne', faux: 'ligne1', autre: 'autre1' },
        { n: 'r', genre: 'fact', sol: fin, attendue: fin, pieges: pieges, lineaire: true, dire: 'Réduis chaque facteur pour obtenir l’écriture factorisée.', nom: 'Écriture factorisée', faux: 'final', autre: 'autre_final' }
      ], o);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On reconnaît $a²−b²=(a−b)(a+b)$, où $a$ ou $b$ peut être une expression entre parenthèses.',
        [['G', '(6y+1)²−100'], ['', '(6y+1)²−10²', 'a = 6y+1 et b = 10'], ['', '[(6y+1)−10][(6y+1)+10]', 'on applique l’identité'], ['', '(6y−9)(6y+11)', 'on réduit chaque facteur']],
        'Si l’expression entre parenthèses est soustraite, le signe de chacun de ses termes change : $10−(6y+1)=10−6y−1$.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
