/*
 * 6G5s1ex5.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5placer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, h = MEP.html;
        // [singulier, pluriel, féminin]
        const MOTS = { symetrique: ['symétrique', 'symétriques'], image: ['image', 'images', true], parallele: ['parallèle', 'parallèles', true], milieu: ['milieu', 'milieux'], perpendiculaire: ['perpendiculaire', 'perpendiculaires', true], symetrie: ['symétrie', 'symétries', true], axe: ['axe', 'axes'] };
        // [A] : nom du point ; {a|forme} : place. Formes : le, Le (avec l'article), nu, pluriel, de.
        const PHRASES = [
          ['{a|Le} de cette {b|nu} est la droite (d).', { a: 'axe', b: 'symetrie' }],
          ['Les points [A] et [A]’ sont {a|pluriel} par rapport à la droite (d).', { a: 'symetrique' }],
          ['{a|Le} {b|de} (d) transforme [C] en [D].', { a: 'symetrie', b: 'axe' }],
          ['{a|Le} du point [D] par rapport à la droite (d) est le point [C].', { a: 'symetrique' }],
          ['La droite ([A][A]’) est {a|nu} à {b|le} (d).', { a: 'perpendiculaire', b: 'axe' }],
          ['[E] est {a|le} du segment [[C][D]].', { a: 'milieu' }],
          ['Le segment {a|nu} du segment [[A][A]’] par rapport à la droite (d) est le segment [[A][A]’] lui-même.', { a: 'symetrique' }],
          ['Les droites ([A][A]’) et ([C][D]) sont {a|pluriel} car toutes deux sont {b|pluriel} à {c|le} (d).', { a: 'parallele', b: 'perpendiculaire', c: 'axe' }],
          ['{a|Le} de [F] par {b|le} {c|de} (d) est [F].', { a: 'image', b: 'symetrie', c: 'axe' }],
          ['Les segments [[A][F]] et [[A]’[F]] sont {a|pluriel} par rapport à {b|le} (d), donc [A][F] = [A]’[F].', { a: 'symetrique', b: 'axe' }]
        ];
        const formes = function (n) { const r = {}; PHRASES[n][0].replace(/\{(\w)\|(\w+)\}/g, function (m, p, f) { r[p] = f; }); return r; };
        const ecrire = function (id, forme) {
          const m = MOTS[id], voyelle = /^[aeiouéè]/.test(m[0]), article = voyelle ? 'l’' : m[2] ? 'la ' : 'le ';
          if (forme === 'pluriel') return m[1];
          if (forme === 'nu') return m[0];
          if (forme === 'de') return (voyelle ? 'd’' : 'de ') + m[0];
          return (forme === 'Le' ? article.charAt(0).toUpperCase() + article.slice(1) : article) + m[0];
        };
        const nommer = function (q, t) { return t.replace(/\[([A-F])\]/g, function (m, p) { return q.lettres[p]; }); };
        // Le symétrique d'un point est aussi son image : les deux mots se valent dans la phrase 9.
        const convient = function (q, place, id) { return id === PHRASES[q.phrase][1][place] || q.phrase === 8 && place === 'a' && id === 'symetrique'; };
        // Phrases 4 et 7 : « le segment image par rapport à la droite (d) » ne se dit pas ; l'idée est bonne, donc simple remarque.
        const parRapport = function (q) { return q.phrase === 3 || q.phrase === 6; };
        const exo = {
          id: '6G5s1ex5',
          titre: 'Vocabulaire',
          essais: 2,
          modules: ['figures', 'etiquettes', 'exercices/communs/6G5', 'exercices/communs/6G5placer'],
          remarques: { vide: 'Place une étiquette dans chaque espace vide !', incomplet: 'Ta réponse est incomplète !',
            image: 'On dit « image par la symétrie d’axe (d) ». Ici, la phrase dit « par rapport à la droite (d) » : quel autre mot convient ?' },
          messages: { une: 'Une erreur !', deux: 'Deux erreurs !', trois: 'Trois erreurs !' },
          tirer: function (numero, alea) {
            const l = alea.lettres(5);
            return { phrase: numero - 1, lettres: { A: l[0], C: l[1], D: l[2], E: l[3], F: l[4] }, demis: [alea.entier(120, 170), alea.entier(210, 260)], sens: alea.signe(), marques: alea.melange([1, 2, 3, 'o']).slice(0, 2), ordre: alea.melange(Object.keys(MOTS)) };
          },
          verifier: function (q, r) {
            const places = Object.keys(PHRASES[q.phrase][1]), vides = places.filter(function (p) { return !r[p]; }).length;
            if (vides) return vides === places.length ? 'vide' : 'incomplet';
            if (parRapport(q) && r.a === 'image') return 'image';
            return ['juste', 'une', 'deux', 'trois'][places.filter(function (p) { return !convient(q, p, r[p]); }).length];
          },
          fautes: function (q, r) { return Object.keys(r).filter(function (p) { return !convient(q, p, r[p]); }); },
          solution: function (q) { return Object.assign({}, PHRASES[q.phrase][1]); },
          autresJustes: function (q) { return q.phrase === 8 ? [{ a: 'symetrique', b: 'symetrie', c: 'axe' }] : []; },
          explication: function (q) {
            const f = formes(q.phrase), a = PHRASES[q.phrase][1];
            return 'La phrase complète : ' + nommer(q, PHRASES[q.phrase][0]).replace(/\{(\w)\|\w+\}/g, function (m, p) { return ecrire(a[p], f[p]); });
          },
          consigne: function (q, champ) {
            return [h('p', {}, 'Complète la phrase en te servant de la figure.'),
              h('p', { 'class': 'phrase' }, nommer(q, PHRASES[q.phrase][0]).split(/\{(\w)\|\w+\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }))];
          },
          saisie: function (q) {
            const f = formes(q.phrase);
            return { type: 'etiquettes', plusieurs: true, cibles: Object.keys(PHRASES[q.phrase][1]), etiquettes: q.ordre.map(function (n) { return [n, MOTS[n][0]]; }), libelle: function (id, place) { return ecrire(id, f[place]); } };
          },
          exemples: function (q) {
            const a = PHRASES[q.phrase][1], p = Object.keys(a), faux = {}, un = Object.assign({}, a), manque = Object.assign({}, a);
            p.forEach(function (n) { faux[n] = a[n] === 'milieu' ? 'image' : 'milieu'; });
            un[p[0]] = faux[p[0]];
            manque[p[0]] = '';
            return [[faux, ['une', 'deux', 'trois'][p.length - 1]], [un, 'une'], [manque, p.length > 1 ? 'incomplet' : 'vide']].concat(parRapport(q) ? [[{ a: 'image' }, 'image']] : []);
          },
          figure: function (q, zone) {
            const l = q.lettres, axe = { a: [360, 0], b: [360, 100], nom: '(d)' }, a = q.demis[0] * q.sens, c = q.demis[1] * q.sens, p = { A: [360 - a, 80], B: [360 + a, 80], C: [360 - c, 200], D: [360 + c, 200], E: [360, 200], F: [360, 310] };
            const svg = g5.feuille(zone, 720, 360, 'Les segments [' + l.A + l.A + '’] et [' + l.C + l.D + '] sont perpendiculaires à la droite (d), qui les coupe en leur milieu');
            g5.dessinerFeuille(svg, 720, 360, [axe], ['A', 'B', 'C', 'D', 'E', 'F'].map(function (n) { return { p: p[n], nom: n === 'B' ? l.A + '’' : l[n] }; }), [[p.A, p.B], [p.C, p.D]].concat(q.phrase === 9 ? [[p.A, p.F], [p.B, p.F]] : []));
            g5.coderSym(svg, p.A, p.B, axe, q.marques[0]);
            g5.coderSym(svg, p.C, p.D, axe, q.marques[1]);
          },
          aide: function (zone) {
            const axe = { a: [220, 0], b: [220, 100], nom: '(m)' }, R = [110, 90], S = [330, 90];
            const svg = MEP.svg('svg', { viewBox: '0 0 440 180', 'class': 'schema', role: 'img', 'aria-label': 'R et S sont symétriques par rapport à la droite (m)' }, zone);
            g5.dessinerFeuille(svg, 440, 180, [axe], [{ p: R, nom: 'R' }, { p: S, nom: 'S' }], [[R, S]]);
            g5.coderSym(svg, R, S, axe, 2);
            g5.puces(zone, ['La symétrie est une transformation : elle transforme R en S. La droite (m) est son axe.', 'Le symétrique est un point ou une figure : on dit aussi l’image, par la symétrie.', 'L’angle droit et les marques montrent ce que la droite (m) fait au segment [RS].', 'Deux droites perpendiculaires à une même droite sont parallèles.', 'Un point de l’axe est son propre symétrique.', 'Une même étiquette peut servir plusieurs fois. L’article s’ajoute tout seul.']);
          }
        };
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
