/*
 * 6G5s1ex7.js — « Décodage de symétries »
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
    const g5 = MEP.g5, h = MEP.html, PLACES = ['a', 'b', 'd'];
        const paireDe = function (q, r) { return q.paires.filter(function (p) { return p.noms.indexOf(r.a) >= 0 && p.noms.indexOf(r.b) >= 0 && r.a !== r.b; })[0]; };
        const exo = {
          id: '6G5s1ex7',
          titre: 'Décodage de symétries',
          essais: 2,
          modules: ['figures', 'etiquettes', 'exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/6G5codage'],
          remarques: { vide: 'Complète la phrase avec les étiquettes !', incomplet: 'Ta réponse est incomplète !' },
          messages: {
            droit: function (q, r) { return 'Rien n’indique que le segment [' + paireDe(q, r).noms.join('') + '] est perpendiculaire à la droite ' + q.axes[0].nom + ' !'; },
            milieu: function (q, r) { return 'Rien n’indique que la droite ' + q.axes[0].nom + ' coupe le segment [' + paireDe(q, r).noms.join('') + '] en son milieu !'; },
            faux: 'Faux !'
          },
          // Rôles des paires : gauche et droite (une seule moitié marquée), bon, oblique (moitiés égales, sans angle droit)
          tirer: function (numero, alea) {
            const q = g5.tirerPaires(alea, 110), m = alea.melange([1, 2, 3, 'o']);
            alea.melange(['gauche', 'droite', 'bon', 'oblique']).forEach(function (r, i) { q.paires[i].role = r; q.paires[i].marque = m[i]; });
            q.forme = Math.floor((numero - 1) / 2);
            q.ordre = alea.melange(q.paires.reduce(function (l, p) { return l.concat(p.noms); }, []));
            return q;
          },
          verifier: function (q, r) {
            const vides = PLACES.filter(function (p) { return !r[p]; }).length;
            if (vides) return vides === 3 ? 'vide' : 'incomplet';
            const p = paireDe(q, r);
            if (r.d !== q.axes[0].nom || !p) return 'faux';
            return p.role === 'bon' ? 'juste' : p.role === 'oblique' ? 'droit' : 'milieu';
          },
          solution: function (q) { const n = q.paires.filter(function (p) { return p.role === 'bon'; })[0].noms; return { a: n[0], b: n[1], d: q.axes[0].nom }; },
          autresJustes: function (q) { const s = exo.solution(q); return [{ a: s.b, b: s.a, d: s.d }]; },
          explication: function (q) { const s = exo.solution(q); return 'La droite ' + s.d + ' est perpendiculaire au segment [' + s.a + s.b + '] et les deux moitiés portent la même marque : elle le coupe en son milieu.'; },
          consigne: function (q, champ) {
            return [h('p', {}, 'Lis le codage de la figure, puis complète la phrase.'), h('p', { 'class': 'phrase' }, g5.PHRASES[q.forme].split(/\{(\w)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }))];
          },
          saisie: function (q) { return { type: 'etiquettes', plusieurs: true, cibles: PLACES, etiquettes: q.ordre.map(function (n) { return [n, n]; }).concat([[q.axes[0].nom, q.axes[0].nom]]) }; },
          exemples: function (q) {
            const d = q.axes[0].nom, s = exo.solution(q), autre = q.paires.filter(function (p) { return p.role === 'gauche'; })[0].noms;
            return q.paires.filter(function (p) { return p.role !== 'bon'; }).map(function (p) { return [{ a: p.noms[1], b: p.noms[0], d: d }, p.role === 'oblique' ? 'droit' : 'milieu']; })
              .concat([[{ a: s.a, b: autre[0], d: d }, 'faux'], [{ a: s.a, b: d, d: s.b }, 'faux'], [{ a: s.a, b: s.a, d: d }, 'faux'], [{ a: s.a, b: '', d: d }, 'incomplet']]);
          },
          figure: function (q, zone) {
            const svg = g5.dessinerPaires(zone, q);
            q.paires.forEach(function (p) {
              const d = MEP.direction(p.p[0], p.p[1]);
              if (p.role !== 'oblique') g5.angleDroit(svg, p.pied, d);
              [0, 1].forEach(function (i) { if (p.role !== (i ? 'gauche' : 'droite')) g5.marque(svg, g5.moitie(p, i), d, p.marque); });
            });
          },
          aide: function (zone) {
            g5.aideCodage(zone, ['Deux points sont symétriques par rapport à une droite si cette droite est perpendiculaire au segment qui les joint, et le coupe en son milieu.', 'Cherche un angle droit, et la même marque sur les deux moitiés du segment : il faut les deux.', 'Ici, R et S sont symétriques par rapport à (m). Pour T et U, rien ne dit que les deux moitiés sont égales.', 'Ne te fie pas à l’apparence de la figure : seul le codage compte.']);
          }
        };
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
