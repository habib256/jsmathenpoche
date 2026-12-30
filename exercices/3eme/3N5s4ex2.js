/*
 * 3N5s4ex2.js — « Inéquations simultanées »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; }, R = function () { return MEP.resoudre3N5; };
  const lignes = function (l) { return { l: l.map(function (t) { return [null, t]; }) }; };
  const deux = function (q, un, autre) { return q.echange ? [autre, un] : [un, autre]; };
  const exo = {
    id: '3N5s4ex2',
    titre: 'Inéquations simultanées',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'exercices/communs/3N5s3resoudre'],
    // Genres : 1, solutions entre a et b ; 2, une demi-droite ; 3, pas de solution. Les trois sortent aux questions 1 à 3, 4 à 6, puis 7, 9 et 10. La question 8 reprend le système de la question 7.
    preparer: function (alea) {
      const g = [0, 1, 2].map(function () { return alea.melange([1, 2, 3]); }), genres = g[0].concat(g[1], g[2][0], g[2]);
      const suite = genres.map(function (genre, rang) { return I().jusqua(function () { return exo.probleme(alea, genre, rang + 1); }, function (q) { return q; }); });
      suite[7] = suite[6];
      return { suite: suite.map(function (q) { return Object.assign({ ordre: alea.melange(['gauche', 'droite', 'milieu', 'dehors']) }, q); }) };
    },
    // x s a et x t b, avec a < b ; e et f : les deux inéquations telles qu'elles sont données.
    probleme: function (alea, genre, numero) {
      const i = I(), a = alea.entier(-8, 4), b = a + alea.entier(3, 9), large = alea.entier(0, 1), sens = alea.entier(0, 1), p = large ? '≤' : '<', g = large ? '≥' : '>', x = alea.un(['a', 'b', 'c', 'x', 'y', 'z']);
      if (!a || !b) return null;
      const s = genre === 1 ? g : genre === 3 ? p : sens ? p : g, t = genre === 1 ? p : genre === 3 ? g : sens ? p : g;
      const q = { x: x, a: a, b: b, s: s, t: t, large: large, bon: genre === 1 ? 'milieu' : genre === 3 ? 'rien' : sens ? 'gauche' : 'droite', echange: alea.entier(0, 1) === 1, genre: numero < 4 ? 'phrase' : numero < 7 ? 'systeme' : numero < 9 ? 'isoler' : 'complexe' };
      const l = i.l, E = function (m, n) { return alea.entier(m, n); }, C = i.contraire;
      if (numero === 7 || numero === 8) {
        const d = E(-6, 6), f = E(-6, 6), c = 2 * a - d, e = f - b;
        return c && d && e && f && Object.assign(q, { e: l([[2, x], [-c, '']]) + ' ' + s + ' ' + i.n(d), f: l([[e, ''], [1, x]]) + ' ' + t + ' ' + i.n(f) });
      }
      if (numero < 9) return Object.assign(q, { e: x + ' ' + s + ' ' + i.n(a), f: x + ' ' + t + ' ' + i.n(b) });
      const forme = E(0, 3), d = E(1, 7), k = E(2, 3), m = E(2, 5), h = E(1, 7), n = m + E(2, 3), w = b * (n - m);
      // m et n : coefficients de x dans la seconde inéquation ; w = b(n − m)
      const r = [
        [k * a + d, l([[d, ''], [k, x]]) + ' ' + s + ' ' + i.n(k * a + d), w - h, l([[m, x], [h, '']]) + ' ' + C(t) + ' ' + l([[n, x], [h - w, '']])],
        [k * a - d, l([[k, x], [-d, '']]) + ' ' + s + ' ' + i.n(k * a - d), w + h, l([[m, x], [-h, '']]) + ' ' + C(t) + ' ' + l([[n, x], [-w - h, '']])],
        [k * a + d, i.n(d) + ' ' + s + ' ' + l([[-k, x], [k * a + d, '']]), w + h, l([[h, ''], [-m, x]]) + ' ' + t + ' ' + l([[-n, x], [w + h, '']])],
        [k * a - d, i.n(d) + ' ' + C(s) + ' ' + l([[d - k * a, ''], [k, x]]), h - w, l([[-n, x], [h, '']]) + ' ' + C(t) + ' ' + l([[h - w, ''], [-m, x]])]
      ][forme];
      return r[0] && r[2] && Object.assign(q, { e: r[1], f: r[3] });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ choisir: numero === 8 }, partie.serie.suite[numero - 1]); },
    intervalle: function (q, nom) {
      const i = I(), p = q.large ? '≤' : '<', g = q.large ? '≥' : '>', A = i.intervalle(p, q.a), B = i.intervalle(g, q.b);
      return { gauche: A, droite: B, dehors: A + ' ∪ ' + B, milieu: i.intervalle(g, q.a).split(';')[0] + ';' + i.intervalle(p, q.b).split(';')[1] }[nom];
    },
    // Axe dont les deux bornes s'appellent m et n
    cache: function (q, nom) {
      const svg = MEP.axe(exo.intervalle(q, nom), { bornes: [I().n(q.a), I().n(q.b)], nombres: false });
      ['m', 'n'].forEach(function (t, k) { svg.append(MEP.formuleSvg(t, { x: k ? 190.7 : 117.3, y: 86, taille: 22, ancre: 'milieu', gras: true })); });
      svg.setAttribute('aria-label', 'Axe avec deux bornes, m puis n. Partie coloriée : ' + { gauche: 'à gauche de m', droite: 'à droite de n', milieu: 'entre m et n', dehors: 'à gauche de m et à droite de n' }[nom] + (q.large ? ', bornes comprises' : ', bornes exclues'));
      return svg;
    },
    // Les solutions de chaque inéquation au-dessus du même axe ; x0 laisse la place d'écrire l'inéquation à gauche
    bandes: function (bornes, bandes) {
      const svg = MEP.axe(null, { x0: 100, bornes: bornes, bandes: bandes });
      svg.setAttribute('aria-label', 'Axe : solutions de ' + bandes.map(function (b) { return b.nom; }).join(' et de ') + ' coloriées sur deux lignes');
      return MEP.html('div', { style: 'max-width:420px;margin:6px auto' }, svg);
    },
    dire: function (q) {
      const i = I(), a = '$' + i.n(q.a) + '$', b = '$' + i.n(q.b) + '$', p = q.large ? 'inférieurs ou égaux à ' : 'strictement inférieurs à ', g = q.large ? 'supérieurs ou égaux à ' : 'strictement supérieurs à ';
      return { milieu: 'Les nombres qui vérifient les deux inéquations sont à la fois ' + g + a + ' et ' + p + b + '.', gauche: 'Un nombre ' + p.replace('eurs', 'eur').replace('égaux', 'égal') + a + ' est aussi inférieur à ' + b + ' : les solutions sont les nombres ' + p + a + '.',
        droite: 'Un nombre ' + g.replace('eurs', 'eur').replace('égaux', 'égal') + b + ' est aussi supérieur à ' + a + ' : les solutions sont les nombres ' + g + b + '.', rien: 'Aucun nombre n’est à la fois ' + p.replace('eurs', 'eur').replace('égaux', 'égal') + a + ' et ' + g.replace('eurs', 'eur').replace('égaux', 'égal') + b + ' : le problème n’a pas de solution.' }[q.bon];
    },
    choix: function (q, bas, corr, cache) {
      return Object.assign(R().question({ bas: bas, choix: q.ordre.map(function (k) { return [k, { axe: exo.intervalle(q, k), o: { bornes: [I().n(q.a), I().n(q.b)] } }]; }).concat([['rien', 'Le problème n’a pas de solution.']]), bon: q.bon, diag: { dehors: 'deux' }, corr: corr }),
        { saisie: { type: 'choix', colonnes: 2, choix: q.ordre.map(function (k) { return [k, cache ? exo.cache(q, k) : MEP.axe(exo.intervalle(q, k), { bornes: [I().n(q.a), I().n(q.b)] })]; }).concat([['rien', 'Le problème n’a pas de solution.']]) },
          remarques: { vide: 'Il faut saisir une réponse !' }, messages: { faux: 'Faux !', deux: 'Faux ! Un nombre doit vérifier les deux inéquations à la fois !' } });
    },
    temps: function (q) {
      const i = I(), isolees = [q.x + ' ' + q.s + ' ' + i.n(q.a), q.x + ' ' + q.t + ' ' + i.n(q.b)], donnees = deux(q, q.e, q.f), systeme = function () { return MEP.systeme(donnees); };
      const demande = 'Sélectionne la représentation graphique des solutions de ce problème, ou la phrase qui convient.', cherche = 'On cherche les nombres $' + q.x + '$ qui vérifient simultanément ', corr = [exo.dire(q)];
      const bandes = [q.s, q.t].map(function (s, k) { return { intervalles: i.intervalle(s, k ? q.b : q.a), nom: isolees[k] }; });
      const dessin = exo.bandes([i.n(q.a), i.n(q.b)], q.echange ? bandes.reverse() : bandes);
      if (q.genre === 'phrase') return [exo.choix(q, [cherche + '$' + donnees[0] + '$ et $' + donnees[1] + '$.', demande], [dessin].concat(corr))];
      if (q.genre === 'systeme') return [exo.choix(q, [cherche + 'ces deux inéquations :', systeme(), demande], [dessin].concat(corr))];
      if (q.choisir) return [exo.choix(q, [cherche + 'ces deux inéquations :', systeme(), 'On a isolé $' + q.x + '$ dans chaque inéquation : $' + deux(q, isolees[0], isolees[1]).join('$ et $') + '$.', demande], [dessin].concat(corr))];
      if (q.genre === 'isoler') {
        const S = deux(q, q.s, q.t), V = deux(q, q.a, q.b), f = i.famille(q.s);
        return [Object.assign(R().question({ bas: [cherche + 'ces deux inéquations :', systeme(), 'Réécris chaque inéquation en isolant $' + q.x + '$ :', '$' + donnees[0] + '$ donne $' + q.x + '$ {s} {m}', '$' + donnees[1] + '$ donne $' + q.x + '$ {t} {n}'],
          champs: [i.champSigne('s', S[0], f, 'Signe de la première inéquation'), { n: 'm', g: 'n', v: V[0], e: 'Nombre de la première inéquation', max: 5 }, i.champSigne('t', S[1], f, 'Signe de la seconde inéquation'), { n: 'n', g: 'n', v: V[1], e: 'Nombre de la seconde inéquation', max: 5 }],
          corr: donnees.map(function (e) { return lignes([e].concat(MEP.solutionPas(e).split(' ; '))); }) }), { remarques: i.remarques(['incomplet', 'ecriture', 'zeros', 'calculer']), messages: i.messages(['faux', 'sens']) })];
      }
      const cote = { milieu: 'Les nombres communs aux deux ensembles de solutions sont entre les deux bornes.', gauche: 'Les nombres communs aux deux ensembles de solutions sont à gauche de la plus petite borne.', droite: 'Les nombres communs aux deux ensembles de solutions sont à droite de la plus grande borne.', rien: exo.dire(q) }[q.bon];
      const resolution = [].concat.apply([], donnees.map(function (e) { return ['$' + e + '$ donne :', lignes(MEP.solutionPas(e).split(' ; '))]; }));
      return [
        exo.choix(q, [cherche + 'ces deux inéquations :', systeme(), 'Résous chaque inéquation au brouillon : on obtient deux bornes, $m$ et $n$, avec $m < n$.', demande], q.bon === 'rien' ? resolution.concat(cote) : [cote], true),
        Object.assign(R().question({ bas: ['Donne maintenant les deux bornes : $m =$ {m} et $n =$ {n}'], champs: [{ n: 'm', g: 'n', v: q.a, e: 'Valeur de m', max: 5 }, { n: 'n', g: 'n', v: q.b, e: 'Valeur de n', max: 5 }], corr: resolution.concat(corr) }),
          { si: function () { return q.bon !== 'rien'; }, remarques: Object.assign(i.remarques(['ecriture', 'zeros', 'calculer']), { incomplet: 'Il faut compléter les deux zones de saisie !' }), messages: { faux: 'Faux !' } })];
    },
    aide: function (zone) {
      I().aide(zone, ['Résous chaque inéquation, puis représente les solutions des deux inéquations sur un même axe. Les nombres cherchés sont dans les deux parties coloriées à la fois.', 'Exemple : on cherche les nombres $t$ qui vérifient $t > −15$ et $t ≤ 20$.',
        exo.bandes(['−15', '20'], [{ intervalles: ']-15;+∞[', nom: 't > −15' }, { intervalles: ']-∞;20]', nom: 't ≤ 20' }]), 'Les solutions sont les nombres strictement supérieurs à −15 et inférieurs ou égaux à 20 :', { axe: ']-15;20]' }, 'S’il n’y a aucune partie commune, le problème n’a pas de solution.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
