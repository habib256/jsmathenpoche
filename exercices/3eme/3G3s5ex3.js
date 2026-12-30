/*
 * 3G3s5ex3.js — « Trigonométrie sur un ‘parallèle’ »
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
    id: '3G3s5ex3',
    titre: 'Trigonométrie sur un ‘parallèle’',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres-reels', 'formules', 'solides', 'calculatrice-scientifique', 'exercices/communs/3G3s4sections'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '^', '√', 'cos', 'sin', 'acos'] },
    // Un seul problème : sphère de rayon 14 cm, a : angle AOB, t : angle BHF, en degrés.
    preparer: function (alea) {
      const s = { ordre: alea.melange(['OH', 'BH']) };
      do {
        s.a = alea.entier(30, 49); s.t = alea.entier(50, 129);
        s.bh = MEP.sections3G3.arrondi('14×sin(' + (90 - s.a) + ')', 1);
        s.ef = MEP.sections3G3.arrondi('2×' + s.bh + '×cos(' + s.t + '/2)', 1);
      } while (s.t > 79 && s.t < 101 || ![['14×sin(' + (90 - s.a) + ')', 1], ['14×cos(' + (90 - s.a) + ')', 1], [exo.angle(s), 0]].every(function (c) { return MEP.loinDuMilieu(c[0], c[1]); }));
      return s;
    },
    angle: function (s) { return 'acos(' + s.ef + '/(2×' + s.bh + '))'; },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    temps: function (q) {
      const S = MEP.sections3G3, p = S.p, c = 90 - q.a, intro = p('La sphère de centre O a pour rayon OA = 14 cm. A est sur l’équateur, au-dessous de B, et l’angle AOB mesure ' + q.a + '°. Un plan perpendiculaire à (OH) coupe la sphère suivant un cercle de centre H et de diamètre [BE].');
      const dessin = function (F) { return function (zone) {
        const w = q.t * Math.PI / 180, r = 14, d = r * Math.sin(q.a * Math.PI / 180), a = r * Math.cos(q.a * Math.PI / 180), pts = { A: [r, 0, r] };
        if (F) pts.F = [a * Math.cos(w), -a * Math.sin(w), r + d];
        S.sphere(zone, r, d, ['O', 'H', 'B', 'E'], { points: pts, segments: [['O', 'A']].concat(F ? [['E', 'F'], ['F', 'B']] : []), angles: F ? [] : [{ points: ['A', 'O', 'B'], nom: q.a + '°' }] });
      }; };
      const n = q.numero;
      if (n === 1) return [S.temps({
        champs: { ob: S.nb('14', { etiquette: 'Longueur OB' }), hob: S.nb(c, { etiquette: 'Angle HOB' }) },
        consigne: function (champ) { return [intro, p('L’axe (OH) est perpendiculaire à (OA).'), p(['OB = ', S.serre([champ('ob'), ' cm'])]), p(['Angle HOB = ', S.serre([champ('hob'), ' °'])])]; },
        explication: ['[OB] est un rayon de la sphère, comme [OA] : OB = 14 cm.', 'Les droites (OH) et (OA) sont perpendiculaires : angle HOB = 90° − ' + q.a + '° = ' + c + '°.'], figure: dessin(false)
      })];
      if (n < 4) {
        const l = q.ordre[n - 2], f = l === 'OH' ? 'cos' : 'sin', calc = '14×' + f + '(' + c + ')';
        return [S.temps({
          champs: { res: S.nb(calc, { rang: 1, etiquette: 'Longueur ' + l }) },
          consigne: function (champ) { return [intro, p('Le triangle OHB est rectangle en H, OB = 14 cm et l’angle HOB mesure ' + c + '°. Calcule ' + l + ', arrondi au dixième.'), p([l + ' ≈ ', S.serre([champ('res'), ' cm'])])]; },
          explication: [[l === 'OH' ? 'Le côté [OH] est adjacent à l’angle HOB et [OB] est l’hypoténuse.' : 'Le côté [BH] est opposé à l’angle HOB et [OB] est l’hypoténuse.'], S.f(f + '(' + c + ') = ' + l + '/OB'), S.f(l + ' = 14×' + f + '(' + c + ')'), l + ' ≈ ' + S.montrer(calc, 1) + ' cm.'], figure: dessin(false)
        })];
      }
      if (n === 4) return [S.temps({
        essais: 1,
        champs: { nature: S.liste([['isocele', 'isocèle'], ['rectangle', 'rectangle'], ['equilateral', 'équilatéral'], ['rectiso', 'rectangle isocèle'], ['quelconque', 'quelconque']], 'rectangle', { etiquette: 'Nature du triangle EFB' }) },
        consigne: function (champ) { return [p('F est un point du cercle de centre H et de diamètre [BE], différent de B et de E. Les longueurs EF et FB sont différentes.'), p(['Le triangle EFB est ', champ('nature')]), p('Attention : tu n’as droit qu’à un seul essai.')]; },
        explication: ['Un triangle inscrit dans un cercle dont un côté est un diamètre est rectangle : EFB est rectangle en F.'], figure: dessin(true)
      })];
      const calc = exo.angle(q), eb = S.exact('2×' + q.bh);
      return [S.temps({
        champs: { res: S.nb(calc, { rang: 0, max: 5, etiquette: 'Angle BEF' }) },
        consigne: function (champ) { return [p('Le triangle EFB est rectangle en F. On donne EF = ' + S.lire(q.ef) + ' cm et BH = ' + S.lire(q.bh) + ' cm ; H est le milieu de [EB].'), p('Calcule la mesure de l’angle BEF, arrondie au degré.'), p(['Angle BEF ≈ ', S.serre([champ('res'), ' °'])])]; },
        explication: ['EB = 2 × BH = ' + S.lire(eb) + ' cm. Le côté [EF] est adjacent à l’angle BEF et [EB] est l’hypoténuse.', S.f('cos("BEF") = EF/EB = ' + q.ef + '/' + eb), 'Angle BEF ≈ ' + S.montrer(calc, 0) + '°.'], figure: dessin(true)
      })];
    },
    aide: function (zone) {
      const S = MEP.sections3G3, svg = MEP.svg('svg', { viewBox: '0 0 360 220', 'class': 'figure', role: 'img', 'aria-label': 'Triangle MNP rectangle en N' });
      S.aide(zone, ['Tous les points d’une sphère sont à la même distance de son centre : cette distance est le rayon.']);
      zone.append(svg);
      S.trait(svg, [70, 180], [290, 180]); S.trait(svg, [70, 180], [70, 50]); S.trait(svg, [70, 50], [290, 180]); S.trait(svg, [70, 164], [86, 164]); S.trait(svg, [86, 164], [86, 180]);
      [['N', 54, 192], ['P', 308, 184], ['M', 58, 38]].forEach(function (x) { MEP.svg('text', { 'class': 'lettre', x: x[1], y: x[2], dy: '.35em' }, svg, x[0]); });
      S.aide(zone, ['Dans le triangle MNP rectangle en N, l’hypoténuse est [MP].', S.f('cos("MPN") = NP/MP'), S.f('sin("MPN") = MN/MP'), ['Exemple : MP = 10 cm et l’angle MPN mesure 30°. ', S.f('MN = 10×sin(30) = 5'), ' ; la touche « cos » donne NP ≈ 8,7 cm.'],
        'Pour trouver un angle, calcule d’abord son cosinus, puis utilise la touche « cos⁻¹ » de la calculatrice, réglée en degrés.', 'Regarde aussi si un côté du triangle est un diamètre du cercle qui passe par ses trois sommets.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
