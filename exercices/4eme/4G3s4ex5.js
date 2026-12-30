/*
 * 4G3s4ex5.js — « Tangente passant par un point extérieur »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3distances', 'exercices/communs/4G3tangentes'];
  // Cercle de centre O, point A à l'extérieur ; le cercle de diamètre [OA] tient dans la feuille.
  const tirer = function (alea) {
    const Q = MEP.q3, G = MEP.g3;
    for (;;) {
      const r = alea.entier(24, 32) * 3, d = r * alea.entier(22, 30) / 10, c = alea.un([0, 180]) + alea.entier(-28, 28), O = [360 - Math.round(d / 2 * Math.cos(c * Math.PI / 180)) + alea.entier(-30, 30), 210 + alea.entier(-40, 40)], A = Q.polaire(O, d, c);
      if (Q.tient({ c: O, r: r }, 14) && G.dedans([A], 45) && Q.tient({ c: G.milieu(O, A), r: d / 2 }, 10)) return { O: O, r: r, A: A, n: Q.nommer('AB', alea.parmi(2, 'ABDEFGKLMN'.split('')).sort()) };
    }
  };
  const contacts = function (q) { // points de contact des deux tangentes issues de A
    const d = MEP.g3.distance(q.O, q.A), a = Math.acos(q.r / d) * 180 / Math.PI, c = MEP.direction(q.O, q.A);
    return [c - a, c + a].map(function (k) { return MEP.polaire(q.O[0], q.O[1], q.r, k); });
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s4ex5',
      titre: 'Tangente passant par un point extérieur',
      questions: 5,
      codes: ['une', 'deux', 'trois'],
      modules: Q.modules.concat('exercices/communs/4G3distances', 'exercices/communs/4G3tangentes'),
      preparer: function (alea) { return tirer(alea); },
      tirer: function (numero, alea, partie) {
        const q = Object.assign({ genre: numero === 1 ? 'placer' : numero === 2 ? 'phrase' : 'tangente' }, numero < 3 ? partie.serie : tirer(alea));
        if (numero === 1) { const d = MEP.direction(q.O, q.A); q.depart = Q.polaire(G.milieu(q.O, q.A), alea.entier(20, 45), d + 90 * alea.signe()); }
        if (numero === 2) q.ordre = [alea.melange(['rectangle', 'isocèle', 'équilatéral']), alea.melange(['perpendiculaire', 'parallèle', 'égale']), alea.melange(['tangente', 'parallèle', 'perpendiculaire'])];
        return q;
      },
      genres: {
        placer: {
          vide: function (q) { return 'Il faut déplacer le point ' + q.n.B + ' !'; },
          consigne: function (q) { return 'Place le point ' + q.n.B + ' à une intersection du cercle de centre O avec le cercle de diamètre [' + q.n.A + 'O].'; },
          mobile: function (q) {
            const n = q.n.B, e = {}, but = {}, T = { O: q.O };
            T[q.n.A] = q.A;
            e[n] = q.depart; but[n] = contacts(q)[0];
            return Q.mobile({ etat: e, but: but, mobiles: [n], bouger: Q.bougerDans(24),
              points: function (x) { const P = Object.assign({}, T); P[n] = x[n]; return P; },
              dessin: function () { const m = G.milieu(q.O, q.A); return { segments: ['O' + q.n.A], cercles: [[q.O, [q.O[0] + q.r, q.O[1]]], [m, q.A]], croix: ['O', q.n.A, n], textes: [[MEP.polaire(q.O[0], q.O[1], q.r + 18, MEP.direction(q.A, q.O) + 20), '(C)']] }; } });
          },
          jugerMobile: function (q, P) { return contacts(q).some(function (c) { return G.distance(c, P[q.n.B]) <= 4; }) ? 'juste' : 'faux'; },
          etapes: function () { return [{ texte: 'Les deux cercles se coupent en deux points : chacun des deux convient.' }]; },
          explication: function (q) { return 'Le point ' + q.n.B + ' est sur les deux cercles à la fois.'; }
        },
        phrase: {
          consigne: function (q, champ) {
            const A = q.n.A, B = q.n.B;
            return ['Le triangle ' + A + B + 'O est inscrit dans le cercle de diamètre [O' + A + '] : il est donc ', champ('a'), ' en ' + B + '. Ainsi la droite (' + A + B + ') est ', champ('b'), ' au rayon [O' + B + ']. Donc (' + A + B + ') est ', champ('c'), ' au cercle (C).'];
          },
          saisie: function (q) { return { type: 'champs', champs: { a: Q.liste(q.ordre[0], 'Nature du triangle'), b: Q.liste(q.ordre[1], 'Position de la droite et du rayon'), c: Q.liste(q.ordre[2], 'Position de la droite et du cercle') } }; },
          solution: function () { return { a: 'rectangle', b: 'perpendiculaire', c: 'tangente' }; },
          ecrits: function () { return [[{ a: 'isocèle', b: 'perpendiculaire', c: 'tangente' }, 'une'], [{ a: 'rectangle', b: 'parallèle', c: 'perpendiculaire' }, 'deux'], [{ a: 'équilatéral', b: 'parallèle', c: 'parallèle' }, 'trois'], [{ a: '', b: '', c: 'tangente' }, 'incomplet'], [{ a: '', b: '', c: '' }, 'vide']]; },
          verifier: function (q, r) { return Q.jugerMots({ a: 'rectangle', b: 'perpendiculaire', c: 'tangente' }, r.texte); },
          plan: function (q) {
            const m = G.milieu(q.O, q.A), B = contacts(q)[0], traits = [[q.O, MEP.direction(q.O, q.A)], [q.O, MEP.direction(q.O, B)], [q.A, MEP.direction(q.A, B)]];
            const nom = function (p, n) { return { type: 'point', p: p, nom: n, lettre: Q.lettreLoin(p, traits, [{ c: q.O, r: q.r }, { c: m, r: G.distance(m, q.A) }]) }; }; // loin des traits
            return { outils: [], modes: [], objets: [Q.cercleDonne(q.O, q.r), Q.cercleDonne(m, G.distance(m, q.A)), G.seg(q.O, q.A), G.seg(q.O, B), G.droite(q.A, B), nom(q.O, 'O'), nom(q.A, q.n.A), nom(B, q.n.B)] };
          },
          decor: function (q, sous, sur) { G.ecrire(MEP.polaire(q.O[0], q.O[1], q.r + 18, MEP.direction(q.A, q.O) + 20), '(C)', sur); },
          etapes: function (q) { return [{ texte: 'Un triangle inscrit dans un cercle qui a pour diamètre un de ses côtés est rectangle : l’angle droit est en ' + q.n.B + '.' }]; },
          explication: function (q) { return 'La tangente en ' + q.n.B + ' est la perpendiculaire au rayon [O' + q.n.B + '] qui passe par ' + q.n.B + '.'; }
        },
        tangente: {
          consigne: function (q) { return 'Trace une tangente au cercle de centre O passant par le point ' + q.n.A + '. ' + Q.SEULE; },
          plan: function (q) { return { objets: [Q.cercleDonne(q.O, q.r), Q.point(q.O, 'O', q.A), Q.point(q.A, q.n.A, q.O)] }; },
          cible: function (q) { return { droites: contacts(q).map(function (B) { return [q.A, B]; }) }; },
          etapes: function (q) {
            const A = q.n.A, m = G.milieu(q.O, q.A), B = contacts(q)[0];
            return [{ texte: 'On trace la droite (O' + A + ').', objets: [G.droite(q.O, q.A)] }].concat(Q.etapesMediatrice(q.O, q.A, 'On cherche le milieu de [O' + A + '] avec la médiatrice', 90),
              { texte: 'On trace le cercle de diamètre [O' + A + ']. Il coupe le cercle donné en deux points.', instruments: { compas: G.compas(m, q.A) }, objets: [G.cercle(m, q.A)] },
              { texte: 'La droite qui passe par ' + A + ' et par l’un de ces points est tangente au cercle. L’autre point convient aussi.', objets: [G.droite(q.A, B)] });
          },
          explication: function (q) { return 'Le triangle formé par O, ' + q.n.A + ' et le point de contact est inscrit dans le cercle de diamètre [O' + q.n.A + '] : il est rectangle au point de contact.'; }
        }
      },
      aide: function (zone) {
        const s = MEP.svg('svg', { viewBox: '0 -6 420 206', 'class': 'schema', role: 'img', 'aria-label': 'Le cercle de diamètre [OS] coupe le cercle de centre O en T ; la droite (ST) est tangente au cercle' }), O = [110, 110], S = [330, 110], a = Math.acos(70 / 220) * 180 / Math.PI, T = MEP.polaire(O[0], O[1], 70, -a);
        MEP.svg('circle', { 'class': 'trait', cx: O[0], cy: O[1], r: 70, fill: 'none' }, s);
        MEP.svg('path', { 'class': 'arc', d: 'M110 110A110 110 0 0 1 330 110' }, s);
        G.dessiner(s, { points: { O: O, S: S, T: T }, segments: ['OS', 'OT', 'TS'], droits: ['OTS'], centre: [200, 100], lettres: { T: [-4, -16] } });
        Q.aide(zone, s, 'Un point S est à l’extérieur d’un cercle de centre O. On cherche un point T du cercle tel que (ST) soit perpendiculaire au rayon [OT].',
          ['Un triangle inscrit dans un cercle qui a pour diamètre un de ses côtés est un triangle rectangle.', 'Construis le milieu de [OS], avec la médiatrice, puis le cercle de diamètre [OS].', 'Il coupe le premier cercle en T : le triangle OTS est rectangle en T.', 'La droite (ST) est donc tangente au cercle.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
