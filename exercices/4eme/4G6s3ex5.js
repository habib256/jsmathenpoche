/*
 * 4G6s3ex5.js — « Triangles particuliers (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const ABSENT = { 3: 'Je ne vois pas le point O !', 4: 'Je ne vois pas la médiatrice !' };
  const PLACE = { 3: ['Le point O est mal placé', 'Le point O est bien placé, mais l'], 4: ['La médiatrice est mal tracée', 'La médiatrice est bien tracée, mais l'], 5: ['', 'L'] };
  const MEMES = ['les mêmes', 'le même', 'la même', 'identiques', 'superposés', 'superposées', 'pareils', 'pareilles'];
  const MOTS = {
    3: ['l’hypoténuse', 'l’hypotenuse', 'hypoténuse', 'hypotenuse', 'son hypoténuse', 'son hypotenuse', 'cette hypoténuse', 'l’hypothénuse', 'hypothénuse', '[AC]', '[CA]', 'AC', 'CA', 'du côté [AC]'],
    4: ['confondues', 'confondue', 'confondus', 'confondu', 'la même droite', 'une seule droite'].concat(MEMES), 5: ['confondus', 'confondu', 'confondues', 'confondue', 'le même point', 'un seul point', 'au même endroit'].concat(MEMES)
  };
  const PLUS = { 3: ['un côté'], 4: ['concourantes', 'concourante', 'sécantes', 'perpendiculaires à [AC]'], 5: ['alignés', 'aligné', 'alignées'] };

  const exo = {
    id: '4G6s3ex5',
    titre: 'Triangles particuliers (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire'],
    remarques: {
      vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', droite: 'La notation des droites est incorrecte !', point: 'Un point se note avec une seule lettre.',
      rien: function (q) { return ABSENT[q.numero].replace(' !', ' et tu n’as pas complété la phrase !'); }, absent: function (q) { return ABSENT[q.numero]; }, phrase: 'Il faut compléter la phrase !',
      trop: function (q) { return q.numero === 3 ? 'Tu ne dois placer qu’un seul milieu !' : 'Tu ne dois tracer qu’une seule médiatrice !'; },
      equilateral: 'Le triangle ABC n’est pas équilatéral ! Regarde les codages des côtés !', plus: 'C’est vrai, mais on peut dire plus !'
    },
    messages: {
      faux: 'Faux !', deux: function (q) { return PLACE[q.numero][0] + ' et la phrase est fausse !'; }, figure: function (q) { return PLACE[q.numero][0] + ' !'; }, mot: function (q) { return PLACE[q.numero][1] + 'a phrase est fausse !'; }
    },
    tirer: function (numero) { return { numero: numero }; },

    /* ---------- Figures ---------- */

    depart: function (q) {
      const k = MEP.tep4G6s3.CACHE;
      if (q.numero === 3) return { objets: { A: ['point', 150, 300], C: ['point', 570, 330], rond: ['diametre', 'A', 'C', k], B: ['sur', 'rond', 245], t: ['polygone', 'A', 'B', 'C'], droit: ['angle', 'A', 'B', 'C', { droit: true }] }, accepte: function (g) { return g.distance('A', 'B') > 60 && g.distance('B', 'C') > 60; } };
      if (q.numero === 4) return { objets: { B: ['point', 348, 58], A: ['point', 178, 326], rond: ['cercle', 'B', 'A', k], C: ['sur', 'rond', 50], t: ['polygone', 'A', 'B', 'C'], m1: ['codage', 'A', 'B', 2], m2: ['codage', 'B', 'C', 2], but: ['mediatrice', 'A', 'C', k] }, accepte: function (g) { return g.angle('A', 'B', 'C') > 20 && g.angle('A', 'B', 'C') < 150; } };
      const T = MEP.tep4G6s3, o = { A: ['point', 98, 332], B: ['point', 371, 68], C: ['point', 436, 286], t: ['polygone', 'A', 'B', 'C'] }, aimants = [];
      [['O', 'circonscrit', [-22, -14]], ['I', 'inscrit', [22, -14]], ['G', 'gravite', [-22, 18]], ['H', 'orthocentre', [22, 18]]].forEach(function (p) { o[p[0]] = ['calcul', T.cible(p[1])[1], { lettre: p[2] }]; });
      [['A', 'B'], ['B', 'C'], ['C', 'A']].forEach(function (c, i) { // la place qui rend le triangle équilatéral, pour chaque sommet : le doigt s'y cale
        const s = 'ABC'.replace(c[0], '').replace(c[1], '');
        ['direct', 'indirect'].forEach(function (sens, j) { const n = 'e' + i + j; o[n] = ['image', c[1], 'rotation', c[0], 60, sens, k]; aimants.push(n); });
        const autres = [['A', 'B'], ['B', 'C'], ['C', 'A']].filter(function (d, j) { return j !== i; });
        o['m' + i] = ['codage', c[0], c[1], 1, { si: function (g) { return autres.some(function (d) { return g.egal(c.join(''), d.join('')); }); } }];
      });
      return { objets: o, mobiles: ['A', 'B', 'C'], aimants: aimants, accepte: T.accepte, conseil: 'Tire les sommets A, B et C.', titre: 'Triangle ABC et ses quatre points remarquables O, I, H et G' };
    },
    condition: function (q) {
      return function (g) {
        if (q.numero === 3) return !g.existe('O') ? 'absent' : g.eleve.length > 1 ? 'trop' : g.estMilieu('O', 'A', 'C');
        const l = g.eleve.filter(function (n) { return !g.point(n); });
        return !l.length ? 'absent' : l.length > 1 ? 'trop' : g.memeDroite(l[0], 'but');
      };
    },

    /* ---------- Réponses ---------- */

    verifier: function (q, r) {
      if (q.numero === 1) {
        if (!r.a && !r.b) return 'vide';
        if (!r.a || !r.b) return 'incomplet';
        const a = MEP.comparerNoms(r.a, '(AB)', 'droite').code, b = MEP.comparerNoms(r.b, '(BC)', 'droite').code;
        return a === 'juste' && b === 'juste' ? 'juste' : [a, b].some(function (c) { return c !== 'juste' && c !== 'faux'; }) ? 'droite' : 'faux';
      }
      if (q.numero === 2) return !r.p ? 'vide' : r.p.length > 1 ? 'point' : r.p === 'B' ? 'juste' : 'faux';
      const mot = !r.mot ? 'vide' : MEP.comparerMot(r.mot, MOTS[q.numero]) !== 'faux' ? 'juste' : MEP.comparerMot(r.mot, PLUS[q.numero]) !== 'faux' ? 'plus' : 'faux';
      if (q.numero === 5) {
        const g = MEP.figureDe(exo.depart(q), r.figure || '');
        if (!g.egal('AB', 'BC') || !g.egal('AB', 'AC') || !g.egal('BC', 'AC')) return 'equilateral';
        return mot === 'vide' ? 'phrase' : mot === 'plus' ? 'plus' : mot === 'juste' ? 'juste' : 'mot';
      }
      const f = MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)), rien = f === 'vide' || f === 'absent';
      if (rien) return mot === 'vide' ? 'rien' : 'absent';
      if (f === 'trop') return 'trop';
      if (mot === 'vide') return 'phrase';
      if (mot === 'plus') return f === 'juste' ? 'plus' : 'figure';
      return f === 'juste' ? mot === 'juste' ? 'juste' : 'mot' : mot === 'juste' ? 'figure' : 'deux';
    },
    fautes: function (q, r) {
      if (q.numero === 1) return ['a', 'b'].filter(function (n) { return MEP.comparerNoms(r[n] || '', n === 'a' ? '(AB)' : '(BC)', 'droite').code !== 'juste'; });
      if (q.numero === 2) return r.p === 'B' ? [] : ['p'];
      const c = exo.verifier(q, r);
      return c === 'deux' ? ['figure', 'mot'] : c === 'figure' ? ['figure'] : c === 'mot' ? ['mot'] : [];
    },
    solution: function (q) {
      const d = q.numero > 2 ? exo.depart(q) : null;
      return [{ a: '(AB)', b: '(BC)' }, { p: 'B' }, { figure: d && q.numero === 3 ? MEP.ecrireConstruction({ O: ['milieu', 'A', 'C'] }) : '', mot: 'l’hypoténuse' }, { figure: d && q.numero === 4 ? MEP.ecrireConstruction({ d1: ['mediatrice', 'A', 'C'] }) : '', mot: 'confondues' },
        { figure: q.numero === 5 ? MEP.ecrireFigure(d, { A: exo.sommet() }) : '', mot: 'confondus' }][q.numero - 1];
    },
    sommet: function () { const b = [371, 68], c = [436, 286], h = Math.sqrt(3) / 2; return [(b[0] + c[0]) / 2 - h * (c[1] - b[1]), (b[1] + c[1]) / 2 + h * (c[0] - b[0])]; }, // A tel que ABC soit équilatéral
    autresJustes: function (q) {
      const s = exo.solution(q), avec = function (m) { return Object.assign({}, s, { mot: m }); };
      return [[{ a: '(BA)', b: '(CB)' }], [], [avec('hypotenuse'), avec('[AC]'), avec('son hypoténuse')], [avec('les mêmes'), avec('confondue')], [avec('confondu'), avec('les mêmes'), avec('au même endroit')]][q.numero - 1];
    },
    exemples: function (q) {
      if (q.numero === 1) return [[{ a: '(AC)', b: '(BC)' }, 'faux'], [{ a: '(BC)', b: '(AB)' }, 'faux'], [{ a: 'AB', b: 'BC' }, 'droite'], [{ a: '[AB]', b: '(BC)' }, 'droite'], [{ a: '(AB)', b: '' }, 'incomplet']];
      return q.numero === 2 ? [[{ p: 'A' }, 'faux'], [{ p: 'AB' }, 'point']] : [];
    },
    explication: function (q) {
      return ['Le triangle est rectangle en B : (AB) est perpendiculaire à (BC). La droite qui passe par A et qui est perpendiculaire à (BC) est donc (AB). De même, la hauteur issue de C est (BC).',
        'Les hauteurs (AB) et (BC) se coupent en B : l’orthocentre d’un triangle rectangle est le sommet de l’angle droit.',
        'Le cercle circonscrit à un triangle rectangle a pour diamètre l’hypoténuse. Son centre O est donc le milieu de [AC].',
        'BA = BC : B est sur la médiatrice de [AC]. Cette médiatrice est aussi la hauteur, la médiane et la bissectrice issues de B : ces droites sont confondues.',
        'Dans un triangle équilatéral, les médiatrices, les hauteurs, les médianes et les bissectrices sont confondues : les quatre points aussi.'][q.numero - 1];
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (t) { return h('p', {}, t); };
      return [
        function () { return [p('ABC est un triangle rectangle en B. Complète :'), p(['La hauteur issue du sommet A est la droite ', champ('a'), '.']), p(['La hauteur issue du sommet C est la droite ', champ('b'), '.'])]; },
        function () { return [p('ABC est un triangle rectangle en B. Complète :'), p(['L’orthocentre du triangle ABC est le point ', champ('p'), '.'])]; },
        function () { return [p('ABC est un triangle rectangle en B. Construis le point O, centre du cercle circonscrit au triangle ABC, puis complète la phrase :'), p(['Le centre du cercle circonscrit à un triangle rectangle est le milieu de ', champ('mot'), '.'])]; },
        function () { return [p('ABC est un triangle isocèle en B. Trace la médiatrice du côté [AC], puis complète la phrase :'), p(['Dans le triangle ABC isocèle en B, la médiatrice du côté [AC], la hauteur, la médiane et la bissectrice issues de B sont ', champ('mot'), '.'])]; },
        function () { return [p('O est le centre du cercle circonscrit, I le centre du cercle inscrit, H l’orthocentre et G le centre de gravité du triangle ABC. Déplace les sommets pour que le triangle ABC soit équilatéral, puis complète la phrase :'), p(['Dans un triangle équilatéral, le centre du cercle circonscrit, le centre du cercle inscrit, l’orthocentre et le centre de gravité sont ', champ('mot'), '.'])]; }
      ][q.numero - 1]();
    },
    saisie: function (q) {
      if (q.numero === 1) return { type: 'champs', touches: ['A', 'B', 'C', '(', ')', '[', ']'], majuscules: true, champs: { a: { max: 4, etiquette: 'Hauteur issue de A' }, b: { max: 4, etiquette: 'Hauteur issue de C' } } };
      if (q.numero === 2) return { type: 'champs', touches: ['A', 'B', 'C'], majuscules: true, champs: { p: { max: 2, etiquette: 'Orthocentre' } } };
      const mot = { type: 'champs', champs: { mot: { touches: function () { return q.numero === 3 ? MEP.TOUCHES.lettres.concat('A', 'B', 'C', '[', ']') : MEP.TOUCHES.lettres; }, max: 18, classe: 'mot-libre', etiquette: 'Fin de la phrase' } } };
      return [q.numero === 5 ? Object.assign({ type: 'figure-dynamique' }, exo.depart(q)) : { type: 'figure-dynamique:outils', outils: [q.numero === 3 ? 'milieu' : 'mediatrice'], noms: ['O'], depart: exo.depart(q) }, mot];
    },
    figure: function (q, zone, champ) {
      if (q.numero > 2) { zone.append(champ('figure')); return; }
      MEP.fig4G6.figure(zone, { points: { A: [0, -3], B: [2, 1], C: [-4.4, 4.2] }, polygones: ['ABC'], droits: ['ABC'], titre: 'Triangle ABC rectangle en B' });
    },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, F = MEP.fig4G6, T = MEP.tep4G6s3;
      if (n < 3) { F.modele(zone, 'hauteur'); zone.append(T.p(F.DEFINITIONS.hauteur), T.p(n === 1 ? 'Quelle droite passe déjà par le sommet et fait un angle droit avec le côté opposé ?' : 'L’orthocentre d’un triangle est le point de concours de ses hauteurs. Sers-toi de la question 1.')); return; }
      if (n === 3) { F.aideCentres(zone, ['circonscrit']); zone.append(T.p('Quel côté du triangle rectangle est un diamètre du cercle circonscrit ? Comment s’appelle ce côté ?')); T.aideOutils(zone, ['milieu']); return; }
      if (n === 4) { F.aideDroites(zone); zone.append(T.p('Trace la médiatrice : par quel sommet passe-t-elle ? Compare-la à la hauteur, à la médiane et à la bissectrice issues de ce sommet.')); T.aideOutils(zone, ['mediatrice']); return; }
      F.aideCentres(zone);
      zone.append(T.p('Quand deux côtés ont la même longueur, ils portent le même codage. Regarde où se trouvent les points O, I, H et G quand les trois côtés sont codés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
