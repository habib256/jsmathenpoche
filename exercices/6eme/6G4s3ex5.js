/*
 * 6G4s3ex5.js — « Reconnaître la nature de plusieurs angles avec l’équerre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = ['a', 'r', 'c', 'd', 'e', 'f', 'g', 'h', 'w', 's']; // lettres de l'original
  const SOMMET = [360, 210], COTE = 190;
  const COULEURS = ['#1c2733', '#1d6b32', '#1c4fc4']; // côtés noirs, côtés verts, d'un noir à un vert
  // Rayon de la marque de chaque angle, dans l'ordre des lettres.
  const RAYONS = [40, 56, 40, 56, 126, 94, 126, 94, 160, 160];

  const exo = {
    id: '6G4s3ex5',
    titre: 'Reconnaître la nature de plusieurs angles avec l’équerre',
    questions: 1,
    total: 10, // une seule validation, un point par angle
    essais: 1,
    modules: ['rapporteur', 'instruments', 'choix', 'exercices/communs/6G4equerre'],
    styles: ['instruments'],
    remarques: {
      vide: 'Choisis une réponse pour chacun des dix angles !',
      incomplet: function (q, r) { return 'Ta réponse est incomplète ! Il manque : ' + NOMS.filter(function (n) { return !r[n]; }).join(', ') + '.'; }
    },
    messages: { code: 'Un petit carré code un angle droit !', faux: 'Il y a des erreurs.' },
    // Quatre côtés noirs et quatre côtés verts autour d'un sommet. a, r, c, d : d'un côté noir au suivant ;
    // e, f, g, h : d'un côté vert au suivant ; w et s : entre un côté noir et un côté vert.
    tirer: function (numero, alea) {
      const E = MEP.angleEquerre, famille = function () { // le quatrième angle complète le tour
        let m, reste;
        do {
          m = [0, 1, 2].map(function () { return E.tirerMesure(alea); });
          reste = 360 - m[0] - m[1] - m[2];
        } while (reste === 89 || reste === 91); // un degré d'écart ne se voit pas à l'équerre
        return m.concat(reste);
      };
      let noir, vert, cotes;
      const suite = function (depart, m) { return m.map(function (v, i) { return depart + m.slice(0, i).reduce(function (s, x) { return s + x; }, 0); }); };
      do { // deux côtés ne se touchent jamais
        noir = famille(); vert = famille();
        cotes = suite(0, noir).concat(suite(25, vert)).sort(function (u, v) { return u - v; });
      } while (cotes.some(function (c, i) { return (i < 7 ? cotes[i + 1] : 360 + cotes[0]) - c < 10; }));
      const n = suite(0, noir), v = suite(25, vert), angle = function (debut, fin) { return { cote: -debut, sens: -1, mesure: fin - debut }; };
      return { angles: noir.map(function (m, i) { return angle(n[i], n[i] + m); }).concat(vert.map(function (m, i) { return angle(v[i], v[i] + m); }), angle(n[1], v[2]), angle(v[3], 360)) };
    },
    points: function (q, r) { return 10 - MEP.angleEquerre.fautes(q, r, NOMS).length; },
    verifier: function (q, r) { return MEP.angleEquerre.verifier(q, r, NOMS); },
    solution: function (q) { return MEP.angleEquerre.solution(q, NOMS); },
    exemples: function (q) { return MEP.angleEquerre.exemples(q, NOMS); },
    // Correction : l'équerre passe sur chaque angle mal reconnu.
    etapes: function (q, noms) {
      const E = MEP.angleEquerre;
      return (noms || ['a']).map(function (n) {
        const a = q.angles[NOMS.indexOf(n)];
        return { texte: 'L’angle ' + n + ' ' + E.phrase(a.mesure) + '.', instruments: { equerre: E.pose(a, SOMMET) } };
      });
    },
    explication: function () { return 'L’équerre passe sur chaque angle à revoir.'; },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', { style: 'margin:0 0 6px;font-size:18px' }, 'Précise la nature de chacun des dix angles repérés par des lettres (tu peux utiliser l’équerre).')].concat(NOMS.map(function (n, i) {
        return h('div', { style: 'display:grid;grid-template-columns:26px 1fr;align-items:center;margin-bottom:3px;font-size:16px' }, [h('strong', { style: 'font-size:21px;color:' + COULEURS[i < 4 ? 0 : i < 8 ? 1 : 2] }, n), champ(n)]);
      }));
    },
    saisie: {
      type: 'choix', colonnes: 3, choix: [['aigu', 'aigu'], ['droit', 'droit'], ['obtus', 'obtus']],
      groupes: function () { return NOMS.reduce(function (g, n) { g[n] = { etiquette: 'Angle ' + n }; return g; }, {}); }
    },
    // Lettre d'un angle : sur sa marque, au milieu du plus grand secteur sans trait.
    placeLettre: function (q, i) {
      const a = q.angles[i], debut = -a.cote, fin = debut + a.mesure;
      const c = q.angles.slice(0, 8).reduce(function (l, b) { return l.concat(-b.cote, 360 - b.cote); }, [debut, fin]).filter(function (d) { return d >= debut && d <= fin; }).sort(function (u, v) { return u - v; });
      let k = 0;
      c.forEach(function (d, j) { if (j < c.length - 1 && c[j + 1] - d > c[k + 1] - c[k]) k = j; });
      const m = (c[k] + c[k + 1]) / 2, t = (m - debut) * Math.PI / 180;
      return MEP.polaire(SOMMET[0], SOMMET[1], a.mesure === 90 ? RAYONS[i] / Math.max(Math.cos(t), Math.sin(t)) : RAYONS[i], -m);
    },
    figure: function (q, zone) {
      const E = MEP.angleEquerre;
      const plan = MEP.creerPlan(zone, { outils: ['equerre'], actif: 'equerre', modes: [], instruments: { equerre: { x: 20, y: 380, rotation: 0 } },
        objets: q.angles.slice(0, 8).map(function (a, i) { return { type: 'segment', a: SOMMET, b: MEP.polaire(SOMMET[0], SOMMET[1], COTE, a.cote), classe: i < 4 ? 'noir' : 'vert' }; }) });
      const calque = plan.svg.querySelector('.calque-donnees');
      [].forEach.call(calque.querySelectorAll('.vert .trace'), function (t) { t.style.stroke = COULEURS[1]; });
      const marques = MEP.svg('g', {}, calque);
      q.angles.forEach(function (a, i) {
        const c = COULEURS[i < 4 ? 0 : i < 8 ? 1 : 2];
        E.marque(SOMMET, a, RAYONS[i], marques).setAttribute('style', 'fill:none;stroke-width:1.8;stroke:' + c);
      });
      q.angles.forEach(function (a, i) {
        const p = exo.placeLettre(q, i);
        MEP.lettre(p[0], p[1], NOMS[i], marques);
        marques.lastChild.setAttribute('style', 'stroke:#fff;stroke-width:6px;paint-order:stroke;fill:' + COULEURS[i < 4 ? 0 : i < 8 ? 1 : 2]);
      });
      let fautes = [];
      return {
        lire: function (r) { fautes = E.fautes(q, r, NOMS); return Object.assign({ plan: plan.lire() }, r); },
        corriger: function () { plan.animer(exo.etapes(q, fautes)); },
        bloquer: plan.bloquer
      };
    },
    aide: function (zone) {
      MEP.angleEquerre.aide(zone);
      zone.append(MEP.html('p', {}, 'Chaque lettre est écrite sur l’arc (ou le petit carré) de son angle : suis-le d’un bout à l’autre pour trouver les deux côtés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
