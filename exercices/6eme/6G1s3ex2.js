/*
 * 6G1s3ex2.js — « Appartient ou n’appartient pas ? (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const P = function (x, y) { return [x * 1.1 - 45, y * 1.6 + 20]; };
  // Figure d'après les mesures du fichier d'origine. Points 1, 2, 3 ; 1, 7, 5 ; 8, 4, 7, 2 ; 1, 6, 4 alignés, dans cet ordre.
  const UN = P(207.5, 68), DEUX = P(485.6, 68), TROIS = P(611.2, 68), QUATRE = P(217.6, 159.8), SEPT = P(351.1, 113.95);
  const LIGNES = [[1, 2, 3], [1, 7, 5], [8, 4, 7, 2], [1, 6, 4]];
  // Une ligne par énoncé : point, nature, deux points.
  const ENONCES = [
    [2, 'droite', 1, 3], [3, 'droite', 1, 2], [1, 'droite', 2, 3],
    [2, 'segment', 1, 3], [3, 'segment', 1, 2], [1, 'segment', 2, 3],
    [2, 'demi-droite', 1, 3], [3, 'demi-droite', 1, 2], [1, 'demi-droite', 2, 3],
    [1, 'droite', 7, 5], [1, 'segment', 7, 5], [1, 'demi-droite', 7, 5], [1, 'demi-droite', 5, 7],
    [7, 'demi-droite', 4, 2], [4, 'segment', 2, 7],
    [6, 'droite', 1, 4], [6, 'segment', 1, 4], [6, 'demi-droite', 1, 4],
    [8, 'demi-droite', 4, 2], [8, 'droite', 2, 4], [8, 'demi-droite', 7, 4]
  ];
  const GROUPES = [[1, 0, 2], [1, 3, 5], [2, 6, 8], [2, 9, 12], [2, 13, 14], [1, 15, 17], [1, 18, 20]]; // nombre de questions, premier et dernier énoncé

  const exo = {
    id: '6G1s3ex2',
    titre: 'Appartient ou n’appartient pas ? (bis)',
    modules: ['instruments', 'exercices/communs/6G1'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut choisir un symbole !' },
    messages: { dedans: 'Faux ! Ce point est bien sur la ligne nommée.', dehors: 'Faux ! Ce point n’est pas sur la ligne nommée.' },
    lieux: function () {
      const g1 = MEP.g1;
      return [null, UN, DEUX, TROIS, QUATRE, g1.sur(UN, SEPT, 2.263), g1.sur(UN, QUATRE, 0.48), SEPT, g1.sur(SEPT, QUATRE, 1.525)];
    },
    preparer: function (alea) {
      const l = alea.lettres(8), enonces = GROUPES.reduce(function (r, g) { const n = []; for (let k = g[1]; k <= g[2]; k++) n.push(k); return r.concat(alea.parmi(g[0], n)); }, []);
      return { lettres: l, enonces: enonces };
    },
    tirer: function (numero, alea, partie) { return { numero: numero, lettres: partie.serie.lettres, enonce: ENONCES[partie.serie.enonces[numero - 1]] }; },
    nom: function (q) { const e = q.enonce; return MEP.g1.noter(e[1], q.lettres[e[2] - 1], q.lettres[e[3] - 1]); },
    verifier: function (q, r) { const s = exo.solution(q); return !r || !r.texte ? 'vide' : r.texte === s ? 'juste' : s === 'oui' ? 'dedans' : 'dehors'; },
    solution: function (q) {
      const e = q.enonce, ligne = LIGNES.filter(function (l) { return l.indexOf(e[2]) >= 0 && l.indexOf(e[3]) >= 0; })[0];
      return MEP.g1.appartenant(e[1], e[2], e[3], ligne).indexOf(e[0]) >= 0 ? 'oui' : 'non';
    },
    pose: function (q) { // aux questions 9 et 10, la ligne n'est pas dessinée jusqu'au point : on aligne la règle
      const p = exo.lieux(), a = q.enonce[0] === 6 ? p[1] : p[8], b = q.enonce[0] === 6 ? p[4] : p[2], geo = MEP.geo, cap = geo.cap(a, b), o = geo.polaire(a, -25, cap);
      return { x: o[0], y: o[1], rotation: MEP.normaliser(cap) };
    },
    etapes: function (q) {
      const p = exo.lieux(), e = q.enonce, x = q.lettres[e[0] - 1], oui = exo.solution(q) === 'oui', l = [];
      if (q.numero > 8) l.push({ texte: 'On aligne la règle : son bord passe par les trois points.', instruments: { regle: exo.pose(q) } });
      l.push({ texte: 'En vert : ' + exo.nom(q) + '. Le point ' + x + (oui ? ' est dessus.' : ' n’est pas dessus.'), objets: [{ type: e[1], a: p[e[2]], b: p[e[3]] }] });
      return l;
    },
    explication: function (q) {
      const e = q.enonce, a = q.lettres[e[2] - 1], b = q.lettres[e[3] - 1];
      return (e[1] === 'droite' ? 'Une droite ne s’arrête pas aux points qui la nomment : ' : e[1] === 'segment' ? 'Le segment s’arrête en ' + a + ' et en ' + b + ' : ' : 'La demi-droite part de ' + a + ', passe par ' + b + ' et continue : ')
        + q.lettres[e[0] - 1] + (exo.solution(q) === 'oui' ? ' ∈ ' : ' ∉ ') + exo.nom(q) + '.';
    },
    consigne: function (q) { return 'Complète par le symbole qui convient : ' + q.lettres[q.enonce[0] - 1] + ' … ' + exo.nom(q) + (q.numero > 8 ? ' (tu peux utiliser la règle)' : ''); },
    saisie: { type: 'choix', choix: [['oui', '∈ (appartient à)'], ['non', '∉ (n’appartient pas à)']] },
    figure: function (q, zone) {
      const g1 = MEP.g1, p = exo.lieux(), traits = [[P(89.9, 68), P(655.5, 68)], [UN, g1.sur(UN, SEPT, 3.09)], [QUATRE, g1.sur(QUATRE, DEUX, 1.341)]].map(function (t) { return { a: t[0], b: t[1] }; });
      const obstacles = traits.concat([{ a: UN, b: QUATRE }]), objets = traits.map(function (t) { return { type: 'segment', a: t.a, b: t.b }; });
      p.slice(1).forEach(function (c, i) {
        const l = g1.placer(g1.autour(c, 26), obstacles, [0, 0, 720, 420], 24);
        obstacles.push({ p: l });
        objets.push({ type: 'point', p: c, nom: q.lettres[i], lettre: [l[0] - c[0], l[1] - c[1]] });
      });
      if (q.numero < 9) zone.append(MEP.html('style', {}, '.plan-vide{display:none}')); // aucun instrument à choisir
      const plan = MEP.creerPlan(zone, q.numero > 8 ? { outils: ['regle'], actif: 'regle', objets: objets, instruments: { regle: { x: 215, y: 350, rotation: 0 } } } : { outils: [], modes: [], objets: objets });
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 200, 'Trois fois la même ligne avec les points E, F et G ; on y voit la droite (EF), le segment [EF] et la demi-droite [FE)', 'schema');
      [[20, 370, '(EF)'], [70, 170, '[EF]'], [20, 170, '[FE)']].forEach(function (k, i) {
        const y = 45 + 62 * i;
        g1.surligner(svg, [k[0], y], [k[1], y], '#7cc08f');
        MEP.trait([20, y], [370, y], svg);
        [['E', 70], ['F', 170], ['G', 290]].forEach(function (p) { MEP.croix(p[1], y, svg); MEP.lettre(p[1], y - 22, p[0], svg); });
        MEP.lettre(420, y, k[2], svg);
      });
      zone.append(h('p', {}, 'Représente-toi la ligne nommée (en vert), puis regarde si le point est dessus.'),
        h('ul', {}, ['Une droite ne s’arrête pas : G ∈ (EF).', 'Un segment s’arrête à ses extrémités : G ∉ [EF].', 'Une demi-droite s’arrête à son origine seulement : G ∉ [FE), mais G ∈ [EF).'].map(function (t) { return h('li', {}, t); })),
        h('p', {}, 'Si la ligne n’est pas dessinée jusqu’au point, vérifie avec la règle que les points sont alignés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
