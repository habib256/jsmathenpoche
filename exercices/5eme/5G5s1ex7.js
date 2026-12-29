/*
 * 5G5s1ex7.js — « De la symétrie centrale aux angles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Deux points placés par rapport à O, en carreaux (y vers le bas), et la mesure de l'angle, arrondie au degré.
  const FIGURES = [[['M', -5, 0], ['N', -3, 3], 45], [['A', -3, -6], ['B', -6, 0], 63], [['C', -4, 4], ['D', 5, 0], 135], [['E', 2, 4], ['F', 2, 2], 18]];
  const VOISINS = { AOM: 1, MOT: 1, BOT: 1 };

  const exo = {
    id: '5G5s1ex7',
    titre: 'De la symétrie centrale aux angles',
    questions: 5,
    essais: 2,
    modules: ['figures', 'quadrillage', 'zones', 'choix', 'exercices/communs/5G5angles', 'exercices/communs/5G5symetriques'],
    remarques: { vide: 'Il faut répondre avant de valider !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Écris un nombre entier, puis l’unité.', choisir: 'Il faut aussi toucher un angle !' },
    messages: { un: 'Un point est mal placé !', mal: 'Tes points sont mal placés !', angle: 'Ce n’est pas le bon angle !', unite: 'Tu oublies l’unité !', fauxUnite: 'La mesure est fausse, et tu oublies l’unité !', mesure: 'L’angle est le bon, mais la mesure est fausse !', deux: 'L’angle et la mesure sont faux !', propriete: 'Regarde bien les mesures des deux angles !', faux: 'Faux !' },
    // Les quatre premières questions portent sur la même figure.
    preparer: function (alea) { return { figure: alea.entier(0, 3), ordre: alea.melange([0, 1, 2, 3, 4]), angle: alea.entier(30, 79), tourne: alea.entier(-20, 20) }; },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    lire: function (q) { const f = FIGURES[q.figure], p = {}; p[f[0][0]] = f[0].slice(1); p[f[1][0]] = f[1].slice(1); return { points: p, a: f[0][0], b: f[1][0], mesure: f[2], traits: [['O', f[0][0]], ['O', f[1][0]]] }; },
    noms: function (q) { const f = exo.lire(q); return ['O'].map(function (o) { return [f.a + o + f.b, f.a + '’' + o + f.b + '’']; })[0]; },

    solution: function (q) {
      const S = MEP.symetriques5;
      return q.numero === 1 ? S.solution(exo.lire(q).points) : q.numero === 2 ? { zones: 'z3' } : q.numero === 3 ? { mesure: exo.lire(q).mesure + '°' } : q.numero === 4 ? { propriete: 'mesure' } : { zones: 'MOT', mesure: q.angle + '°' };
    },
    verifier: function (q, r) {
      const A = MEP.angles5;
      if (q.numero === 1) return MEP.symetriques5.verifier(exo.lire(q).points, r);
      if (q.numero === 2) return !r.zones ? 'vide' : r.zones === 'z3' ? 'juste' : 'angle';
      if (q.numero === 3) return A.verifierDegres(r.mesure, exo.lire(q).mesure);
      if (q.numero === 4) return !r.propriete ? 'vide' : r.propriete === 'mesure' ? 'juste' : 'propriete';
      const m = A.verifierDegres(r.mesure, q.angle), bon = r.zones === 'MOT';
      if (m === 'vide') return r.zones ? 'incomplet' : 'vide';
      if (!r.zones) return 'choisir';
      if (m === 'ecriture') return m;
      if (m === 'juste') return bon ? 'juste' : 'angle';
      return m === 'unite' ? (bon ? 'unite' : 'angle') : bon ? (m === 'fauxUnite' ? m : 'mesure') : 'deux';
    },
    exemples: function (q) {
      const m = q.angle + '°';
      if (q.numero === 1) return [];
      if (q.numero === 2) return [[{ zones: 'z2' }, 'angle'], [{ zones: 'z4' }, 'angle'], [{ zones: '' }, 'vide']];
      if (q.numero === 3) return MEP.symetriques5.exemplesMesure(exo.lire(q).mesure).map(function (e) { return e; });
      if (q.numero === 4) return ['nom', 'droits', 'complementaires', 'supplementaires'].map(function (p) { return [{ propriete: p }, 'propriete']; });
      return Object.keys(VOISINS).filter(function (z) { return z !== 'MOT'; }).map(function (z) { return [{ zones: z, mesure: m }, 'angle']; }).concat([[{ zones: 'MOT', mesure: q.angle + 1 + '°' }, 'mesure'], [{ zones: 'MOT', mesure: String(q.angle) }, 'unite'], [{ zones: 'MOT', mesure: String(q.angle + 1) }, 'fauxUnite'],
        [{ zones: 'AOM', mesure: 180 - q.angle + '°' }, 'deux'], [{ zones: '', mesure: m }, 'choisir'], [{ zones: 'MOT', mesure: '' }, 'incomplet']]);
    },
    explication: function (q) {
      const n = exo.noms(q), f = exo.lire(q);
      return MEP.angles5.chapeaux(['O est le milieu de [' + f.a + f.a + '’] et de [' + f.b + f.b + '’].', 'Dans un demi-tour autour de O, ' + f.a + ' arrive en ' + f.a + '’ et ' + f.b + ' arrive en ' + f.b + '’ : l’angle symétrique de ' + n[0] + ' est ' + n[1] + '.',
        'La symétrie centrale conserve la mesure des angles : ' + n[1] + ' = ' + n[0] + ' = ' + f.mesure + '°.', 'Si deux angles sont opposés par le sommet, alors ils sont de même mesure.',
        'Les côtés de l’angle MOT prolongent ceux de l’angle AOB : ces angles sont opposés par le sommet, donc MOT = AOB = ' + q.angle + '°.'][q.numero - 1], n.concat('MOT', 'AOB'));
    },
    consigne: function (q, champ) {
      const h = MEP.html, n = exo.noms(q), f = exo.lire(q), p = function (t) { return h('p', {}, MEP.angles5.chapeaux(t, n.concat('AOB'))); };
      if (q.numero === 1) return p('Place les points ' + f.a + '’, symétrique de ' + f.a + ', et ' + f.b + '’, symétrique de ' + f.b + ' par rapport au point O.');
      if (q.numero === 2) return p('Touche l’angle symétrique de l’angle ' + n[0] + ' par rapport à O.');
      if (q.numero === 3) return [p('La symétrie centrale conserve la mesure des angles. Les angles ' + n[0] + ' et ' + n[1] + ' sont symétriques par rapport à O.'), p(['Si ' + n[0] + ' = ' + f.mesure + '°, alors ' + n[1] + ' = ', champ('mesure')]), h('p', { style: 'font-size:.9em' }, 'N’oublie pas l’unité.')];
      if (q.numero === 4) return [p('Les angles ' + n[0] + ' et ' + n[1] + ' sont dits « opposés par le sommet ». Complète la propriété :'), p('Si deux angles sont opposés par le sommet, alors ils sont…'), champ('propriete')];
      return [p('AOB = ' + q.angle + '°. Touche l’angle opposé par le sommet à l’angle AOB, puis donne sa mesure.'), p(['Mesure : ', champ('mesure')]), h('p', { style: 'font-size:.9em' }, 'N’oublie pas l’unité.')];
    },
    saisie: function (q) {
      const S = MEP.symetriques5, f = exo.lire(q);
      if (q.numero === 1) return S.saisiePlacer(f.points, f.traits);
      if (q.numero === 3) return S.saisieMesure();
      if (q.numero === 4) return { type: 'choix', groupes: { propriete: { choix: q.ordre.map(function (i) { return S.PROPOSITIONS[i]; }), etiquette: 'Fin de la propriété' } } };
      const z = Object.assign({ type: 'zones' }, q.numero === 2 ? exo.zones2(q) : exo.zones5(q));
      return q.numero === 2 ? z : [z, S.saisieMesure()];
    },
    tour: function (q) { // droites et points de la figure sur quadrillage
      const f = exo.lire(q), a = f.points[f.a], b = f.points[f.b], P = { O: [0, 0] }, n = function (p) { return [-p[0], -p[1]]; };
      P[f.a] = a; P[f.b] = b; P[f.a + '’'] = n(a); P[f.b + '’'] = n(b);
      return { points: P, droites: [[a, n(a)], [b, n(b)]] };
    },
    zones2: function (q) {
      const S = MEP.symetriques5, A = MEP.angles5, f = exo.lire(q), t = exo.tour(q), O = S.ecran([0, 0]), v = function (n, r) { return A.polaire(O, r, A.cap(O, S.ecran(t.points[n]))); }, a = f.a, b = f.b;
      const zone = function (id, x, y, r) { return { id: id, forme: ['angle', v(x, r), O, v(y, r)], etiquette: 'angle ' + x + 'O' + y, rayon: r }; };
      return { zones: [zone('z2', a, b + '’', 80), zone('z3', a + '’', b + '’', 80), zone('z4', a + '’', b, 80)], fond: function (g) { S.grille(g); A.angle(g, O, A.cap(O, v(a, 9)), A.cap(O, v(b, 9)), { r: 80 }); }, dessus: function (g) { S.dessiner(g, t.droites, t.points); S.nommer(g, t.droites, t.points); } };
    },
    zones5: function (q) { // droites (AT) et (BM), sans quadrillage
      const A = MEP.angles5, O = [360, 210], d = { A: q.tourne, B: q.tourne - q.angle, T: q.tourne + 180, M: q.tourne + 180 - q.angle }, v = function (n, r) { return A.polaire(O, r, d[n]); };
      return { zones: ['AOM', 'MOT', 'BOT'].map(function (n) { return { id: n, forme: ['angle', v(n[0], 74), O, v(n[2], 74)], etiquette: 'angle ' + n, rayon: 74 }; }),
        fond: function (g) { A.angle(g, O, d.A, d.B, { r: 74, texte: q.angle + '°' }); },
        dessus: function (g) { A.droite(g, O, d.A, 200, 200); A.droite(g, O, d.B, 200, 200); ['A', 'B', 'M', 'T'].forEach(function (n) { const p = v(n, 165), l = A.polaire(p, 24, d[n] + 90); MEP.croix(p[0], p[1], g); A.texte(g, l, n, 21); }); A.texte(g, A.polaire(O, 92, d.B + 90 + q.angle / 2 + 0), '', 1); const m = A.polaire(O, 26, q.tourne - q.angle / 2 + 90); A.texte(g, m, 'O', 20); } };
    },
    figure: function (q, zone, champ) {
      const S = MEP.symetriques5;
      if (q.numero === 1) { zone.append(champ('quadrillage')); return; }
      if (q.numero === 2 || q.numero === 5) { zone.append(champ('zones')); return; }
      const A = MEP.angles5, f = exo.lire(q), t = exo.tour(q), O = S.ecran([0, 0]), c = function (n) { return A.cap(O, S.ecran(t.points[n])); }, svg = A.feuille(zone, 720, 420, 'Angles ' + exo.noms(q).join(' et ') + ', symétriques par rapport à O');
      S.grille(svg);
      A.angle(svg, O, c(f.a), c(f.b), { r: 60, texte: f.mesure + '°' }); A.angle(svg, O, c(f.a + '’'), c(f.b + '’'), { r: 60, texte: q.numero === 3 ? '?' : f.mesure + '°', couleur: A.TEINTES[1] });
      S.dessiner(svg, t.droites, t.points); S.nommer(svg, t.droites, t.points);
    },
    aide: function (zone, c) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); }, n = c && c.question ? c.question.numero : 1;
      if (n === 1) MEP.symetriques5.aidePlacer(zone);
      else if (n === 2) MEP.symetriques5.demiTour(zone);
      else if (n === 3) p('Un angle et son symétrique se superposent après un demi-tour. Que peut-on dire de leurs mesures ?');
      else if (n === 4) p('Deux angles opposés par le sommet sont symétriques par rapport à ce sommet. Compare les deux mesures écrites sur la figure.');
      else p('Deux angles opposés par le sommet ont le même sommet, et les côtés de l’un prolongent les côtés de l’autre. Leurs mesures sont liées par la propriété de la question 4.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
