/*
 * 2G4s3ex1.js — « Découverte »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s3ex1',
      titre: 'Découverte',
      questions: 5,
      essais: 2,
      toujoursExpliquer: true, // l'original donne la propriété aussi après une réponse juste
      modules: ['figure-dynamique'],
      remarques: { vide: 'Il faut donner une réponse !', releves: 'Il faut au moins trois relevés différents ! Déplace A ou B, puis appuie sur « Relever ».' },
      messages: { place: 'Le point M est mal placé !' },
      preparer: function (alea) { return { a: [alea.entier(1, 3), alea.entier(1, 3)], v: [2, alea.un([2, 4])] }; },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, q = { numero: numero, a: s.a, v: s.v };
        if (numero === 3) { q.a = [alea.entier(-4, 3), alea.entier(-3, 1)]; q.v = [alea.entier(2, 6), alea.entier(3, 4)]; }
        return q;
      },
      page: function (q) {
        const a = q.a, b = [a[0] + q.v[0], a[1] + q.v[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], P = { A: a, B: b }, AB = ['segment', a[0], a[1], b[0], b[1]];
        if (q.numero === 1) return { texte: ['Déplace le point M pour qu’il soit le milieu du segment [AB].', 'Ses coordonnées sont : [[M({x} ; {y})]]'],
          items: [C.point('M', m, function (p) { return p[0] === m[0] && p[1] === m[1]; }, { repere: C.repere([-10, 10], [-9, 9], { objets: [AB].concat(C.points2(P)) }), depart: { M: [9, 7] }, correction: [['pointilles', m[0], m[1], { valeurs: true }]] }), C.nombres({ x: m[0], y: m[1] })],
          special: function (r) { return r.M !== MEP.pointRepere(m) ? 'place' : ''; }, exp: ['Le milieu de [AB] est le point ' + C.pt('M', m[0], m[1]) + ' : son abscisse est à mi-chemin entre ' + a[0] + ' et ' + b[0] + ', son ordonnée est à mi-chemin entre ' + a[1] + ' et ' + b[1] + '.'] };
        if (q.numero === 2) {
          const d = C.dessin(C.repere([-2, 8], [-2, 9], { objets: [AB].concat(C.points2(Object.assign({ M: m }, P))) })), l = function (c, t) { return '$' + c + '_M = ' + t + '$'; };
          return { texte: ['Sélectionne les calculs qui donnent les coordonnées [[($x_M$ ; $y_M$)]] du point M.', '{x}', '{y}'], fig: d, apres: d,
            items: [C.choix('x', 'som', [['diff', l('x', '(' + a[0] + '−' + b[0] + ')/2')], ['som', l('x', '(' + a[0] + '+' + b[0] + ')/2')], ['fois', l('x', b[0] + '+' + a[0] + '×2')]], { colonnes: 3 }), C.choix('y', 'som', [['diff', l('y', '(' + b[1] + '−' + a[1] + ')/2')], ['fois', l('y', a[1] + '+' + b[1] + '×2')], ['som', l('y', '(' + a[1] + '+' + b[1] + ')/2')]], { colonnes: 3 })],
            exp: C.calculMilieu('M', a, b, 'AB') };
        }
        if (q.numero === 3) {
          // Feuille de 720 × 420 : une unité vaut 30, O est en (360 ; 210). Les distances aux bords gauche et haut donnent les coordonnées.
          const abs = function (n) { return function (g) { return g.distance(n, 'gauche') / 30 - 12; }; }, ord = function (n) { return function (g) { return 7 - g.distance(n, 'haut') / 30; }; }, la = function (p) { return [360 + 30 * p[0], 210 - 30 * p[1]]; };
          const mes = function (nom, f) { return { nom: nom, valeur: f, arrondi: 1 }; }, moitie = function (x, y) { return function (v) { return v[x].plus(v[y]).fois(MEP.nb('0,5')); }; };
          const fig = { objets: { h1: ['point', 0, 0, { cache: true }], h2: ['point', 720, 0, { cache: true }], h3: ['point', 0, 420, { cache: true }], haut: ['droite', 'h1', 'h2', { cache: true }], gauche: ['droite', 'h1', 'h3', { cache: true }], A: ['point'].concat(la(a)), B: ['point'].concat(la(b)), s: ['segment', 'A', 'B'], M: ['milieu', 'A', 'B'] },
            mobiles: ['A', 'B'], pas: 30, accepte: function (g) { return g.distance('A', 'B') > 15 && ['A', 'B'].every(function (n) { return g.distance(n, 'gauche') > 25 && g.distance(n, 'gauche') < 695 && g.distance(n, 'haut') > 25 && g.distance(n, 'haut') < 395; }); },
            dessin: function (g, groupe) {
              let d = '';
              for (let i = 1; i < 24; i++) d += 'M' + 30 * i + ' 0V420';
              for (let i = 1; i < 14; i++) d += 'M0 ' + 30 * i + 'H720';
              MEP.svg('path', { d: d, fill: 'none', stroke: '#c3ced9', 'stroke-width': 1.2 }, groupe);
              MEP.svg('path', { 'class': 'trait', d: 'M0 210H716m-10 -6l10 6l-10 6M360 420V4m-6 10l6 -10l6 10M390 205v10M355 180h10' }, groupe);
              [['O', 347, 224], ['1', 390, 227], ['1', 344, 180], ['x', 706, 230], ['y', 376, 12]].forEach(function (t) { MEP.svg('text', { x: t[1], y: t[2], dy: '.35em', 'text-anchor': 'middle', style: 'font-size:17px' }, groupe, t[0]); });
            },
            mesures: [mes('abscisse de A', abs('A')), mes('abscisse de B', abs('B')), mes('abscisse de M', abs('M')), { nom: 'demi-somme des abscisses de A et B', calcul: moitie('abscisse de A', 'abscisse de B'), arrondi: 1 },
              mes('ordonnée de A', ord('A')), mes('ordonnée de B', ord('B')), mes('ordonnée de M', ord('M')), { nom: 'demi-somme des ordonnées de A et B', calcul: moitie('ordonnée de A', 'ordonnée de B'), arrondi: 1 }],
            conseil: 'Déplace A ou B, puis appuie sur « Relever ». Recommence au moins trois fois.',
            releves: { min: 3, max: 6, colonnes: ['abscisse de M', 'demi-somme des abscisses de A et B', 'ordonnée de M', 'demi-somme des ordonnées de A et B'], entetes: ['x de M', '(x de A + x de B) ÷ 2', 'y de M', '(y de A + y de B) ÷ 2'] } };
          const choix = { type: 'choix', groupes: { c: { choix: [['oui', 'Oui, à chaque relevé.'], ['non', 'Non, pas toujours.']] } }, colonnes: 2 };
          return { texte: ['Déplace A ou B plusieurs fois et observe les coordonnées du point M, milieu du segment [AB]. Compare ces valeurs avec les résultats des calculs $(x_A+x_B)/2$ et $(y_A+y_B)/2$.', 'Les coordonnées de M sont-elles égales à ces résultats ?', '{c}'],
            brut: {
              saisie: function () { return [Object.assign({ type: 'figure-dynamique' }, fig), choix]; },
              verifier: function (r) { if (!r.releves && !r.c) return 'vide'; if (MEP.verifierReleves(r.releves, 3) !== 'juste') return 'releves'; return !r.c ? 'incomplet' : r.c === 'oui' ? 'juste' : 'faux'; },
              solution: function () { return { figure: '', releves: MEP.releverFigure(fig, [{ A: la([-6, 3]), B: la([3, -1]) }, { A: la([-9, -4]), B: la([4, 5]) }, { A: la([2, 5]), B: la([9, -2]) }]), c: 'oui' }; },
              fautes: function () { return ['c']; }, exemples: function () { return []; }, autresJustes: function () { return []; },
              figure: function (zone, champ) { zone.append(champ('figure'), champ('releves')); return {}; }
            },
            exp: ['Le milieu du segment [AB], avec [[A($x_A$ ; $y_A$)]] et [[B($x_B$ ; $y_B$)]], semble être le point M de coordonnées [[($(x_A+x_B)/2$ ; $(y_A+y_B)/2$)]]. Les deux questions suivantes le démontrent.'] };
        }
        const x = q.numero === 4, I = x ? 'I' : 'J', T = { A: [0, 0], B: [10, 7], K: [10, 0], M: [5, 3.5] }, o = [-3, -2.2]; // figure générale : A et B quelconques, (AK) horizontale, (KB) verticale
        T[I] = x ? [5, 0] : [10, 3.5];
        const fig = function (zone) {
          const svg = MEP.svg('svg', { viewBox: '0 0 740 360', 'class': 'schema', role: 'img', 'aria-label': 'Repère d’origine O. Triangle AKB rectangle en K, (AK) horizontale. ' + I + ' est le milieu de ' + (x ? '[AK]' : '[BK]') + ', M est sur [AB].' }, zone);
          const P = {}, X = function (v) { return 230 + 32 * (v - 0); }, Y = function (v) { return 262 - 32 * v; }, ox = X(o[0]), oy = Y(o[1]) - 20, t = function (p, r, tirets) { MEP.svg('path', { 'class': 'trait', d: 'M' + p.join(' ') + 'L' + r.join(' '), style: tirets ? 'stroke-width:1.2;stroke-dasharray:5 5' : 'stroke-width:1.6' }, svg); };
          Object.keys(T).forEach(function (n) { P[n] = [X(T[n][0]), Y(T[n][1])]; });
          MEP.svg('path', { 'class': 'trait', d: 'M90 ' + oy + 'H650m-10 -6l10 6l-10 6M' + ox + ' 345V12m-6 10l6 -10l6 10' }, svg);
          MEP.svg('text', { x: ox - 14, y: oy + 14, dy: '.35em', 'text-anchor': 'middle', style: 'font-size:17px' }, svg, 'O');
          const rep = function (n, texte) { // projection sur l'axe utile
            if (x) { t(P[n], [P[n][0], oy], true); MEP.svg('path', { 'class': 'trait', d: 'M' + P[n][0] + ' ' + (oy - 5) + 'v10' }, svg); } else { t(P[n], [ox, P[n][1]], true); MEP.svg('path', { 'class': 'trait', d: 'M' + (ox - 5) + ' ' + P[n][1] + 'h10' }, svg); }
            const s = MEP.svg('text', { x: x ? P[n][0] : ox - 26, y: x ? oy + 24 : P[n][1], dy: '.35em', 'text-anchor': 'middle', style: 'font-size:18px;font-style:italic' }, svg);
            MEP.svg('tspan', {}, s, x ? 'x' : 'y'); MEP.svg('tspan', { dy: '.35em', style: 'font-size:13px;font-style:normal' }, s, texte);
          };
          rep('A', 'A'); rep('B', 'B'); rep('M', 'M');
          t(P.A, P.K); t(P.K, P.B); t(P.M, P[I]);
          const k = P.K; MEP.svg('path', { 'class': 'trait', d: 'M' + (k[0] - 13) + ' ' + k[1] + 'v-13h13', style: 'stroke-width:1.4' }, svg);
          if (x) { V.coder(svg, P.A, P.I, 2); V.coder(svg, P.I, P.K, 2); } else { V.coder(svg, P.K, P.J, 2); V.coder(svg, P.J, P.B, 2); }
          const places = { A: [-16, -12], B: [14, -12], K: [18, 12], M: [-14, -16] }; places[I] = x ? [14, 16] : [18, 0];
          V.dessiner(zone, { dans: svg, P: P, taille: [740, 360], traits: ['AB'], places: places });
        };
        return { texte: ['Dans le triangle AKB, ' + I + ' est le milieu de ' + (x ? '[AK]' : '[BK]') + ' et la parallèle à ' + (x ? '(KB)' : '(KA)') + ' passant par ' + I + ' coupe [AB] en M.', 'Propriété : si, dans un triangle, une droite passe par le milieu d’un côté et est parallèle à un deuxième côté, alors elle passe par le milieu du troisième côté.', 'Donc le point M est le {m} du segment [[ [{s}] ]].'],
          items: [V.mot('m', ['milieu'], '', 'centre'), { genre: 'segment', champs: ['s'], sol: ['AB'], justes: [['BA']], faux: [['AK'], ['KB'], ['A' + I]], juger: function (l) { return l[0] === 'AB' || l[0] === 'BA' ? 'juste' : 'faux'; }, composant: { type: 'champs', majuscules: true, touches: ['A', 'B', 'K', 'M', I], champs: { s: { max: 2, etiquette: 'Segment : ses deux extrémités' } } } }],
          fig: fig, apres: fig, exp: ['M est le milieu du segment [AB].', x ? 'La droite (MI) est parallèle à l’axe des ordonnées : M a donc la même abscisse que I, le milieu de [AK], et $x_M = (x_A+x_B)/2$.' : 'La droite (MJ) est parallèle à l’axe des abscisses : M a donc la même ordonnée que J, le milieu de [BK], et $y_M = (y_A+y_B)/2$.'] };
      },
      aide: C.aideMilieu
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
