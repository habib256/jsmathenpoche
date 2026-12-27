/*
 * exercices/communs/6G5fleur.js — une fleur sur un quadrillage, et sa symétrique
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g5 = MEP.g5;

  // À charger après pieces.js et quadrillage.js. Une pose : 'x;y;huitièmes de tour;retournée' ; le pied de la fleur est sur un nœud.
  const PAS = 40, C = 12, R = 8;
  const PRISE = g5.PRISE = [-.8, -2.2, 1.7, 2.3];
  // La feuille n'est que d'un côté : les huit positions, et leurs images, sont toutes différentes.
  g5.fleur = function (g, pas) {
    const d = function (t) { return t.replace(/-?[\d.]+/g, function (n) { return Number(n) * pas; }); };
    MEP.svg('path', { d: d('M0 0L0 -1.55'), fill: 'none', stroke: '#1d6b32', 'stroke-width': 4 }, g);
    MEP.svg('path', { d: d('M0 -0.35L0.75 -0.95L0.6 -0.25Z'), fill: '#bfe3c9', stroke: '#1d6b32', 'stroke-width': 2 }, g);
    [[-.38, -1.45], [.38, -1.45], [-.25, -1.88], [.25, -1.88]].forEach(function (p) { MEP.svg('circle', { cx: p[0] * pas, cy: p[1] * pas, r: .27 * pas, fill: '#f6c9d4', stroke: '#8c2f4d', 'stroke-width': 2 }, g); });
    MEP.svg('circle', { cx: 0, cy: -1.63 * pas, r: .26 * pas, fill: '#f7d774', stroke: '#8a4b00', 'stroke-width': 2 }, g);
    MEP.svg('circle', { cx: 0, cy: 0, r: 5, fill: '#1c2733' }, g);
  };
  // Point du dessin de la fleur -> quadrillage
  const placer = function (pose, p) { const m = MEP.lirePose(pose), a = m.tour * Math.PI / 4, x = m.miroir ? -p[0] : p[0]; return [m.x + x * Math.cos(a) - p[1] * Math.sin(a), m.y + x * Math.sin(a) + p[1] * Math.cos(a)]; };
  const COINS = [[-.7, .15], [.85, .15], [.85, -2.2], [-.7, -2.2]];
  g5.coinsFleur = function (pose) { return COINS.map(function (p) { return placer(pose, p); }); };
  g5.tirerFleur = function (alea, genre, sens) {
    const axe = genre === 'vertical' ? [[6, 0], [6, R]] : genre === 'horizontal' ? [[0, 4], [C, 4]] : sens > 0 ? [[2, 0], [10, R]] : [[10, 0], [2, R]], l = { a: axe[0], b: axe[1] };
    const tours = genre === 'vertical' ? [0, 1, 7] : genre === 'horizontal' ? [0, 1, 3, 4, 5, 7] : [0, 1, 2, 3, 4, 5, 6, 7];
    for (;;) {
      const modele = [alea.entier(1, C - 1), alea.entier(1, R - 1), alea.un(tours), alea.entier(0, 1)].join(';'), bonne = MEP.symetriquePose(modele, MEP.ecrireDroite(axe[0], axe[1])), k = g5.coinsFleur(modele), pied = placer(modele, [0, 0]);
      const dedans = k.concat(g5.coinsFleur(bonne)).every(function (p) { return p[0] >= .1 && p[0] <= C - .1 && p[1] >= .1 && p[1] <= R - .1; });
      if (dedans && k.every(function (p) { return g5.loin(p, l) >= .2 && g5.memeCote(p, k[0], l); }) && g5.loin(pied, l) >= .99) return { genre: genre, axe: axe, modele: modele, bonne: bonne };
    }
  };
  g5.fondFleur = function (q) {
    const grand = function (p) { return [p[0] * PAS, p[1] * PAS]; }, boite = function (pose) { const k = g5.coinsFleur(pose).map(grand), x = k.map(function (p) { return p[0]; }), y = k.map(function (p) { return p[1]; }); return [Math.min.apply(null, x), Math.min.apply(null, y), Math.max.apply(null, x), Math.max.apply(null, y)]; };
    const m = MEP.lirePose(q.modele), n = g5.noms({ L: C * PAS, H: R * PAS, points: [{ p: grand([m.x, m.y]), nom: 'fleur 1  ' }], droites: [{ a: grand(q.axe[0]), b: grand(q.axe[1]), nom: '(d)' }], boites: [boite(q.modele), boite(q.bonne)] });
    const petit = function (p) { return [p[0] / PAS, p[1] / PAS]; }, nomFleur = petit(n.points[0]), formes = MEP.formes([['axe', q.axe[0], q.axe[1]], ['texte', petit(n.droites[0]), '(d)']]), nomme = MEP.formes([['texte', [Math.max(.9, Math.min(C - .9, nomFleur[0])), nomFleur[1]], 'fleur 1']]);
    return function (g, place) {
      const p = place(m.x, m.y);
      formes(g, place);
      g5.fleur(MEP.svg('g', { transform: 'translate(' + p.join(' ') + ') rotate(' + 45 * m.tour + ') scale(' + (m.miroir ? -1 : 1) + ' 1)' }, g), PAS);
      const nom = MEP.svg('g', { 'class': 'halo-nom' }, g); // le nom passe au-dessus des traits, avec un halo blanc
      nomme(nom, place);
      Array.prototype.forEach.call(nom.querySelectorAll('text'), function (t) { t.classList.add('halo-blanc'); });
    };
  };
  const posee = function (r) { return Object.keys(r).map(function (n) { return r[n]; }).filter(Boolean)[0]; };
  const position = function (t) { const v = t.split(';'); return v[2] + ';' + v[3]; };
  // Ce que les deux exercices ont en commun.
  g5.exerciceFleur = function (exo) {
    return Object.assign({
      essais: 2,
      modules: ['pieces', 'quadrillage', 'exercices/communs/6G5', 'exercices/communs/6G5fleur'],
      verifier: function (q, r) { const p = posee(r); return !p ? 'vide' : p === q.bonne ? 'juste' : position(p) === position(q.bonne) ? 'place' : 'sens'; },
      explication: function () { return 'Chaque point de la fleur et son symétrique sont à la même distance de l’axe, sur une perpendiculaire à l’axe : la fleur est retournée, comme dans un miroir posé sur (d).'; },
      figure: function (q, zone, champ) { zone.append(champ('pieces')); },
      aide: function (zone) {
        const q = { axe: [[5, 0], [5, 4]], modele: '2;3;0;0' }, d = MEP.html('div', { style: 'max-width:440px;margin:0 auto' });
        zone.append(d);
        const poser = function (g, place, t) { const m = MEP.lirePose(t); g5.fleur(MEP.svg('g', { transform: 'translate(' + place(m.x, m.y).join(' ') + ') rotate(' + 45 * m.tour + ') scale(' + (m.miroir ? -1 : 1) + ' 1)' }, g), PAS); };
        MEP.dessinerQuadrillage(d, { colonnes: 10, lignes: 4, titre: 'Une fleur et sa symétrique par rapport à un axe vertical', fond: function (g, place) {
          MEP.formes([['axe', q.axe[0], q.axe[1]], ['texte', [5.5, .5], '(m)']])(g, place);
          poser(g, place, q.modele);
          poser(g, place, MEP.symetriquePose(q.modele, MEP.ecrireDroite(q.axe[0], q.axe[1])));
        } });
        g5.puces(zone, ['Imagine que tu plies la feuille le long de l’axe : les deux fleurs se superposent.', 'Commence par le pied de la fleur (le gros point) : compte les carreaux jusqu’à l’axe, et autant de l’autre côté. Si l’axe est oblique, compte les diagonales des carreaux.', 'Fais de même pour le cœur de la fleur.', 'Regarde la feuille : dans un miroir, elle change de côté.']);
      }
    }, exo);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
