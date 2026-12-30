/*
 * 3N2s4ex8.js — « Facteur commun (niveau 2) »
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
    id: '3N2s4ex8',
    titre: 'Facteur commun (niveau 2)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    get remarques() { return MEP.factoriser3N2.remarques(['un', 'zero', 'reduire', 'crochets']); },
    get messages() { return MEP.factoriser3N2.messages(['ligne1', 'autre1', 'ligne2', 'autre2', 'ligne3', 'autre3', 'faux', 'autre', 'partiel', 'moins']); },

    tirer: function (numero, alea) {
      const F = MEP.factoriser3N2, p = F.p, s = F.s, e = function (a, b) { return alea.entier(a, b); }, nom = 'ABCDE'[numero - 1], M = '−';
      let c, depart, crochet, sans, net, moins; // (c)[crochet], puis crochet sans parenthèses, puis réduit ; moins : l'erreur de signe
      if (numero === 1) {
        const a2 = e(2, 9), t = F.paire(alea, 3, 9, 3, 9), a5 = F.autre(alea, 2, 9, [a2, t[1]]);
        c = s(1, a2); depart = '(' + c + ')' + p(t[0], -t[1]) + '+' + a5 + '(' + c + ')'; crochet = p(t[0], -t[1]) + '+' + a5; sans = s(t[0], -t[1]) + '+' + a5; net = s(t[0], a5 - t[1]);
      } else if (numero === 3) {
        const t = F.paire(alea, 2, 9, 2, 9), a3 = F.autre(alea, 3, 9, [t[1]]);
        c = s(t[0], t[1]); depart = '(' + c + ')²' + M + a3 + '(' + c + ')'; crochet = '(' + c + ')' + M + a3; sans = c + M + a3; net = s(t[0], t[1] - a3);
      } else {
        const t = numero === 5 ? F.paire(alea, 2, 5, 1, 6) : F.paire(alea, 2, 5, 2, 7), b = numero === 5 ? t[1] : -t[1];
        let U, V;
        if (numero === 2) { U = [1, e(2, 7)]; const v = F.paire(alea, 2, 9, 2, 9); V = [v[0], -v[1]]; }
        else if (numero === 4) { const u = F.paire(alea, 2, 9, 1, 4, function (x) { return x[0] !== t[0]; }); U = [u[0], -u[1]]; V = [1, F.autre(alea, 2, 7, [u[1]])]; }
        else { const v = F.paire(alea, 2, 9, 1, 4, function (x) { return x[0] !== t[0] && x[1] !== t[1]; }); U = [t[0], b]; V = [v[0], -v[1]]; }
        c = s(t[0], b); depart = (numero === 5 ? '(' + c + ')²' : '(' + c + ')' + p(U[0], U[1])) + M + '(' + c + ')' + p(V[0], V[1]); crochet = p(U[0], U[1]) + M + p(V[0], V[1]);
        const suite = function (k) { return s(U[0], U[1]) + s(-V[0], k * V[1]).replace(/^(?!−)/, '+'); }; sans = suite(-1); moins = suite(1); net = s(U[0] - V[0], U[1] - V[1]);
      }
      const C = '(' + c + ')', fin = C + '(' + net + ')', pieges = moins ? [['moins', C + '(' + moins + ')']] : [];
      const o = { dire: '$' + C + '$ est un facteur commun aux deux termes de $' + nom + '$ :' };
      if (numero > 3) return F.direct(nom, depart, fin, [C + '[' + crochet + ']', C + '[' + sans + ']', fin], Object.assign(o, { ligne: { pieges: pieges }, justes: [{ r: '(' + net + ')' + C }], essais: [[{ r: C + '[' + sans + ']' }, 'reduire'], [{ r: C + '[' + crochet + ']' }, 'reduire']] }));
      o.phrase = 'Complète les étapes de la factorisation de l’expression $' + nom + '$.'; if (numero === 3) o.note = '$C$ peut s’écrire $' + C + C + depart.slice(depart.indexOf('²') + 1) + '$.';
      o.justes = [{ f: crochet, g: c }, { f: c, g: sans }, { l2: '[' + sans + ']' + C, l3: '(' + net + ')' + C }];
      o.essais = [[{ l2: C + '[' + crochet + ']' }, 'crochets'], [{ l3: C + '[' + sans + ']' }, 'reduire']].concat(moins ? [[{ g: moins }, 'moins']] : []);
      return F.question(nom, depart, [
        { n: ['f', 'g'], genre: 'deux', facteurs: 'libres', t: '({f})[{g}]', sol: [c, crochet], attendue: fin, pieges: pieges, dire: '$' + C + '$ est le facteur commun, donc…', nom: 'Première ligne', faux: 'ligne1', autre: 'autre1' },
        { n: 'l2', genre: 'fact', facteurs: 'developpes', sol: C + '[' + sans + ']', attendue: fin, pieges: pieges, dire: 'Supprime les parenthèses dans le deuxième facteur.', nom: 'Deuxième ligne', faux: 'ligne2', autre: 'autre2' },
        { n: 'l3', genre: 'fact', sol: fin, attendue: fin, pieges: pieges, lineaire: true, dire: 'Réduis le deuxième facteur pour obtenir la factorisation attendue.', nom: 'Troisième ligne', faux: 'ligne3', autre: 'autre3' }
      ], o);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Le facteur commun peut être une expression entre parenthèses. On l’écrit une seule fois, puis on met le reste entre crochets.',
        [['G', '(6y−7)(y+8)−(6y−7)(9y−5)'], ['', '(6y−7)[(y+8)−(9y−5)]', '(6y−7) est le facteur commun'], ['', '(6y−7)[y+8−9y+5]', 'on supprime les parenthèses'], ['', '(6y−7)(−8y+13)', 'on réduit']],
        'Attention : après un signe −, on change le signe de chaque terme de la parenthèse supprimée.', 'Un carré est un produit : $(6y−7)²=(6y−7)(6y−7)$.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
