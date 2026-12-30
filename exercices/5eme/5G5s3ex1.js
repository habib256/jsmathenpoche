/*
 * 5G5s3ex1.js — « Droites, sécantes, angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // A, B, C, D, E, F de chaque figure : (EF) est la sécante. Hauteurs multipliées par 1,45.
  const XA = [220, 230, 160, 180, 200, 110, 190, 170, 140, 150], YA = [70, 60, 70, 75, 70, 65, 70, 65, 65, 60], XB = [550, 560, 560, 580, 500, 510, 500, 570, 580, 590], YB = [70, 65, 70, 85, 70, 75, 70, 75, 85, 70];
  const XC = [200, 180, 150, 170, 140, 190, 180, 180, 160, 170], YC = [130, 150, 170, 155, 160, 145, 230, 165, 215, 130], XD = [540, 530, 560, 580, 500, 600, 570, 570, 570, 500], YD = [230, 210, 230, 205, 190, 205, 190, 215, 185, 210];
  const XE = [400, 430, 460, 380, 400, 300, 270, 470, 370, 300], YE = [30, 30, 40, 45, 39, 35, 40, 35, 35, 40], XF = [300, 230, 360, 480, 450, 400, 470, 270, 470, 480], YF = [240, 230, 240, 235, 239, 235, 240, 235, 235, 230];
  const RANGS = [1, 2, 3, 4, 5, 6, 7, 8];
  const PAIRES = [[2, 6], [3, 5]]; // correspondants EGB et EHD ; alternes-internes BGH et CHG

  const exo = {
    id: '5G5s3ex1',
    titre: 'Droites, sécantes, angles',
    questions: 5,
    essais: 2,
    modules: ['figures', 'zones', 'figure-dynamique', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut répondre avant de valider !', bouger: 'Il faut déplacer le point B ou le point D !', incomplet: 'Il faut colorier tous les angles !' },
    messages: { inegaux: 'Les deux angles doivent avoir la même mesure !', supplementaire: 'Ces deux angles ne sont pas supplémentaires : ils doivent avoir la même mesure !', separes: 'Deux angles de même mesure doivent avoir la même couleur !', faux: 'Deux angles de même couleur doivent avoir la même mesure !' },
    preparer: function (alea) { return alea.parmi(5, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) { return { numero: numero, figure: partie.serie[numero - 1], paire: numero < 3 ? numero - 1 : alea.entier(0, 1) }; },

    coords: function (q) {
      const i = q.figure, y = function (v) { return Math.round((v - 20) * 1.55 + 20); };
      const p = { A: [XA[i], y(YA[i])], B: [XB[i], y(YB[i])], C: [XC[i], y(YC[i])], D: [XD[i], y(YD[i])], E: [XE[i], y(YE[i])], F: [XF[i], y(YF[i])] };
      if (q.numero === 5) { // (CD) parallèle à (AB)
        const k = (p.D[0] - p.C[0]) / (p.B[0] - p.A[0]), m = (p.C[1] + p.D[1]) / 2, d = k * (p.B[1] - p.A[1]) / 2;
        p.C[1] = m - d; p.D[1] = m + d;
      }
      return p;
    },
    secante: function (p) {
      const A = MEP.angles5, ab = A.cap(p.A, p.B), cd = A.cap(p.C, p.D), ef = A.cap(p.E, p.F);
      return A.secante({ G: A.croiser(p.A, ab, p.E, ef), H: A.croiser(p.C, cd, p.E, ef), ab: ab, cd: cd });
    },
    noms: function (q) { return q.paire ? ['BGH', 'CHG'] : ['EGB', 'EHD']; },
    mesure: function (q) { return Math.round(exo.secante(exo.coords(q)).mesure(PAIRES[q.paire][0])); },

    /* ---------- 1 et 2 : déplacer B ou D ---------- */

    description: function (q) {
      const p = exo.coords(q), n = exo.noms(q), o = {};
      ['A', 'B', 'C', 'D', 'E', 'F'].forEach(function (x) { o[x] = ['point', p[x][0], p[x][1]]; });
      Object.assign(o, { ab: ['droite', 'A', 'B'], cd: ['droite', 'C', 'D'], ef: ['droite', 'E', 'F', { style: '2' }], G: ['intersection', 'ab', 'ef'], H: ['intersection', 'cd', 'ef'],
        a1: ['angle', n[0][0], 'G', n[0][2]], a2: ['angle', n[1][0], 'H', n[1][2]] });
      const droite = function (g, x) { // le point reste à droite de la sécante
        const m = g.point(x), t = (m[1] - p.E[1]) / (p.F[1] - p.E[1]); return m[0] > p.E[0] + t * (p.F[0] - p.E[0]) + 45;
      };
      return { objets: o, mobiles: ['B', 'D'], titre: 'Droites (AB) et (CD) coupées par la droite (EF)', conseil: 'Tire le point B ou le point D.',
        accepte: function (g) { const u = g.point('G'), v = g.point('H'); return droite(g, 'B') && droite(g, 'D') && !!u && !!v && v[1] - u[1] > 60 && u[1] > 25 && v[1] < 395 && g.point('B')[1] < g.point('D')[1] - 30; },
        mesures: n.map(function (a) { return { nom: 'Angle ^' + a + '^', valeur: function (g) { return g.angle(a[0], a[1], a[2]); }, unite: '°' }; }) };
    },
    placer: function (q) { // D sur la parallèle à (AB) passant par C
      const p = exo.coords(q), k = (p.D[0] - p.C[0]) / (p.B[0] - p.A[0]);
      return [p.D[0], Math.round((p.C[1] + k * (p.B[1] - p.A[1])) * 10) / 10];
    },
    ecarts: function (q, r) { const g = MEP.figureDe(exo.description(q), r.figure), n = exo.noms(q), m = n.map(function (a) { return Math.round(g.angle(a[0], a[1], a[2])); }); return m[0] - m[1]; },

    /* ---------- Réponses ---------- */

    groupes: function (q) { return q.numero === 5 ? [['a1', 'a3', 'a5', 'a7'], ['a2', 'a4', 'a6', 'a8']] : [['a1', 'a3'], ['a2', 'a4'], ['a5', 'a7'], ['a6', 'a8']]; },
    solution: function (q) {
      if (q.numero < 3) return { figure: MEP.ecrireFigure(exo.description(q), { D: exo.placer(q) }) };
      if (q.numero === 3) return { mesure: String(exo.mesure(q)) };
      const g = exo.groupes(q);
      return { zones: RANGS.map(function (k) { return 'a' + k + ':' + (g.map(function (l) { return l.indexOf('a' + k) >= 0; }).indexOf(true) + 1); }).join(' ') };
    },
    verifier: function (q, r) {
      if (q.numero < 3) return !r.figure ? 'bouger' : exo.ecarts(q, r) === 0 ? 'juste' : 'inegaux';
      if (q.numero === 3) { const m = exo.mesure(q), v = r.mesure; return !v ? 'vide' : Number(v) === m ? 'juste' : Number(v) === 180 - m ? 'supplementaire' : 'inegaux'; }
      if (!r.zones) return 'vide';
      const c = {};
      r.zones.split(' ').forEach(function (z) { const t = z.split(':'); c[t[0]] = t[1]; });
      if (Object.keys(c).length < 8) return 'incomplet';
      const code = MEP.comparerGroupes(r, exo.groupes(q));
      if (code === 'juste') return 'juste';
      return exo.groupes(q).some(function (l) { return l.some(function (z) { return c[z] !== c[l[0]]; }); }) ? 'separes' : 'faux';
    },
    exemples: function (q) {
      if (q.numero < 3) return [];
      if (q.numero === 3) { const m = exo.mesure(q); return [[{ mesure: '' }, 'vide'], [{ mesure: String(m + 1) }, 'inegaux']].concat(m === 90 ? [] : [[{ mesure: String(180 - m) }, 'supplementaire']]); }
      const s = exo.solution(q).zones, tout = RANGS.map(function (k) { return 'a' + k + ':1'; }).join(' ');
      return [[{ zones: s.split(' ').slice(1).join(' ') }, 'incomplet'], [{ zones: tout }, 'faux'], [{ zones: s.replace(/^a1:\d/, 'a1:' + s.slice(-1)) }, 'separes']];
    },
    explication: function (q) {
      if (q.numero < 3) return 'Quand les deux angles ' + (q.paire ? 'alternes-internes' : 'correspondants') + ' ont la même mesure, les droites (AB) et (CD) sont parallèles.';
      if (q.numero === 3) return 'Les deux angles sont ' + (q.paire ? 'alternes-internes' : 'correspondants') + '. Pour que les droites soient parallèles, il faut qu’ils aient la même mesure : ' + exo.mesure(q) + '°.';
      return q.numero === 4 ? 'Les droites (AB) et (CD) ne sont pas parallèles : seuls les angles opposés par le sommet ont la même mesure.' : 'Les droites (AB) et (CD) sont parallèles : les angles correspondants, les angles alternes-internes et les angles opposés par le sommet ont la même mesure. Il n’y a que deux mesures.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (t) { return h('p', {}, t); }, n = q.paire ? ['BGH', 'CHG'] : ['AGH', 'CHF'];
      if (q.numero < 3) return p('Déplace le point B ou le point D pour que les droites (AB) et (CD) soient parallèles. Aide-toi des mesures affichées.');
      if (q.numero === 3) return [p('Complète pour que les droites (AB) et (CD) soient parallèles.'), p(['Angle ', MEP.chapeau(n[0]), ' = ' + exo.mesure(q) + '°']), p(['Angle ', MEP.chapeau(n[1]), ' = ', champ('mesure'), ' °'])];
      return [p('Les droites (AB) et (CD) ' + (q.numero === 4 ? 'ne sont pas' : 'sont') + ' parallèles.'), p('Colorie les angles de même mesure avec la même couleur, et les angles de mesures différentes avec des couleurs différentes.')];
    },
    saisie: function (q) {
      if (q.numero < 3) return Object.assign({ type: 'figure-dynamique' }, exo.description(q));
      if (q.numero === 3) return { type: 'champs', touches: '1234567890'.split(''), champs: { mesure: { max: 3, etiquette: 'Mesure de l’angle, en degrés' } } };
      const s = exo.secante(exo.coords(q)), A = MEP.angles5;
      return { type: 'zones', nombre: 'libre', couleurs: ['', '', '', ''],
        zones: RANGS.map(function (k) { const c = s.cotes(k), S = k < 5 ? s.G : s.H; return { id: 'a' + k, forme: ['angle', A.polaire(S, 55, c[0]), S, A.polaire(S, 55, c[1])], etiquette: 'angle ' + A.NOMS[k], rayon: 55 }; }),
        dessus: function (g) { exo.dessiner(g, q, s); } };
    },
    dessiner: function (g, q, s) { // les trois droites et leurs points
      const A = MEP.angles5, p = exo.coords(q), droite = function (a, b, style) { const d = A.cap(a, b), l = Math.hypot(a[0] - b[0], a[1] - b[1]), t = A.droite(g, a, d, 28, l + 28); if (style) t.setAttribute('style', style); };
      droite(p.A, p.B); droite(p.C, p.D); droite(p.E, p.F, 'stroke:#a81414;stroke-width:3');
      Object.keys(p).forEach(function (n) { MEP.croix(p[n][0], p[n][1], g); });
      const nom = function (P, n, dx, dy) { A.texte(g, [P[0] + dx, P[1] + dy], n, 20); };
      nom(p.A, 'A', 0, -20); nom(p.B, 'B', 0, -20); nom(p.C, 'C', 0, 22); nom(p.D, 'D', 0, 22); nom(p.E, 'E', 22, 0); nom(p.F, 'F', 22, 0);
      const m = function (k) { const c = s.cotes(k); return c[0] + (((c[1] - c[0] + 540) % 360 + 360) % 360 - 180) / 2; };
      A.lettre(g, s.G, m(1), 'G', q.numero === 3 ? 26 : 72); A.lettre(g, s.H, m(7), 'H', q.numero === 3 ? 26 : 72);
    },
    figure: function (q, zone, champ) {
      if (q.numero < 3) { zone.append(champ('figure')); return; }
      if (q.numero > 3) { zone.append(champ('zones')); return; }
      const A = MEP.angles5, s = exo.secante(exo.coords(q)), svg = A.feuille(zone, 720, 400, 'Droites (AB) et (CD) coupées par la droite (EF) en G et H, deux angles marqués'), k = q.paire ? [3, 5] : [4, 8];
      s.marquer(svg, k[0], { r: 42, texte: exo.mesure(q) + '°' }); s.marquer(svg, k[1], { r: 42, texte: '?', couleur: A.TEINTES[1] });
      exo.dessiner(svg, q, s);
      zone.append(MEP.html('p', { style: 'margin:4px 8px' }, MEP.html('em', {}, 'Sur cette figure, la droite (CD) n’est pas encore à la bonne place.')));
    },
    aide: function (zone) {
      const A = MEP.angles5, l = function (i, j, t, o) { return A.ligneAide(A.vignette(i, j, t, o), t); };
      zone.append(l(3, 5, 'Deux droites coupées par une sécante sont parallèles si deux angles alternes-internes ont la même mesure…'), l(4, 8, '… ou si deux angles correspondants ont la même mesure.'),
        l(1, 3, 'Quand les deux droites ne sont pas parallèles, seuls les angles opposés par le sommet ont la même mesure.', { incline: 14 }), l(2, 6, 'Quand les deux droites sont parallèles, compare aussi les angles correspondants et les angles alternes-internes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
