/*
 * 3N3s9ex4.js — « Nombre d’Or »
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
    id: '3N3s9ex4',
    titre: 'Nombre d’Or',
    questions: 10,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux']); },
    tirer: function (numero) { return { numero: numero }; },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, n = q.numero, entier = function (v, l) { return { nombre: String(v), relatif: true, max: 5, etiquette: l || 'Ta réponse' }; };
      // Une fraction (num)/(den) : égale mais écrite autrement, elle ne coûte rien
      const fraction = function (N, D, autre, o) {
        return Object.assign({ x: { n: { reel: N, ecrit: N, max: 12, etiquette: 'Numérateur' }, d: { reel: D, ecrit: D, max: 5, etiquette: 'Dénominateur' } },
          controle: function (r) { return R.rapport(r.n, r.d, N, D, autre, true); } }, o);
      };
      const lettres = function (e, max) { return { expr: e, touches: ['A', 'B', 'C', 'D', 'E', 'F', '+', '−'], max: max || 6 }; }, carre = function (e) { return { expr: e, touches: ['A', 'B', 'I', '²'], max: 4 }; };
      // Rectangle ABCD : AB = 170, AI = 85, ID = BI
      const P = { A: [275, 170], B: [275, 0], C: [0, 0], D: [0, 170], I: [190, 170], M: [275, 85] };
      const points = function (l) { return l.split('').reduce(function (o, k) { o[k] = P[k]; return o; }, {}); };
      const question = {
        1: function () {
          return { lignes: ['On appelle nombre d’or le nombre noté $φ$ égal à $(1+√5)/2$.', 'Calcule $1+1/φ$ sous la forme d’un quotient. Pour cela, complète :', '$1+1/φ = 1+({a})/({b}+√({c}))$'], x: { a: entier(2), b: entier(1), c: entier(5) }, faux: [[{ a: '1', b: '1', c: '5' }, 'faux']],
            explication: ['L’inverse de $(1+√5)/2$ est $2/(1+√5)$.'] };
        },
        2: function () {
          return { lignes: ['$φ = (1+√5)/2$ et on a obtenu $1+1/φ = 1+2/(1+√5)$.', 'On réduit au même dénominateur, complète :', '$1+1/φ = ({a}+√({b}))/({c}+√({d}))$'], x: { a: entier(3), b: entier(5), c: entier(1), d: entier(5) }, faux: [[{ a: '2', b: '5', c: '1', d: '5' }, 'faux']],
            explication: ['$1+2/(1+√5) = (1+√5)/(1+√5)+2/(1+√5) = (3+√5)/(1+√5)$'] };
        },
        3: function () {
          return fraction('−2−2√5', '−4', 'sans_simplifier', { lignes: ['On a obtenu $1+1/φ = (3+√5)/(1+√5)$.', 'On rend le dénominateur entier. Réduis sans simplifier la fraction :', '$1+1/φ = ((3+√5)(1−√5))/((1+√5)(1−√5)) = ({n})/({d})$'], autres: [{ n: '2+2√5', d: '4' }],
            faux: [[{ n: '1+√5', d: '2' }, 'sans_simplifier'], [{ n: '3−5√5', d: '−4' }, 'faux'], [{ n: '2+2√5', d: '−4' }, 'faux']], explication: ['$(3+√5)(1−√5) = 3−3√5+√5−5 = −2−2√5$', '$(1+√5)(1−√5) = 1−5 = −4$'] });
        },
        4: function () {
          return fraction('1+√5', '2', 'non_simplifie', { lignes: ['On a obtenu $1+1/φ = (−2−2√5)/(−4)$.', 'Simplifie cette fraction :', '$1+1/φ = ({n})/({d})$'], autres: [{ n: '−1−√5', d: '−2' }], faux: [[{ n: '2+2√5', d: '4' }, 'non_simplifie'], [{ n: '1−√5', d: '2' }, 'faux']], toujours: true,
            explication: ['On divise le numérateur et le dénominateur par $−2$ : $(1+√5)/2$', 'Remarque : on reconnaît le nombre d’or, donc $φ = 1+1/φ$.'] });
        },
        5: function () {
          return fraction('6+2√5', '4', 'sans_simplifier', { lignes: ['$φ = (1+√5)/2$', 'Calcule $φ²$. Réduis sans simplifier la fraction :', '$φ² = ({n})/({d})$'], faux: [[{ n: '3+√5', d: '2' }, 'sans_simplifier'], [{ n: '6', d: '4' }, 'faux'], [{ n: '1+2√5+5', d: '4' }, 'non_simplifie']],
            explication: ['$φ² = (1+√5)²/2² = (1+2√5+5)/4 = (6+2√5)/4$'] });
        },
        6: function () {
          return fraction('3+√5', '2', 'non_simplifie', { lignes: ['On a obtenu $φ² = (6+2√5)/4$.', 'Simplifie cette fraction :', '$φ² = ({n})/({d})$'], faux: [[{ n: '6+2√5', d: '4' }, 'non_simplifie'], [{ n: '3+2√5', d: '2' }, 'faux']],
            explication: ['On divise le numérateur et le dénominateur par 2 : $φ² = (3+√5)/2$'] });
        },
        7: function () {
          return fraction('3+√5', '2', 'non_simplifie', { lignes: ['$φ = (1+√5)/2$', 'Calcule $1+φ$ sous la forme d’un quotient :', '$1+φ = ({n})/({d})$'], faux: [[{ n: '6+2√5', d: '4' }, 'non_simplifie'], [{ n: '2+√5', d: '2' }, 'faux']], toujours: true,
            explication: ['$1+φ = 2/2+(1+√5)/2 = (3+√5)/2$', 'Remarque : on a donc $φ² = 1+φ$. On retrouve cette égalité en multipliant par $φ$ les deux membres de $φ = 1+1/φ$.'] });
        },
        8: function () {
          return { lignes: ['ABI est un triangle rectangle en A tel que $AI = AB/2$. Le cercle de centre I et de rayon BI coupe [AI) en D.', 'On pose $AI = x$. On veut exprimer BI en fonction de $x$.', 'Dans le triangle ABI, rectangle en A, le théorème de Pythagore s’écrit : ', '${a}+{b} = {c}$', 'En exprimant les longueurs en fonction de $x$, on obtient $BI² = {d}$', 'Finalement $BI = {e}√({f})$'],
            x: { a: carre('AB²'), b: carre('AI²'), c: carre('BI²'), d: { expr: '5x²', lettres: 'x', signes: '²', max: 6 }, e: { expr: 'x', lettres: 'x', signes: '²', max: 4 }, f: entier(5) },
            // les deux carrés de la somme dans n'importe quel ordre
            controle: function (r, c) {
              const eg = function (t, e) { return MEP.comparerExpressions(t, e, { forme: 'reduite' }).code === 'juste'; };
              return eg(r.a, 'AI²') && eg(r.b, 'AB²') && ['c', 'd', 'e', 'f'].every(function (k) { return c[k] === 'juste'; }) ? 'ok' : '';
            },
            fautes: function (r) {
              const eg = function (t, e) { return MEP.comparerExpressions(t, e, { forme: 'reduite' }).code === 'juste'; }, l = { c: 'BI²', d: '5x²', e: 'x', f: '5' };
              const croise = eg(r.a, 'AI²') || eg(r.b, 'AB²');
              l.a = croise ? 'AI²' : 'AB²'; l.b = croise ? 'AB²' : 'AI²';
              return ['a', 'b', 'c', 'd', 'e', 'f'].filter(function (k) { return !eg(r[k], l[k]); });
            },
            autres: [{ a: 'AI²', b: 'AB²', c: 'BI²', d: '5x²', e: 'x', f: '5' }, { a: 'BA²', b: 'IA²', c: 'IB²', d: '5x²', e: 'x', f: '5' }], faux: [[{ a: 'AB²', b: 'AB²', c: 'BI²', d: '5x²', e: 'x', f: '5' }, 'faux'], [{ a: 'AB²', b: 'AI²', c: 'BI²', d: '3x²', e: 'x', f: '3' }, 'faux'], [{ a: 'AB²', b: 'AI²', c: 'BI²', d: '4x²+x²', e: 'x', f: '5' }, 'non_simplifie']],
            explication: ['$AB²+AI² = BI²$', '$AB = 2x$, donc $BI² = (2x)²+x² = 4x²+x² = 5x²$', '$x$ est positif, donc $BI = √(5x²) = x√5$'],
            figure: R.dessin({ titre: 'Triangle ABI rectangle en A, et point D de la demi-droite [AI) tel que ID = IB', P: points('ABIDM'), noms: { M: '' }, contours: ['ABI'], traits: [['A', 'D', 'plein']], droits: ['BAI'], arcs: [['I', 'B', 'D']], codes: [['A', 'M', 1], ['M', 'B', 1], ['A', 'I', 1]], places: { I: [0, 1], D: [0, 1], A: [0.7, 0.7] }, cotes: [['A', 'I', 'x', false, 10]], centre: [235, 100] }) };
        },
        9: function () {
          return { lignes: ['ABI est un triangle rectangle en A tel que $AI = AB/2$. Le cercle de centre I et de rayon BI coupe [AI) en D, C est un point tel que ABCD soit un rectangle.', 'On pose $AI = x$. On a montré dans la question précédente que $BI = x√5$.', '$AD = AI+ID = {a}+{b}√({c}) = x({d}+√({e}))$', 'Pour le rectangle ABCD, on demande de calculer le rapport $"longueur"/"largeur"$ :', '$AD/AB = ({f}+√({g}))/({h})$'],
            x: { a: { expr: 'x', lettres: 'x', signes: '²', max: 4 }, b: { expr: 'x', lettres: 'x', signes: '²', max: 4 }, c: entier(5), d: entier(1), e: entier(5), f: entier(1), g: entier(5), h: entier(2) }, toujours: true,
            faux: [[{ a: 'x', b: 'x', c: '5', d: '1', e: '5', f: '1', g: '5', h: '1' }, 'faux']],
            explication: ['$AD = x+x√5 = x(1+√5)$ et $AB = 2x$, donc $AD/AB = (x(1+√5))/(2x) = (1+√5)/2$', 'Remarque : $"longueur"/"largeur" = φ$. Un tel rectangle est appelé rectangle d’or.'],
            figure: R.dessin({ titre: 'Rectangle ABCD ; I est le point de [AD] tel que AI est la moitié de AB et ID = IB', P: points('ABCDIM'), noms: { M: '' }, contours: ['ABCD'], traits: [['B', 'I']], droits: ['BAI', 'ABC', 'BCD', 'CDA'], arcs: [['I', 'B', 'D']], codes: [['A', 'M', 1], ['M', 'B', 1], ['A', 'I', 1]], places: { I: [0, 1] }, cotes: [['A', 'I', 'x', false, 10]], centre: [137, 85] }) };
        },
        10: function () {
          const Q = Object.assign(points('ABCD'), { E: [105, 170], F: [105, 0] });
          return { lignes: ['ABCD est un rectangle d’or : $AD/AB = φ$. Si on enlève le carré de côté AB au rectangle ABCD, on obtient un nouveau rectangle CDEF. On veut montrer que le rectangle CDEF est aussi un rectangle d’or.', 'Exprime le rapport suivant en fonction de AB et AD dans un premier temps, puis de $φ$ (pense à diviser le numérateur et le dénominateur précédents par AB). Conclus en utilisant l’égalité $φ = 1+1/φ$.', '$CD/DE = ({a})/({b}) = ({c})/({d}) = {e}$'],
            x: { a: lettres('AB'), b: lettres('AD−AB', 8), c: entier(1), d: { expr: 'φ−1', touches: ['1', '2', '5', 'φ', '+', '−'], max: 6 }, e: { expr: 'φ', touches: ['1', '2', '5', 'φ', '+', '−'], max: 6 } }, toujours: true,
            autres: [{ a: 'BA', b: '−AB+AD', c: '1', d: '−1+φ', e: 'φ' }], faux: [[{ a: 'AB', b: 'AD+AB', c: '1', d: 'φ+1', e: 'φ' }, 'faux'], [{ a: 'AD', b: 'AB', c: '1', d: 'φ−1', e: 'φ' }, 'faux']],
            explication: ['$CD = AB$ et $DE = AD−AE = AD−AB$, donc $CD/DE = AB/(AD−AB)$', 'On divise par AB : $CD/DE = 1/(φ−1)$', '$φ = 1+1/φ$, donc $φ−1 = 1/φ$ et $1/(φ−1) = φ$ : CDEF est aussi un rectangle d’or.'],
            figure: R.dessin({ titre: 'Rectangle ABCD partagé en un carré ABFE et un rectangle CDEF coloré', P: Q, noms: {}, contours: ['ABCD'], fonds: ['CDEF'], traits: [['E', 'F', 'plein']], droits: ['BAE', 'ABF', 'BCD', 'CDA', 'FEA', 'BFE'], places: { E: [0, 1], F: [0, -1] }, codes: [['A', 'B', 2], ['A', 'E', 2], ['E', 'F', 2], ['F', 'B', 2]], centre: [137, 85] }) };
        }
      };
      return [R.champs(question[n]())];
    },
    aide: function (zone) {
      const R = MEP.radicaux3N3s7;
      R.aide(zone, ['L’inverse de $a/b$ est $b/a$. Pour ajouter 1 à un quotient, écris 1 comme une fraction de même dénominateur : $1+7/(4+√3) = (4+√3)/(4+√3)+7/(4+√3) = (11+√3)/(4+√3)$.',
        'Pour rendre un dénominateur entier : $(4+√3)(4−√3) = 16−3 = 13$. Pour développer : $(4+√3)² = 16+8√3+3 = 19+8√3$.', 'Pour simplifier $(6+9√3)/3$, on divise chaque terme par 3 : $2+3√3$.',
        'Pour les figures : dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des côtés de l’angle droit. Des segments qui portent le même codage ont la même longueur.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
