/*
 * 5G5s2ex5.js — « Droites et sécante (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Extrémités xA, yA, xB, yB, xC, yC, xD, yD, xE, yE, xF, yF des trois droites ; (EF) est la sécante. Une figure par question.
  const FIGURES = [[120, 60, 650, 70, 100, 130, 640, 230, 400, 10, 300, 240], [30, 50, 630, 65, 80, 150, 630, 210, 430, 10, 230, 230], [60, 70, 660, 40, 50, 170, 660, 230, 460, 20, 360, 240],
    [80, 55, 680, 85, 70, 155, 680, 205, 380, 5, 480, 235], [100, 60, 700, 40, 100, 160, 700, 190, 400, 19, 350, 239], [110, 45, 710, 75, 90, 145, 700, 205, 300, 5, 400, 235],
    [90, 60, 690, 30, 80, 210, 670, 180, 270, 10, 470, 240], [70, 65, 670, 45, 80, 165, 670, 215, 470, 15, 270, 235], [40, 45, 640, 85, 60, 215, 670, 185, 370, 5, 470, 235], [50, 60, 650, 40, 70, 210, 700, 170, 400, 10, 440, 240]];
  // Deux angles à toucher, puis un seul à partir de l'angle marqué R.
  const DEMANDES = ['opposes', 'alternes-internes', 'supplementaires', 'correspondants', 'obtus', 'opposes', 'correspondants', 'alternes-internes', 'alternes-externes', 'correspondants'];
  const DEUX = { opposes: 'opposés par le sommet', 'alternes-internes': 'alternes-internes', supplementaires: 'supplémentaires', correspondants: 'correspondants', obtus: 'alternes-internes obtus', 'alternes-externes': 'alternes-externes' };
  const UN = { opposes: 'opposé par le sommet', correspondants: 'correspondant', 'alternes-internes': 'alterne-interne', 'alternes-externes': 'alterne-externe' };
  const POURQUOI = {
    opposes: 'Ils ont le même sommet et leurs côtés sont dans le prolongement l’un de l’autre.', correspondants: 'Ils sont du même côté de la sécante, un seul est entre les deux droites : ils occupent la même position.',
    'alternes-internes': 'Ils sont de part et d’autre de la sécante, et tous les deux entre les deux droites.', 'alternes-externes': 'Ils sont de part et d’autre de la sécante, et tous les deux à l’extérieur des deux droites.',
    supplementaires: 'Ils sont adjacents et forment un angle plat : leur somme est 180°.', obtus: 'Ils sont de part et d’autre de la sécante, entre les deux droites, et chacun mesure plus de 90°.'
  };
  const RANGS = [1, 2, 3, 4, 5, 6, 7, 8];

  const exo = {
    id: '5G5s2ex5',
    titre: 'Droites et sécante (bis)',
    essais: 2,
    modules: ['figures', 'zones', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut toucher un angle !', nombre: 'Il faut toucher deux angles, et deux seulement !' },
    messages: {
      faux: 'Faux !', aigus: 'Ces deux angles sont bien alternes-internes, mais ils ne sont pas obtus !', 'g-correspondants': 'Ces deux angles sont correspondants !', 'g-alternes-internes': 'Ces deux angles sont alternes-internes !',
      'g-alternes-externes': 'Ces deux angles sont alternes-externes !', 'g-opposes': 'Ces deux angles sont opposés par le sommet !', 'g-supplementaires': 'Ces deux angles sont supplémentaires !'
    },
    // donne : l'angle marqué R, à partir de la question 6.
    tirer: function (numero, alea) {
      const d = DEMANDES[numero - 1], q = { figure: numero - 1, demande: d, donne: 0 };
      if (numero > 5) q.donne = alea.un(RANGS.filter(function (i) { return RANGS.some(function (j) { return j !== i && MEP.angles5.genre(i, j) === d; }); }));
      return q;
    },
    plan: function (q) { // les trois droites, leurs points communs et les huit angles
      const A = MEP.angles5, f = FIGURES[q.figure].map(function (v, i) { return i % 2 ? v * 1.6 + 14 : v; }), P = [0, 1, 2, 3, 4, 5].map(function (i) { return [f[2 * i], f[2 * i + 1]]; });
      const ab = A.cap(P[0], P[1]), cd = A.cap(P[2], P[3]), ef = A.cap(P[4], P[5]);
      return { P: P, s: A.secante({ G: A.croiser(P[0], ab, P[4], ef), H: A.croiser(P[2], cd, P[4], ef), ab: ab, cd: cd }) };
    },
    bons: function (q) { // toutes les réponses justes : des paires, ou un seul angle
      const s = exo.plan(q).s, genre = q.demande === 'obtus' ? 'alternes-internes' : q.demande, l = [];
      RANGS.forEach(function (i) { RANGS.forEach(function (j) {
        if (MEP.angles5.genre(i, j) !== genre || i === j) return;
        if (q.donne) { if (i === q.donne) l.push(['a' + j]); } else if (i < j && (q.demande !== 'obtus' || s.mesure(i) > 90 && s.mesure(j) > 90)) l.push(['a' + i, 'a' + j]);
      }); });
      return l;
    },
    solution: function (q) { return { zones: exo.bons(q)[0].join(' ') }; },
    verifier: function (q, r) {
      const l = (r.zones || '').split(' ').filter(Boolean), n = l.map(function (x) { return Number(x.slice(1)); });
      if (!l.length) return 'vide';
      if (!q.donne && l.length !== 2) return 'nombre';
      if (MEP.comparerZones(r, exo.bons(q)) === 'juste') return 'juste';
      const g = MEP.angles5.genre(n[0], q.donne || n[1]);
      return q.demande === 'obtus' && g === 'alternes-internes' ? 'aigus' : exo.messages['g-' + g] ? 'g-' + g : 'faux';
    },
    exemples: function (q) {
      if (q.donne) return RANGS.filter(function (j) { return j !== q.donne && exo.bons(q)[0][0] !== 'a' + j; }).map(function (j) { const g = 'g-' + MEP.angles5.genre(j, q.donne); return [{ zones: 'a' + j }, exo.messages[g] ? g : 'faux']; });
      const l = [[{ zones: 'a1' }, 'nombre'], [{ zones: 'a1 a2 a3' }, 'nombre'], [{ zones: 'a3 a6' }, 'faux'], [{ zones: 'a2 a8' }, 'g-alternes-externes']];
      if (q.demande === 'obtus') l.push([{ zones: 'a4 a6' }, 'aigus']);
      return l.concat([['a1 a3', 'opposes'], ['a4 a8', 'correspondants'], ['a7 a8', 'supplementaires']].filter(function (x) { return x[1] !== q.demande; }).map(function (x) { return [{ zones: x[0] }, 'g-' + x[1]]; }));
    },
    autresJustes: function (q) { return exo.bons(q).slice(1).map(function (l) { return { zones: l.join(' ') }; }); },
    explication: function (q) { return POURQUOI[q.demande] + (q.donne || exo.bons(q).length < 2 ? '' : ' Il y a plusieurs réponses possibles : en voici une.'); },
    consigne: function (q) {
      const f = MEP.html('strong', {}, (q.donne ? UN : DEUX)[q.demande]);
      return MEP.html('p', {}, q.donne ? ['Touche l’angle ', f, ' à l’angle rouge, marqué R.'] : ['Touche deux angles ', f, '.']);
    },
    saisie: function (q) {
      const p = exo.plan(q), A = MEP.angles5, bout = function (S, d) { return A.polaire(S, 60, d); };
      return {
        type: 'zones', nombre: q.donne ? 1 : 2,
        zones: RANGS.filter(function (k) { return k !== q.donne; }).map(function (k) {
          const c = p.s.cotes(k), S = k < 5 ? p.s.G : p.s.H, m = c[0] + (((c[1] - c[0] + 540) % 360 + 360) % 360 - 180) / 2;
          return { id: 'a' + k, forme: ['angle', bout(S, c[0]), S, bout(S, c[1])], etiquette: 'angle n° ' + k, rayon: 58, coche: A.polaire(S, 38, m) };
        }),
        fond: function (svg) {
          if (q.donne) p.s.marquer(svg, q.donne, { r: 58, couleur: '#d43a3a' });
        },
        dessus: function (g) {
          MEP.trait(p.P[0], p.P[1], g); MEP.trait(p.P[2], p.P[3], g);
          MEP.trait(p.P[4], p.P[5], g).setAttribute('style', 'stroke:#a81414;stroke-width:3');
          RANGS.forEach(function (k) {
            const c = p.s.cotes(k), m = c[0] + (((c[1] - c[0] + 540) % 360 + 360) % 360 - 180) / 2;
            A.texte(g, A.polaire(k < 5 ? p.s.G : p.s.H, 76, m), k === q.donne ? 'R' : String(k), k === q.donne ? 24 : 18, k === q.donne ? '#a81414' : undefined);
          });
        }
      };
    },
    figure: function (q, zone, champ) { zone.append(champ('zones'), MEP.html('p', { style: 'margin:4px 8px' }, MEP.html('em', {}, 'La sécante est le trait rouge, plus épais. Les numéros servent à désigner les angles.'))); },
    aide: function (zone) {
      const A = MEP.angles5, l = function (i, j, t) { return A.ligneAide(A.vignette(i, j, t, { incline: 9, ef: 58 }), t); };
      zone.append(l(4, 8, 'Correspondants : du même côté de la sécante, l’un entre les deux droites, l’autre à l’extérieur.'), l(3, 5, 'Alternes-internes : de part et d’autre de la sécante, tous les deux entre les deux droites.'),
        l(2, 8, 'Alternes-externes : de part et d’autre de la sécante, tous les deux à l’extérieur des deux droites.'), l(5, 7, 'Opposés par le sommet : même sommet, côtés dans le prolongement l’un de l’autre.'),
        l(1, 2, 'Supplémentaires : ici, deux angles adjacents qui forment un angle plat.'), MEP.html('p', {}, 'Un angle obtus mesure plus de 90°.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
