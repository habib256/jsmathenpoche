/*
 * 6G1s3ex1.js — « Appartient ou n’appartient pas ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const L = 720, H = 300;

  const exo = {
    id: '6G1s3ex1',
    titre: 'Appartient ou n’appartient pas ?',
    modules: ['figures', 'exercices/communs/6G1'],
    remarques: { vide: 'Il faut choisir un symbole !' },
    messages: { faux: 'Faux !' },
    // Trois points sur une ligne oblique. Q1 : droite ; Q2 à Q6 : segment ; Q7 à Q10 : demi-droite.
    tirer: function (numero, alea) {
      let a, b;
      do { a = [alea.entier(90, 630), alea.entier(70, 250)]; b = [alea.entier(90, 630), alea.entier(70, 250)]; } while (Math.abs(a[0] - b[0]) < 200 || Math.abs(a[1] - b[1]) < 30);
      let x;
      do { x = alea.entier(110, 610); } while (Math.abs(x - a[0]) < 50 || Math.abs(x - b[0]) < 50 || !(function (y) { return y > 50 && y < 270; })(a[1] + (x - a[0]) * (b[1] - a[1]) / (b[0] - a[0])));
      const p = [a, b, MEP.g1.sur(a, b, (x - a[0]) / (b[0] - a[0]))].sort(function (u, v) { return u[0] - v[0]; }), noms = alea.lettres(3), o = alea.melange(noms);
      return { points: p, noms: noms, sujet: o[0], type: numero === 1 ? 'droite' : numero < 7 ? 'segment' : 'demi-droite', a: o[1], b: o[2] };
    },
    nom: function (q) { return MEP.g1.noter(q.type, q.a, q.b); },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return MEP.g1.appartenant(q.type, q.a, q.b, q.noms).indexOf(q.sujet) >= 0 ? 'oui' : 'non'; },
    explication: function (q) {
      const oui = exo.solution(q) === 'oui', fin = oui ? q.sujet + ' appartient à ' + exo.nom(q) + '.' : q.sujet + ' n’appartient pas à ' + exo.nom(q) + '.';
      return (q.type === 'droite' ? 'Une droite ne s’arrête pas aux points qui la nomment : ' : q.type === 'segment' ? 'Le segment s’arrête en ' + q.a + ' et en ' + q.b + ' : ' : 'La demi-droite part de ' + q.a + ', passe par ' + q.b + ' et continue : ') + fin;
    },
    consigne: function (q) { return 'Complète par le symbole qui convient : ' + q.sujet + ' … ' + exo.nom(q); },
    saisie: { type: 'choix', choix: [['oui', '∈ (appartient à)'], ['non', '∉ (n’appartient pas à)']] },
    figure: function (q, zone) {
      const g1 = MEP.g1, svg = g1.feuille(zone, L, H, 'Ligne qui porte les points ' + q.noms.join(', ') + ', dans cet ordre'), c = g1.couper(q.points[0], q.points[2], [0, 0, L, H]);
      const place = function (n) { return q.points[q.noms.indexOf(n)]; };
      const partie = MEP.svg('g', {}, svg);
      MEP.trait(c[0], c[1], svg);
      q.points.forEach(function (p, i) {
        MEP.croix(p[0], p[1], svg);
        const l = g1.placer(g1.autour(p, 26), [{ a: c[0], b: c[1] }], [0, 0, L, H], 26);
        g1.ecrire(svg, l[0], l[1], q.noms[i]);
      });
      return { corriger: function () {
        const a = place(q.a), b = place(q.b), bout = function (de, vers) { return g1.rang(c[1], de, vers) > 0 ? c[1] : c[0]; };
        g1.surligner(partie, q.type === 'droite' ? c[0] : a, q.type === 'droite' ? c[1] : q.type === 'segment' ? b : bout(a, b), '#7cc08f');
        g1.entourer(svg, place(q.sujet));
      } };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 200, 'Trois fois la même ligne avec les points E, F et G ; on y voit la droite (FG), le segment [FG] et la demi-droite [FG)', 'schema');
      [[20, 370, '(FG)'], [170, 290, '[FG]'], [170, 370, '[FG)']].forEach(function (k, i) {
        const y = 45 + 62 * i;
        g1.surligner(svg, [k[0], y], [k[1], y], '#7cc08f');
        MEP.trait([20, y], [370, y], svg);
        [['E', 70], ['F', 170], ['G', 290]].forEach(function (p) { MEP.croix(p[1], y, svg); MEP.lettre(p[1], y - 22, p[0], svg); });
        MEP.lettre(420, y, k[2], svg);
      });
      zone.append(h('p', {}, 'Représente-toi la ligne nommée (en vert), puis regarde si le point est dessus.'),
        h('ul', {}, ['Une droite ne s’arrête pas : E ∈ (FG).', 'Un segment s’arrête à ses extrémités : E ∉ [FG].', 'Une demi-droite s’arrête à son origine seulement : E ∉ [FG), mais E ∈ [GF).'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, '∈ se lit « appartient à » ; ∉ se lit « n’appartient pas à ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
