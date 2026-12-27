/*
 * exercices/communs/6G2cachecache.js — retrouver le nom des points d’après des conditions
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g2 = MEP.g2, L = 640, H = 430;

  // Figures : points (numéro : place), droites (points dans l'ordre), familles (droites parallèles),
  // conditions : [signe, 4 numéros], (12) // (34) s'écrit ['//', 1, 2, 3, 4]. calculer(P) ajoute les points construits.
  const taille = function (f, miroir) { // points placés sur la feuille
    const P = {}, base = Object.assign({}, f.points);
    if (f.calculer) f.calculer(base);
    const c = Object.keys(base), xs = c.map(function (n) { return base[n][0]; }), ys = c.map(function (n) { return base[n][1]; });
    const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), k = Math.min((L - 150) / (x1 - x0), (H - 130) / (y1 - y0));
    c.forEach(function (n) { P[n] = [L / 2 + (miroir ? -k : k) * (base[n][0] - (x0 + x1) / 2), H / 2 + k * (base[n][1] - (y0 + y1) / 2)]; });
    return P;
  };
  const droitesDe = function (f, P) { return f.droites.map(function (d) { return { a: P[d[0]], b: P[d[d.length - 1]], points: d }; }); };
  // Place des étiquettes : près du point, loin des traits et des autres étiquettes.
  const placer = function (P, droites, pastilles) {
    const pris = [], r = {};
    Object.keys(P).forEach(function (n) {
      let note = -1e9;
      [34, 38, 43].forEach(function (d) {
        for (let a = 0; a < 360; a += 10) {
          const p = MEP.polaire(P[n][0], P[n][1], d, a);
          if (p[0] < 28 || p[0] > L - 28 || p[1] < 28 || p[1] > H - 28) continue;
          const v = Math.min(droites.reduce(function (m, s) { return Math.min(m, g2.loin(p, s)); }, 30), pris.reduce(function (m, x) { return Math.min(m, g2.dist(p, x) - 26); }, 30),
            pastilles.reduce(function (m, x) { return Math.min(m, g2.dist(p, x) - 14); }, 30),
            Object.keys(P).reduce(function (m, k) { return k === n ? m : Math.min(m, g2.dist(p, P[k]) - 12); }, 30)) - d / 20;
          if (v > note) { note = v; r[n] = p; }
        }
      });
      pris.push(r[n]);
    });
    return r;
  };
  g2.conditions = function (q, f) { return f.conditions.map(function (c) { return '(' + q.lettres[c[1]] + q.lettres[c[2]] + ') ' + c[0] + ' (' + q.lettres[c[3]] + q.lettres[c[4]] + ')'; }); };
  // Les lettres posées respectent-elles une condition ? places : { lettre: point }
  g2.respecte = function (q, f, reponse, c) {
    const P = taille(f, q.miroir), ou = {};
    Object.keys(P).forEach(function (n) { ou[reponse['p' + n]] = P[n]; });
    const p = c.slice(1).map(function (n) { return ou[q.lettres[n]]; }), u = { a: p[0], b: p[1] }, v = { a: p[2], b: p[3] };
    if (c[0] === '//') return g2.paralleles(u, v) && g2.dist(p[2], g2.pied(p[2], p[0], p[1])) > 1; // deux droites différentes
    return g2.perpendiculaires(u, v);
  };

  g2.exerciceCacheCache = function (figures, exo) {
    const cibles = function (q) { return Object.keys(q.lettres); };
    return Object.assign({
      essais: 2,
      figures: figures,
      remarques: { vide: 'Place les lettres sur la figure !', incomplet: 'Il faut nommer tous les points de la figure !' },
      messages: { faux: 'Faux ! Une condition au moins n’est pas respectée.' },
      tirer: function (numero, alea) {
        const c = Object.keys(figures[numero - 1].points).concat(figures[numero - 1].construits || []), l = alea.lettres(c.length), q = { numero: numero, miroir: alea.entier(0, 1) === 1, lettres: {} };
        c.forEach(function (n, i) { q.lettres[n] = l[i]; });
        q.ordre = alea.melange(l);
        return q;
      },
      verifier: function (q, r) {
        const c = cibles(q), vides = c.filter(function (n) { return !r['p' + n]; }).length, f = figures[q.numero - 1];
        if (vides) return vides === c.length ? 'vide' : 'incomplet';
        return f.conditions.every(function (k) { return g2.respecte(q, f, r, k); }) ? 'juste' : 'faux';
      },
      solution: function (q) { return cibles(q).reduce(function (r, n) { r['p' + n] = q.lettres[n]; return r; }, {}); },
      autresJustes: function (q) {
        const c = cibles(q);
        return (figures[q.numero - 1].autres || []).map(function (s) { return c.reduce(function (r, n, i) { r['p' + n] = q.lettres[s[i]]; return r; }, {}); });
      },
      exemples: function (q) {
        const s = exo.solution(q), c = cibles(q), l = [];
        c.forEach(function (n, i) { // un échange de deux lettres qui casse une condition
          c.slice(i + 1).forEach(function (m) {
            const r = Object.assign({}, s, { ['p' + n]: s['p' + m], ['p' + m]: s['p' + n] });
            if (l.length < 2 && exo.verifier(q, r) === 'faux') l.push([r, 'faux']);
          });
        });
        return l.concat([[Object.assign({}, s, { p1: '' }), 'incomplet']]);
      },
      consigne: function (q) {
        const h = MEP.html;
        return [h('p', {}, h('strong', {}, 'Les données')), h('ul', { style: 'margin:4px 0;padding-left:22px;font-size:1.15em;line-height:1.7' }, g2.conditions(q, figures[q.numero - 1]).map(function (c) { return h('li', {}, g2.riche(c)); })),
          h('p', {}, 'À partir de ces données, nomme les points de la figure.')].concat(exo.note ? h('p', {}, h('em', {}, exo.note)) : []);
      },
      explication: function (q) { return 'Toutes les données sont respectées.' + ((figures[q.numero - 1].autres || []).length ? ' Il y a d’autres réponses justes : celle-ci est un exemple.' : ' C’est la seule réponse possible.'); },
      saisie: {
        type: 'etiquettes',
        etiquettes: function (q) { return q.ordre.map(function (l) { return [l, l]; }); },
        cibles: function (q) { return cibles(q).reduce(function (o, n, i) { o['p' + n] = { etiquette: 'Point numéro ' + (i + 1) + ' de la figure', classe: 'petite' }; return o; }, {}); }
      },
      figure: function (q, zone, champ) {
        const f = figures[q.numero - 1], P = taille(f, q.miroir), droites = droitesDe(f, P);
        const svg = g2.feuille(zone, H, 'Figure de ' + droites.length + ' droites et ' + cibles(q).length + ' points à nommer');
        const a = g2.dessiner(null, droites, { svg: svg, familles: f.familles || [], droits: f.droits || [], H: H }).agencement, ou = placer(P, droites, a.pastilles.filter(Boolean));
        cibles(q).forEach(function (n) {
          MEP.trait(P[n], ou[n], svg).setAttribute('style', 'stroke:#8a97a5;stroke-width:1.5;stroke-dasharray:3 3');
          MEP.svg('circle', { cx: P[n][0], cy: P[n][1], r: 5, fill: '#1c2733' }, svg);
          MEP.surFigure(svg, champ('p' + n), ou[n][0], ou[n][1]);
        });
      },
      aide: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Quelques conseils :'), h('ul', {}, ['Essaie, même si tu n’es sûr de rien.', 'Au départ, prends les conditions une par une.', 'Une lettre présente dans plusieurs conditions est un bon point de départ : cherche un point qui est sur plusieurs droites.', 'Quand toutes les lettres sont placées, vérifie que toutes les conditions sont respectées.', 'Si ce n’est pas le cas, n’hésite pas à tout recommencer.', 'Courage !'].map(function (t) { return h('li', {}, t); })),
          h('p', {}, g2.riche(exo.rappel)), h('p', {}, 'Fais glisser les lettres sur la figure, ou touche une lettre puis sa place.'));
      }
    }, exo);
  };
  g2.placerPoints = taille;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
