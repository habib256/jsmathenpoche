/*
 * 3N5s4ex3.js — « Régionnement »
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
  const REPERE = { x: { min: -6, max: 6, nom: 'x' }, y: { min: -5, max: 5, nom: 'y' }, quadrillage: true };
  const cote = function (s) { return s === '<' ? 'dessous' : 'dessus'; };
  const affine = function (m, p) { return I().l([[I().d(m, 1), 'x'], [I().d(p, 1), '']]); }; // coefficients comptés en dixièmes
  const dixiemes = function (t) { const m = /^([-−]?)(\d+)(?:[.,](\d))?$/.exec(t); return (m[1] ? -1 : 1) * (10 * m[2] + Number(m[3] || 0)); };
  const DEMANDE = 'Sélectionne la région du plan où se situent les points M dont les coordonnées $(x ; y)$ vérifient :';
  const texte = function (t) { return I().bloc(t); };
  const exo = {
    id: '3N5s4ex3',
    titre: 'Régionnement',
    essais: 2,
    note: 'dernier', // questions 4 et 7 : le tableau de valeurs aide à placer les points, mais il ne compte pas
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'repere', 'exercices/communs/3N5s1inequations', 'exercices/communs/3N5s3resoudre'],
    // Tous les coefficients sont comptés en dixièmes. y = mx + p.
    droite: function (alea) { return I().jusqua(function () { return { m: alea.signe() * alea.entier(4, 49), p: alea.entier(-40, 45) }; }, function (d) { return Math.abs(d.m) !== 10 && Math.abs(d.p) > 1; }); },
    preparer: function (alea) {
      // ax + by s c, avec a = −mb et c = pb
      const serie = [1, -1].map(function (signe) {
        const b = signe * alea.entier(2, 5), v = I().jusqua(function () { return { m: alea.signe() * alea.entier(3, 27), p: alea.signe() * alea.entier(3, 27) }; }, function (t) { return Math.abs(t.m) !== 10 && Math.abs(t.m * b) !== 10; });
        const x = [], s = alea.un(['<', '>']);
        for (let i = -6; i < 7; i++) if (Math.abs(v.m * i + v.p) <= 46) x.push(i);
        const abscisses = I().jusqua(function () { return alea.parmi(2, x); }, function (c) { return Math.abs(c[0] - c[1]) > 1; }).sort(function (g, h) { return g - h; });
        return { b: b, m: v.m, p: v.p, s: s, fin: b < 0 ? I().contraire(s) : s, x: abscisses };
      });
      return { signe: alea.melange(['<', '>']), serie: serie, couples: alea.parmi(2, ['<<', '<>', '><', '>>']) };
    },
    tirer: function (numero, alea, partie) {
      const S = partie.serie;
      if (numero < 3) return { genre: 'region', droites: [exo.droite(alea)], s: [S.signe[numero - 1]] };
      if (numero > 8) {
        const d = I().jusqua(function () { return [exo.droite(alea), exo.droite(alea)]; }, function (t) {
          const k = t[0].m - t[1].m, h = t[1].p - t[0].p; // sécantes en x = h/k, loin des bords ; angle compris entre 40° et 140°
          return k !== 0 && h !== 0 && Math.abs(h) <= 4 * Math.abs(k) && Math.abs(10 * (t[0].m * h) + 10 * (t[0].p * k)) <= 350 * Math.abs(k) && 100000 * Math.abs(k) >= 8391 * Math.abs(100 + t[0].m * t[1].m);
        });
        return { genre: 'systeme', droites: d, s: S.couples[numero - 9].split('') };
      }
      return Object.assign({ genre: ['isoler', 'points', 'demi-plan'][numero % 3], droites: [] }, S.serie[numero < 6 ? 0 : 1]);
    },
    enonce: function (q) { return I().l([[I().d(-q.m * q.b, 1), 'x'], [q.b, 'y']]) + ' ' + q.s + ' ' + I().d(q.p * q.b, 1); },
    but: function (q) { return 'On cherche la région du plan où se situent les points M dont les coordonnées $(x ; y)$ vérifient $' + exo.enonce(q) + '$'; },
    regions: function (droites, signes, consigne, corr) {
      const bon = MEP.regionDes(signes.map(cote));
      return { consigne: function () { return consigne; }, saisie: { type: 'repere:regions', droites: droites.map(function (d) { return [d.m / 10, d.p / 10]; }), noms: droites.length > 1 ? ['d_1', 'd_2'] : ['d'], repere: REPERE },
        figure: function (q, zone, champ) { zone.append(champ('repere')); }, remarques: { vide: 'Il faut sélectionner une région !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r.regions ? 'vide' : r.regions === bon ? 'juste' : 'faux'; }, fautes: function () { return ['regions']; }, solution: { regions: bon }, explication: function () { return corr.map(texte); } };
    },
    dire: function (s, d, nom) { return 'Les points qui vérifient $y ' + s + ' ' + affine(d.m, d.p) + '$ sont ' + (s === '<' ? 'au-dessous' : 'au-dessus') + ' de la droite ' + nom + '.'; },
    // Un point à moins de 2/15 d'unité de la droite est accepté, comme dans l'original (4 pixels pour des unités de 30).
    distance: function (q, t) { const c = t.split(';').map(dixiemes), e = 10 * c[1] - q.m * c[0] - 10 * q.p; return { x: c[0], y: c[1], bon: 225 * e * e < 400 * (100 + q.m * q.m) }; },
    trace: function (q) {
      const y = q.x.map(function (x) { return q.m * x + q.p; }), solution = {}, i = I(), e = affine(q.m, q.p);
      ['A', 'B'].forEach(function (n, k) { solution[n] = MEP.pointRepere([q.x[k], y[k] / 10]); });
      const juger = function (r) {
        const n = ['A', 'B'].filter(function (k) { return r[k]; });
        if (n.length < 2) return { code: n.length ? 'incomplet' : 'vide', fautes: [] };
        const a = exo.distance(q, r.A), b = exo.distance(q, r.B);
        if ((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) <= 1) return { code: 'confondus', fautes: [] };
        return { code: a.bon && b.bon ? 'juste' : 'faux', fautes: ['A', 'B'].filter(function (k, j) { return ![a, b][j].bon; }) };
      };
      return [
        Object.assign(MEP.resoudre3N5.question({ bas: [exo.but(q) + ', c’est-à-dire $y ' + q.fin + ' ' + e + '$.', 'Pour tracer la droite d’équation $y = ' + e + '$, complète ce tableau de valeurs :'].concat(q.x.map(function (x, k) { return 'Pour $x = ' + i.n(x) + '$, on a $y =$ {y' + k + '}'; })),
          champs: q.x.map(function (x, k) { return { n: 'y' + k, g: 'n', v: i.d(y[k], 1), e: 'Ordonnée pour x = ' + i.n(x), max: 6 }; }), corr: [{ l: q.x.map(function (x, k) { return [null, i.d(q.m, 1) + '×' + i.par(x) + i.plus(i.d(q.p, 1)) + ' = ' + i.d(y[k], 1)]; }) }] }),
        { titre: 'Tableau de valeurs', remarques: i.remarques(['incomplet', 'ecriture', 'zeros', 'calculer']), messages: { faux: 'Faux !' } }),
        { titre: 'Tracé', consigne: function () { return [texte('Place deux points A et B dont les coordonnées vérifient $y = ' + e + '$. La droite se trace toute seule.')]; },
          saisie: { type: 'repere:points', points: ['A', 'B'], finesse: .1, repere: REPERE, liens: [['droite', 'A', 'B']] }, figure: function (z, zone, champ) { zone.append(champ('repere')); },
          remarques: { vide: 'Il faut placer les deux points !', incomplet: 'Il faut placer les deux points !', confondus: 'Les deux points doivent être distincts !' }, messages: { faux: 'Faux !' },
          verifier: function (z, r) { return juger(r).code; }, fautes: function (z, r) { return juger(r).fautes; }, solution: solution,
          explication: function () { return texte('Avec le tableau de valeurs, on place par exemple ' + q.x.map(function (x, k) { return 'AB'[k] + '$(' + i.n(x) + ' ; ' + i.d(y[k], 1) + ')$'; }).join(' et ') + '.'); } }];
    },
    temps: function (q) {
      const i = I(), e = affine(q.m || 0, q.p || 0);
      if (q.genre === 'region') return [exo.regions(q.droites, q.s, [texte(DEMANDE), texte('$y ' + q.s[0] + ' ' + affine(q.droites[0].m, q.droites[0].p) + '$'), texte('La droite (d) a pour équation $y = ' + affine(q.droites[0].m, q.droites[0].p) + '$.')], [exo.dire(q.s[0], q.droites[0], '(d)')])];
      if (q.genre === 'systeme') {
        const l = q.droites.map(function (d, k) { return 'y ' + q.s[k] + ' ' + affine(d.m, d.p); });
        return [exo.regions(q.droites, q.s, [texte(DEMANDE), MEP.systeme(l)].concat(q.droites.map(function (d, k) { return texte('La droite (d' + '₁₂'[k] + ') a pour équation $y = ' + affine(d.m, d.p) + '$.'); })),
          [exo.dire(q.s[0], q.droites[0], '(d₁)'), exo.dire(q.s[1], q.droites[1], '(d₂)'), 'La région cherchée vérifie les deux conditions à la fois.'])];
      }
      if (q.genre === 'demi-plan') return [exo.regions([{ m: q.m, p: q.p }], [q.fin], [texte(exo.but(q) + ', c’est-à-dire $y ' + q.fin + ' ' + e + '$.'), texte('La droite (d) représente l’ensemble des points dont les coordonnées vérifient $y = ' + e + '$.'), texte('Sélectionne la région recherchée.')], [exo.dire(q.fin, q, '(d)')])];
      if (q.genre === 'points') return exo.trace(q);
      const mb = i.l([[i.d(q.m * q.b, 1), 'x'], [i.d(q.p * q.b, 1), '']]), o = ['<', '>'];
      return [MEP.resoudre3N5.question({ lettres: ['x'], avec: [','], bas: [exo.but(q) + '.', 'Pour cela, isole $y$ dans l’inégalité :', '$' + exo.enonce(q) + '$', 'On obtient : $' + i.mono(q.b, 'y') + '$ {s} {e}', 'D’où : $y$ {t} {f}'],
        champs: [i.champSigne('s', q.s, o, 'Premier signe'), { n: 'e', g: 'e', v: mb, e: 'Premier membre de droite', max: 12 }, i.champSigne('t', q.fin, o, 'Deuxième signe'), { n: 'f', g: 'e', v: e, e: 'Deuxième membre de droite', max: 12 }],
        corr: ['On ' + (q.m > 0 ? 'ajoute' : 'soustrait') + ' $' + i.mono(i.d(Math.abs(q.m * q.b), 1), 'x') + '$ aux deux membres : $' + i.mono(q.b, 'y') + ' ' + q.s + ' ' + mb + '$.', 'On divise les deux membres par $' + i.n(q.b) + '$, qui est ' + (q.b > 0 ? 'positif : le sens ne change pas' : 'négatif : le sens change') + '. $y ' + q.fin + ' ' + e + '$.'] },
      { remarques: Object.assign(i.remarques(['incomplet', 'ecriture'])), messages: i.messages(['faux', 'sens', 'non_reduite']) })];
    },
    aide: function (zone) {
      I().aide(zone, ['Pour isoler $y$, on fait la même opération sur les deux membres. Si on divise par un nombre strictement négatif, le sens de l’inégalité change.', 'La droite d’équation $y = 0,5x+1$ partage le plan en deux régions. Au-dessus, $y > 0,5x+1$ (région hachurée) ; au-dessous, $y < 0,5x+1$.']);
      MEP.dessinerRepere(zone, { x: { min: -4, max: 4 }, y: { min: -3, max: 3 }, objets: [['demi-plan', .5, 1, 'dessus'], ['droite', .5, 1, 'd']] });
      I().aide(zone, ['Pour vérifier, choisis un point de la région et remplace $x$ et $y$ par ses coordonnées. Avec O$(0 ; 0)$ : $0 < 0,5×0+1$ est vrai, donc O est dans la région du dessous.', 'Pour tracer une droite, deux points suffisent : pour $x = 2$, $y = 0,5×2+1 = 2$.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
