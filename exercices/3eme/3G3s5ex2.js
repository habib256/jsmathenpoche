/*
 * 3G3s5ex2.js — « Calculs sur un ‘parallèle’ »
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
    id: '3G3s5ex2',
    titre: 'Calculs sur un ‘parallèle’',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√'] },
    preparer: function (alea) { return alea.melange([1, 2, 3]); },
    // Longueurs en dixièmes de centimètre. noms : centre de la sphère, centre de la section, puis les extrémités d'un diamètre de la section.
    tirer: function (numero, alea, partie) {
      const S = MEP.sections3G3, q = { numero: numero };
      if (numero === 1) { do q.angle = alea.entier(40, 79); while (!MEP.loinDuMilieu(exo.arc(q), 0)); return q; }
      q.cas = numero < 5 ? partie.serie[numero - 2] : 2;
      if (numero === 5) { q.quoi = alea.un(['aire', 'perimetre']); q.noms = ['O', 'H', 'A', 'B']; } else q.noms = alea.parmi(4, 'ABDEFGHIJKLMNOPQRST'.split(''));
      do {
        q.r = alea.entier(55, 149); q.d = alea.entier(40, Math.min(119, q.r - 11));
        q.a = Number(S.arrondi('√(' + q.r + '²−' + q.d + '²)', 0));
      } while (!MEP.loinDuMilieu('√(' + S.dix(q.r) + '²−' + S.dix(q.d) + '²)', 1) || !MEP.loinDuMilieu(exo.calcul(q), 1) || q.numero === 5 && !exo.fin(q).every(function (c) { return MEP.loinDuMilieu(c, q.quoi === 'aire' ? 2 : 1); }));
      return q;
    },
    arc: function (q) { return '(2×π×6400×' + q.angle + ')/360'; },
    calcul: function (q) { const x = MEP.sections3G3.dix, c = q.cas === 1 ? [q.d, '+', q.a] : q.cas === 2 ? [q.r, '−', q.d] : [q.r, '−', q.a]; return '√(' + x(c[0]) + '²' + c[1] + x(c[2]) + '²)'; },
    // Aire ou périmètre de la section : avec le rayon exact, puis avec le rayon arrondi.
    fin: function (q) { const x = MEP.sections3G3.dix; return [exo.calcul(q), x(q.a)].map(function (a) { return q.quoi === 'aire' ? 'π×' + (a.charAt(0) === '√' ? a.slice(1) : a + '²') : '2×π×' + a; }); },
    temps: function (q) { return [MEP.sections3G3.temps(q.numero === 1 ? exo.equateur(q) : q.numero < 5 ? exo.triangle(q) : exo.section(q))]; },
    equateur: function (q) {
      const S = MEP.sections3G3, p = S.p;
      return {
        champs: { res: S.nb(exo.arc(q), { rang: 0, etiquette: 'Longueur de l’arc' }) },
        consigne: function (champ) { return [p('On assimile la Terre à une sphère de centre O et de rayon 6 400 km. A et B sont deux points de l’équateur, et l’angle AOB mesure ' + q.angle + '°.'), p('Calcule la longueur de l’arc AB de l’équateur, arrondie au kilomètre.'), p(['Longueur de l’arc AB ≈ ', S.serre([champ('res'), ' km'])])]; },
        explication: ['L’équateur a pour longueur 2 × π × 6 400 km. La longueur d’un arc est proportionnelle à l’angle au centre.', S.f('"Arc AB" = 2×π×6400×' + q.angle + '/360'), 'Arc AB ≈ ' + S.montrer(exo.arc(q), 0) + ' km.'],
        figure: function (zone) { const s = MEP.solide('sphere', { rayon: 3 }); MEP.dessinerSolide(S.svg(zone, 'La Terre, son équateur et les points A et B', 420, 380), s, { vue: [0, 28], points: { O: 'centre', A: ['cercle', 'centre', -90 - q.angle / 2], B: ['cercle', 'centre', -90 + q.angle / 2] }, segments: [['O', 'A'], ['O', 'B']], angles: [{ points: ['A', 'O', 'B'], nom: q.angle + '°' }] }); }
      };
    },
    triangle: function (q) {
      const S = MEP.sections3G3, p = S.p, N = q.noms, O = N[0], H = N[1], cm = function (n) { return S.lire(S.dix(n)) + ' cm'; }, n = function (x) { return [x, S.envers(x)]; }, T = N.slice().sort();
      const perms = function (x) { return [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(function (o) { return o.map(function (i) { return x[i]; }).join(''); }); };
      const seg = function (P) { return q.cas === 1 ? O + P : q.cas === 2 ? H + P : O + H; }, py = S.pythagore(O + N[2], O + H, H + N[2], T), cas = [];
      [N[2], N[3]].forEach(function (P) { [[O + H, H + P], [H + P, O + H]].forEach(function (c) { cas.push({ tri: perms([O, H, P]), hyp: n(O + P), c1: n(c[0]), c2: n(c[1]), seg: n(seg(P)) }); }); });
      const f = {
        champs: Object.assign({ tri: S.nom(O + H + N[2], T, { max: 3, etiquette: 'Nom du triangle' }), nature: S.mot('rectangle', { etiquette: 'Nature du triangle' }), en: S.nom(H, T, { max: 1, etiquette: 'Sommet de l’angle droit' }), th: S.mot('Pythagore', { majuscule: 'P', etiquette: 'Nom du théorème' }) }, py.champs, { seg: S.nom(seg(N[2]), T, { etiquette: 'Longueur calculée' }), res: S.nb(exo.calcul(q), { rang: 1, etiquette: 'Valeur en centimètres' }) }),
        groupes: [{ champs: ['tri', 'hyp', 'c1', 'c2', 'seg'], cas: cas }],
        remarques: { autre: 'Garde le même triangle du début à la fin !' },
        // Un message par étape fausse, comme dans l'original.
        messages: { triangle: function (q, r) { return 'Faux ! Le triangle « ' + r.tri + ' » ne convient pas !'; }, nature: 'Faux ! La nature du triangle est incorrecte !', sommet: function (q, r) { return 'Faux ! L’angle droit n’est pas en ' + r.en + ' !'; },
          theoreme: 'Faux ! Tu as étudié ce théorème en 4e !', egalite: 'Faux ! L’égalité de Pythagore est fausse !',
          segment: function (q, r) { return 'Faux ! La longueur cherchée n’est pas ' + r.seg + ' !'; } },
        // Remarque « autre » : tout est juste, sauf que les deux triangles possibles sont mélangés.
        piege: function (r, fautes) {
          if (!fautes.length || f.dedans) return '';
          const x = Object.assign({}, r);
          ['tri', 'hyp', 'c1', 'c2', 'seg'].forEach(function (k) { x[k] = x[k].replace(N[3], N[2]); });
          f.dedans = true;
          const c = S.analyser(f, x).fautes, premiere = ['tri', 'nature', 'en', 'th', 'hyp', 'c1', 'c2', 'seg'].filter(function (k) { return c.indexOf(k) >= 0; })[0];
          f.dedans = false;
          return !c.length ? 'autre' : { tri: 'triangle', nature: 'nature', en: 'sommet', th: 'theoreme', hyp: 'egalite', c1: 'egalite', c2: 'egalite', seg: 'segment' }[premiere] || '';
        },
        exemples: [[{ tri: O + H + N[3] }, 'autre'], [{ tri: O + N[2] + N[3] }, 'triangle'], [{ nature: 'isocèle' }, 'nature'], [{ en: O }, 'sommet'], [{ th: 'Thalès' }, 'theoreme'], [{ hyp: O + H, c1: O + N[2] }, 'egalite'], [{ seg: N[2] + N[3] }, 'segment'], [{ seg: seg(N[2]), res: '1234' }, 'faux']],
        consigne: function (champ) {
          return [p('Un plan coupe la sphère de centre ' + O + ' suivant un cercle de centre ' + H + ' et de diamètre [' + N[2] + N[3] + '].'),
            p(q.cas === 1 ? N[2] + N[3] + ' = ' + cm(2 * q.a) + ' et ' + O + H + ' = ' + cm(q.d) + '. Calcule le rayon de la sphère, arrondi au dixième.' : q.cas === 2 ? 'La sphère a pour rayon ' + cm(q.r) + ' et ' + O + H + ' = ' + cm(q.d) + '. Calcule le rayon de la section, arrondi au dixième.' : 'La sphère a pour rayon ' + cm(q.r) + ' et ' + N[2] + N[3] + ' = ' + cm(2 * q.a) + '. Calcule la distance du centre de la sphère au plan, arrondie au dixième.'),
            p(['Le triangle ', champ('tri'), ' est ', champ('nature'), ' en ', champ('en'), '.']), p(['Donc, d’après le théorème de ', champ('th'), ' :']), p([S.f('{hyp}² = {c1}² + {c2}²', champ)]), p(['Donc ', champ('seg'), ' ≈ ', S.serre([champ('res'), ' cm'])])];
        },
        explication: ['Le rayon [' + H + N[2] + '] de la section est perpendiculaire à (' + O + H + ') : le triangle ' + O + H + N[2] + ' est rectangle en ' + H + '.'].concat(q.cas === 2 ? [] : ['Le rayon de la section est la moitié du diamètre : ' + H + N[2] + ' = ' + cm(q.a) + '.'],
          [O + N[2] + '² = ' + O + H + '² + ' + H + N[2] + '²', S.f(seg(N[2]) + ' = ' + exo.calcul(q)), seg(N[2]) + ' ≈ ' + S.montrer(exo.calcul(q), 1) + ' cm.', 'On peut aussi utiliser le triangle ' + O + H + N[3] + '.']),
        figure: function (zone) { S.sphere(zone, q.r / 10, q.d / 10, N, { sansDroit: true, segments: [[O, N[3]]] }); }
      };
      return f;
    },
    section: function (q) {
      const S = MEP.sections3G3, p = S.p, aire = q.quoi === 'aire', rang = aire ? 2 : 1, c = exo.fin(q), cm = function (n) { return S.lire(S.dix(n)) + ' cm'; }, u = aire ? 'cm²' : 'cm';
      return {
        champs: { ray: S.nb(exo.calcul(q), { rang: 1, etiquette: 'Rayon de la section' }), res: S.nb(c[0], { rang: rang, aussi: [c[1]], etiquette: aire ? 'Aire du disque' : 'Périmètre du cercle' }) },
        consigne: function (champ) { return [p('Une sphère de centre O a pour rayon ' + cm(q.r) + '. Un plan coupe la sphère suivant un cercle de centre H et de diamètre [AB]. On donne OH = ' + cm(q.d) + '.'), p(['Rayon de la section (arrondi au dixième) : ', S.serre(['HA ≈ ', champ('ray'), ' cm'])]), p([aire ? 'Aire du disque de rayon [HA] (arrondie au centième) : ' : 'Périmètre du cercle de rayon [HA] (arrondi au dixième) : ', S.serre(['≈ ', champ('res'), ' ' + u])])]; },
        explication: ['Le triangle OHA est rectangle en H : OA² = OH² + HA².', S.f('HA = ' + exo.calcul(q)), 'HA ≈ ' + S.montrer(exo.calcul(q), 1) + ' cm.', S.f((aire ? '"Aire"' : '"Périmètre"') + ' = ' + c[0]), (aire ? 'Aire' : 'Périmètre') + ' ≈ ' + S.montrer(c[0], rang) + ' ' + u + ' avec la valeur exacte de HA (ou ' + S.montrer(c[1], rang) + ' ' + u + ' avec sa valeur arrondie).'],
        figure: function (zone) { S.sphere(zone, q.r / 10, q.d / 10, q.noms); }
      };
    },
    aide: function (zone) {
      const S = MEP.sections3G3, g = MEP.html('div');
      zone.append(g);
      S.sphere(g, 6.5, 2.5, ['Z', 'U', 'V', 'W'], { cotes: [['Z', 'U', '2,5 cm'], ['Z', 'V', '6,5 cm']] });
      S.aide(zone, ['La droite qui joint le centre Z de la sphère au centre U de la section est perpendiculaire au plan de la section. [ZV] est un rayon de la sphère, [UV] un rayon de la section : ces trois segments forment un triangle dont tu connais la nature.',
        ['Exemple : ZV = 6,5 cm et ZU = 2,5 cm. ', S.f('ZV² = ZU²+UV²'), ', donc ', S.f('UV² = 6,5²−2,5² = 36'), ' et UV = 6 cm.'], ['Cercle de rayon r : périmètre ', S.f('2×π×r'), ', aire du disque ', S.f('π×r²'), '. Un arc d’angle 90° mesure le quart du cercle : la longueur d’un arc est proportionnelle à son angle (360° pour le cercle entier).']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
