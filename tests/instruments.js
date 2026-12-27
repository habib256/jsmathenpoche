/*
 * tests/instruments.js — géométrie et vérifications, avec Node : node tests/instruments.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const MEP = require('../moteur.js');
require('../figures.js');
require('../rapporteur.js');
require('../instruments.js');
const geo = MEP.geo;
let n = 0;
const vrai = function (v, quoi) { n++; assert.strictEqual(v, true, quoi); };
const faux = function (v, quoi) { n++; assert.strictEqual(v, false, quoi); };
const proche = function (a, b, quoi, e) { n++; assert(Math.abs(a - b) < (e || 1e-6), quoi + ' : ' + a + ' au lieu de ' + b); };
const memePoint = function (p, q, quoi, e) { n++; assert(p && geo.distance(p, q) < (e || 1e-6), quoi + ' : ' + p + ' au lieu de ' + q); };
const seg = function (a, b) { return { type: 'segment', a: a, b: b }; };
const dr = function (a, b) { return { type: 'droite', a: a, b: b }; };
const arc = function (c, r, d, b) { return { type: 'arc', centre: c, rayon: r, depart: d, balayage: b }; };
const tourne = function (l, d) { return geo.polaire([0, 0], l, d); };

/* ---------- Calculs ---------- */
proche(geo.angle([10, 0], [0, 0], [0, -10]), 90, 'angle droit');
proche(geo.angle(tourne(5, 170), [0, 0], tourne(5, -170)), 20, 'angle de part et d’autre de 180°');
proche(geo.ecartAngle(350, 10), 20, 'écart qui passe par 0');
proche(geo.ecartAngle(1, 179, 180), -2, 'écart entre droites');
memePoint(geo.symetrique([3, 4], [0, 0], [10, 0]), [3, -4], 'symétrique');
memePoint(geo.intersections(dr([0, 0], [10, 10]), dr([0, 10], [10, 0]))[0], [5, 5], 'droites');
assert.strictEqual(geo.intersections(seg([0, 0], [3, 3]), seg([0, 10], [10, 0])).length, 0);
assert.strictEqual(geo.intersections(dr([0, 0], [10, 0]), dr([0, 5], [10, 5])).length, 0);
assert.strictEqual(geo.intersections(dr([0, 0], [10, 0]), { type: 'cercle', centre: [5, 0], rayon: 2 }).length, 2);
assert.strictEqual(geo.intersections(dr([0, 2], [10, 2]), { type: 'cercle', centre: [5, 0], rayon: 2 }).length, 1, 'tangente');
assert.strictEqual(geo.intersections({ type: 'cercle', centre: [0, 0], rayon: 5 }, { type: 'cercle', centre: [20, 0], rayon: 5 }).length, 0);
assert.strictEqual(geo.intersections({ type: 'cercle', centre: [0, 0], rayon: 5 }, { type: 'cercle', centre: [1, 0], rayon: 50 }).length, 0, 'cercle intérieur');
{ // les arcs ne comptent que dans leur partie tracée
  const u = arc([0, 0], 100, -90, 90), v = arc([100, 0], 100, 180, 90), r = geo.intersections(u, v);
  assert.strictEqual(r.length, 1);
  memePoint(r[0], [50, -86.60254], 'arcs', 1e-4);
}
vrai(geo.dansTrace(arc([0, 0], 10, 350, 20), [10, 0]), 'arc qui passe par 0°');
vrai(geo.dansTrace(arc([0, 0], 10, 10, -20), [10, 0]), 'arc dans l’autre sens');
faux(geo.dansTrace(arc([0, 0], 10, 10, 20), [10, 0]), 'hors de l’arc');
vrai(geo.dansTrace(arc([0, 0], 10, 10, 360), [10, 0]), 'cercle complet');
proche(geo.distanceObjet(seg([0, 0], [10, 0]), [14, 3]), 5, 'distance au bout du segment');
proche(geo.distanceObjet({ type: 'demi-droite', a: [0, 0], b: [10, 0] }, [500, 3]), 3, 'demi-droite illimitée');
proche(geo.distanceObjet({ type: 'libre', points: [[0, 0], [10, 0], [10, 10]] }, [12, 5]), 2, 'trait libre');

/* ---------- Vérifications : juste, limite, faux ---------- */
const d = dr([0, 0], [200, 0]);
vrai(geo.surDroite([50, 2.9], d.a, d.b), 'point à 2,9'); faux(geo.surDroite([50, 3.1], d.a, d.b), 'point à 3,1');
vrai(geo.surDroite([900, 0], d.a, d.b), 'au-delà'); faux(geo.surTrace(seg([0, 0], [200, 0]), [210, 0]), 'hors du segment');
vrai(geo.surCercle([102.9, 0], [0, 0], 100), 'cercle limite'); faux(geo.surCercle([103.1, 0], [0, 0], 100), 'cercle faux');
[[88.1, true], [90, true], [91.9, true], [87.9, false], [85, false], [92.1, false], [45, false]].forEach(function (c) {
  const o = seg([50, 0], geo.polaire([50, 0], 100, -c[0]));
  assert.strictEqual(geo.perpendiculaires(o, d), c[1], 'perpendiculaire à ' + c[0] + '°'); n++;
  assert.strictEqual(geo.perpendiculaires(d, seg(o.b, o.a)), c[1], 'sens inverse'); n++;
});
[[0, true], [1.9, true], [-1.9, true], [180, true], [178.2, true], [2.1, false], [177.8, false], [90, false]].forEach(function (c) {
  assert.strictEqual(geo.paralleles(seg([0, 50], geo.polaire([0, 50], 100, c[0])), d), c[1], 'parallèle à ' + c[0] + '°'); n++;
});
faux(geo.perpendiculaires(seg([0, 0], [0, 20]), d), 'trait trop court pour juger');
faux(geo.perpendiculaires(null, d), 'rien');
vrai(geo.longueurJuste([0, 0], [152.9, 0], 150), 'longueur limite'); faux(geo.longueurJuste([0, 0], [153.1, 0], 150), '5,1 cm au lieu de 5');
vrai(geo.angleJuste([100, 0], [0, 0], tourne(100, 41.9), 40), 'angle limite'); faux(geo.angleJuste([100, 0], [0, 0], tourne(100, 42.1), 40), 'angle faux');
vrai(geo.estMilieu([102, 2], [0, 0], [200, 0]), 'milieu'); faux(geo.estMilieu([104, 0], [0, 0], [200, 0]), 'milieu à 4');
vrai(geo.estSegment(seg([200, 1], [0, 0]), [0, 0], [200, 0]), 'segment retourné'); faux(geo.estSegment(seg([0, 0], [195, 0]), [0, 0], [200, 0]), 'segment trop court');
faux(geo.estSegment(dr([0, 0], [200, 0]), [0, 0], [200, 0]), 'droite au lieu d’un segment');
vrai(geo.estDroite(dr([-50, 0], [20, 0.5]), [0, 0], [200, 0], 6), 'droite'); faux(geo.estDroite(dr([0, 0], [100, 4]), [0, 0], [200, 0]), 'droite de travers');
const dd = { type: 'demi-droite', a: [0, 0], b: [100, 0] };
vrai(geo.estDemiDroite(dd, [0, 0], [300, 0]), 'demi-droite'); faux(geo.estDemiDroite(dd, [100, 0], [0, 0]), 'mauvaise origine'); faux(geo.estDemiDroite(dd, [0, 0], [-50, 0]), 'mauvais sens');
vrai(geo.estMediatrice(dr([100, -50], [100, 80]), [0, 0], [200, 0]), 'médiatrice');
vrai(geo.estMediatrice(dr([101, -50], [103, 80]), [0, 0], [200, 0]), 'médiatrice, léger tremblement');
faux(geo.estMediatrice(dr([106, -50], [106, 80]), [0, 0], [200, 0]), 'à côté du milieu');
faux(geo.estMediatrice(dr([92, -80], [108, 80]), [0, 0], [200, 0]), 'par le milieu, mais de travers (acceptée par l’original)');
vrai(geo.estArc(arc([1, 1], 101, 0, 50), [0, 0], 100), 'arc'); faux(geo.estArc(arc([0, 0], 103, 0, 50), [0, 0], 100), 'rayon faux'); faux(geo.estArc(arc([3, 0], 100, 0, 50), [0, 0], 100), 'centre faux');
assert.strictEqual(geo.couverture([arc([0, 0], 100, 0, 200), arc([0, 0], 100, 0, -160)], [0, 0], 100), 360);
assert(Math.abs(geo.couverture([arc([0, 0], 100, 0, 90)], [0, 0], 100) - 90) <= 2);

/* ---------- Bords et aimantations ---------- */
const R = { x: 100, y: 100, rotation: 30 };
memePoint(geo.versInstrument(R, geo.versPlan(R, [12, -7])), [12, -7], 'aller et retour');
{ // la règle donne des longueurs au millimètre
  const b = geo.bords('regle', R)[0], r = geo.projeterBord(b, geo.versPlan(R, [151, -4]));
  memePoint(r.p, geo.versPlan(R, [150, 0]), '5 cm'); proche(r.d, 4, 'distance au bord');
}
{ // l'arc du rapporteur donne des degrés entiers
  const e = { x: 0, y: 0, rotation: 0 }, r = geo.projeterBord(geo.bords('rapporteur', e)[1], geo.polaire([0, 0], 204, -40.3));
  memePoint(r.p, geo.polaire([0, 0], 200, -40), '40°');
  memePoint(geo.projeterBord(geo.bords('rapporteur', e)[1], [150, 60]).p, [200, 0], 'sous la base');
}
const oblique = dr([0, 100], geo.polaire([0, 100], 300, 10)), A = [100, 0];
const c = geo.cibles([oblique, { type: 'point', p: A }]);
{ // équerre : coin sur la droite, côté aligné, puis pied de la perpendiculaire (6G2s2ex1)
  const pied = geo.projete(A, oblique.a, oblique.b);
  let e = geo.accrocher('equerre', { x: pied[0] + 4, y: pied[1] + 5, rotation: 11.5 }, c);
  memePoint([e.x, e.y], pied, 'pied'); proche(e.rotation, 10, 'aligné');
  e = geo.accrocher('equerre', { x: pied[0] + 60, y: pied[1] + 10, rotation: 11.5 }, c);
  proche(geo.distanceDroite([e.x, e.y], oblique.a, oblique.b), 0, 'sur la droite');
  assert(geo.distance([e.x, e.y], pied) > 30);
  e = geo.accrocher('equerre', { x: pied[0], y: pied[1] + 30, rotation: 13 }, c);
  proche(e.rotation, 13, 'trop loin : rien ne bouge');
  e = geo.accrocher('equerre', { x: pied[0], y: pied[1], rotation: 13 }, c);
  proche(e.rotation, 13, 'à 3° : pas d’alignement');
  e = geo.accrocher('equerre', { x: pied[0], y: pied[1], rotation: 281 }, c);
  proche(e.rotation, 280, 'l’autre côté de l’angle droit');
}
{ // règle : zéro sur un point, puis alignement sur l'autre
  const k = geo.cibles([{ type: 'point', p: [50, 50] }, { type: 'point', p: [250, 90] }]), cap = geo.cap([50, 50], [250, 90]);
  let e = geo.accrocher('regle', { x: 56, y: 44, rotation: cap + 1.5 }, k);
  memePoint([e.x, e.y], [50, 50], 'zéro'); proche(e.rotation, cap, 'alignée');
  e = geo.accrocher('regle', { x: 20, y: 40, rotation: cap + 1 }, k); // contre les deux points, zéro ailleurs
  proche(geo.distanceDroite([50, 50], [e.x, e.y], geo.versPlan(e, [100, 0])), 0, 'bord par le premier point');
  proche(geo.distanceDroite([250, 90], [e.x, e.y], geo.versPlan(e, [100, 0])), 0, 'bord par le second point');
  e = geo.accrocher('regle', { x: 56, y: 44, rotation: 40 }, k, { point: 0, pied: 0, droite: 0 });
  memePoint([e.x, e.y], [56, 44], 'aimants coupés');
}
{ // empreinte : 7 unités, comme dans l'original
  const k = geo.cibles([], [{ instrument: 'compas', x: 200, y: 100, rotation: 20 }]);
  memePoint([geo.accrocher('compas', { x: 206, y: 94, rotation: 0 }, k).x, 100], [200, 100], 'à 6');
  proche(geo.accrocher('compas', { x: 208, y: 100, rotation: 0 }, k).x, 208, 'à 8');
}
{ // crayon le long de l'équerre, malgré un doigt qui dévie
  const e = { x: 100, y: 200, rotation: 0 }, b = geo.bords('equerre', e), k = geo.cibles([{ type: 'point', p: [100.8, 80] }]);
  const r = geo.guider([100, 200], [118, 60], k, b);
  memePoint(r.p, [100, 60], 'suit le bord'); assert.strictEqual(r.bord, 'equerre');
  memePoint(geo.guider([100, 200], [95, 77], k, b).p, [100.8, 80], 'point contre le bord');
  memePoint(geo.guider([100, 200], [160, 195], k, b).p, [160, 200], 'l’autre bord');
  memePoint(geo.guider([20, 20], [60, 60], k, b).p, [60, 60], 'loin des bords : libre');
}
{ // règle-équerre et mine du compas
  const e = { x: 300, y: 200, rotation: 0, glisse: -97 }, k = geo.cibles([dr([200, 0], [200, 50])]);
  proche(geo.accrocherGlisse(e, k), -100, 'à 3 de la droite');
  proche(geo.accrocherGlisse(Object.assign({}, e, { glisse: -95 }), k), -95, 'à 5 : libre');
  proche(geo.accrocherGlisse(Object.assign({}, e, { glisse: -400 }), k), -185, 'butée');
  memePoint(geo.accrocherMine([152, 5], geo.cibles([]), geo.bords('regle', { x: 0, y: 0, rotation: 0 })), [153, 0], 'graduation la plus proche');
}

/* ---------- Les six exercices ---------- */
[1, 2, 3, 4, 5, 6].forEach(function (i) {
  const exo = require('../exercices/6eme/6G0s1ex' + i + '.js'), nom = ['crayon', 'regle', 'equerre', 'rapporteur', 'requerre', 'compas'][i - 1];
  const base = { visible: true, x: 40, y: 60, rotation: 0, ecart: 60, glisse: 0 };
  const lu = function (e, objets) { const r = { gestes: 1, objets: objets || [], instruments: {} }; r.instruments[nom] = Object.assign({}, base, e); return r; };
  for (let g = 0; g < 400; g++) {
    const alea = MEP.creerAlea(g);
    for (let k = 1; k <= 5; k++) {
      const q = exo.tirer(k, alea), ici = exo.id + ' question ' + k + ' graine ' + g;
      assert.strictEqual(exo.verifier(q, ''), 'vide');
      assert.strictEqual(exo.verifier(q, { gestes: 0, objets: [], instruments: {} }), 'vide');
      // La correction animée, prise comme réponse, doit être juste.
      let e = { visible: k !== 1 }, objets = [];
      if (q.pose) Object.assign(e, q.pose);
      exo.etapes(q).forEach(function (s) {
        (s.cacher || []).forEach(function () { e.visible = false; });
        if (s.instruments) { e.visible = true; Object.assign(e, s.instruments[nom]); }
        objets = objets.concat(s.objets || []);
      });
      assert.strictEqual(exo.verifier(q, lu(e, objets)), 'juste', ici);
      if (k > 2) {
        assert.notStrictEqual(exo.verifier(q, lu(Object.assign({}, e, { visible: false }), [])), 'juste', ici);
        if (k === 5 && (i === 1 || i === 6)) assert.notStrictEqual(exo.verifier(q, lu(e, [])), 'juste', ici + ' sans tracé');
        else if (i !== 5 || k < 5) {
          assert.notStrictEqual(exo.verifier(q, lu(Object.assign({}, e, { x: e.x + 4 }), objets)), 'juste', ici + ' décalé');
          assert.strictEqual(exo.verifier(q, lu(Object.assign({}, e, { x: e.x + 1 }), objets)), 'juste', ici + ' presque');
        } else assert.strictEqual(exo.verifier(q, lu(Object.assign({}, e, { glisse: e.glisse + 6 }))), 'droite', ici);
        if (i > 1 && i !== 6 && !(i === 5 && k === 5)) assert.notStrictEqual(exo.verifier(q, lu(Object.assign({}, e, { rotation: e.rotation + 3 }))), 'juste', ici + ' tourné');
      }
      n += 4;
      // Tout doit rester sur la feuille (720 x 420).
      const p = q.pose || {};
      [[p.x, p.y], q.A, q.B, q.O, q.S].forEach(function (v) { if (v && v[0] !== undefined) assert(v[0] > 20 && v[0] < 700 && v[1] > 20 && v[1] < 400, ici + ' : ' + v); });
    }
  }
});
/* ---------- Règle qui ne commence pas à 0 ---------- */
{
  const e = { x: 100, y: 100, rotation: 0 }, c = Object.assign({ debut: 4, longueur: 10, casse: true }, e), entiere = geo.bords('regle', e)[0], cassee = geo.bords('regle', c)[0];
  memePoint(entiere.a, [90, 100], 'règle ordinaire, début'); memePoint(entiere.b, [560, 100], 'règle ordinaire, fin');
  memePoint(cassee.a, [100, 100], 'règle cassée, début'); memePoint(cassee.b, [410, 100], 'règle cassée, fin');
  memePoint(geo.projeterBord(entiere, [400.8, 103]).p, [400, 100], 'millimètre, règle ordinaire');
  memePoint(geo.projeterBord(cassee, [295.8, 103]).p, [295, 100], 'millimètre, règle cassée');
  memePoint(geo.projeterBord(cassee, [600, 100]).p, [410, 100], 'le crayon s’arrête au bout');
  memePoint(geo.projeterBord(cassee, [20, 100]).p, [100, 100], 'le crayon s’arrête à la cassure');
  const pose = geo.accrocher('regle', Object.assign({}, c, { x: 104, y: 97 }), geo.cibles([{ type: 'point', p: [100, 100] }]));
  memePoint([pose.x, pose.y], [100, 100], 'première graduation aimantée au point');
  assert.strictEqual(pose.debut, 4); n++;
}
console.log('OK : ' + n + ' vérifications');
