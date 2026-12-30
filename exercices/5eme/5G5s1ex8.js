/*
 * 5G5s1ex8.js — « De la symétrie centrale aux angles (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Trois points placés par rapport à O, en carreaux (y vers le bas) : S, O et le premier point sont alignés.
  const FIGURES = [[['M', -5, 0], ['N', -3, 3], [3, 0], 27], [['A', -6, 0], ['B', -3, -6], [3, 0], 45], [['C', -3, -6], ['D', 1, 6], [2, 4], 127]];

  const exo = {
    id: '5G5s1ex8',
    titre: 'De la symétrie centrale aux angles (bis)',
    questions: 5,
    essais: 2,
    modules: ['figures', 'quadrillage', 'zones', 'choix', 'exercices/communs/5G5angles', 'exercices/communs/5G5symetriques'],
    remarques: { vide: 'Il faut répondre avant de valider !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Écris un nombre entier, puis l’unité.', nom: 'Une droite se nomme avec deux points différents de la figure.' },
    messages: { un: 'Un point est mal placé !', mal: 'Tes points sont mal placés !', confondues: 'Ces deux droites sont confondues : c’est la même droite, qui passe par O !', secantes: 'Ces deux droites ne sont pas parallèles !', angle: 'Ce n’est pas le bon angle !', unite: 'Tu oublies l’unité !', fauxUnite: 'La mesure est fausse, et tu oublies l’unité !', propriete: 'Regarde bien les mesures des deux angles !', faux: 'Faux !' },
    // Les cinq questions portent sur la même figure.
    preparer: function (alea) { return { figure: alea.entier(0, 2), ordre: alea.melange([0, 1, 2, 3, 4]) }; },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    lire: function (q) {
      const f = FIGURES[q.figure], p = {};
      p[f[0][0]] = f[0].slice(1); p[f[1][0]] = f[1].slice(1); p.S = f[2].slice();
      return { points: p, a: f[0][0], b: f[1][0], mesure: f[3], traits: [[f[0][0], 'S'], ['S', f[1][0]]] };
    },
    noms: function (q) { const f = exo.lire(q); return [f.a + 'S' + f.b, f.a + '’S’' + f.b + '’']; },
    tous: function (q) { const p = exo.lire(q).points, r = {}; Object.keys(p).forEach(function (n) { r[n] = p[n]; r[n + '’'] = [-p[n][0], -p[n][1]]; }); return r; },

    /* ---------- 2 : nommer deux droites parallèles ---------- */

    droite: function (q, t) { // « MN’ » -> deux points, ou null
      const m = /^([A-Z]’?)([A-Z]’?)$/.exec(t || ''), p = exo.tous(q);
      return m && m[1] !== m[2] && p[m[1]] && p[m[2]] ? [p[m[1]], p[m[2]]] : null;
    },
    comparer: function (q, r) {
      if (!r.d1 && !r.d2) return 'vide';
      if (!r.d1 || !r.d2) return 'incomplet';
      const d = exo.droite(q, r.d1), e = exo.droite(q, r.d2);
      if (!d || !e) return 'nom';
      const u = [d[1][0] - d[0][0], d[1][1] - d[0][1]], v = [e[1][0] - e[0][0], e[1][1] - e[0][1]], w = [e[0][0] - d[0][0], e[0][1] - d[0][1]];
      if (u[0] * v[1] !== u[1] * v[0]) return 'secantes';
      return u[0] * w[1] === u[1] * w[0] ? 'confondues' : 'juste';
    },

    /* ---------- Réponses ---------- */

    solution: function (q) {
      const f = exo.lire(q);
      return [MEP.symetriques5.solution(f.points), { d1: 'S' + f.b, d2: 'S’' + f.b + '’' }, { zones: 'z5' }, { mesure: f.mesure + '°' }, { propriete: 'mesure' }][q.numero - 1];
    },
    verifier: function (q, r) {
      const f = exo.lire(q);
      if (q.numero === 1) return MEP.symetriques5.verifier(f.points, r);
      if (q.numero === 2) return exo.comparer(q, r);
      if (q.numero === 3) return !r.zones ? 'vide' : r.zones === 'z5' ? 'juste' : 'angle';
      if (q.numero === 4) return MEP.angles5.verifierDegres(r.mesure, f.mesure);
      return !r.propriete ? 'vide' : r.propriete === 'mesure' ? 'juste' : 'propriete';
    },
    exemples: function (q) {
      const f = exo.lire(q), b = f.b;
      if (q.numero === 1) return [];
      if (q.numero === 2) return [[{ d1: 'S' + b, d2: '' }, 'incomplet'], [{ d1: 'S', d2: 'S’' + b + '’' }, 'nom'], [{ d1: 'SS', d2: 'S’' + b + '’' }, 'nom'], [{ d1: 'S' + f.a, d2: 'S’' + f.a + '’' }, 'confondues'], [{ d1: 'S' + b, d2: b + 'S' }, 'confondues'], [{ d1: 'S' + f.a, d2: 'S' + b }, 'secantes']];
      if (q.numero === 3) return ['z2', 'z3', 'z4', 'z6', 'z7', 'z8'].map(function (z) { return [{ zones: z }, 'angle']; });
      if (q.numero === 4) return MEP.symetriques5.exemplesMesure(f.mesure);
      return ['nom', 'droits', 'complementaires', 'supplementaires'].map(function (p) { return [{ propriete: p }, 'propriete']; });
    },
    autresJustes: function (q) {
      const f = exo.lire(q), a = f.a, b = f.b;
      return q.numero === 2 ? [{ d1: b + '’S’', d2: b + 'S' }, { d1: a + b, d2: a + '’' + b + '’' }, { d1: 'S' + b + '’', d2: 'S’' + b }] : [];
    },
    explication: function (q) {
      const n = exo.noms(q), f = exo.lire(q);
      return MEP.angles5.chapeaux(['O est le milieu de chaque segment qui joint un point à son symétrique.', 'La droite (S’' + f.b + '’) est la symétrique de la droite (S' + f.b + '), qui ne passe pas par O : ces deux droites sont parallèles. (' + f.a + f.b + ') et (' + f.a + '’' + f.b + '’) conviennent aussi.',
        'Dans un demi-tour autour de O, ' + f.a + ' arrive en ' + f.a + '’, S en S’ et ' + f.b + ' en ' + f.b + '’ : l’angle symétrique de ' + n[0] + ' est ' + n[1] + '.', 'La symétrie centrale conserve la mesure des angles : ' + n[1] + ' = ' + n[0] + ' = ' + f.mesure + '°.',
        'Si deux droites parallèles sont coupées par une sécante, alors elles forment des angles alternes-internes de même mesure.'][q.numero - 1], n);
    },
    consigne: function (q, champ) {
      const h = MEP.html, n = exo.noms(q), f = exo.lire(q), p = function (t) { return h('p', {}, MEP.angles5.chapeaux(t, n)); };
      if (q.numero === 1) return p('Place les points ' + f.a + '’, ' + f.b + '’ et S’, symétriques de ' + f.a + ', ' + f.b + ' et S par rapport au point O.');
      if (q.numero === 2) return [p('La symétrie centrale transforme une droite qui ne passe pas par le centre en une droite qui lui est parallèle. Nomme deux droites parallèles de la figure :'), h('p', {}, [h('span', { style: 'display:inline-block;white-space:nowrap;margin-bottom:4px' }, ['(', champ('d1'), ') //']), ' ', h('span', { style: 'display:inline-block;white-space:nowrap' }, ['(', champ('d2'), ')'])])];
      if (q.numero === 3) return p('Touche l’angle symétrique de l’angle ' + n[0] + ' par rapport à O. L’angle ' + n[0] + ' est colorié.');
      if (q.numero === 4) return [p('La symétrie centrale conserve la mesure des angles. Les angles ' + n[0] + ' et ' + n[1] + ' sont symétriques par rapport à O.'), p(['Si ' + n[0] + ' = ' + f.mesure + '°, alors ' + n[1] + ' = ', champ('mesure')]), h('p', { style: 'font-size:.9em' }, 'N’oublie pas l’unité.')];
      return [p('Les angles ' + n[0] + ' et ' + n[1] + ' sont dits « alternes-internes ». Complète la propriété :'), p('Si deux droites parallèles sont coupées par une sécante, alors elles forment des angles alternes-internes…'), champ('propriete')];
    },
    figureSecante: function (q) { // (S b) et (S’ b’) coupées par (SS’) : les huit angles
      const S = MEP.symetriques5, A = MEP.angles5, t = exo.tous(q), f = exo.lire(q), e = function (n) { return S.ecran(t[n]); }, P = e('S'), Q = e('S’');
      const c = { b: A.cap(P, e(f.b)), o: A.cap(P, Q) }, r = function (x) { return x + 180; };
      return { P: P, Q: Q, angles: { z1: [P, c.o, c.b], z2: [P, c.b, r(c.o)], z3: [P, r(c.o), r(c.b)], z4: [P, r(c.b), c.o], z5: [Q, r(c.o), r(c.b)], z6: [Q, r(c.b), c.o], z7: [Q, c.o, c.b], z8: [Q, c.b, r(c.o)] } };
    },
    droites: function (q) { const t = exo.tous(q), f = exo.lire(q); return [[t[f.b], t.S], [t[f.b + '’'], t['S’']], [t[f.a], t[f.a + '’'], '#a81414']]; },
    saisie: function (q) {
      const S = MEP.symetriques5, f = exo.lire(q);
      if (q.numero === 1) return S.saisiePlacer(f.points, f.traits);
      if (q.numero === 2) return { type: 'champs', touches: [f.a, f.b, 'S', '’'], champs: { d1: { max: 4, etiquette: 'Première droite' }, d2: { max: 4, etiquette: 'Seconde droite' } } };
      if (q.numero === 4) return S.saisieMesure();
      if (q.numero === 5) return { type: 'choix', groupes: { propriete: { choix: q.ordre.map(function (i) { return S.PROPOSITIONS[i]; }), etiquette: 'Fin de la propriété' } } };
      const g = exo.figureSecante(q), A = MEP.angles5, R = 58, noms = { z2: f.b + 'S' + f.a + '’', z5: f.a + '’S’' + f.b + '’', z6: f.b + '’S’' + f.a };
      // Un angle dont un côté ne porte aucun point n'a pas de nom.
      const dire = function (z) { const a = g.angles[z]; return noms[z] ? 'angle ' + noms[z] : 'angle ' + (Math.abs(((a[2] - a[1] + 540) % 360 + 360) % 360 - 180) < 90 ? 'aigu' : 'obtus') + ' sans nom, de sommet ' + (Number(z[1]) < 5 ? 'S' : 'S’'); };
      return { type: 'zones',
        zones: Object.keys(g.angles).filter(function (z) { return z !== 'z1'; }).map(function (z) { const a = g.angles[z]; return { id: z, forme: ['angle', A.polaire(a[0], R, a[1]), a[0], A.polaire(a[0], R, a[2])], etiquette: dire(z), rayon: R }; }),
        fond: function (s) { S.grille(s); A.angle(s, g.angles.z1[0], g.angles.z1[1], g.angles.z1[2], { r: R }); },
        dessus: function (s) { exo.dessiner(s, q); } };
    },
    dessiner: function (svg, q) {
      const S = MEP.symetriques5, A = MEP.angles5, d = exo.droites(q), p = Object.assign({ O: [0, 0] }, exo.tous(q)), g = exo.figureSecante(q).angles;
      const mesures = q.numero < 4 ? [] : [g.z1, g.z5].map(function (a) { return A.polaire(a[0], 68, a[1] + (((a[2] - a[1] + 540) % 360 + 360) % 360 - 180) / 2); });
      S.dessiner(svg, d, p); S.nommer(svg, d, p, mesures);
    },
    figure: function (q, zone, champ) {
      if (q.numero === 1) { zone.append(champ('quadrillage')); return; }
      if (q.numero === 3) { zone.append(champ('zones')); return; }
      const A = MEP.angles5, f = exo.lire(q), g = exo.figureSecante(q).angles, svg = A.feuille(zone, 720, 420, 'Points ' + Object.keys(exo.tous(q)).join(', ') + ' et droites symétriques par rapport à O');
      MEP.symetriques5.grille(svg);
      if (q.numero > 2) { A.angle(svg, g.z1[0], g.z1[1], g.z1[2], { r: 50, texte: f.mesure + '°' }); A.angle(svg, g.z5[0], g.z5[1], g.z5[2], { r: 50, texte: q.numero === 4 ? '?' : f.mesure + '°', couleur: A.TEINTES[1] }); }
      exo.dessiner(svg, q);
    },
    aide: function (zone, c) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); }, n = c && c.question ? c.question.numero : 1;
      if (n === 1) MEP.symetriques5.aidePlacer(zone);
      else if (n === 2) { p('Choisis une droite qui ne passe pas par O, puis cherche les symétriques de deux de ses points.'); p('Exemple : le symétrique de la droite (RT) par rapport à O est la droite (R’T’).'); }
      else if (n === 3) MEP.symetriques5.demiTour(zone);
      else if (n === 4) p('Un angle et son symétrique se superposent après un demi-tour. Que peut-on dire de leurs mesures ?');
      else p('Ces deux angles alternes-internes sont symétriques par rapport à O. Compare les deux mesures écrites sur la figure.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
