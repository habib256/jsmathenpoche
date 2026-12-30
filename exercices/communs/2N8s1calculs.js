/*
 * 2N8s1calculs.js — équations avec un quotient, énoncés et corrections (2N8 séries 2 et 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Se sert de 3N7s1fonctions.js (MEP.fonctions3N7) et de 3N7s3calculs.js (MEP.calculs3N7).
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const C = function () { return MEP.calculs3N7; };
  const E = function (n) { return F().ecrit(n, 0); };
  const P = function (c) { return F().ecrirePoly({ c: c, d: 0 }); };

  const D = MEP.calculs2N8 = {
    // « définie sur [a ; b] » : q.de et q.a en dixièmes
    sur: function (q) { return 'sur [' + F().ecrit(q.de, 1) + ' ; ' + F().ecrit(q.a, 1) + ']'; },
    definie: function (q) { return 'La fonction $' + q.f + '$ est définie ' + D.sur(q) + ' par $' + q.f + '(x) = ' + F().ecrirePoly(q.P) + '$.'; },
    // Corrections à dessiner une seule fois, que la réponse soit juste ou fausse
    tracer: function (lecture, objets) {
      let fait = false;
      const f = function () { if (!fait) { fait = true; lecture.corriger(objets()); } };
      return { corriger: f, bloquer: function () { lecture.bloquer(); f(); } };
    },
    // Tableau de valeurs (série 3) : l'énoncé commun, avec l'ensemble de définition
    consigneTableau: function (q, champ, ensemble) {
      const l = C().tableau.consigne(q, champ);
      l.splice(0, 2, F().p('La fonction $' + q.f + '$ est définie sur ' + ensemble + ' par :'));
      return l;
    },
    // Points déjà trouvés, puis la courbe à la dernière question, sur l'ensemble de définition seulement
    figureTableau: function (q, zone) {
      const f = C().tableau.js(q), point = function (i) { return ['point', q.x[i] / 2, f(q.x[i] / 2), '', { style: 1 }]; };
      const d = MEP.dessinerRepere(zone, { x: Object.assign({ pas: 1, nom: 'x' }, q.cadre.x), y: Object.assign({ nom: 'y' }, q.cadre.y), titre: 'Points de la courbe représentative de ' + q.f, objets: q.x.slice(0, q.i).map(function (x, i) { return point(i); }) });
      const o = { style: 2, de: q.x[0] / 2, a: q.x[9] / 2, bornes: true };
      if (!q.P) o.coupure = -q.b;
      return { bloquer: function () { d.ajouter((q.i === 9 ? [['courbe', f, 'C_' + q.f, o]] : []).concat([point(q.i)])); } };
    },
    // Écriture du calcul de P(x), sans les termes nuls ; coefficients entiers, x écrit en français
    calculer: function (c, x) {
      let t = '';
      for (let i = c.length - 1; i >= 0; i--) if (c[i]) t += (t ? c[i] < 0 ? ' − ' : ' + ' : c[i] < 0 ? '−' : '') + (i ? (Math.abs(c[i]) === 1 ? '' : Math.abs(c[i]) + '×') + C().par(x) + ['', '', '²', '³'][i] : Math.abs(c[i]));
      return t;
    },
    // (ax + b)² = 0 après avoir transposé : un seul antécédent
    double: function (alea) {
      const n = function (a, b) { return C().relatif(alea, a, b); };
      return F().jusqua(function () {
        const a = n(2, 13), b = n(2, 13), d = n(2, 100), c = d + b * b;
        return 100 * b % a || Math.abs(c) > 100 || Math.abs(c) < 2 ? null : { sorte: 'double', a: a, b: b, d: d, c: [c, 2 * a * b, a * a] };
      });
    },
    // (ax + b)/(kx + e) = d, soit (a − dk)x + (b − de) = 0 ; valeur interdite et solution au centième exact
    quotient: function (alea) {
      const n = function (a, b) { return C().relatif(alea, a, b); };
      return F().jusqua(function () {
        const a = n(2, 13), b = n(2, 13), k = n(2, 13), e = n(2, 13), d = n(2, 10), u = a - d * k, v = b - d * e;
        return !u || !v || a * e === b * k || 100 * e % k || 100 * v % u ? null : { sorte: 'quotient', haut: [b, a], bas: [e, k], d: d, c: [v, u] };
      });
    },
    formule: function (q) { return q.sorte === 'quotient' ? '(' + P(q.haut) + ')/(' + P(q.bas) + ')' : C().formule(q); },
    domaine: function (q) { return q.sorte === 'quotient' ? '$x$ désigne un nombre réel différent de ' + F().ecrit(-100 * q.bas[0] / q.bas[1], 2) + '.' : '$x$ désigne un nombre réel.'; },
    definition: function (q) { // une fraction est écrite seule sur sa ligne
      const debut = D.domaine(q) + ' La fonction $' + q.f + '$ est définie par', p = q.f + '(x) = ' + D.formule(q);
      return q.sorte === 'quotient' ? [debut + ' :', MEP.formule(p, null, { bloc: true })] : [debut + ' $' + p + '$.'];
    },
    antecedents: function (q) { return q.sorte === 'quotient' ? [F().ecrit(-100 * q.c[0] / q.c[1], 2)] : C().antecedents(q); },
    resoudre: function (q) {
      if (q.sorte !== 'quotient') return C().resoudre(q);
      const d = E(q.d), s = D.antecedents(q)[0], eq = [D.formule(q) + ' = ' + d, P(q.haut) + ' = ' + d + '(' + P(q.bas) + ')', P(q.haut) + ' = ' + P([q.d * q.bas[0], q.d * q.bas[1]]), P(q.c) + ' = 0'];
      return [MEP.lignesFormules(eq.map(function (t) { return ['', t]; })), 'L’antécédent de ' + d + ' est $' + E(-q.c[0]) + ' ÷ ' + C().par(E(q.c[1])) + ' = ' + s + '$. Ce nombre n’est pas la valeur interdite ' + F().ecrit(-100 * q.bas[0] / q.bas[1], 2) + '.'];
    }
  };
})(typeof window !== 'undefined' ? window : global);
