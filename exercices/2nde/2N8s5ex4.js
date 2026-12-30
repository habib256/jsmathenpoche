/*
 * 2N8s5ex4.js — « Un problème concret »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.extremums2N8s5; };
  // Carré AMEP de côté x et rectangle EGCF : f(x) = x² + (AB − x)(AD − x) = 2x² − Sx + AB·AD, avec S = AB + AD.
  // Les abscisses sont des entiers k comptés en demi-unités ; double(q, k) = 2·f(k/2) est entier, car S est pair.
  const double = function (q, k) { return k * k - q.S * k + 2 * q.AB * q.AD; };
  const image = function (q, k) { return E().demi(double(q, k)); };
  const minimum = function (q) { return image(q, q.S / 2); };
  const F = function (t) { return MEP.html('span', { style: 'white-space:nowrap' }, [MEP.formule(t)]); };
  const developpee = function (q) { return F('f(x) = 2x²−' + q.S + 'x+' + q.AB * q.AD); };
  const canonique = function (q) { return F('f(x) = 2(x−' + E().demi(q.S / 2) + ')²+' + minimum(q)); };
  const buts = function (q) { const b = {}; q.x.forEach(function (k, i) { b['P' + (i + 1)] = [k / 2, double(q, k) / 2]; }); return b; };
  // Axe des ordonnées selon AB + AD : écart permis, pas du point, graduation écrite, petite graduation
  const axe = function (q) { return { 14: [.5, .5, 10, 2], 18: [1, .5, 10, 2], 22: [1, 1, 20, 5], 26: [2, 1, 20, 5], 30: [2, 1, 50, 10], 34: [3, 1, 50, 10], 38: [3, 2, 50, 10], 42: [4, 2, 50, 10], 46: [5, 2, 100, 20], 50: [6, 2, 100, 20], 54: [7, 2, 100, 20] }[q.S]; };
  const repere = function (q) { const a = axe(q), p = q.AB > 12 ? 5 : 1; return { norme: false, x: { min: 0, max: q.AB, pas: p, petit: p > 1 ? 1 : .5, nom: 'x' }, y: { min: 0, max: (Math.floor(q.AB * q.AD / a[2]) + 1) * a[2], pas: a[2], petit: a[3], nom: 'f(x)' } }; };
  const courbe = function (q) { return ['courbe', function (x) { return 2 * x * x - q.S * x + q.AB * q.AD; }, 'C_f', { de: 0, a: q.AB }]; };
  const dessin = function (q, zone) { // [AB] vertical, comme dans l'original
    const e = Math.min(300 / q.AB, 560 / q.AD), b = 380, g = 80, h = b - q.AB * e, d = g + q.AD * e, x = q.AB * e * .4;
    MEP.creerFigure(zone, { titre: 'Rectangle ABCD, carré AMEP et rectangle EGCF', mobiles: [], objets: {
      A: ['point', g, b, { lettre: [-16, 14] }], B: ['point', g, h, { lettre: [-16, -8] }], C: ['point', d, h, { lettre: [16, -8] }], D: ['point', d, b, { lettre: [16, 14] }],
      M: ['point', g, b - x, { lettre: [-18, 4] }], P: ['point', g + x, b, { lettre: [0, 24] }], E: ['point', g + x, b - x, { lettre: [14, 18] }], G: ['point', g + x, h, { lettre: [0, -14] }], F: ['point', d, b - x, { lettre: [18, 4] }],
      r: ['polygone', 'A', 'B', 'C', 'D', { style: 'vide' }], c: ['polygone', 'A', 'M', 'E', 'P', { style: '1' }], t: ['polygone', 'E', 'G', 'C', 'F', { style: '2' }]
    } });
  };

  const exo = {
    id: '2N8s5ex4',
    styles: ['exercices/2nde/2Gphrases'],
    titre: 'Un problème concret',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'fonctions-et-donnees', 'nombres-reels', 'champs', 'choix', 'tableaux', 'figure-dynamique', 'repere', 'exercices/communs/2N8s4courbes', 'exercices/communs/2N8s5extremums'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Toutes les cases doivent être complétées !', points: 'Tous les points doivent être placés !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !' },
    messages: {
      faux: 'Faux ! Réessaye !',
      premiere: 'Seule la première réponse est inexacte !', deuxieme: 'Seule la deuxième réponse est inexacte !', deux: 'Les deux réponses sont fausses !',
      nombre: function (q, r) { const n = exo.fautes(q, r).length; return n > 1 ? 'Faux ! Il y a ' + n + ' mauvaises réponses !' : 'Faux ! Il y a une mauvaise réponse !'; },
      preuve: function (q, r) {
        const f = exo.fautes(q, r), s = f.filter(function (n) { return /^s/.test(n); }).length, n = f.length - s;
        return !n ? 'Il y a seulement des erreurs de signes !' : (n > 1 ? 'Il y a ' + n + ' nombres faux !' : 'Il y a un nombre faux !') + (s ? ' Les signes ne sont pas tous corrects.' : ' Les signes sont corrects.');
      }
    },
    preparer: function (alea) { // un seul problème pour les cinq questions
      const S = 10 + 4 * alea.entier(1, 11);
      const AB = S >= 30 ? (S - 4) / 2 - alea.entier(0, 1) : S <= 14 ? S / 2 - 1 : S <= 22 ? S / 2 - 1 - alea.entier(0, 1) : 11 - alea.entier(0, 1);
      const l = [];
      for (let k = 1; k <= 2 * AB; k++) if (k !== S / 2) l.push(k); // en demi-unités, jamais le minimum
      return { S: S, AB: AB, AD: S - AB, x: alea.melange(l).slice(0, 5) };
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },
    verifier: function (q, r) {
      if (q.numero === 1) return MEP.comparerExpressions(r, exo.solution(q), { forme: 'libre' }).code;
      if (q.numero === 3) { const c = MEP.fautesPoints(r, buts(q), { tolerance: [0, axe(q)[0]] }); return c === 'juste' ? c : c === 'vide' || c === 'incomplet' ? 'points' : 'nombre'; }
      const s = exo.solution(q), n = Object.keys(s);
      if (n.every(function (c) { return !r[c]; })) return 'vide';
      if (n.some(function (c) { return !r[c]; })) return 'incomplet';
      if (n.some(function (c) { return !/^s/.test(c) && !MEP.nombreDonne(r[c]); })) return 'ecriture';
      const f = exo.fautes(q, r);
      return !f.length ? 'juste' : q.numero === 2 ? 'nombre' : q.numero === 5 ? 'preuve' : f.length > 1 ? 'deux' : f[0] === 'x' ? 'premiere' : 'deuxieme';
    },
    fautes: function (q, r) {
      if (q.numero === 1) return ['reponse'];
      if (q.numero === 3) return MEP.pointsFaux(r, buts(q), { tolerance: [0, axe(q)[0]] });
      const s = exo.solution(q);
      return Object.keys(s).filter(function (n) { if (/^s/.test(n)) return r[n] !== s[n]; const v = MEP.nombreDonne(r[n] || ''); return !v || !v.egale(MEP.nombreDonne(s[n])); });
    },
    solution: function (q) {
      const s = {}, m = E().demi(q.S / 2), y = minimum(q);
      if (q.numero === 1) return '2x²−' + q.S + 'x+' + q.AB * q.AD;
      if (q.numero === 2) { q.x.forEach(function (k, i) { s['y' + i] = image(q, k); }); return s; }
      if (q.numero === 3) { q.x.forEach(function (k, i) { const p = axe(q)[1]; s['P' + (i + 1)] = MEP.pointRepere([k / 2, Math.round(double(q, k) / 2 / p) * p]); }); return s; }
      if (q.numero === 4) return { x: m, y: y };
      return { s1: '≥', n1: '0', s2: '≥', n2: '0', s3: '≥', n3: y, n4: m, n5: m, n6: y };
    },
    autresJustes: function (q) {
      if (q.numero === 1) return ['x²+(' + q.AB + '−x)(' + q.AD + '−x)', '2x²−' + q.AB + 'x−' + q.AD + 'x+' + q.AB * q.AD];
      return [];
    },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); };
      if (q.numero === 1) return [['x²+(' + q.AB + '−x)×' + q.AD, 'faux'], ['2x²+' + q.S + 'x+' + q.AB * q.AD, 'faux'], ['x²+(' + q.AB + '−x', 'parenthese'], ['2x²−', 'ecriture']];
      if (q.numero === 2) return [[a({ y0: '7777' }), 'nombre'], [a({ y0: '7777', y3: '7777' }), 'nombre'], [a({ y2: '' }), 'incomplet'], [a({ y4: '−' }), 'ecriture']];
      if (q.numero === 3) return [];
      if (q.numero === 4) return [[a({ x: '777' }), 'premiere'], [a({ y: '7777' }), 'deuxieme'], [{ x: s.y, y: s.x }, 'deux'], [a({ y: '' }), 'incomplet'], [a({ x: '−' }), 'ecriture']];
      return [[a({ s1: '≤' }), 'preuve'], [a({ s2: '>', n4: s.n3 }), 'preuve'], [a({ n1: '1' }), 'preuve'], [a({ n1: '1', n2: '1' }), 'preuve'], [a({ s3: '' }), 'incomplet'], [a({ n6: '−' }), 'ecriture']];
    },
    consigne: function (q, champ) {
      const br = function () { return MEP.html('br'); }, m = E().demi(q.S / 2), ligne = function (l) { return MEP.html('p', { style: 'margin:6px 0' }, l); };
      if (q.numero === 1) return ['Exprime f(x) en fonction de x.', br(), 'f(x) = ', champ('reponse')];
      if (q.numero === 2) return ['Complète le tableau de valeurs, avec : ', developpee(q), '.'];
      if (q.numero === 3) return ['Place dans le repère les points correspondant aux valeurs données dans le tableau : touche une colonne, puis place son point.'];
      if (q.numero === 4) return ['Déplace le point sur la courbe pour lire graphiquement le minimum de la fonction. Le minimum semble atteint pour x = ', champ('x'), '.', br(), 'Calcule alors la valeur exacte de ce minimum, avec ', developpee(q), '. On obtient ', champ('y'), '.'];
      return ['Démontrons que ce minimum existe. On donne l’expression la plus pratique : ', canonique(q), '.', br(), 'Les carrés des nombres réels sont tous positifs ou nuls. Complète :',
        ligne([F('(x−' + m + ')²'), ' ', champ('s1'), ' ', champ('n1')]), ligne([F('2(x−' + m + ')²'), ' ', champ('s2'), ' ', champ('n2')]), ligne([F('2(x−' + m + ')²+' + minimum(q)), ' ', champ('s3'), ' ', champ('n3')]),
        'Pour la dernière ligne, on a une égalité lorsque x = ', champ('n4'), '. Donc la fonction f admet un minimum pour x = ', champ('n5'), ' et ce minimum vaut ', champ('n6'), '.'];
    },
    saisie: function (q) {
      if (q.numero === 1) return { type: 'expressions', lettres: ['x'], max: 24 };
      if (q.numero === 3) {
        const a = axe(q), b = buts(q), c = {};
        Object.keys(b).forEach(function (n, i) { c[n] = [E().demi(q.x[i]), image(q, q.x[i])]; });
        return { type: 'repere:points', points: Object.keys(b), sansNoms: true, colonnes: c, entetes: ['x', 'f(x)'], finesse: [.5, a[1]], loupe: true, repere: repere(q), correction: [courbe(q)] };
      }
      const s = exo.solution(q), c = {}, noms = { x: 'Valeur de x', y: 'Minimum' };
      Object.keys(s).forEach(function (n) { c[n] = /^s/.test(n) ? { etiquette: 'Signe', invite: '?', choix: ['<', '>', '≤', '≥'].map(function (t) { return [t, t]; }) } : { max: 7, etiquette: noms[n] || (/^y/.test(n) ? 'Image de ' + E().demi(q.x[Number(n[1])]) : 'Nombre') }; });
      return { type: 'champs', touches: MEP.touchesReel(',−'), max: 7, champs: c };
    },
    figure: function (q, zone, champ) {
      if (q.numero === 3) return void zone.append(MEP.html('p', {}, ['On rappelle que ', developpee(q), ', somme des aires du carré AMEP et du rectangle EGCF.']), champ('repere'));
      zone.append(MEP.html('p', {}, 'ABCD est un rectangle tel que AB = ' + q.AB + ' cm et AD = ' + q.AD + ' cm. M étant un point quelconque du segment [AB], on construit le carré AMEP et le rectangle EGCF, P et G appartenant respectivement à [AD] et [BC], et F à [CD]. On pose AM = x. La fonction f représente la somme des aires, en cm², du carré et du rectangle en fonction de x.'));
      if (q.numero === 2) return void zone.append(MEP.tableauDonnees([['x'].concat(q.x.map(function (k) { return E().demi(k); })), ['f(x)'].concat(q.x.map(function (k, i) { return champ('y' + i); }))]));
      if (q.numero === 5) return;
      if (q.numero === 1) return void dessin(q, zone);
      const l = MEP.creerLecture(zone, { repere: Object.assign(repere(q), { objets: [courbe(q)] }), finesse: .5, depart: 0 }), x = q.S / 4, y = double(q, q.S / 2) / 2;
      MEP.courbes2N8s4.reduire(l.svg, 430);
      return { corriger: function () { l.corriger([['point', x, y], ['pointilles', x, y]]); }, bloquer: l.bloquer };
    },
    explication: function (q) {
      const m = E().demi(q.S / 2), k = q.x[0];
      if (q.numero === 1) return ['L’aire du carré AMEP est x². Le rectangle EGCF a pour côtés ' + q.AB + ' − x et ' + q.AD + ' − x. Donc ', F('f(x) = x²+(' + q.AB + '−x)(' + q.AD + '−x)'), ', soit ', developpee(q), '.'];
      if (q.numero === 2) return ['Par exemple : ', F('f(' + E().demi(k) + ') = 2×' + E().demi(k) + '²−' + q.S + '×' + E().demi(k) + '+' + q.AB * q.AD + ' = ' + image(q, k)), '.'];
      if (q.numero === 3) return 'Observe la courbe de f : elle passe par les cinq points.';
      if (q.numero === 4) return ['Le point le plus bas de la courbe a pour abscisse ' + m + '. ', F('f(' + m + ') = 2×' + m + '²−' + q.S + '×' + m + '+' + q.AB * q.AD + ' = ' + minimum(q)), '.'];
      return ['On multiplie par 2, puis on ajoute ' + minimum(q) + ' : le sens de l’inégalité ne change pas. Pour tout x, f(x) ≥ ' + minimum(q) + ', avec égalité lorsque x − ' + m + ' = 0.'];
    },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, ['Sur la figure, AM = AP = x. Cherche d’abord les longueurs EG et EF, puis ajoute l’aire du carré et celle du rectangle.']),
        MEP.html('p', {}, 'Pour calculer une image, remplace x par sa valeur partout. Pour placer un point, x se lit sur l’axe horizontal et f(x) sur l’axe vertical.'),
        MEP.html('p', {}, ['Exemple de démonstration avec ', F('g(x) = 3(x−1)²+5'), ' : ', F('(x−1)² ≥ 0'), ', donc ', F('3(x−1)² ≥ 0'), ', donc ', F('3(x−1)²+5 ≥ 5'), '. Il y a égalité quand x = 1 : le minimum de g est 5, il est atteint en 1.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
