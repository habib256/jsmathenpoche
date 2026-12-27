/*
 * 6N2grandeur.js — ordres de grandeur d’une somme, d’une différence, d’un produit
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LETTRES = 'ABCDEFGHIJ';
  const texte = function (n) { return MEP.nb(n).texte(); };
  // Tous les calculs portent sur des entiers inférieurs à 2^53 : ils sont exacts.
  const calculer = function (op, l) { return l.reduce(function (x, y) { return op === '+' ? x + y : op === '−' ? x - y : x * y; }); };
  const arrondi = function (n, p) { return Math.floor((n + p / 2) / p) * p; }; // p : 10, 100, 1 000…
  const rang = function (n) { return Math.pow(10, String(n).length - 1); };

  const G = MEP.grandeur = {
    // Un terme proche de g, sans jamais l'égaler ; l'écart reste petit devant le rang de l'arrondi.
    autour: function (g, op, alea) {
      const p = Math.min(rang(g), 1000000);
      return g + alea.signe() * alea.entier(1, op === '×' ? Math.floor((3 * g + 30 * p) / (20 * p)) : Math.floor((4 * g + 3 * p) / (2 * p)));
    },
    // g : valeurs arrondies ; arrondis : rang de l'arrondi du premier nombre, puis des suivants
    question: function (numero, op, g, arrondis, alea) {
      let a;
      do a = g.map(function (x) { return G.autour(x, op, alea); }); while (op !== '×' && calculer(op, a) % 10 === 0);
      return { lettre: LETTRES[numero - 1], op: op, a: a, g: g, arrondis: arrondis };
    },
    solution: function (q) { return calculer(q.op, q.g); },
    exact: function (q) { return calculer(q.op, q.a); },
    // Autres ordres de grandeur défendables : résultat exact arrondi, ou calcul fait avec d'autres arrondis des nombres.
    autres: function (q) {
      const exact = G.exact(q), juste = G.solution(q), l = [];
      const ajouter = function (v) { if (v !== exact && v !== juste && 4 * Math.abs(v - exact) <= exact && l.indexOf(v) < 0) l.push(v); };
      for (let p = 10; p <= 10 * exact; p *= 10) {
        ajouter(arrondi(exact, p));
        ajouter(calculer(q.op, q.a.map(function (n) { return arrondi(n, p); })));
      }
      [1, 10].forEach(function (k) { ajouter(calculer(q.op, q.a.map(function (n) { return rang(n) > k ? arrondi(n, rang(n) / k) : n; }))); }); // un ou deux chiffres gardés
      return l;
    },
    // Produits : l'original accepte une réponse à 8 % près de la solution, arrondie au même rang.
    acceptee: function (q, n) {
      return q.op === '×' && 100 * Math.abs(n - G.solution(q)) <= 8 * G.solution(q) && n % (q.arrondis[0] * q.arrondis[1] / 10) === 0;
    },
    verifier: function (q, reponse) {
      const code = MEP.numeration.verifier(reponse, G.solution(q));
      if (code !== 'faux') return code;
      const n = Number(reponse.replace(/ /g, '')), juste = G.solution(q), ecart = Math.abs(n - juste), petit = Math.min(q.arrondis[0], q.arrondis[1]);
      if (G.acceptee(q, n)) return 'juste';
      if (n === G.exact(q)) return 'exact';
      if (G.autres(q).indexOf(n) >= 0) return 'autre';
      if (q.op === '×' ? 100 * ecart <= 8 * juste || 100 * ecart <= 20 * juste && n % (q.arrondis[0] * q.arrondis[1] / 10) === 0
        : ecart === petit || ecart === 2 * petit || ecart === 3 * petit) return 'arrondi';
      return 'faux';
    },
    conseil: function (q) {
      const a = texte(q.arrondis[0]), b = texte(q.arrondis[1]), mot = q.op === '×' ? 'facteur' : 'terme';
      if (q.a.length > 2) return 'arrondis le premier ' + mot + ' à ' + a + ' près et les deux autres à ' + b + ' près.';
      return a === b ? 'arrondis chaque ' + mot + ' à ' + a + ' près.' : 'arrondis le premier ' + mot + ' à ' + a + ' près et le deuxième à ' + b + ' près.';
    },
    messageArrondi: function (q) { const t = G.conseil(q); return t[0].toUpperCase() + t.slice(1); },
    messageExact: function (q) { return 'Attention ! Tu dois donner un ordre de grandeur de ' + q.lettre + ', et non pas sa valeur exacte !'; },
    remarqueAutre: function (q) { return 'Ta réponse est aussi un ordre de grandeur possible. Ici, on attend une autre précision : ' + G.conseil(q); },
    calcul: function (q) { return q.a.map(texte).join(' ' + q.op + ' '); },
    consigne: function (q) { return q.lettre + ' est proche de {reponse}'; },
    explication: function (q) { return q.lettre + ' est proche de ' + texte(G.solution(q)) + '. Regarde la solution détaillée.'; },
    exemples: function (q) {
      const juste = G.solution(q), autre = G.autres(q).filter(function (n) { return !G.acceptee(q, n); })[0], pres = juste + q.arrondis[0] * q.arrondis[1] / 10;
      const e = [[MEP.saisi(G.exact(q)), 'exact'], [MEP.saisi(10 * juste), 'faux']];
      if (q.op !== '×') e.push([MEP.saisi(juste + Math.min(q.arrondis[0], q.arrondis[1]))]); // 'arrondi', ou 'autre' si la valeur est défendable
      else {
        if (G.acceptee(q, pres)) e.push([MEP.saisi(pres), 'juste']);
        e.push([MEP.saisi(juste + 1)]);
      }
      if (autre) e.push([MEP.saisi(autre), 'autre']);
      if (juste > 999) e.push([String(juste), 'ecriture']);
      return e;
    },
    // Le calcul, puis, quand la question est terminée, la solution détaillée, même après une bonne réponse.
    figure: function (q, zone) {
      const h = MEP.html, nom = { '+': 'la somme', '−': 'la différence', '×': 'le produit' }[q.op];
      const cadre = h('div', { style: 'padding: 6px 10px; font-size: 21px' }, h('p', { style: 'margin: 6px 0; font-size: 26px; font-weight: bold' }, q.lettre + ' = ' + G.calcul(q)));
      zone.append(cadre);
      return {
        bloquer: function () {
          cadre.append(h('h2', { style: 'margin: 10px 0 4px; font-size: 21px' }, 'Solution détaillée'));
          q.a.forEach(function (n, i) { cadre.append(h('div', {}, texte(n) + ' est proche de ' + texte(q.g[i]) + '.')); });
          cadre.append(h('div', {}, 'Donc ' + nom + ' est proche de ' + q.g.map(texte).join(' ' + q.op + ' ') + ' = ' + texte(G.solution(q)) + '.'),
            h('div', { style: 'margin-top: 8px' }, 'Remarque : la valeur exacte de ' + q.lettre + ' est ' + texte(G.exact(q)) + '.'));
        }
      };
    },
    // exemples : [calcul, [[nombre, valeur proche], …], calcul approché, valeur exacte]
    aide: function (zone, intro, exemples) {
      const coller = function (t) { return t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + String.fromCharCode(160)); }; // pas de coupure dans un nombre
      const h = function (b, a, c) { return MEP.html(b, a, typeof c === 'string' ? coller(c) : c); };
      zone.append(h('p', {}, intro));
      exemples.forEach(function (e, i) {
        zone.append(h('p', {}, ['Exemple ' + (i + 1) + ' : ', h('strong', {}, e[0])]),
          h('ul', {}, e[1].map(function (l) { return h('li', {}, l[0] + ' est proche de ' + l[1] + '.'); }).concat(h('li', {}, 'On calcule de tête : ' + e[2] + '. La valeur exacte est ' + e[3] + '.'))));
      });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
