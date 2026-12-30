/*
 * 3G3s4ex3.js — « Cylindre »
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
    id: '3G3s4ex3',
    titre: 'Cylindre',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q) { return q.numero > 2 ? ['calculatrice-scientifique'] : []; },
    preparer: function (alea) { return alea.melange([1, 2, 3]); },
    // Longueurs en dixièmes de centimètre ; r : OA, d : OH, a : AH, h : OO’.
    tirer: function (numero, alea, partie) {
      const q = { numero: numero };
      if (numero < 3) return Object.assign(q, { r: 60, d: 30, h: 90, ordre: alea.melange(['rectangle', 'carre', 'parallelogramme']) });
      q.cas = partie.serie[numero - 3];
      const S = MEP.sections3G3;
      do {
        q.h = 10 * alea.entier(7, 14);
        q.r = q.cas < 3 ? Math.round(q.h * 4 / 7) : alea.entier(40, 80);
        q.d = 10 * alea.entier(2, Math.round(q.r / 10) - 1);
        if (q.cas > 1) {
          if (q.cas === 2) q.d -= 6;
          q.a = Number(S.arrondi('10×√(' + q.r + '²−' + q.d + '²)', -1)) / 10; // AH au dixième de centimètre
        }
      } while (!MEP.loinDuMilieu(exo.calcul(q), q.cas === 1 ? 2 : 1));
      return q;
    },
    calcul: function (q) { const x = MEP.sections3G3.dix; return q.cas === 1 ? '2×√(' + x(q.r) + '²−' + x(q.d) + '²)×' + x(q.h) : q.cas === 2 ? '√(' + x(q.r) + '²−' + x(q.a) + '²)' : '√(' + x(q.d) + '²+' + x(q.a) + '²)'; },
    fiche: function (q) {
      const S = MEP.sections3G3, p = S.p, T = ['A', 'B', 'C', 'D', 'H', 'O', '’'], cm = function (n) { return S.lire(S.dix(n)) + ' cm'; };
      if (q.numero === 1) return {
        essais: 1,
        champs: { s1: S.liste(q.ordre.map(function (x) { return [x, { rectangle: 'rectangle', carre: 'carré', parallelogramme: 'parallélogramme' }[x]]; }), 'rectangle', { etiquette: 'Plan parallèle à l’axe', boutons: true }), s2: S.liste([['demi', 'demi-cercle'], ['ovale', 'ovale'], ['cercle', 'cercle']], 'cercle', { etiquette: 'Plan perpendiculaire à l’axe', boutons: true }) },
        consigne: function (champ) { return [p('Attention : tu n’as droit qu’à un seul essai. Donne les réponses les plus précises.'), p(['La section d’un cylindre de révolution par un plan parallèle à l’axe est un ', champ('s1')]), p(['La section d’un cylindre de révolution par un plan perpendiculaire à l’axe est un ', champ('s2')])]; },
        explication: ['Plan parallèle à l’axe : la section est un rectangle, qui est un parallélogramme particulier.', 'Plan perpendiculaire à l’axe : la section est un cercle de même rayon que les bases.'],
        figure: function (zone) {
          const svg = S.svg(zone, 'Deux cylindres : l’un coupé par un plan parallèle à l’axe, l’autre par un plan perpendiculaire à l’axe', 560, 300), c = MEP.solide('cylindre', { rayon: 2, hauteur: 5 });
          MEP.dessinerSolide(svg, c, { cadre: [40, 45, 200, 210], vue: [0, 24], section: { plan: { point: [.7, -.8, 0], normale: [.65, -.76, 0] }, cadre: true } });
          MEP.dessinerSolide(svg, c, { cadre: [320, 45, 200, 210], vue: [0, 24], section: { plan: { hauteur: 2.6 }, cadre: true } });
        }
      };
      const intro = p('On a coupé un cylindre de révolution par un plan parallèle à son axe. La section est le rectangle ABCD.');
      if (q.numero === 2) return {
        champs: { nature: S.mot('isocèle', { etiquette: 'Nature du triangle' }), en: S.nom('O', T, { max: 2, etiquette: 'Sommet principal' }), droite: S.mot('hauteur', { etiquette: 'Droite particulière' }), issue: S.nom('O', T, { max: 2, etiquette: 'Sommet' }), aussi: S.mot(['médiatrice', 'médiane'], { etiquette: 'Autre droite particulière' }), cote: S.nom('AB', T, { etiquette: 'Côté' }), milieu: S.mot('milieu', { etiquette: 'Place du point H' }), cote2: S.nom('AB', T, { etiquette: 'Côté' }) },
        consigne: function (champ) {
          return [intro, p('On veut montrer que AB = 2 × AH. Complète la démonstration.'), p(['Le triangle AOB est un triangle ', champ('nature'), ' en ', champ('en'), '.']), p(['Or, la droite (OH) est perpendiculaire à (AB) : c’est la ', champ('droite'), ' issue du sommet ', champ('issue'), '.']),
            p(['Donc la droite (OH) est aussi la ', champ('aussi'), ' du côté ', S.serre(['[', champ('cote'), '].'])]), p(['Donc le point H est le ', champ('milieu'), ' du côté ', S.serre(['[', champ('cote2'), '].'])]), p('Donc AB = 2 × AH.')];
        },
        explication: ['OA = OB (deux rayons), donc le triangle AOB est isocèle en O.', 'La droite (OH) est la hauteur issue du sommet O.', 'Dans un triangle isocèle, la hauteur issue du sommet principal est aussi la médiatrice de la base [AB] (et une médiane).', 'Donc H est le milieu de [AB] et AB = 2 × AH.'],
        figure: function (zone) { S.cylindre(zone, q.r / 10, q.h / 10, q.d / 10); }
      };
      const cherche = q.cas === 3 ? 'OA' : 'OH', py = S.pythagore('OA', 'OH', 'AH', T), carre = q.cas === 1 ? '(' + S.dix(q.r) + '²−' + S.dix(q.d) + '²)' : exo.calcul(q).slice(1), a2 = S.exact(carre);
      const champs = q.cas === 1 ? {} : { ah: S.nb(S.dix(q.a), { etiquette: 'Longueur AH' }) };
      champs.nature = S.mot('rectangle', { etiquette: 'Nature du triangle' }); champs.en = S.nom('H', T, { max: 2, etiquette: 'Sommet de l’angle droit' });
      Object.assign(champs, py.champs); champs.carre = S.nb(a2, { etiquette: 'Nombre sous la racine carrée' });
      const groupes = [py.groupe];
      if (q.cas === 1) {
        const long = ['AB', 'BA', 'CD', 'DC'], larg = ['OO’', 'O’O', 'AD', 'DA', 'BC', 'CB'];
        champs.l1 = S.nom('AB', T, { etiquette: 'Premier côté du rectangle' }); champs.l2 = S.nom('OO’', T, { etiquette: 'Deuxième côté du rectangle' });
        champs.res = S.nb(exo.calcul(q), { rang: 2, etiquette: 'Aire en centimètres carrés' });
        groupes.push({ champs: ['l1', 'l2'], cas: [{ l1: long, l2: larg }, { l1: larg, l2: long }] });
      } else champs.res = S.nb(exo.calcul(q), { rang: 1, etiquette: 'Longueur ' + cherche });
      const donnees = q.cas === 1 ? 'On donne : OA = ' + cm(q.r) + ', OH = ' + cm(q.d) + ' et OO’ = ' + cm(q.h) + '. Calcule l’aire de la section ABCD, arrondie au centième.'
        : q.cas === 2 ? 'On donne : OA = ' + cm(q.r) + ' et AB = ' + cm(2 * q.a) + '. À quelle distance du point O a-t-on coupé le cylindre ? Arrondis au dixième.' : 'On donne : OH = ' + cm(q.d) + ' et AB = ' + cm(2 * q.a) + '. Calcule le rayon du disque de base, arrondi au dixième.';
      return {
        champs: champs, groupes: groupes,
        consigne: function (champ) {
          const l = [intro, p(donnees)];
          if (q.cas > 1) l.push(p(['Calcul de la longueur AH : AH = ', S.serre([champ('ah'), ' cm'])]));
          l.push(p(['Le triangle AOH est un triangle ', champ('nature'), ' en ', champ('en'), '. Donc, d’après le théorème de Pythagore :']), p([S.f('{hyp}² = {c1}² + {c2}²', champ)]), p(['donc ', S.f((q.cas === 1 ? 'AH' : cherche) + ' = √({carre})', champ), q.cas === 1 ? '. Or AB = 2 × AH.' : '.']));
          if (q.cas === 1) l.push(p(['Aire de ABCD = ', S.serre([champ('l1'), ' × ', champ('l2')])]), p(['Aire de ABCD ≈ ', S.serre([champ('res'), ' cm²'])]));
          else l.push(p([cherche + ' ≈ ', S.serre([champ('res'), ' cm'])]));
          return l;
        },
        explication: (q.cas > 1 ? ['H est le milieu de [AB], donc AH = ' + cm(2 * q.a) + ' ÷ 2 = ' + cm(q.a) + '.'] : []).concat(['Le triangle AOH est rectangle en H, donc OA² = OH² + AH².', S.f((q.cas === 1 ? 'AH² = ' + S.dix(q.r) + '²−' + S.dix(q.d) + '²' : q.cas === 2 ? 'OH² = ' + S.dix(q.r) + '²−' + S.dix(q.a) + '²' : 'OA² = ' + S.dix(q.d) + '²+' + S.dix(q.a) + '²') + ' = ' + MEP.saisi(MEP.nb(a2)))],
          q.cas === 1 ? [S.f('AH = √(' + a2 + ')'), S.f('"Aire de ABCD" = AB×OO’ = 2×√(' + a2 + ')×' + S.dix(q.h)), 'Aire de ABCD ≈ ' + S.montrer(exo.calcul(q), 2) + ' cm².'] : [S.f(cherche + ' = √(' + a2 + ')'), cherche + ' ≈ ' + S.montrer(exo.calcul(q), 1) + ' cm.']),
        figure: function (zone) { const g = q.cas === 2 ? Math.sqrt(q.r * q.r - q.a * q.a) : q.d, r = q.cas === 3 ? Math.sqrt(q.d * q.d + q.a * q.a) : q.r; S.cylindre(zone, r / 10, q.h / 10, g / 10); }
      };
    },
    temps: function (q) { return [MEP.sections3G3.temps(exo.fiche(q))]; },
    aide: function (zone) {
      const S = MEP.sections3G3;
      S.aide(zone, ['Un plan parallèle à l’axe d’un cylindre le coupe suivant un rectangle : un côté est une corde du cercle de base, l’autre est égal à la hauteur. Un plan perpendiculaire à l’axe le coupe suivant un cercle de même rayon que la base.']);
      const svg = S.svg(zone, 'Disque de centre P, corde [MN] et son milieu I', 320, 230), t = function (a, b) { S.trait(svg, a, b); };
      MEP.svg('circle', { cx: 160, cy: 105, r: 90, style: 'fill:none;stroke:currentColor;stroke-width:2' }, svg);
      t([88, 159], [232, 159]); t([160, 105], [88, 159]); t([160, 105], [232, 159]); t([160, 105], [160, 159]); t([160, 149], [170, 149]); t([170, 149], [170, 159]);
      [['P', 160, 92], ['M', 74, 172], ['N', 246, 172], ['I', 160, 176]].forEach(function (x) { MEP.svg('text', { 'class': 'lettre', x: x[1], y: x[2], dy: '.35em' }, svg, x[0]); });
      S.aide(zone, ['Vue de dessus : PM = PN (deux rayons). Dans un triangle isocèle, la hauteur issue du sommet principal est aussi la médiatrice de la base et une médiane : elle coupe [MN] en son milieu I. Donc MN = 2 × MI.',
        'Le triangle PIM est rectangle en I : PM² = PI² + IM². Avec deux de ces longueurs, on calcule la troisième.', ['Exemple : PM = 5 cm et PI = 3 cm. ', S.f('IM² = 5²−3² = 16'), ', donc IM = 4 cm et MN = 8 cm. Si le cylindre a une hauteur de 10 cm, l’aire de la section est 8 × 10 = 80 cm².'], 'N’arrondis qu’à la fin des calculs.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
