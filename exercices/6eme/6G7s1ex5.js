/*
 * 6G7s1ex5.js — « Pavés en perspective »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Dix pavés sur papier pointé, relevés dans l'original. cache : le sommet caché ; tracer : les arêtes à tracer, « :1 » en trait plein,
  // « :0 » en pointillés. Les autres arêtes, toutes visibles, sont déjà dessinées.
  const FIGURES = [
    { cache: [15,5], tracer: '15,2>20,2:1 20,2>20,5:1 20,2>13,5:1 20,5>13,8:1 15,2>15,5:0 8,8>15,5:0 20,5>15,5:0' },
    { cache: [7,6], tracer: '7,2>11,2:1 11,2>9,4:1 11,2>11,6:1 11,6>9,8:1 9,4>9,8:1 9,8>5,8:1 7,2>7,6:0 7,6>11,6:0 7,6>5,8:0' },
    { cache: [10,6], tracer: '6,6>14,8:1 6,6>10,6:0 14,8>14,3:1 14,8>18,8:1 18,8>18,3:1 18,8>10,6:0 10,6>10,1:0 10,1>18,3:1 10,1>6,1:1' },
    { cache: [8,3], tracer: '3,8>10,8:1 10,8>10,5:1 10,5>3,5:1 10,8>15,3:1 15,3>8,3:0 15,3>15,0:1 8,3>3,8:0 8,3>8,0:0' },
    { cache: [8,3], tracer: '15,0>15,5:1 15,5>10,5:1 15,5>8,8:1 8,8>3,8:1 3,8>3,3:1 3,3>10,0:1 3,3>8,3:0 8,3>8,8:0 8,3>15,0:0' },
    { cache: [8,3], tracer: '15,0>15,5:1 15,5>10,5:1 15,5>8,8:1 8,8>3,8:1 3,8>3,3:1 10,5>3,8:1 3,3>8,3:0 8,3>8,8:0 8,3>15,0:0' },
    { cache: [8,3], tracer: '3,8>10,8:1 3,8>3,5:1 15,0>8,0:1 3,5>8,0:1 15,3>8,3:0 15,3>15,0:1 15,0>10,5:1 8,3>3,8:0 8,3>8,0:0' },
    { cache: [11,6], tracer: '11,0>14,3:1 11,0>11,6:0 14,3>14,9:1 14,3>8,3:1 11,6>14,9:0 14,9>8,9:1 8,9>8,3:1 8,9>5,6:1 5,6>11,6:0' },
    { cache: [10,4], tracer: '5,1>2,1:1 5,1>13,4:1 2,1>2,4:1 2,1>10,4:0 2,4>10,7:1 13,4>13,7:1 10,7>13,7:1 10,7>10,4:0 10,4>13,4:0' },
    { cache: [10,4], tracer: '5,1>2,1:1 13,7>5,4:1 2,1>2,4:1 2,1>10,4:0 2,4>10,7:1 2,4>5,4:1 10,7>10,4:0 10,4>13,4:0' }
  ];
  const lire = function (f) {
    const plus = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; }, pareil = function (a, b) { return a.join() === b.join(); };
    const tracer = f.tracer.split(' ').map(function (t) { const m = t.split(':'), p = m[0].split('>').map(function (x) { return x.split(',').map(Number); }); return { a: p[0], b: p[1], cache: m[1] === '0' }; });
    // Les trois arêtes cachées partent du sommet caché : elles donnent les trois directions, donc tout le pavé.
    const v = tracer.filter(function (t) { return t.cache; }).map(function (t) { const o = pareil(t.a, f.cache) ? t.b : t.a; return [o[0] - f.cache[0], o[1] - f.cache[1]]; });
    const donnees = [];
    for (let m = 0; m < 8; m++) for (let k = 0; k < 3; k++) if (!(m >> k & 1)) {
      const a = v.reduce(function (p, w, i) { return m >> i & 1 ? plus(p, w) : p; }, f.cache), b = plus(a, v[k]);
      if (!tracer.some(function (t) { return pareil(t.a, a) && pareil(t.b, b) || pareil(t.a, b) && pareil(t.b, a); })) donnees.push([a, b]);
    }
    const tous = donnees.concat(tracer.map(function (t) { return [t.a, t.b]; })).reduce(function (l, s) { return l.concat(s); }, []), bord = function (f2, i) { return f2.apply(null, tous.map(function (p) { return p[i]; })); };
    const x = bord(Math.min, 0) - 1, y = bord(Math.min, 1) - 1, d = function (p) { return [p[0] - x, p[1] - y]; }; // une marge d'un carreau
    return { colonnes: bord(Math.max, 0) - x + 1, lignes: bord(Math.max, 1) - y + 1, donnees: donnees.map(function (s) { return s.map(d); }),
      visibles: tracer.filter(function (t) { return !t.cache; }).map(function (t) { return [d(t.a), d(t.b)]; }), caches: tracer.filter(function (t) { return t.cache; }).map(function (t) { return [d(t.a), d(t.b)]; }) };
  };
  const mots = function (t) { return t ? t.split(' ') : []; };

  const exo = {
    id: '6G7s1ex5',
    titre: 'Pavés en perspective',
    questions: 5,
    essais: 2,
    modules: ['figures', 'quadrillage', 'exercices/communs/6G7solides'],
    remarques: {
      vide: 'Trace les arêtes qui manquent !',
      incomplet: 'Ta figure est incomplète !',
      trop: function (q, r) { const n = mots(r.visibles).length + mots(r.caches).length - q.nombre; return 'Tu as tracé trop de traits ! Il faut en effacer ' + (n === 1 ? 'un' : n) + ' !'; }
    },
    messages: {
      nature: 'Les arêtes cachées doivent être en pointillés et les arêtes visibles doivent être en traits pleins !',
      erreurs: function (q, r) { const n = exo.erreurs(q, r); return n === 1 ? 'Une erreur !' : MEP.solides.nombre(n) + ' erreurs !'; }
    },
    preparer: function (alea) { return alea.parmi(5, FIGURES.map(function (f, i) { return i; })); },
    tirer: function (numero, alea, partie) { return Object.assign({ figure: partie.serie[numero - 1], nombre: FIGURES[partie.serie[numero - 1]].tracer.split(' ').length }, lire(FIGURES[partie.serie[numero - 1]])); },
    solution: function (q) { return { visibles: MEP.ecrireSegments(q.visibles), caches: MEP.ecrireSegments(q.caches) }; },
    // Nombre de traits attendus qui manquent (mauvaise place ou mauvais trait).
    erreurs: function (q, r) {
      const b = exo.solution(q), manque = function (n) { return mots(b[n]).filter(function (s) { return mots(r[n]).indexOf(s) < 0; }).length; };
      return manque('visibles') + manque('caches');
    },
    verifier: function (q, r) {
      const b = exo.solution(q), traces = mots(r.visibles).concat(mots(r.caches));
      if (!traces.length) return 'vide';
      if (traces.length < q.nombre) return 'incomplet';
      if (traces.length > q.nombre) return 'trop';
      if (r.visibles === b.visibles && r.caches === b.caches) return 'juste';
      return traces.sort().join() === mots(b.visibles).concat(mots(b.caches)).sort().join() ? 'nature' : 'erreurs';
    },
    explication: function () { return 'Les arêtes parallèles du pavé sont dessinées parallèles et de même longueur. Les trois arêtes cachées partent du même sommet.'; },
    consigne: function (q) {
      const h = MEP.html;
      return [h('p', {}, 'Complète le dessin de façon à obtenir la perspective cavalière d’un pavé droit.'),
        h('p', {}, ['Tu dois tracer ', h('strong', {}, q.nombre + ' traits'), '. Choisis « Trait plein » ou « Pointillés » avant de tracer.'])];
    },
    saisie: function (q) {
      return { type: 'quadrillage', colonnes: q.colonnes, lignes: q.lignes, papier: 'points', precis: true,
        champs: { visibles: { genre: 'segments', etiquette: 'Trait plein' }, caches: { genre: 'segments', etiquette: 'Pointillés' } },
        fond: function (g, place) { q.donnees.forEach(function (s) { MEP.solides.trait(g, place(s[0][0], s[0][1]), place(s[1][0], s[1][1]), false, 'stroke-width:4'); }); } };
    },
    figure: function (q, zone, champ) {
      zone.append(MEP.html('style', {}, '[data-champ=caches] path{stroke-dasharray:9 9!important}[data-champ=visibles] path{stroke-dasharray:none!important}'), champ('quadrillage'));
      return {
        // Ici, les pointillés ont un sens : on ne garde que la figure juste.
        corriger: function () {
          [].forEach.call(zone.querySelectorAll('.refuse'), function (e) { e.remove(); });
          const t = zone.querySelector('.mode');
          if (t) t.textContent = 'La figure corrigée : arêtes visibles en trait plein, arêtes cachées en pointillés.';
        }
      };
    },
    aide: function (zone) {
      const S = MEP.solides, svg = S.feuille(zone, 480, 170, 'Un pavé droit en perspective, tracé en trois étapes', 'schema'), solide = S.pave(4, 4, 2.4);
      const aretes = S.aretes(solide), etapes = [[[0, 1], [1, 2], [0, 4]], [[0, 1], [1, 2], [2, 3], [0, 3], [0, 4], [1, 5], [2, 6], [4, 5], [5, 6]], aretes];
      etapes.forEach(function (liste, i) {
        const v = S.cadrer(solide, [12 + 160 * i, 20, 134, 110]);
        liste.forEach(function (s) { S.morceaux(solide, v, solide.sommets[s[0]], solide.sommets[s[1]]).forEach(function (m) { S.trait(svg, m.a, m.b, m.cache); }); });
        MEP.svg('text', { x: 72 + 160 * i, y: 156, style: 'font-size:18px' }, svg, String(i + 1));
      });
      S.puces(zone, ['1. Repère les trois directions des arêtes déjà tracées. Compte les carreaux de chacune.',
        '2. Termine les faces visibles : dans chaque direction, les quatre arêtes sont parallèles et ont la même longueur sur le dessin.',
        '3. Les trois arêtes cachées partent d’un même sommet, caché derrière le solide : trace-les en pointillés.',
        'Pour corriger, choisis « Gomme » et touche le trait à effacer.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
