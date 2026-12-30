/*
 * 3N5s3ex4.js — « Inéquations complexes »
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
  const exo = {
    id: '3N5s3ex4',
    titre: 'Inéquations complexes',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'exercices/communs/3N5s3resoudre'],
    // Questions 1 à 3 : développer, résoudre, conclure ; 4 à 6 : fractions ; 7 à 10 : fractions, écriture sans dénominateur, résolution, conclusion.
    preparer: function (alea) {
      const suite = ['parentheses', 'fractions', 'termes'].map(function (nom) {
        const x = alea.un(R().LETTRES), s = alea.un(I().SIGNES);
        const r = I().jusqua(function () { return exo[nom](alea, x, s); }, function (v) { return v; });
        return Object.assign(r, { x: x, s: s, ordre: alea.melange(I().SIGNES) });
      });
      return { suite: suite };
    },
    // Simplifie px + n s qx + m ; rien si un coefficient gêne la suite (0, 1, −1 ou membres trop semblables).
    simple: function (x, s, p, n, q, m) {
      const g = [p, n, q, m].reduce(function (a, b) { return I().pgcd(a, b); }, 0);
      const ecrire = function (k) { return I().l([[p / k, x], [n / k, '']]) + ' ' + s + ' ' + I().l([[q / k, x], [m / k, '']]); };
      if (!g || !p || !n || !q || !m || p === q || n === m || Math.abs(p) === g || Math.abs(q) === g) return null;
      return { e: ecrire(g), brut: ecrire(1), facteur: g };
    },
    parentheses: function (alea, x, s) {
      const E = function (a, b) { return alea.entier(a, b); }, forme = E(0, 3), l = function (t) { return I().l(t); };
      let g, d, dg, dd, v;
      if (forme === 0) {
        const a = E(2, 6), b = E(2, 3), c = E(1, 3), k = E(2, 4), e = E(2, 3), f = E(1, 4), h = E(2, 3), i = E(1, 6);
        g = a + x + '−' + b + '(' + c + '−' + k + x + ')'; d = e + '(' + f + '−' + h + x + ')+' + i;
        dg = l([[a, x], [-b * c, ''], [b * k, x]]); dd = l([[e * f, ''], [-e * h, x], [i, '']]); v = [a + b * k, -b * c, -e * h, e * f + i];
      } else if (forme === 1) {
        const a = E(2, 6), b = E(2, 3), c = E(2, 4), k = E(1, 3), e = E(1, 6), f = E(1, 6), h = E(2, 6);
        g = a + x + '+' + b + '(' + c + x + '−' + k + ')'; d = e + '−(' + f + '−' + h + x + ')';
        dg = l([[a, x], [b * c, x], [-b * k, '']]); dd = l([[e, ''], [-f, ''], [h, x]]); v = [a + b * c, -b * k, h, e - f];
      } else if (forme === 2) {
        const a = E(2, 3), b = E(1, 3), c = E(2, 4), k = E(2, 6), e = E(1, 6), f = E(2, 7), h = E(1, 5);
        g = a + '(' + b + '−' + c + x + ')+' + k + x; d = e + '−(' + f + x + '+' + h + ')';
        dg = l([[a * b, ''], [-a * c, x], [k, x]]); dd = l([[e, ''], [-f, x], [-h, '']]); v = [k - a * c, a * b, -f, e - h];
      } else {
        const a = E(2, 6), b = E(1, 6), c = E(2, 5), k = E(1, 5), e = E(2, 3), f = E(1, 3), h = E(2, 3);
        g = '−(' + a + x + '+' + b + ')−' + c + x; d = k + '+' + e + '(' + f + '−' + h + x + ')';
        dg = l([[-a, x], [-b, ''], [-c, x]]); dd = l([[k, ''], [e * f, ''], [-e * h, x]]); v = [-a - c, -b, -e * h, k + e * f];
      }
      const r = exo.simple(x, s, v[0], v[1], v[2], v[3]);
      return r && !v.some(function (n, i) { return i % 2 === 0 && Math.abs(n) === 1; }) && { de: g + ' ' + s + ' ' + d, e: r.brut, developpe: dg + ' ' + s + ' ' + dd };
    },
    // Deux membres ; chaque terme : [coefficient de x, nombre, dénominateur], signe compris.
    fractions: function (alea, x, s) {
      const E = function (a, b) { return alea.entier(a, b); }, P = I().pgcd, forme = E(0, 3), f = function (n, d) { return n + '/' + d; };
      let t, g, d;
      if (forme === 0) {
        const a = E(2, 4), b = E(1, 3), c = E(2, 4), k = E(1, 3), e = E(2, 3), h = E(2, 4);
        if (P(b, c) > 1 || P(a, c) > 1 || P(e, h) > 1) return null;
        t = [[c, -a * b, a * c], [-e, k * h, h]]; g = f(x, a) + '−' + f(b, c); d = k + '−' + f('(' + e + x + ')', h);
      } else if (forme === 1) {
        const a = E(1, 3), b = E(2, 4), c = E(2, 3), k = E(2, 4), e = E(2, 3), h = E(2, 4);
        if (P(a, b) > 1 || P(c, k) > 1 || P(b, k) > 1 || P(e, h) > 1) return null;
        t = [[c * b, a * k, b * k], [h, -e, h]]; g = f(a, b) + '+' + f('(' + c + x + ')', k); d = x + '−' + f(e, h);
      } else if (forme === 2) {
        const a = E(1, 3), b = E(2, 4), c = E(2, 3), k = E(2, 4), e = E(2, 3), h = E(2, 4);
        if (P(a, b) > 1 || P(c, k) > 1 || P(e, h) > 1 || P(h, k) > 1) return null;
        t = [[b, -a, b], [e * k, c * h, k * h]]; g = x + '−' + f(a, b); d = f(c, k) + '+' + f('(' + e + x + ')', h);
      } else {
        const a = E(2, 5), b = E(2, 4), c = E(2, 3), k = E(2, 4), e = E(2, 4), h = E(1, 4);
        if (P(b, c) > 1 || P(a, c) > 1 || P(e, k) > 1) return null;
        t = [[-a * b, c, a * c], [k, h * e, e]]; g = f(1, a) + '−' + f('(' + b + x + ')', c); d = f('(' + k + x + ')', e) + '+' + h;
      }
      const L = t[0][2] * t[1][2] / P(t[0][2], t[1][2]), u = L / t[0][2], w = L / t[1][2], r = exo.simple(x, s, u * t[0][0], u * t[0][1], w * t[1][0], w * t[1][1]);
      return r && Object.assign(r, { de: g + ' ' + s + ' ' + d, membres: [g, d], t: t.map(function (m) { return [I().l([[m[0], x], [m[1], '']]), m[2]]; }), commun: L });
    },
    termes: function (alea, x, s) {
      const E = function (a, b) { return alea.entier(a, b); }, P = I().pgcd, trois = function (a, b, c) { return P(P(a, b), c) === 1; }, forme = E(0, 2);
      const somme = function (p, n, renverse) { return I().l(renverse ? [[n, ''], [p, x]] : [[p, x], [n, '']]); };
      let t, den; // [signe écrit devant, coefficient de x, nombre, dénominateur, terme écrit]
      if (forme === 0) {
        const a = E(1, 4), b = E(2, 4), c = E(1, 3), d = E(2, 4), e = E(2, 4), f = E(2, 4), g = E(2, 4);
        if (!trois(b, c, d) || !trois(e, f, g) || P(d, g) > 1) return null;
        den = [d, g]; t = [['', 0, a, 1], ['−', b, c, d], ['', e, -f, g], ['−', 1, 0, 1]];
      } else if (forme === 1) {
        const a = E(1, 4), b = E(2, 4), c = E(2, 4), d = E(2, 4), e = E(2, 4), f = E(1, 4), g = E(2, 4);
        if (!trois(a, b, c) || !trois(e, f, g) || P(c, g) > 1) return null;
        den = [c, g]; t = [['', -b, a, c, true], ['−', d, 0, 1], ['', 1, 0, 1], ['−', e, f, g]];
      } else {
        const a = E(1, 4), b = E(2, 4), c = E(1, 4), d = E(2, 4), e = E(2, 5), f = E(1, 4), g = E(2, 4), h = E(2, 4);
        if (!trois(b, c, d) || !trois(g, f, h) || P(d, h) > 1) return null;
        den = [d, h]; t = [['', 0, a, 1], ['+', -b, c, d], ['', e, 0, 1], ['−', g, f, h, true]];
      }
      const D = den[0] * den[1], v = [0, 0, 0, 0];
      t.forEach(function (m, i) { const k = (m[0] === '−' ? -1 : 1) * D / m[3], j = i < 2 ? 0 : 2; v[j] += k * m[1]; v[j + 1] += k * m[2]; });
      const r = exo.simple(x, s, v[0], v[1], v[2], v[3]), signes = [t[0][0], t[1][0], ' ' + s + ' ', t[3][0]];
      const e = t.map(function (m) { const n = somme(m[1], m[2], m[4]); return m[3] === 1 ? n : '(' + n + ')/' + m[3]; }), num = t.map(function (m) { return somme(m[1] * D / m[3], m[2] * D / m[3], m[4]); });
      const lier = function (l) { return l.map(function (n, i) { return signes[i] + n; }).join(''); };
      return r && Object.assign(r, { de: lier(e), signes: signes, parts: e.map(function (n, i) { return { e: n, n: num[i], d: D }; }), commun: D,
        reduits: lier(num.map(function (n) { return '(' + n + ')/' + D; })), sans: lier(num.map(function (n, i) { return i % 2 && /.[+−]/.test(n) ? '(' + n + ')' : n; })) });
    },
    tirer: function (numero, alea, partie) {
      const rang = numero < 4 ? 0 : numero < 7 ? 1 : 2, etape = numero < 4 ? ['ecrire', 'resoudre', 'conclure'][numero - 1] : numero < 7 ? ['reduire', 'resoudre', 'conclure'][numero - 4] : ['reduire', 'supprimer', 'resoudre', 'conclure'][numero - 7];
      return Object.assign({ rang: rang, etape: etape }, partie.serie.suite[rang]);
    },
    temps: function (q) {
      const m = q.e.split(' ' + q.s + ' '), but = 'On souhaite résoudre l’inéquation $' + q.de + '$.';
      if (q.etape === 'conclure') return R().conclusion(q);
      if (q.etape === 'resoudre') return [R().pas(q, ['L’inéquation $' + q.de + '$ a les mêmes solutions que $' + q.e + '$.'])];
      if (q.etape === 'ecrire') {
        const t = R().question({ bas: [but, 'Développe et réduis chaque membre :', '${g} ' + q.s + ' {d}$'], lettres: [q.x], sans: [','], corr: ['On développe :', { l: [[null, q.developpe], [null, q.e]] }],
          champs: [{ n: 'g', g: 'e', v: m[0], e: 'Membre de gauche', max: 12 }, { n: 'd', g: 'e', v: m[1], e: 'Membre de droite', max: 12 }] });
        return [Object.assign(t, { remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter les deux zones de saisie !', ecriture: 'Écriture incorrecte !', non_reduite: 'Réduis chaque membre !' }, messages: { faux: 'Faux !' } })];
      }
      const fin = q.facteur > 1 ? ['On obtient $' + q.brut + '$. On peut encore diviser les deux membres par ' + q.facteur + ' : $' + q.e + '$.'] : ['On obtient $' + q.e + '$.'], b = q.brut.split(' ' + q.s + ' '), justes = [{ g: b[0], d: b[1] }];
      if (q.etape === 'supprimer') return [R().simplifiee(q, ['Tous les termes sont réduits au même dénominateur :', '$' + q.reduits + '$', 'Multiplie les deux membres par ' + q.commun + ' pour supprimer les dénominateurs, puis développe et réduis chaque membre :'], ['On multiplie les deux membres par ' + q.commun + ', qui est positif : $' + q.sans + '$.'].concat(fin), justes)];
      if (q.rang === 2) {
        return [R().fractions({ x: q.x, commun: true, bas: [but, 'Réduis tous les termes au même dénominateur :'], forme: q.signes.map(function (s, i) { return s + '{n' + (i + 1) + '}/{d' + (i + 1) + '}'; }).join(''), parts: q.parts, corr: ['Un dénominateur commun est ' + q.commun + ' :', { l: [[null, q.reduits]] }] })];
      }
      return [
        R().fractions({ x: q.x, bas: [but, 'Écris chaque membre sous la forme d’une seule fraction :'], forme: '{n1}/{d1} ' + q.s + ' {n2}/{d2}', parts: q.t.map(function (u, i) { return { e: q.membres[i], n: u[0], d: u[1] }; }),
          corr: ['On réduit au même dénominateur les fractions de chaque membre :', { l: q.t.map(function (u, i) { return [null, q.membres[i] + ' = (' + u[0] + ')/' + u[1]]; }) }] }),
        R().simplifiee(q, ['Écris alors une inéquation sans fraction qui a les mêmes solutions. Développe et réduis chaque membre :'], ['On multiplie les deux membres par ' + q.commun + ', qui est positif.'].concat(fin), justes)];
    },
    aide: function (zone) {
      R().aide(zone, ['Pour supprimer des parenthèses : $−2(4−3t) = −8+6t$ et $−(t−5) = −t+5$.', 'Pour écrire une seule fraction : $t/3−1/2 = (2t)/6−3/6 = (2t−3)/6$.', 'Pour supprimer les dénominateurs, on multiplie les deux membres par un même nombre positif : $(2t−3)/6 < 5/6$ donne $2t−3 < 5$.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
