/*
 * 3N3s6ex6.js — « Identités remarquables (niveau 3) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const R = function () { return MEP.radicaux3N3s4; };
  const exo = {
    id: '3N3s6ex6',
    titre: 'Identités remarquables (niveau 3)',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'ecriture', 'zeros', 'non_simplifie']); },
    get messages() { return R().textes(R().MESSAGES, ['faux', 'signe', 'valeur_exacte']); },
    // Deux couples M, N : questions 1 à 5, puis 6 à 10
    preparer: function (alea) {
      const S = R().S, e = function () { return alea.entier(2, 10); }, simple = R().simple, par = function (x) { return '(' + x + ')'; };
      const couple = function (devant, exclu) { return R().jusqua(function () { return { a: e(), b: e(), c: devant ? e() : 1, d: devant ? e() : 1 }; }, function (t) { return t.a !== t.b && t.b !== exclu && simple(t.a) && simple(t.b) && !simple(t.a * t.b); }); };
      const premier = couple(false, 0);
      return [premier, couple(true, premier.b)].reduce(function (serie, t) {
        const u = [t.c, t.a], v = [t.d, t.b], M = S([u, v]), N = S([u, [-t.d, t.b]]), A = t.c * t.c * t.a, B = t.d * t.d * t.b, k = 2 * t.c * t.d, x = R().extraire(t.a * t.b);
        const w = S([u]), z = S([v]), carre = function (n, m) { return n === 1 ? '(√(' + m + '))²' : n + '²×(√(' + m + '))²'; };
        const milieu = '2×' + (t.c > 1 ? t.c + '×' + t.d + '×' : '') + '√(' + t.a + ')×√(' + t.b + ')';
        const q = function (nom, calcul, lignes, fin, dire, plus) {
          return R().libre({ phrase: ['On pose $M=' + M + '$ et $N=' + N + '$.', 'Calcule et donne la réponse la plus simple possible (utilise un brouillon si tu en as besoin) :'], nom: nom, ecrit: '', calcul: calcul, dire: dire, simplifie: plus ? 'C’est juste, mais ce n’est pas fini : réduis, et simplifie la racine carrée !' : 'C’est juste, mais réduis encore ton résultat !',
            correction: [[nom, lignes[0]]].concat(lignes.slice(1).concat(S(fin)).map(function (l) { return ['', l]; })), essais: plus ? [[A + B + (plus > 0 ? '+' : '−') + k + '√' + t.a * t.b, 'non_simplifie']] : [[S(fin) + '+√7−√7', 'non_simplifie']] });
        };
        const square = function (nom, s) { return q(nom + '²', par(s > 0 ? M : N) + '²', [par(s > 0 ? M : N) + '²', carre(t.c, t.a) + (s > 0 ? '+' : '−') + milieu + '+' + carre(t.d, t.b), S([[A + B], [s * k, t.a * t.b]]), A + B + (s > 0 ? '+' : '−') + k + '×' + x[0] + '√(' + x[1] + ')'], [[A + B], [s * k * x[0], x[1]]], 'On utilise $(a' + (s > 0 ? '+' : '−') + 'b)²=a²' + (s > 0 ? '+' : '−') + '2ab+b²$, puis on simplifie la racine carrée :', s); };
        return serie.concat(
          q('M+N', par(M) + '+' + par(N), [M + '+' + N], [[2 * t.c, t.a]], 'On réduit la somme :'),
          q('M−N', par(M) + '−' + par(N), [M + '−(' + N + ')', M + '−' + w + '+' + z], [[2 * t.d, t.b]], 'Attention à la suppression des parenthèses après le signe − :'),
          q('M×N', par(M) + '×' + par(N), [par(M) + par(N), carre(t.c, t.a) + '−' + carre(t.d, t.b), A + '−' + B], [[A - B]], 'On utilise $(a+b)(a−b)=a²−b²$ :'),
          square('M', 1), square('N', -1));
      }, []);
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    consigne: function (q, champ) { return q.phrase.map(function (p) { return R().p(p); }).concat(R().lignes([[q.nom, '{reponse}']], champ)); },
    regles: function (zone) { R().regles(zone); },
    aide: function (zone) {
      R().aide(zone, ['Exemple avec $P=9√(2)+13√(6)$ et $Q=9√(2)−13√(6)$. On écrit les nombres entre parenthèses, puis on développe.', [['P−Q', '9√(2)+13√(6)−(9√(2)−13√(6))'], ['', '9√(2)+13√(6)−9√(2)+13√(6)'], ['', '26√(6)']],
        'Pour un carré ou un produit, on utilise une identité remarquable.', [['Q²', '(9√(2)−13√(6))²'], ['', '9²×(√(2))²−2×9×13×√(2)×√(6)+13²×(√(6))²'], ['', '162−234√(12)+1014'], ['', '1176−468√(3)']], 'On n’oublie pas de simplifier : $√(12)=2√(3)$.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
