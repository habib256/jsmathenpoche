/*
 * 6G5s1ex8.js — « Codage de symétries »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/6G5codage']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5;
        const SYMBOLES = { simple: ['trait simple', 'M14 27L22 5'], double: ['trait double', 'M10 27L18 5M18 27L26 5'], droit: ['angle droit', 'M9 25H27V7H9Z'] };
        const PLACES = [0, 1, 2, 3].reduce(function (l, i) { return l.concat(['g' + i, 'o' + i, 'd' + i]); }, []); // moitié gauche, pied, moitié droite de chaque segment
        const rien = function () { return PLACES.reduce(function (r, p) { r[p] = ''; return r; }, {}); };
        const coder = function (i, marque) { const r = rien(); r['g' + i] = r['d' + i] = marque; r['o' + i] = 'droit'; return r; };
        const memes = function (a, b) { return PLACES.every(function (p) { return (a[p] || '') === (b[p] || ''); }); };
        const bon = function (r, i) { return memes(r, coder(i, 'simple')) || memes(r, coder(i, 'double')); };
        const exo = {
          id: '6G5s1ex8',
          titre: 'Codage de symétries',
          essais: 2,
          modules: ['figures', 'champs', 'etiquettes', 'exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/6G5codage'],
          remarques: { vide: 'Place les symboles sur la figure !' },
          messages: {
            paire: 'Ce codage concerne d’autres points que ceux de la phrase !', trop: 'Tu as codé des segments dont la phrase ne parle pas !', manque: 'Il manque une partie du codage !',
            egal: 'Deux longueurs égales portent la même marque !', faux: 'Un symbole n’est pas à sa place !'
          },
          tirer: function (numero, alea) {
            const q = g5.tirerPaires(alea, 160);
            q.choisie = alea.entier(0, 3);
            q.forme = Math.floor((numero - 1) / 2);
            q.sens = alea.entier(0, 1);
            return q;
          },
          verifier: function (q, r) {
            const remplies = PLACES.filter(function (p) { return r && r[p]; }), k = q.choisie;
            if (!remplies.length) return 'vide';
            if (bon(r, k)) return 'juste';
            if ([0, 1, 2, 3].some(function (i) { return bon(r, i); })) return 'paire';
            if (remplies.some(function (p) { return +p.charAt(1) !== k; })) return 'trop';
            const g = r['g' + k], d = r['d' + k], o = r['o' + k];
            if (g === 'droit' || d === 'droit' || o && o !== 'droit') return 'faux';
            return g && d && g !== d ? 'egal' : 'manque';
          },
          solution: function (q) { return coder(q.choisie, 'simple'); },
          autresJustes: function (q) { return [coder(q.choisie, 'double')]; },
          explication: function (q) { const s = q.paires[q.choisie].noms.join(''), d = q.axes[0].nom; return 'La droite ' + d + ' est perpendiculaire au segment [' + s + '] : un angle droit. Elle le coupe en son milieu : la même marque sur les deux moitiés.'; },
          consigne: function (q) {
            const n = q.paires[q.choisie].noms, v = { a: n[q.sens], b: n[1 - q.sens], d: q.axes[0].nom };
            return [MEP.html('p', {}, 'Code la figure pour traduire cette phrase :'), MEP.html('p', {}, '« ' + g5.PHRASES[q.forme].replace(/\{(\w)\}/g, function (m, p) { return v[p]; }) + ' »'),
              MEP.html('p', { 'class': 'mode' }, 'Un symbole peut servir plusieurs fois. Laisse vides les places inutiles.')];
          },
          saisie: { type: 'etiquettes', plusieurs: true,
            etiquettes: function () {
              return Object.keys(SYMBOLES).map(function (n) {
                const s = MEP.svg('svg', { viewBox: '0 0 36 32', width: 36, height: 32, style: 'vertical-align:middle' });
                MEP.svg('title', {}, s).textContent = SYMBOLES[n][0];
                MEP.svg('path', { d: SYMBOLES[n][1], fill: 'none', stroke: 'currentColor', 'stroke-width': 3 }, s);
                return [n, s];
              });
            },
            cibles: function (q) {
              const c = {};
              q.paires.forEach(function (p, i) {
                const s = '[' + p.noms.join('') + ']';
                c['g' + i] = { classe: 'petite', etiquette: 'Segment ' + s + ', entre ' + p.noms[0] + ' et la droite ' + q.axes[0].nom };
                c['o' + i] = { classe: 'petite', etiquette: 'Point où la droite ' + q.axes[0].nom + ' coupe ' + s };
                c['d' + i] = { classe: 'petite', etiquette: 'Segment ' + s + ', entre la droite ' + q.axes[0].nom + ' et ' + p.noms[1] };
              });
              return c;
            } },
          exemples: function (q) {
            const k = q.choisie, v = function (o) { return Object.assign(coder(k, 'simple'), o); }, un = {}, deux = {}, trois = {}, quatre = {};
            un['o' + k] = ''; deux['d' + k] = 'double'; trois['o' + k] = 'simple'; quatre['o' + (k + 1) % 4] = 'droit';
            return [[coder((k + 1) % 4, 'simple'), 'paire'], [v(un), 'manque'], [v(deux), 'egal'], [v(trois), 'faux'], [v(quatre), 'trop']];
          },
          figure: function (q, zone, champ) {
            const svg = g5.dessinerPaires(zone, q);
            q.paires.forEach(function (p, i) {
              [['g', g5.moitie(p, 0)], ['o', p.pied], ['d', g5.moitie(p, 1)]].forEach(function (c) { MEP.surFigure(svg, champ(c[0] + i), c[1][0], c[1][1]); });
            });
          },
          aide: function (zone) {
            g5.aideCodage(zone, ['Commence par repérer sur la figure les deux points de la phrase.', 'Deux points sont symétriques par rapport à une droite si cette droite est perpendiculaire au segment qui les joint, et le coupe en son milieu.', 'Un carré indique un angle droit. La même marque sur deux segments indique qu’ils ont la même longueur.', 'Ici, le codage dit que R et S sont symétriques par rapport à (m). Il ne le dit pas pour T et U.']);
          }
        };
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
