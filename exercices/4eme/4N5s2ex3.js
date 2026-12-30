/*
 * 4N5s2ex3.js — « Forme ax + b = cx + d »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // partie.serie : trois équations. A : ax + b = cx + d (questions 1 à 5) ; B et C : ax − b = cx − d (6 à 8, puis 9 et 10).
  const exo = {
    id: '4N5s2ex3',
    titre: 'Forme ax + b = cx + d',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/5N4balance', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !', operation: 'Écris aussi l’opération devant le nombre !' },
    messages: { faux: 'Faux !', non_reduite: 'Faux ! Il faut réduire ta réponse !' },
    preparer: function (alea) {
      const J = MEP.guide4N5.jusqua, e = function (min, max) { return alea.entier(min, max); };
      const A = J(function () { const a = e(5, 12), b = e(8, 46), c = e(2, 12), x = e(4, 10); return { a: a, b: b, c: c, x: x, d: (a - c) * x + b }; }, function (q) { return q.c < q.a - 1 && q.d > 8 && q.d < 80; });
      A.p = J(function () { return [e(2, 14), e(2, 14)]; }, function (p) { return p[0] < A.x - 1 && p[1] > A.x + 1 || p[1] < A.x - 1 && p[0] > A.x + 1; });
      const B = function (autre) { return J(function () { const q = { a: e(2, 10), b: e(2, 10), c: e(2, 10), d: e(2, 10) }; q.k = q.a - q.c; q.x = (q.b - q.d) / q.k; return q; }, function (q) { return q.b !== q.d && q.c < q.a - 1 && q.x % 1 === 0 && !(autre && autre.a === q.a && autre.c === q.c); }); };
      const b = B();
      return [A, b, B(b)];
    },
    tirer: function (numero, alea, partie) {
      const s = partie && partie.serie || exo.preparer(alea), G = MEP.guide4N5, d = s[numero < 6 ? 0 : numero < 9 ? 1 : 2], a = d.a, b = d.b, c = d.c, k = a - c, x = G.n(d.x), D = d.d;
      const C = function (but, max) { return { but: String(but), max: max || 5 }; }, S = function (but) { return { but: but, signe: true, max: 6 }; };
      const plus = '$' + a + 'x+' + b + '=' + c + 'x+' + D + '$', moins = '$' + a + 'x−' + b + '=' + c + 'x−' + D + '$', r = G.n(b - D), groupe = function (bon, l) { return { but: bon, choix: l.map(function (t, i) { return [String(i), t]; }) }; };
      let t;
      if (numero === 1) t = { pesee: { gauche: a + 'x+' + b, droite: c + 'x+' + D, x: d.x }, essaisFaits: d.p, lignes: ['On cherche la solution de l’équation ' + plus + '. Pour cela, on teste des nombres avec la balance.', 'Écris une valeur de $x$ et appuie sur « Pesée ». Recommence jusqu’à l’équilibre : les pesées ne coûtent aucun essai. Puis valide ta réponse.'],
        cor: ['Pour $x=' + x + '$, à gauche : $' + a + '×' + x + '+' + b + '=' + (a * d.x + b) + '$ ; à droite : $' + c + '×' + x + '+' + D + '=' + (a * d.x + b) + '$.', 'La balance est en équilibre : la solution est ' + x + '.'] };
      else if (numero === 2) t = { essais: 1, lignes: ['La balance représente l’équation ' + plus + '. Chaque boule marquée $x$ pèse $x$ grammes ; une boule marquée $' + Math.max(c, 7) + 'x$ en remplace ' + Math.max(c, 7) + '.', 'On enlève les ' + c + ' boules du plateau de droite : la balance penche à gauche. Que faut-il faire pour rétablir l’équilibre ?', '{o}'],
        champs: { o: { but: 'b', choix: alea.melange([['a', 'Enlever ' + b + ' g à droite'], ['b', 'Enlever ' + c + ' boules à gauche'], ['c', 'Enlever ' + D + ' g à gauche']]) } }, figure: { balance: [a + 'x+' + b, String(D)], etat: 'gauche', fin: [k + 'x+' + b, String(D)] },
        cor: ['On enlève aussi ' + c + ' boules à gauche.', 'Ainsi : $' + a + 'x−' + c + 'x+' + b + '=' + D + '$, soit $' + k + 'x+' + b + '=' + D + '$.'] };
      else if (numero === 3) t = { lignes: ['On enlève donc la même quantité aux deux membres de l’équation ' + plus + ', pour qu’il n’y ait plus de terme en $x$ à droite.', '$' + a + 'x−{o1}+' + b + '=' + c + 'x−{o2}+' + D + '$', 'Soit, après réduction : {g} $=' + D + '$.'],
        champs: { o1: C(c + 'x'), o2: C(c + 'x'), g: C(k + 'x+' + b, 8) }, cor: ['On enlève $' + c + 'x$ aux deux membres : $' + a + 'x−' + c + 'x+' + b + '=' + c + 'x−' + c + 'x+' + D + '$.', 'Soit $' + k + 'x+' + b + '=' + D + '$.'] };
      else if (numero === 4) t = { lignes: ['L’équation ' + plus + ' est devenue $' + k + 'x+' + b + '=' + D + '$.', 'On fait maintenant la même opération sur les deux membres pour n’avoir que le terme en $x$ à gauche.', '$' + k + 'x+' + b + '{o1}=' + D + '{o2}$', 'Soit $' + k + 'x=$ {s}.'],
        champs: { o1: S('−' + b), o2: S('−' + b), s: C(D - b) }, cor: ['On enlève ' + b + ' aux deux membres : $' + k + 'x+' + b + '−' + b + '=' + D + '−' + b + '$.', 'Soit $' + k + 'x=' + (D - b) + '$.'] };
      else if (numero === 5) t = { lignes: ['L’équation ' + plus + ' est devenue $' + k + 'x=' + (D - b) + '$.', 'On divise les deux membres par un même nombre pour trouver $x$.', '$(' + k + 'x)/{o1}=' + (D - b) + '/{o2}$', 'Soit $x=$ {s}.'],
        champs: { o1: C(k), o2: C(k), s: C(x) }, cor: ['On divise les deux membres par ' + k + ' : $(' + k + 'x)/' + k + '=' + (D - b) + '/' + k + '$.', 'Soit $x=' + x + '$.'] };
      else if (numero === 6) { const l = ['Enlever $' + a + 'x$', 'Enlever $' + c + 'x$', 'Ajouter ' + b, 'Ajouter ' + D]; t = { colonnes: 2, lignes: ['On veut résoudre l’équation ' + moins + ' : on veut d’abord que le terme en $x$ disparaisse du membre de droite.', 'Que doit-on faire dans le membre de droite ?', '{c1}', 'Et dans le membre de gauche, pour que l’égalité reste vérifiée ?', '{c2}', 'On obtient $' + a + 'x{o1}−' + b + '=' + c + 'x{o2}−' + D + '$, soit {g} $=−' + D + '$.'],
        champs: { c1: groupe('1', l), c2: groupe('1', l), o1: S('−' + c + 'x'), o2: S('−' + c + 'x'), g: C(k + 'x−' + b, 8) }, cor: ['On enlève $' + c + 'x$ à chaque membre : $' + a + 'x−' + c + 'x−' + b + '=' + c + 'x−' + c + 'x−' + D + '$.', 'Soit $' + k + 'x−' + b + '=−' + D + '$.'] }; }
      else if (numero === 7) { const l = ['Enlever $' + k + 'x$', 'Ajouter ' + b, 'Enlever ' + b, 'Ajouter ' + D]; t = { colonnes: 2, lignes: ['L’équation ' + moins + ' est devenue $' + k + 'x−' + b + '=−' + D + '$. On veut maintenant que le terme en $x$ soit seul dans le membre de gauche.', 'Que doit-on faire dans le membre de gauche ?', '{c1}', 'Et dans le membre de droite ?', '{c2}', 'On obtient $' + k + 'x−' + b + '{o1}=−' + D + '{o2}$, soit $' + k + 'x=$ {s}.'],
        champs: { c1: groupe('1', l), c2: groupe('1', l), o1: S('+' + b), o2: S('+' + b), s: C(r) }, cor: ['On ajoute ' + b + ' à chaque membre : $' + k + 'x−' + b + '+' + b + '=−' + D + '+' + b + '$.', 'Soit $' + k + 'x=' + r + '$.'] }; }
      else if (numero === 8) { const l = ['Enlever ' + k, 'Diviser par ' + k, b - D === k ? 'Multiplier par ' + k : b > D ? 'Enlever ' + (b - D) : 'Ajouter ' + (D - b), 'Diviser par $x$']; t = { colonnes: 2, lignes: ['L’équation ' + moins + ' est devenue $' + k + 'x=' + r + '$. On veut maintenant trouver $x$.', 'Que doit-on faire dans le membre de gauche ?', '{c1}', 'Et dans le membre de droite ?', '{c2}', 'On obtient $(' + k + 'x)/{o1}=(' + r + ')/{o2}$, soit $x=$ {s}.'],
        champs: { c1: groupe('1', l), c2: groupe('1', l), o1: C(k), o2: C(k), s: C(x) }, cor: ['On divise chaque membre par ' + k + ' : $(' + k + 'x)/' + k + '=(' + r + ')/' + k + '$.', 'Soit $x=' + x + '$.'] }; }
      else if (numero === 9) t = { lignes: ['On veut résoudre l’équation ' + moins + '. Pour supprimer le terme en $x$ du membre de droite, on retranche {t} aux deux membres.', '$' + a + 'x{o1}−' + b + '=' + c + 'x{o2}−' + D + '$, soit $ {g}−' + b + '=−' + D + '$', 'Pour que le terme en $x$ soit seul dans le membre de gauche, on ajoute {n} aux deux membres.', '$ {h}−' + b + '{p1}=−' + D + '{p2}$, soit {u} $=$ {v}.'], echange: ['u', 'v'],
        champs: { t: C(c + 'x'), o1: S('−' + c + 'x'), o2: S('−' + c + 'x'), g: C(k + 'x'), n: C(b), h: C(k + 'x'), p1: S('+' + b), p2: S('+' + b), u: C(k + 'x'), v: C(r) },
        cor: ['On retranche $' + c + 'x$ : $' + a + 'x−' + c + 'x−' + b + '=' + c + 'x−' + c + 'x−' + D + '$, soit $' + k + 'x−' + b + '=−' + D + '$.', 'On ajoute ' + b + ' : $' + k + 'x−' + b + '+' + b + '=−' + D + '+' + b + '$, soit $' + k + 'x=' + r + '$.'] };
      else t = { lignes: ['L’équation ' + moins + ' est devenue $' + k + 'x=' + r + '$. On divise les deux membres par {n}.', '$(' + k + 'x)/{o1}=(' + r + ')/{o2}$, soit $x=$ {s}.', 'La solution de l’équation est donc {u}.'],
        champs: { n: C(k), o1: C(k), o2: C(k), s: C(x), u: C(x) }, cor: ['On divise les deux membres par ' + k + ' : $(' + k + 'x)/' + k + '=(' + r + ')/' + k + '$, soit $x=' + x + '$.', 'On vérifie : $' + a + '×' + G.p(d.x) + '−' + b + '=' + G.n(a * d.x - b) + '$ et $' + c + '×' + G.p(d.x) + '−' + D + '=' + G.n(c * d.x - D) + '$.'] };
      return { lettres: [3, 6, 7, 9].indexOf(numero) >= 0 ? ['x'] : [], A: d, t: [t] };
    },
    temps: function (q) {
      const l = MEP.guide4N5.temps(q);
      if (q.t[0].pesee) l[0].figure = function (q2, zone, champ) {
        const B = MEP.balance5N4, f = MEP.formule, h = MEP.html, d = q.A, g = [d.a, d.b], D = [d.c, d.d];
        zone.append(champ('balance'), h('p', {}, h('strong', {}, 'Deux pesées déjà faites :')), h('div', { style: 'display:flex;flex-wrap:wrap;justify-content:center' }, d.p.map(function (x) {
          const t = { x: x }, u = B.valeur(t, g), v = B.valeur(t, D), boite = h('div', { style: 'flex:1 1 250px;max-width:420px;margin:4px' }, h('p', {}, ['Pour ', f('x = ' + x), ' :']));
          B.dessiner(boite, { gauche: B.membre(g), droite: B.membre(D), etat: B.etat(u, v), etiquettes: false });
          boite.append(h('p', {}, ['à gauche : ', f(B.calcul(t, g))]), h('p', {}, ['à droite : ', f(B.calcul(t, D))]));
          return boite;
        })));
      };
      return l;
    },
    aide: function (zone) {
      const I = MEP.ineg;
      zone.append(I.para('On regroupe les termes en $x$ dans un membre et les nombres dans l’autre, en faisant à chaque fois la même opération sur les deux membres.'), I.para('Exemple : $20x−11=15x+4$.'), I.liste([
        'On enlève $15x$ aux deux membres : $20x−15x−11=15x−15x+4$, soit $5x−11=4$.', 'On ajoute 11 aux deux membres : $5x−11+11=4+11$, soit $5x=15$.', 'On divise les deux membres par 5 : $(5x)/5=15/5$, soit $x=3$.'], true), I.para('On vérifie : $20×3−11=49$ et $15×3+4=49$.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
