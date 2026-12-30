/*
 * 2G5s2ex8.js — « Images de cercles (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, U = 30;
    const point = function (x, y) { const p = R.cm(x, y); return ['point', p[0], p[1]]; };
    const long = function (nom, x, y) { return { nom: nom, valeur: function (g) { return g.distance(x, y); }, unite: 'cm', arrondi: 1 }; };
    const fig = function (q) {
      const n = q.numero, im = function (x) { return ['image', x, 'rotation', 'O', q.angle, R.nomSens(q.sens)]; }, f = { style: '2' }, suite = { titre: 'Un cercle et le centre O de la rotation' };
      if (n === 1) return Object.assign({ objets: { O: point(.02, 0), C: point(2.56, 1.39), c: ['cercle', 'C', 1.9 * U], P: ['sur', 'c', 300], 'P’': im('P') }, mobiles: ['P'], garder: ['P', 'P’'], conseil: 'Déplace le point P sur le cercle et observe P’.' }, suite);
      if (n === 2) return Object.assign({ objets: { O: point(.12, 2.96), C: point(-3.61, 2.43), c: ['cercle', 'C', 2.1 * U] }, mobiles: ['O', 'C'], accepte: function (g) { return g.distance('O', 'C') > 60 && g.dans('O') && g.dans('C'); }, mesures: [long('CP', 'C', 'P'), long('C’P’', 'C’', 'P’')] }, suite);
      if (n === 3) return Object.assign({ objets: { O: point(-1.29, 2.11), C: point(-3.7, -.42), c: ['cercle', 'C', 2.1 * U], P: ['sur', 'c', 211], 'P’': im('P'), 'C’': im('C') }, mobiles: ['O', 'C', 'P'], garder: ['O', 'C', 'P', 'C’', 'P’'], accepte: function (g) { return g.distance('O', 'C') > 60; } }, suite);
      if (n === 4) return Object.assign({ objets: { O: point(.31, 1.8), C: point(2.15, -.92), c0: ['cercle', 'C', 2.1 * U, { cache: true, inerte: true }], Q: ['sur', 'c0', 211, { cache: true, inerte: true }], 'P’': im('Q'), 'C’': im('C'), c: ['cercle', 'C’', 'P’', f] }, mobiles: ['O', 'C'], garder: ['O', 'C', 'C’', 'P’'], accepte: function (g) { return g.distance('O', 'C') > 60; } }, suite);
      return Object.assign({ objets: { O: point(-.07, 2.15), E: point(-3.61, 2.32), F: point(-1.95, -.17), c: ['cercle', 'E', 2.6 * U], d: ['cercle', 'F', 1.7 * U], I: ['intersection', 'c', 'd', q.un], J: ['intersection', 'c', 'd', 3 - q.un], 'E’': im('E'), 'F’': im('F') }, mobiles: ['O'], garder: ['O', 'E’', 'F’'], accepte: function (g) { return g.distance('O', 'E') > 60 && g.distance('O', 'F') > 45; } }, suite);
    };
    const image = function (q, g, x) { return R.tourner(g.point(x), g.point('O'), q.sens * q.angle); };
    const solution = function (q) {
      const n = q.numero, im = function (x) { return ['image', x, 'rotation', 'O', q.angle, 'direct']; };
      if (n === 1) return MEP.ecrireFigure(fig(q), { P: 60 });
      if (n === 2) return MEP.ecrireConstruction({ P: ['sur', 'c', 100], 'P’': im('P'), 'C’': im('C') });
      if (n === 3) return MEP.ecrireConstruction({ c1: ['cercle', 'C’', 'P’'] });
      if (n === 4) return MEP.ecrireConstruction({ P: im('P’'), c1: ['cercle', 'C', 'P'] });
      return [1, 2].map(function (k) { return MEP.ecrireConstruction({ c1: ['cercle', 'E’', 'E', 'I'], c2: ['cercle', 'F’', 'F', 'I'], 'I’': ['intersection', 'c1', 'c2', k], 'J’': ['intersection', 'c1', 'c2', 3 - k] }); }).filter(function (t) { const g = MEP.figureDe(fig(q), t); return R.distance(g.point('I’'), image(q, g, 'I')) < .5; })[0];
    };
    return R.exercice({
      id: '2G5s2ex8',
      titre: 'Images de cercles (Tracenpoche)',
      tirer: function (numero, alea) {
        return { numero: numero, angle: numero === 5 || alea.entier(0, 1) ? alea.entier(110, 129) : alea.entier(60, 79), sens: numero === 1 ? alea.signe() : numero === 4 ? -1 : 1, un: alea.entier(1, 2), ordre: alea.melange(['cercle', 'droite', 'demi', 'depart']) };
      },
      depart: fig,
      page: function (q) {
        const n = q.numero, d = fig(q), rot = 'la rotation de centre O et d’angle ' + q.angle + '° dans le sens ' + R.nomSens(q.sens);
        if (n === 1) return { figure: { saisie: Object.assign({ type: 'figure-dynamique', nom: 'figure' }, d), solution: solution(q), verifier: function (r) { return r.figure ? 'juste' : 'vide'; } },
          texte: ['P’ est l’image de P par ' + rot + '.', 'Déplace le point P sur le cercle et observe le déplacement du point P’.', 'Le point P’ se déplace sur {a}'], att: { a: R.liste('cercle', q.ordre.map(function (x) { return [x, { cercle: 'un autre cercle', droite: 'une droite', demi: 'un demi-cercle', depart: 'le même cercle que P' }[x]]; })) }, exp: '*Propriété :* l’image d’un cercle par une rotation est un cercle.' };
        const outils = function (l, noms, condition) { return { saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: l, rotation: { angle: q.angle, sens: 'direct' }, intitules: { rotation: 'Rotation de ' + q.angle + '°, sens direct' }, noms: noms, depart: d }, solution: solution(q), verifier: function (r) { return MEP.verifierConstruction(d, r.figure, condition); } }; };
        const est = function (g, p, x) { return R.distance(g.point(p), image(q, g, x)) < .5; };
        if (n === 2) return { figure: outils(['point', 'segment', 'rotation', 'nommer'], ['P', 'P’', 'C’'], function (g) { return !['P', 'P’', 'C’'].every(function (x) { return g.existe(x); }) ? 'absent' : !g.sur('P', 'c') ? 'P' : est(g, 'P’', 'P') && est(g, 'C’', 'C'); }),
          texte: ['Place un point P sur le cercle.', 'Construis les points P’ et C’, images respectives de P et C par ' + rot + '.', 'Compare ensuite les longueurs CP et C’P’ affichées.'], exp: '*Propriété :* par une rotation, l’image d’un cercle est un cercle de même rayon. Ici, CP = C’P’.' };
        const rayon = function (g, k, t) { return g.unTrace(function (x) { const o = g.objets[x]; return !!o && o.type === 'cercle' && R.distance(o.centre, g.point(k)) < .5 && (t || Math.abs(o.rayon - 2.1 * U) < .5); }); };
        if (n === 3) return { figure: outils(['cercle', 'segment', 'droite'], ['M', 'N'], function (g) { return rayon(g, 'C’') || (rayon(g, 'C’', true) ? 'rayon' : rayon(g, 'P’', true) ? 'centre' : false); }),
          texte: ['P’ et C’ sont les images respectives de P et C par ' + rot + '.', 'Construis, à l’aide des outils disponibles, l’image du cercle de centre C et de rayon CP.'], exp: 'L’image du cercle de centre C passant par P est le cercle de centre C’ passant par P’ : il a le même rayon.' };
        if (n === 4) return { figure: outils(['cercle', 'compas', 'rotation'], ['P', 'M', 'N'], function (g) { return rayon(g, 'C') || (rayon(g, 'C', true) ? 'rayon' : false); }),
          texte: ['P’ et C’ sont les images respectives d’un point P et du point C par ' + rot + ' (on parle aussi de rotation de centre O et d’angle −' + q.angle + '°).', 'Construis, à l’aide des outils disponibles, le cercle de centre C et de rayon CP. Le point P n’est pas marqué.'], exp: 'P est l’image de P’ par la rotation de centre O et d’angle ' + q.angle + '° dans le sens contraire, le sens direct : on construit P, puis le cercle de centre C passant par P. On peut aussi reporter la longueur C’P’ au compas, car CP = C’P’.' };
        return { figure: outils(['cercle', 'compas', 'intersection', 'nommer'], ['I’', 'J’'], function (g) { return !g.existe('I’') || !g.existe('J’') ? 'absent' : est(g, 'I’', 'I') && est(g, 'J’', 'J') || (est(g, 'I’', 'J') && est(g, 'J’', 'I') ? 'noms' : false); }),
          texte: ['Les cercles de centres E et F se coupent en I et J. E’ et F’ sont les images respectives de E et F par ' + rot + '.', 'À l’aide des outils disponibles, construis les points I’ et J’, images respectives de I et J par cette rotation.'], exp: 'Le cercle de centre E a pour image le cercle de centre E’ et de même rayon, et le cercle de centre F le cercle de centre F’ et de même rayon. Les images de I et J sont les points communs de ces deux cercles : OI’ = OI et OJ’ = OJ.' };
      },
      toujoursExpliquer: function (q) { return q.numero < 3; },
      remarques: { vide: function (q) { return [0, 'Il faut déplacer le point P !', 'Il faut construire les points P, P’ et C’ !', 'Il faut tracer un cercle !', 'Il faut tracer un cercle !', 'Il faut construire I’ et J’ !'][q.numero]; }, absent: function (q) { return q.numero === 2 ? 'Il manque l’un des points P, P’ ou C’ ! Donne leur nom aux points avec l’outil « Nommer ».' : 'Il faut construire I’ et J’ ! Donne leur nom aux points avec l’outil « Nommer ».'; }, P: 'Le point P doit être sur le cercle !' },
      messages: { rayon: 'Le centre est bon, mais pas le rayon du cercle !', centre: 'Ce cercle n’a pas le bon centre !', noms: 'Tu as échangé les points I’ et J’ : compare leurs distances au point O !', deforme: 'La figure n’est juste qu’à l’œil : construis-la avec les outils !' },
      aide: function (zone) {
        const s = R.svg(zone, 'Le cercle de centre S passant par T a pour image le cercle de centre S’ passant par T’', 520, 280), K = [260, 60], S = [120, 130], T = [80, 175], t = function (p) { return R.tourner(p, K, 110); }, r = R.distance(S, T);
        [S, t(S)].forEach(function (p) { MEP.svg('circle', { 'class': 'trait', cx: p[0], cy: p[1], r: r, fill: 'none', style: 'fill:none' }, s); });
        MEP.tracerFormes(s, [['segment', S, T], ['segment', t(S), t(T)], ['point', S, 'S', [14, -10]], ['point', T, 'T', [-16, 16]], ['point', t(S), 'S’', [-6, -14]], ['point', t(T), 'T’', [20, 14]], ['point', K, 'O']]);
        R.puces(zone, ['Une rotation conserve les longueurs : l’image du cercle de centre S passant par T est le cercle de centre S’ passant par T’. Il a le même rayon.', 'Pour reporter une longueur, l’outil « Compas » demande le centre, puis les deux extrémités de l’écartement.', 'Si un point est commun à deux cercles, son image est commune aux images de ces deux cercles.', 'Pour revenir d’une image au point de départ, on tourne du même angle dans l’autre sens.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
