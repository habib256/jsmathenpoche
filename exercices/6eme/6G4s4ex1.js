/*
 * 6G4s4ex1.js — « Mesurer les angles d’un triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const CHAMPS = ['a', 'b', 'c'], RAD = Math.PI / 180;

  const exo = {
    id: '6G4s4ex1',
    titre: 'Mesurer les angles d’un triangle',
    essais: 2,
    modules: ['rapporteur', 'champs', 'nombres', 'exercices/communs/6G4mesure'],
    remarques: { vide: 'Écris les trois mesures !', incomplet: 'Ta réponse est incomplète !' },
    messages: {
      unite: 'Tu as oublié l’unité de mesure !',
      ecriture: 'L’écriture de cette réponse est incorrecte !',
      ligne: 'Tu t’es trompé de ligne de graduation !',
      faux: 'Faux !'
    },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    // Dix sortes de triangles, dans un ordre au hasard. Seuls les nombres tirés sont gardés ; sommets() place les points.
    tirer: function (numero, alea, partie) {
      const k = partie.serie[numero - 1], q = { cas: k, lettres: alea.lettres(3) };
      if (k === 1 || k === 2) q.angle = alea.entier(40, 84);
      if (k === 3 || k === 4) q.angle = alea.entier(95, 134);
      if (k === 2 || k === 4 || k === 6) q.tour = alea.entier(10, 19);
      if (k === 5) { q.base = alea.entier(160, 299); q.haut = alea.entier(161, 200); }
      if (k === 7) q.angle = alea.entier(45, 74);
      if (k === 8) q.angle = alea.entier(20, 44);
      return q;
    },
    // Points dans le repère de l'original (y vers le bas) : A, B, C.
    sommets: function (q) {
      const deux = function (A, ab, ac, dir, angle) { // [AB] dans la direction dir, [AC] à « angle » degrés
        return [A, MEP.polaire(A[0], A[1], ab, dir), MEP.polaire(A[0], A[1], ac, dir + angle)];
      };
      const tan = function (d) { return Math.tan(d * RAD); };
      switch (q.cas) {
        case 1: return deux([0, 0], 250, 200, 0, -q.angle);
        case 2: return deux([0, 0], 250, 200, -q.tour, -q.angle);
        case 3: return deux([0, 0], 200, 220, 0, -q.angle);
        case 4: return deux([0, 0], 200, 220, q.tour, q.angle);
        case 5: return [[0, 0], [q.base, 0], [0, -q.haut]];
        case 6: return deux([0, 0], 200, 220, q.tour, 90);
        case 7: return [[0, 0], [0, 200], [100 * tan(q.angle), 100]];
        case 8: return [[0, 0], [380, 0], [190, -190 * tan(q.angle)]];
        case 9: return deux([0, 0], 260, 260, 0, -60);
        default: return [[0, 0], [260, 0], [130, -130]];
      }
    },
    entiers: function (q) { return q.cas >= 7; },
    mesures: function (q) { // en degrés ; arrondies au millième pour effacer l'erreur de calcul des machines
      const p = exo.sommets(q);
      return [0, 1, 2].map(function (i) {
        const d = MEP.direction(p[i], p[(i + 1) % 3]) - MEP.direction(p[i], p[(i + 2) % 3]);
        return Math.round(Math.abs(((d + 540) % 360 + 360) % 360 - 180) * 1000) / 1000;
      });
    },
    // Jugement d'une mesure : 'juste', 'unite', 'ecriture', 'ligne' ou 'faux'.
    // Une mesure qui n'est pas entière accepte tout nombre entre les deux degrés qui l'encadrent.
    juger: function (t, mesure) {
      if (t.indexOf('°') < 0) return /^\d/.test(t) && !MEP.lireNombre(t).code ? 'unite' : 'ecriture';
      if (t.indexOf('°') !== t.length - 1) return 'ecriture';
      const lu = MEP.lireNombre(t.slice(0, -1)), bas = Math.floor(mesure), haut = Math.ceil(mesure);
      if (lu.code) return 'ecriture';
      const entre = function (a, b) { return lu.valeur.compare(a) >= 0 && lu.valeur.compare(b) <= 0; };
      return entre(bas, haut) ? 'juste' : entre(180 - haut, 180 - bas) ? 'ligne' : 'faux';
    },
    fautes: function (q, r) { const m = exo.mesures(q); return CHAMPS.filter(function (n, i) { return exo.juger(r[n], m[i]) !== 'juste'; }); },
    verifier: function (q, r) {
      const vides = CHAMPS.filter(function (n) { return !r[n]; }).length, m = exo.mesures(q);
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      const codes = CHAMPS.map(function (n, i) { return exo.juger(r[n], m[i]); });
      return ['ecriture', 'unite', 'ligne', 'faux'].filter(function (c) { return codes.indexOf(c) >= 0; })[0] || 'juste';
    },
    // La correction garde les valeurs approchées justes de l'élève.
    solution: function (q) {
      const m = exo.mesures(q), r = exo.derniere && exo.derniere.q === q ? exo.derniere.r : {};
      return CHAMPS.reduce(function (s, n, i) { s[n] = r[n] && exo.juger(r[n], m[i]) === 'juste' ? r[n] : Math.round(m[i]) + '°'; return s; }, {});
    },
    autresJustes: function (q) {
      const m = exo.mesures(q), l = [];
      CHAMPS.forEach(function (n, i) { [Math.floor(m[i]), Math.ceil(m[i])].forEach(function (v) { const s = exo.solution(q); s[n] = v + '°'; l.push(s); }); });
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q), m = exo.mesures(q), avec = function (v) { return Object.assign({}, s, v); }, autre = 180 - Math.floor(m[1]);
      return [[avec({ a: parseInt(s.a, 10) + 3 + '°' }), exo.juger(parseInt(s.a, 10) + 3 + '°', m[0])], [avec({ b: autre + '°' }), exo.juger(autre + '°', m[1])],
        [avec({ b: parseInt(s.b, 10) + '' }), 'unite'], [avec({ c: '°' + parseInt(s.c, 10) }), 'ecriture'], [avec({ c: '' }), 'incomplet']].concat(exo.autresJustes(q).map(function (r) { return [r, 'juste']; }));
    },
    noms: function (q) { const l = q.lettres; return [l[2] + l[0] + l[1], l[0] + l[1] + l[2], l[1] + l[2] + l[0]]; },
    explication: function (q) {
      const m = exo.mesures(q), t = [];
      exo.noms(q).forEach(function (n, i) {
        const d = Math.round(m[i] * 10), rond = Math.abs(m[i] * 10 - d) < .005; // valeur exacte, ou arrondie au dixième
        t.push(i ? ', ' : 'Mesures : ', MEP.chapeau(n), (rond ? ' = ' : ' ≈ ') + MEP.decimal(d, 1).texte() + '°');
      });
      return t.concat('.');
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Mesure les angles de ce triangle avec le rapporteur.')].concat(exo.noms(q).map(function (n, i) {
        return h('div', { style: 'margin:6px 0' }, [MEP.chapeau(n), ' : ', champ(CHAMPS[i])]);
      }), h('p', { style: 'font-size:17px' }, exo.entiers(q) ? 'Les trois mesures sont des nombres entiers.' : 'Les valeurs approchées à un degré près sont acceptées.'));
    },
    saisie: {
      type: 'champs', max: 6, accepte: /^[0-9,°]$/, touches: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', ',', '°'],
      champs: function (q) { return exo.noms(q).reduce(function (c, n, i) { c[CHAMPS[i]] = { etiquette: 'Mesure de l’angle ' + n.split('').join(' ') }; return c; }, {}); }
    },

    // Triangle agrandi pour que les côtés atteignent les graduations, puis centré sur la feuille.
    feuille: function (q) {
      const s = exo.sommets(q), cotes = [0, 1, 2].map(function (i) { const a = s[i], b = s[(i + 1) % 3]; return Math.hypot(a[0] - b[0], a[1] - b[1]); });
      const k = Math.max(1, Math.min(1.5, 215 / Math.min.apply(null, cotes)));
      const xs = s.map(function (p) { return k * p[0]; }), ys = s.map(function (p) { return k * p[1]; });
      const x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), l = Math.max.apply(null, xs) - x0, h = Math.max.apply(null, ys) - y0;
      const L = Math.max(480, l + 90), H = Math.max(330, h + 90);
      return { largeur: L, hauteur: H, points: s.map(function (p) { return [k * p[0] - x0 + (L - l) / 2, k * p[1] - y0 + (H - h) / 2]; }) };
    },
    figure: function (q, zone) {
      const f = exo.feuille(q), p = f.points, m = exo.mesures(q);
      const svg = MEP.svg('svg', { viewBox: '0 0 ' + f.largeur + ' ' + f.hauteur, 'class': 'mobile' }, zone), scene = MEP.svg('g', { id: 'scene' }, svg);
      const outils = MEP.html('div', { 'class': 'outils', role: 'group', 'aria-label': 'Tourner le rapporteur' });
      zone.append(outils);
      const centre = [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3];
      p.forEach(function (s, i) { // arcs de l'angle, de l'autre côté du sommet : la lettre
        const d = MEP.direction(s, p[(i + 1) % 3]), e = ((MEP.direction(s, p[(i + 2) % 3]) - d + 540) % 360 + 360) % 360 - 180;
        MEP.secteur(s[0], s[1], 34, d, e, scene);
      });
      let rapporteur = null;
      const options = { largeur: f.largeur, hauteur: f.hauteur, position: [f.largeur / 2, f.hauteur - 40] };
      // L'aimant vise le sommet le plus proche du centre du rapporteur.
      Object.defineProperty(options, 'cible', { get: function () {
        const c = rapporteur ? rapporteur.etat().position : p[0], loin = function (s) { return Math.hypot(s[0] - c[0], s[1] - c[1]); };
        return p.slice().sort(function (u, v) { return loin(u) - loin(v); })[0];
      } });
      rapporteur = MEP.creerRapporteur(svg, scene, options, outils);
      const cotes = MEP.svg('g', { 'class': 'cotes' }, scene);
      p.forEach(function (s, i) {
        MEP.trait(s, p[(i + 1) % 3], cotes);
        const d = MEP.direction(centre, s), n = MEP.polaire(s[0], s[1], 20, d);
        MEP.lettre(n[0], n[1], q.lettres[i], cotes);
        cotes.lastChild.setAttribute('style', 'stroke:#fff;stroke-width:5px;paint-order:stroke'); // lisible sur les graduations
      });
      return {
        lire: function (r) { exo.derniere = { q: q, r: r }; return r; },
        corriger: function () { // le rapporteur va sur le premier angle faux
          const i = Math.max(0, CHAMPS.indexOf(exo.fautes(q, exo.derniere.r)[0])), s = p[i];
          const u = MEP.direction(s, p[(i + 1) % 3]), e = ((MEP.direction(s, p[(i + 2) % 3]) - u + 540) % 360 + 360) % 360 - 180;
          rapporteur.poser(s, e < 0 ? u : u + e);
          p.forEach(function (t, k) {
            const c = MEP.polaire(t[0], t[1], 62, MEP.direction(t, centre)), x = Math.round(m[k] * 10);
            MEP.svg('text', { x: c[0], y: c[1], dy: '.35em', style: 'font-size:15px;font-weight:bold;fill:#1d6b32;stroke:#fff;stroke-width:4px;paint-order:stroke' }, cotes, MEP.decimal(x, 1).texte() + '°');
          });
        },
        bloquer: rapporteur.bloquer
      };
    },
    aide: function (zone) {
      const M = MEP.mesurer;
      M.aide(zone, M.POSER.concat('Fais de même pour chacun des trois angles : la lettre du milieu du nom est celle du sommet.',
        'Si le côté passe entre deux traits, choisis l’un des deux degrés qui l’entourent. La loupe t’aide à lire.', M.VERIFIER, M.UNITE));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
