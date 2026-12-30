/*
 * 4G2s5ex3.js — « Une longueur n’est pas le côté d’un triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const H = function () { return MEP.thales4G2; };
  const exo = {
    id: '4G2s5ex3',
    titre: 'Une longueur n’est pas le côté d’un triangle',
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/4G2s1thales'],
    remarques: { equivalente: 'Cette égalité est juste, mais écris celle que l’on obtient en regroupant les termes en x !', vide: 'Il faut compléter les réponses !', incomplet: 'Il faut compléter toutes les réponses !', lettres: 'Une longueur se note avec deux points différents de la figure !', ecriture: 'Un nombre est mal écrit !', approche: 'Tu y es presque : écris la valeur exacte !', ailleurs: 'C’est vrai, mais pars des quotients donnés par la propriété de Thalès !' },
    messages: { egalite: 'Faux ! Cette égalité n’est pas celle de Thalès !', produits: 'Faux ! Vérifie les produits en croix !', regrouper: 'Faux ! Développe, puis regroupe les termes en x !', renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', resultat: 'Faux ! Vérifie ton calcul !', plusieurs: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); } },
    // Longueurs données au dixième, pour que les produits s'arrêtent au centième. Même figure pour les questions 1 à 7.
    nouvelle: function (alea) {
      const q = H().tirer(alea, { rapport: alea.un([[1, 4], [1, 3], [3, 5], [2, 3], [3, 4], [4, 5]]) });
      q.cote = alea.entier(0, 1); // 0 : on cherche AI ; 1 : on cherche AJ
      return q;
    },
    preparer: function (alea) { return exo.nouvelle(alea); },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, cas: alea.entier(0, 1) }, numero < 8 ? partie.serie : exo.nouvelle(alea)); },
    // Rôles selon le côté : x cherché, X le grand côté, r le reste donné ; p et g les longueurs connues, m leur différence.
    roles: function (q) { return q.cote ? { x: 'AJ', X: 'AC', r: 'JC', p: 'AI', g: 'AB', m: 'IB' } : { x: 'AI', X: 'AB', r: 'IB', p: 'AJ', g: 'AC', m: 'JC' }; },
    nb: function (q, r) { return MEP.saisi(MEP.decimal(q.L[r], 2)); },
    donnees: function (q) { const o = exo.roles(q); return [o.p, o.g, o.r]; },
    places: function (q) {
      const k = q.numero, o = exo.roles(q), G = ['AB', 'AC'], P = ['AI', 'AJ'], R = ['IB', 'JC'], resultat = function (nom, r) { return { genre: 'resultat', nom: nom, vaut: q.L[r] }; }, f = { genre: 'rapports', pose: q.cas ? [P, G, R] : [G, P, R], fixes: ['n1', 'd1'] };
      if (k === 1) return [{ genre: 'rapports', pose: H().PAIRES }];
      if (k === 5) return [resultat('r', o.x)];
      if (k === 6) return [f];
      return k === 7 ? [resultat('r1', o.X), resultat('r2', o.x)] : [f, resultat('r', o.x)];
    },
    calcul: function (q) { return q.numero > 1 && q.numero < 5; }, // questions 2 à 4 : avec la lettre x
    produit: function (q) { const o = exo.roles(q); return MEP.saisi(MEP.decimal(q.L[o.p] * q.L[o.r], 4)); },
    solution: function (q) {
      const o = exo.roles(q), v = function (r) { return exo.nb(q, r); };
      if (q.numero === 2) return { n1: v(o.p), d1: v(o.g), n2: 'x', d2: 'x+' + v(o.r) };
      if (q.numero === 3) return { p1: v(o.g), p2: 'x', p3: v(o.p), p4: 'x+' + v(o.r) };
      if (q.numero === 4) return { c: v(o.m), p: exo.produit(q) };
      return H().solution(q, exo.places(q));
    },
    juger: function (q, r) {
      const o = exo.roles(q), v = function (x) { return exo.nb(q, x); }, E = { p: v(o.p), g: v(o.g), m: v(o.m), x: 'x', X: 'x+' + v(o.r), r: v(o.r) }, noms = Object.keys(exo.solution(q)), mal = [];
      const est = function (nom, cle) { return MEP.comparerExpressions(r[nom], E[cle]).code === 'juste'; };
      noms.forEach(function (n) { if (MEP.lireFormule(r[n]).code) mal.push(n); });
      if (mal.length) return { code: 'ecriture', fautes: [] };
      const suite = function (l) { return noms.every(function (n, i) { return est(n, l[i]); }); };
      if (q.numero === 2) { // n1 d1 n2 d2 : a/b = c/d et toutes ses formes (renversée, membres échangés, moyens échangés)
        const formes = function (a, b, c, d) { return [[a, b, c, d], [c, d, a, b], [b, a, d, c], [d, c, b, a], [a, c, b, d], [b, d, a, c], [c, a, d, b], [d, b, c, a]]; };
        if (formes('p', 'g', 'x', 'X').some(suite)) return { code: 'juste', fautes: [] };
        if (formes('p', 'm', 'x', 'r').concat(formes('g', 'm', 'X', 'r')).some(suite)) return { code: 'ailleurs', fautes: [] };
        const l = formes('p', 'g', 'x', 'X').map(function (s) { return noms.filter(function (n, i) { return !est(n, s[i]); }); }).sort(function (a, b) { return a.length - b.length; })[0];
        return { code: 'egalite', fautes: l };
      }
      if (q.numero === 3) {
        if (suite(['g', 'x', 'p', 'X']) || suite(['x', 'g', 'p', 'X'])) return { code: 'juste', fautes: [] };
        const f = [];
        if (!(est('p1', 'g') && est('p2', 'x') || est('p1', 'x') && est('p2', 'g'))) f.push('p1', 'p2');
        if (!est('p3', 'p')) f.push('p3');
        if (!est('p4', 'X')) f.push('p4');
        return { code: 'produits', fautes: f };
      }
      const c = MEP.lireNombre(r.c), p = MEP.lireNombre(r.p);
      if (!c.valeur || !p.valeur) return { code: 'ecriture', fautes: [] };
      const f = [], juste = MEP.lireNombre(v(o.m)).valeur, but = MEP.lireNombre(exo.produit(q)).valeur;
      if (!c.valeur.egale(juste)) f.push('c');
      if (!p.valeur.egale(but)) f.push('p');
      if (!f.length) return { code: 'juste', fautes: [] };
      if (c.valeur.signe() !== 0 && p.valeur.fois(juste).egale(c.valeur.fois(but))) return { code: 'equivalente', fautes: [] };
      return { code: 'regrouper', fautes: f };
    },
    verifier: function (q, r) {
      if (!exo.calcul(q)) return H().verifier(q, exo.places(q), r);
      const l = Object.keys(exo.solution(q)), vides = l.filter(function (n) { return !r[n]; }).length;
      return vides ? (vides === l.length ? 'vide' : 'incomplet') : exo.juger(q, r).code;
    },
    fautes: function (q, r) { return exo.calcul(q) ? exo.juger(q, r).fautes : H().fautes(q, exo.places(q), r); },
    exemples: function (q) {
      const s = exo.solution(q), k = q.numero, o = exo.roles(q), v = function (r) { return exo.nb(q, r); }, avec = function (x) { return Object.assign({}, s, x); };
      if (k === 2) return [[{ n1: s.d2, d1: 'x', n2: s.d1, d2: s.n1 }, 'juste'], [{ n1: s.n1, d1: 'x', n2: s.d1, d2: s.d2 }, 'juste'], [{ n1: s.n1, d1: s.d1, n2: 'x', d2: v(o.r) + '+x' }, 'juste'], [{ n1: s.n1, d1: v(o.m), n2: 'x', d2: v(o.r) }, 'ailleurs'], [avec({ d2: v(o.r) }), 'egalite'], [avec({ n1: s.d1, d1: s.n1 }), 'egalite'], [avec({ d2: 'x+' }), 'ecriture'], [avec({ n1: '' }), 'incomplet']];
      if (k === 3) return [[avec({ p1: 'x', p2: s.p1 }), 'juste'], [avec({ p4: 'x' }), 'produits'], [avec({ p3: s.p1, p1: s.p3 }), 'produits'], [avec({ p1: '' }), 'incomplet']];
      if (k === 4) { const deux = function (t) { return MEP.saisi(MEP.lireNombre(t).valeur.fois(MEP.nb(2))); }; return [[{ c: deux(s.c), p: deux(s.p) }, 'equivalente'], [avec({ c: v(o.g) }), 'regrouper'], [avec({ p: v(o.r) }), v(o.p) === '1' ? 'juste' : 'regrouper'], [avec({ c: '' }), 'incomplet']]; }
      const l = H().exemples(q, exo.places(q));
      if (k === 1 || k === 6) { const t = Object.assign({}, s), u = Object.assign({}, s), x = u.d3; t.n3 = t.n2; t.d3 = t.d2; u.d3 = u.d2; u.d2 = x; l.push([t, 'double'], [u, 'rapports']); }
      return l;
    },
    explication: function (q) {
      const o = exo.roles(q), T = MEP.t4, n = function (r) { return T.nom(q, r); }, v = function (r) { return H().nombre(q.L[r]); }, k = q.numero, produit = MEP.decimal(q.L[o.p] * q.L[o.r], 4).texte();
      if (k === 1) return 'Chaque côté du triangle ' + n('AIJ') + ' correspond à un côté du triangle ' + n('ABC') + '.';
      if (k === 2) return n(o.r) + ' n’est le côté d’aucun des deux triangles, mais ' + n(o.X) + ' = ' + n(o.x) + ' + ' + n(o.r) + ' = x + ' + v(o.r) + '.';
      if (k === 3) return 'Les produits en croix sont égaux : ' + v(o.g) + ' × x = ' + v(o.p) + ' × (x + ' + v(o.r) + ').';
      if (k === 4) return v(o.g) + 'x = ' + v(o.p) + 'x + ' + v(o.p) + ' × ' + v(o.r) + ', donc ' + v(o.g) + 'x − ' + v(o.p) + 'x = ' + produit + ', c’est-à-dire ' + v(o.m) + 'x = ' + produit + '.';
      if (k === 5) return 'x = ' + produit + ' ÷ ' + v(o.m) + ' = ' + v(o.x) + '. Donc ' + n(o.x) + ' = ' + H().mesure(q, o.x) + '.';
      if (k === 6) return n('AB') + ' − ' + n('AI') + ' = ' + n('IB') + ' et ' + n('AC') + ' − ' + n('AJ') + ' = ' + n('JC') + '.';
      return H().lignes([n(o.m) + ' = ' + n(o.g) + ' − ' + n(o.p) + ' = ' + v(o.g) + ' − ' + v(o.p) + ' = ' + H().mesure(q, o.m)].concat(k === 7 ? H().regle(q, o.X, o.r, o.g, o.m) : [], H().regle(q, o.x, o.r, o.p, o.m)));
    },
    consigne: function (q, champ) {
      const T = MEP.t4, h = MEP.html, f = MEP.fraction, n = function (r) { return T.nom(q, r); }, v = function (r) { return H().nombre(q.L[r]); }, k = q.numero, o = exo.roles(q), s = function (l) { return h('span', { style: 'white-space:nowrap' }, l); }, l = exo.calcul(q) ? [] : exo.places(q);
      if (k === 1) return [T.p('Données : (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.'), H().situation(q, champ), T.p('Donc, d’après la propriété de Thalès, on a :'), H().rapports(q, l[0], champ)];
      const donnees = T.p(k === 6 ? 'Données : (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.' : H().donnees(q, exo.donnees(q))), x = function () { return h('i', {}, 'x'); };
      if (k < 6) {
        const m = [donnees, T.p(['D’après la propriété de Thalès, on a : ', s([f(n('AI'), n('AB')), ' = ', f(n('AJ'), n('AC')), ' = ', f(n('IJ'), n('BC'))]), '. On veut calculer ' + n(o.x) + '.'])];
        if (k === 2) return m.concat(T.p(['On pose ' + n(o.x) + ' = ', x(), '. Écris une égalité de deux quotients avec ', x(), ' et les longueurs données :']), h('p', {}, MEP.rapports(2, champ)));
        m.push(T.p(['En posant ' + n(o.x) + ' = ', x(), ', on obtient : ', s([f(v(o.p), v(o.g)), ' = ', f('x', 'x + ' + v(o.r))]), '.']));
        if (k === 3) return m.concat(T.p(['L’égalité des produits en croix donne : ', s([champ('p1'), ' × ', champ('p2')]), ' = ', s([champ('p3'), ' × (', champ('p4'), ')'])]));
        m.push(T.p(['Les produits en croix donnent : ', s([v(o.g) + ' × ', x(), ' = ' + v(o.p) + ' × (', x(), ' + ' + v(o.r) + ')']), '. On développe le membre de droite, puis on regroupe les termes en ', x(), ' à gauche :']));
        return m.concat(k === 4 ? T.p([s([champ('c'), ' × ', x(), ' = ', champ('p')])]) : T.p([s([v(o.m) + ' × ', x(), ' = ' + MEP.decimal(q.L[o.p] * q.L[o.r], 4).texte()]), '. Donc ', s([x(), ' = ', champ('r')]), '.']));
      }
      const m = [T.p(h('strong', {}, k < 8 ? 'Deuxième méthode' : 'Calcul complet')), T.p(['Rappel : si a, b, c et d sont quatre nombres non nuls avec b ≠ d et si ', s([f('a', 'b'), ' = ', f('c', 'd')]), ', alors on a aussi ', s([f('a', 'b'), ' = ', f('c', 'd'), ' = ', f('a − c', 'b − d')]), '.']), donnees];
      if (k === 7) return m.concat(T.p(['À l’aide de la propriété de Thalès et du rappel, on a : ', s([f(n('AB'), n('AC')), ' = ', f(n('AI'), n('AJ')), ' = ', f(n('IB'), n('JC'))]), '. Avec cette relation et les données, on obtient :']), H().resultats(q, champ, [['r1', o.X], ['r2', o.x]]));
      m.push(T.p('La propriété de Thalès et le rappel permettent de démontrer que :'), H().rapports(q, l[0], champ));
      return k === 6 ? m : m.concat(H().resultats(q, champ, [['r', o.x]]));
    },
    figure: function (q, zone) { H().figure(q, zone); },
    aide: function (zone) {
      const T = MEP.t4;
      H().aide(zone);
      zone.append(T.p('US n’est pas le côté d’un des deux triangles. Première méthode : on pose RU = x, alors RS = x + US, et l’on résout l’équation obtenue avec les produits en croix.'),
        T.p(['Exemple : RV = 2 cm, RT = 5 cm et US = 6 cm. ', MEP.fraction('2', '5'), ' = ', MEP.fraction('x', 'x + 6'), ', donc 5x = 2(x + 6), 5x = 2x + 12, 3x = 12 et x = 4.']),
        T.p(['Deuxième méthode : ', MEP.fraction('RU', 'RV'), ' = ', MEP.fraction('RS', 'RT'), ' = ', MEP.fraction('US', 'VT'), '. Ici VT = 5 − 2 = 3 cm, donc RU = 2 × 6 ÷ 3 = 4 cm.']));
    },
    saisie: function (q) {
      if (!exo.calcul(q)) return H().saisie(q, exo.places(q));
      const chiffres = MEP.t4.DECIMAL;
      if (q.numero === 4) return { type: 'champs', touches: chiffres, max: 8, champs: { c: { etiquette: 'Coefficient de x' }, p: { etiquette: 'Membre de droite' } } };
      const c = {};
      Object.keys(exo.solution(q)).forEach(function (n) { c[n] = { max: 9, etiquette: { n: 'Numérateur', d: 'Dénominateur', p: 'Facteur' }[n[0]] }; });
      return { type: 'expressions', lettres: ['x'], touches: chiffres.concat('x', '+', '−'), champs: c };
    },
    outils: ['calculatrice']
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
