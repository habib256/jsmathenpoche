/*
 * 4G6s3ex7.js — « Utilisations remarquables (Tracenpoche) »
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
    id: '4G6s3ex7',
    titre: 'Utilisations remarquables (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire'],
    remarques: { vide: 'Il faut construire quelque chose !', absent: function (q) { return ['Je ne vois pas le point T !', 'Je ne vois pas le point T !', 'Je ne vois pas le point H !', 'Je ne vois pas le point T !', 'Je ne vois pas la droite (d) !'][q.numero - 1] + ' Utilise l’outil « Nommer ».'; } },
    messages: {
      faux: function (q) { return ['Le point H n’est pas l’orthocentre du triangle RST !', 'Le point I n’est pas le centre du cercle inscrit dans le triangle RST !', 'Le point H n’est pas l’orthocentre du triangle RST !', 'Le point G n’est pas le centre de gravité du triangle RST !', 'La droite (d) ne passe pas par M, ou n’est pas perpendiculaire à (AB) !'][q.numero - 1]; },
      deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.'
    },
    tirer: function (numero) { return { numero: numero }; },
    depart: function (q) {
      const T = MEP.tep4G6s3, k = T.CACHE, n = q.numero, F = MEP.fig4G6, P = function (x, y) { return ['point', x, y]; };
      const o = [
        { R: P(540, 330), S: P(244, 329), H: P(460, 243), but: T.cible('orthocentre', 'R', 'S', 'H') },
        { R: P(112, 330), S: P(607, 352), I: P(315, 240), rs: ['segment', 'R', 'S'], ri: ['droite', 'R', 'I', k], si: ['droite', 'S', 'I', k], r2: ['symetrique', 'S', 'ri', k], s2: ['symetrique', 'R', 'si', k], but: ['calcul', function (g) { return F.croise(g.point('R'), g.point('r2'), g.point('S'), g.point('s2')); }, k] },
        { T: P(320, 70), K: P(310, 190), L: P(420, 120), tk: ['droite', 'T', 'K'], tl: ['droite', 'T', 'L'], but: ['calcul', function (g) { const t = g.point('T'), c = F.centre('circonscrit', t, g.point('K'), g.point('L')); return [2 * c[0] - t[0], 2 * c[1] - t[1]]; }, k] },
        { R: P(523, 319), S: P(532, 115), G: P(444, 206), but: ['calcul', function (g) { const r = g.point('R'), s = g.point('S'), c = g.point('G'); return [3 * c[0] - r[0] - s[0], 3 * c[1] - r[1] - s[1]]; }, k] },
        { A: P(420, 200), B: P(400, 345), M: P(255, 90), c: ['diametre', 'A', 'B'], ab: ['segment', 'A', 'B'], but: ['perpendiculaire', 'AB', 'M', k] }
      ][n - 1];
      return { objets: o, accepte: function (g) { return exo.accepte(n, g); } };
    },
    // Le triangle cherché existe, n'est pas aplati, et le point cherché reste sur la feuille.
    accepte: function (n, g) {
      const T = MEP.tep4G6s3, F = MEP.fig4G6, p = g.point, but = n < 5 ? p('but') : null;
      if (n < 5 && (!but || !T.dedans(but, 25))) return false;
      const t = n === 3 ? [p('T'), p('K'), p('L')] : n === 5 ? [p('A'), p('M'), p('B')] : [p('R'), p('S'), but], m = T.mesures(t[0], t[1], t[2]);
      if (Math.min.apply(null, m.angles) < 12 || Math.min.apply(null, m.cotes) < 60) return false;
      if (n === 1) return Math.max.apply(null, m.angles) < 86;
      if (n === 2) return F.dist(F.centre('inscrit', t[0], t[1], but), p('I')) < 1;
      return n !== 5 || m.angles[0] > 94 && m.angles[2] < 84;
    },
    condition: function (q) {
      const n = q.numero, nom = ['T', 'T', 'H', 'T', 'd'][n - 1];
      return function (g) { return !g.existe(nom) ? 'absent' : n === 5 ? g.memeDroite('d', 'but') : g.confondus(nom, 'but'); };
    },
    verifier: function (q, r) { return MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    solution: function (q) {
      return { figure: MEP.ecrireConstruction([
        { d1: ['droite', 'R', 'H'], d2: ['droite', 'S', 'H'], d3: ['perpendiculaire', 'd1', 'S'], d4: ['perpendiculaire', 'd2', 'R'], T: ['intersection', 'd3', 'd4'] },
        { d1: ['perpendiculaire', 'rs', 'I'], p1: ['intersection', 'd1', 'rs'], c1: ['cercle', 'I', 'p1'], p2: ['milieu', 'I', 'R'], c2: ['cercle', 'p2', 'I'], p3: ['intersection', 'c1', 'c2', 1], d2: ['droite', 'R', 'p3'],
          p4: ['milieu', 'I', 'S'], c3: ['cercle', 'p4', 'I'], p5: ['intersection', 'c1', 'c3', 2], d3: ['droite', 'S', 'p5'], T: ['intersection', 'd2', 'd3'] },
        { d1: ['perpendiculaire', 'tk', 'K'], d2: ['perpendiculaire', 'tl', 'L'], H: ['intersection', 'd1', 'd2'] },
        { p1: ['milieu', 'R', 'S'], d1: ['droite', 'G', 'p1'], c1: ['cercle', 'G', 'p1'], p2: ['intersection', 'd1', 'c1', 2], c2: ['cercle', 'p2', 'G'], T: ['intersection', 'd1', 'c2', 2] },
        { d1: ['droite', 'A', 'M'], d2: ['droite', 'B', 'M'], p1: ['intersection', 'd1', 'c', 2], p2: ['intersection', 'd2', 'c', 1], d3: ['droite', 'A', 'p2'], d4: ['droite', 'B', 'p1'], p3: ['intersection', 'd3', 'd4'], d: ['droite', 'M', 'p3'] }
      ][q.numero - 1]) };
    },
    explication: function (q) {
      return ['(RH) est la hauteur issue de R : elle est perpendiculaire à (ST). On trace donc la perpendiculaire à (RH) passant par S, puis la perpendiculaire à (SH) passant par R. Elles se coupent en T.',
        'Le cercle inscrit a pour centre I et il est tangent à [RS]. Les cercles de diamètres [RI] et [SI] donnent les points de contact sur les deux autres côtés. On trace ces deux côtés : ils se coupent en T.',
        'K est le pied de la hauteur issue de R : cette hauteur est la perpendiculaire à (TK) passant par K. L est le pied de la hauteur issue de S : cette hauteur est la perpendiculaire à (TL) passant par L. Elles se coupent en H.',
        'La médiane issue de T passe par G et par le milieu de [RS]. Le point G est aux 2/3 de cette médiane en partant de T : la distance de T à G est le double de la distance de G au milieu de [RS].',
        'Les droites (AM) et (BM) recoupent le cercle de diamètre [AB] en deux points qui donnent des angles droits : ce sont les pieds de deux hauteurs du triangle AMB. Elles se coupent en l’orthocentre. La droite (d) passe par M et par ce point : c’est la troisième hauteur.'][q.numero - 1];
    },
    consigne: function (q) {
      const p = function (t) { return MEP.html('p', {}, t); };
      return [
        [p('H est l’orthocentre d’un triangle RST. On donne les sommets R et S. Construis le sommet T.')],
        [p('I est le centre du cercle inscrit dans un triangle RST. On donne les sommets R et S. Construis le sommet T.'), p('Indication : le centre du cercle inscrit est le point de concours des bissectrices ; il est à la même distance des trois côtés.')],
        [p('K et L sont les pieds des hauteurs issues de R et de S d’un triangle RST. On donne le sommet T. Construis l’orthocentre H du triangle RST.')],
        [p('G est le centre de gravité d’un triangle RST. On donne les sommets R et S. Construis le sommet T.'), p('Indication : le centre de gravité est le point de concours des médianes ; il est aux 2/3 de chaque médiane en partant du sommet.')],
        [p('On donne un cercle de diamètre [AB] et un point M. Construis la droite (d) passant par M et perpendiculaire à (AB).'), p('Indication : trace deux hauteurs du triangle AMB en utilisant le cercle ; (d) est la troisième hauteur.')]
      ][q.numero - 1];
    },
    saisie: function (q) {
      return { type: 'figure-dynamique:outils', outils: [['droite', 'perpendiculaire', 'intersection'], ['segment', 'droite', 'perpendiculaire', 'milieu', 'cercle', 'intersection'], ['droite', 'perpendiculaire', 'intersection'], ['segment', 'droite', 'milieu', 'cercle', 'intersection'], ['droite', 'intersection']][q.numero - 1].concat('nommer'),
        noms: [['T'], ['T'], ['H'], ['T'], ['d']][q.numero - 1], depart: exo.depart(q) };
    },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, T = MEP.tep4G6s3;
      MEP.fig4G6.aideCentres(zone, [['orthocentre'], ['inscrit'], ['orthocentre'], ['gravite'], ['orthocentre']][n - 1]);
      zone.append(T.p('Méthode, dans un triangle EFG :'), T.liste([
        ['On connaît E, F et l’orthocentre O. La droite (EO) est la hauteur issue de E.', 'Cette hauteur est perpendiculaire à (FG). Donc G est sur la perpendiculaire à (EO) passant par F.', 'On recommence avec la hauteur issue de F.'],
        ['On connaît E, F et le centre O du cercle inscrit. Le rayon qui va au point de contact avec [EF] est perpendiculaire à (EF).', 'Le point de contact U avec (EG) donne un angle droit EUO. Donc U est sur le cercle de diamètre [EO].', 'Le centre du cercle de diamètre [EO] est le milieu de [EO].', 'On recommence avec le cercle de diamètre [FO], puis on trace les deux côtés.'],
        ['Le pied U de la hauteur issue de E est sur (FG), et cette hauteur est perpendiculaire à (FG) en U.', 'Si on connaît G et U, on peut donc tracer la hauteur issue de E.', 'On recommence avec un autre pied.'],
        ['On connaît E, F et le centre de gravité O. La médiane issue de G passe par O et par le milieu U de [EF].', 'OG est le double de OU.', 'Un cercle de centre O qui passe par U reporte la longueur OU.'],
        ['Si U est un point du cercle de diamètre [EF], différent de E et de F, alors le triangle EUF est rectangle en U.', 'Donc si U est aussi sur (FG), la droite (EU) est la hauteur issue de E du triangle EFG.', 'Les trois hauteurs passent par un même point.']][n - 1]));
      T.aideOutils(zone, exo.saisie({ numero: n }).outils);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
