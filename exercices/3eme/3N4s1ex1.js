/*
 * 3N4s1ex1.js — « Résolution d’équations »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s1ex1',
    titre: 'Résolution d’équations',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer', 'nul', 'entier', 'non_simplifie', 'moins_un', 'denominateur']); },
    get messages() { return S().messages(['faux', 'coefficient', 'constante', 'membre', 'quotient', 'solution', 'signe', 'arrondi']); },
    // Questions 1 et 2 : ax + b = c ; question 3 : ax + b + dx = c ; questions 4 et 5 : ax + b + c(dx + e) = f.
    tirer: function (numero, alea) {
      const s = S(), x = alea.un(['a', 'b', 'c', 'x', 'y', 'z']);
      const t = s.jusqua(function () {
        const a = [0].concat(alea.melange([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]));
        if (numero < 3) return { e: s.l([[a[1], x], [a[2], '']]), c: a[1], k: a[2], d: a[3] };
        if (numero === 3) return { e: s.l([[a[1], x], [a[2], ''], [a[4], x]]), c: a[1] + a[4], k: a[2], d: a[3] };
        return { e: s.l([[a[1], x], [a[2], '']]) + (a[3] > 0 ? '+' : '') + s.n(a[3]) + '(' + s.l([[a[4], x], [a[5], '']]) + ')', dev: s.l([[a[1], x], [a[2], ''], [a[3] * a[4], x], [a[3] * a[5], '']]), c: a[1] + a[3] * a[4], k: a[2] + a[3] * a[5], d: a[6] };
      }, function (u) { return Math.abs(u.c) > 1 && u.k !== 0 && u.d !== u.k; });
      const n = t.d - t.k, plus = t.k > 0 ? '+' : '−', lignes = [[null, t.e + ' = ' + s.n(t.d)]], champs = [], corr = [[null, t.e + ' = ' + s.n(t.d)]], fin = s.ecrit(n, t.c), fraction = s.ecrit(n, t.c, true);
      const c = { n: 'c1', g: 'n', v: s.n(t.c), e: 'Nombre devant ' + x + ', première ligne', f: 'coefficient', max: 4 };
      if (numero > 2) {
        champs.push(c);
        lignes.push([null, '{c1}' + x + plus + (numero === 3 ? Math.abs(t.k) : '{k}') + ' = ' + s.n(t.d)]);
        if (numero > 3) { champs.push({ n: 'k', g: 'n', v: String(Math.abs(t.k)), e: 'Nombre après le signe ' + plus, f: 'constante', max: 4 }); corr.push([null, t.dev + ' = ' + s.n(t.d), 'on développe']); }
        corr.push([null, s.l([[t.c, x], [t.k, '']]) + ' = ' + s.n(t.d), 'on réduit']);
        champs.push(Object.assign({}, c, { n: 'c2', e: 'Nombre devant ' + x + ', deuxième ligne' }));
      }
      lignes.push([null, (numero > 2 ? '{c2}' + x : s.mono(t.c, x)) + ' = {n1}'], [null, x + ' = ({num})/({den})']);
      champs.push({ n: 'n1', g: 'n', v: s.n(n), e: 'Membre de droite', f: 'membre', max: 4 }, { n: ['num', 'den'], g: 'p', v: [n, t.c], e: ['Numérateur', 'Dénominateur'], f: 'quotient', max: 4 }, { n: 'sol', g: 'q', v: [n, t.c], e: 'Solution', f: 'solution', max: 8 });
      corr.push([null, s.mono(t.c, x) + ' = ' + s.n(n), t.k > 0 ? 'on soustrait ' + t.k : 'on ajoute ' + -t.k], [null, x + ' = (' + s.n(n) + ')/(' + s.n(t.c) + ')', 'on divise par ' + s.n(t.c)]);
      if (fraction !== s.n(n) + '/' + s.n(t.c)) corr.push([null, x + ' = ' + fraction]);
      if (fin !== fraction) corr.push([null, x + ' = ' + fin]);
      return { lettres: [x], nombres: true, avec: [',', '/'], bas: ['Résous l’équation suivante :', { l: lignes }, 'La solution est : {sol}', 'Donne la solution sous sa forme la plus simple : un nombre entier, un nombre décimal ou une fraction.'], champs: champs, corr: [{ l: corr }],
        textes: { coefficient: 'Le nombre qui multiplie ' + x + ' est faux !', constante: 'Le nombre ajouté ou soustrait est faux !', membre: 'Le membre de droite est faux !', quotient: 'Le quotient est faux !', solution: 'La solution est fausse !' } };
    },
    aide: function (zone) {
      S().aide(zone, ['On développe si nécessaire, on réduit, on isole le terme qui contient la lettre, puis on divise les deux membres.', { l: [[null, '7n+3+2(n−4) = 1'], [null, '7n+3+2n−8 = 1', 'on développe'], [null, '9n−5 = 1', 'on réduit'], [null, '9n = 6', 'on ajoute 5 aux deux membres'], [null, 'n = 6/9 = 2/3', 'on divise les deux membres par 9']] },
        'Si la division ne tombe pas juste, garde la fraction et simplifie-la : une valeur arrondie n’est pas la solution.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
