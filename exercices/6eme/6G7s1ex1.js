/*
 * 6G7s1ex1.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMBRES = ['', 'un mot', 'deux mots', 'trois mots'];
  // Paires tirées dans l'original ; les chiffres sont les rangs des sommets (0 à 3 devant, 4 à 7 derrière).
  const FACES = ['0123', '0154', '0374', '1265', '2376', '4567'];
  const OPPOSEES = [['0123', '4567'], ['0154', '3276'], ['0374', '1265']];
  const PARALLELES = [['01', '23'], ['04', '37'], ['15', '26'], ['45', '76'], ['03', '12'], ['47', '56']];
  const ARETES = ['01', '12', '23', '30', '45', '56', '67', '74', '04', '15', '26', '37'];
  const MOTS = { perspective: 'perspective', patron: 'patron', pave: 'pavé droit', cube: 'cube', rectangle: 'rectangle', carre: 'carré', face: 'face', arete: 'arête', sommet: 'sommet',
    six: 'six', huit: 'huit', douze: 'douze', parallele: 'parallèles', perpendiculaire: 'perpendiculaires', opposee: 'opposées' };
  const PLURIELS = { pave: 'pavés droits' }, INVARIABLES = ['six', 'huit', 'douze', 'parallele', 'perpendiculaire', 'opposee'];
  const pluriel = function (id) { return INVARIABLES.indexOf(id) >= 0 ? MOTS[id] : PLURIELS[id] || MOTS[id] + 's'; };
  // Accord possible sur les étiquettes de la réserve : « face(s) ».
  const accord = function (id) { return INVARIABLES.indexOf(id) >= 0 ? MOTS[id] : id === 'pave' ? 'pavé(s) droit(s)' : MOTS[id] + '(s)'; };
  const CHOIX1 = ['perspective', 'patron', 'pave', 'cube', 'rectangle', 'carre'], CHOIX5 = ['rectangle', 'patron', 'face', 'sommet', 'carre', 'arete', 'six', 'huit', 'douze'];

  // S : nom du solide ; a et b : noms tirés. Une cible en « p » met le mot au pluriel.
  const TYPES = [
    { cube: true, texte: 'Le solide S est un {m1}.', bon: { m1: 'cube' }, choix: CHOIX1, pourquoi: 'Ses six faces sont des carrés : c’est un cube.' },
    { texte: 'Le solide S est un {m1}.', bon: { m1: 'pave' }, choix: CHOIX1, pourquoi: 'Ses six faces sont des rectangles : c’est un pavé droit.' },
    { texte: 'Le solide S est représenté en {m1}.', bon: { m1: 'perspective' }, choix: CHOIX1, pourquoi: 'Ce dessin montre un solide sur une feuille : c’est une perspective.' },
    { cube: true, texte: 'Quand on « déplie » le cube S, on obtient un {m1}.', bon: { m1: 'patron' }, choix: CHOIX1, pourquoi: 'Le dessin à plat qui permet de fabriquer un solide est un patron.' },
    { tirage: FACES, texte: 'Le {m1} a est une des {p1} {p2} du parallélépipède rectangle S.', bon: { m1: 'rectangle', p1: 'six', p2: 'face' }, choix: CHOIX5, pourquoi: 'Un parallélépipède rectangle a six faces ; ce sont des rectangles.' },
    { cube: true, tirage: ARETES, texte: 'Le segment [a] est l’une des {p1} {p2} du cube S.', bon: { p1: 'douze', p2: 'arete' }, choix: CHOIX5, pourquoi: 'Le côté commun à deux faces est une arête. Un cube a douze arêtes.' },
    { texte: 'Les points L sont les {p1} du pavé droit S.', bon: { p1: 'sommet' }, choix: CHOIX5, pourquoi: 'Les points où les arêtes se rejoignent sont les sommets.' },
    { cube: true, tirage: OPPOSEES, texte: 'Les {p1} a et b sont {p2}.', bon: { p1: 'face', p2: 'parallele' }, choix: ['face', 'cube', 'pave', 'arete', 'sommet', 'parallele'], pourquoi: 'Deux faces opposées d’un cube sont parallèles.' },
    { cube: true, texte: 'Les six {p1} d’un cube sont des {p2}.', bon: { p1: 'face', p2: 'carre' }, choix: ['patron', 'pave', 'face', 'carre', 'cube', 'opposee'], pourquoi: 'Un cube a six faces carrées, toutes de la même taille.' },
    { cube: true, tirage: PARALLELES, texte: 'Les {p1} [a] et [b] sont {p2}.', bon: { p1: 'arete', p2: 'parallele' }, choix: ['rectangle', 'patron', 'cube', 'face', 'carre', 'pave', 'arete', 'parallele', 'perpendiculaire'],
      pourquoi: 'Ces deux segments sont des arêtes. Ce sont deux côtés opposés d’un même carré : elles sont parallèles.' }
  ];

  const exo = {
    id: '6G7s1ex1',
    titre: 'Vocabulaire',
    essais: 2,
    modules: ['figures', 'etiquettes', 'exercices/communs/6G7solides'],
    remarques: {
      vide: function (q) { return 'Il faut placer ' + NOMBRES[Object.keys(TYPES[q.type - 1].bon).length] + ' !'; },
      incomplet: 'Ta réponse est incomplète !',
      pave: 'Ce solide est un pavé droit particulier !'
    },
    // Le premier type d'abord, puis les neuf autres dans le désordre.
    preparer: function (alea) { return [1].concat(alea.melange([2, 3, 4, 5, 6, 7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1], t = TYPES[type - 1], debut = alea.entier(65, 82);
      const lettres = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return String.fromCharCode(debut + i); });
      const tire = t.tirage ? [].concat(alea.un(t.tirage)) : [];
      return { type: type, lettres: lettres, noms: tire.map(function (n) { return n.split('').map(function (r) { return lettres[r]; }).join(''); }), choix: alea.melange(t.choix) };
    },
    texte: function (q) {
      const l = q.lettres;
      return TYPES[q.type - 1].texte.replace(/\bS\b/, function () { return l.join(''); }).replace(/\bL\b/, function () { return l.slice(0, 7).join(', ') + ' et ' + l[7]; })
        .replace(/\[a\]|\{m1\} a /, function (t) { return t.replace('a', function () { return q.noms[0]; }); }).replace(/ a et b /, function () { return ' ' + q.noms.join(' et ') + ' '; }).replace('[b]', '[' + q.noms[1] + ']');
    },
    verifier: function (q, r) {
      const bon = TYPES[q.type - 1].bon, noms = Object.keys(bon), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (q.type === 1 && r.m1 === 'pave') return 'pave';
      return noms.every(function (n) { return r[n] === bon[n]; }) ? 'juste' : 'faux';
    },
    solution: function (q) { return Object.assign({}, TYPES[q.type - 1].bon); },
    explication: function (q) { return TYPES[q.type - 1].pourquoi; },
    exemples: function (q) { return q.type === 1 ? [[{ m1: 'pave' }, 'pave'], [{ m1: 'carre' }, 'faux']] : []; },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Complète la phrase ci-dessous.'), MEP.html('p', { 'class': 'phrase' }, exo.texte(q).split(/\{(\w+)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }))];
    },
    saisie: function (q) {
      return { type: 'etiquettes', etiquettes: q.choix.map(function (id) { return [id, /p1/.test(TYPES[q.type - 1].texte) ? accord(id) : MOTS[id]]; }),
        cibles: Object.keys(TYPES[q.type - 1].bon), libelle: function (id, cible) { return cible[0] === 'p' ? pluriel(id) : MOTS[id]; } };
    },
    figure: function (q, zone) {
      const S = MEP.solides, cube = TYPES[q.type - 1].cube, solide = cube ? S.pave(4, 4, 4) : S.pave(6, 4, 3);
      const svg = S.feuille(zone, 480, 340, (cube ? 'Cube ' : 'Pavé droit ') + q.lettres.join('') + ' en perspective');
      S.dessiner(svg, solide, S.cadrer(solide, [45, 40, 390, 260]), { lettres: q.lettres });
    },
    aide: function (zone) {
      const S = MEP.solides, h = MEP.html, solide = S.pave(5, 4, 3), svg = S.feuille(zone, 420, 210, 'Un solide où une face, une arête et un sommet sont montrés', 'schema');
      const p = S.dessiner(svg, solide, S.cadrer(solide, [110, 20, 200, 160]), { face: [0, 1, 5, 4], arete: [2, 6], sommet: 3 });
      [[(p[0][0] + p[5][0]) / 2, (p[0][1] + p[5][1]) / 2, 'une face'], [p[2][0] + 78, p[2][1] - 12, 'une arête'], [p[3][0] - 62, p[3][1], 'un sommet']].forEach(function (t) { MEP.svg('text', { x: t[0], y: t[1], dy: '.35em', style: 'font-size:18px' }, svg, t[2]); });
      S.puces(zone, ['Une face est une surface plane du solide. Une arête est un côté commun à deux faces. Un sommet est un point où des arêtes se rejoignent.',
        'Pour savoir combien il y en a, compte-les sur la figure. N’oublie pas ce qui est caché, en pointillés.',
        'Pavé droit et parallélépipède rectangle désignent le même solide : toutes ses faces sont des rectangles.',
        'Une perspective est un dessin qui montre le solide en volume. Un patron est un dessin à plat, à découper et à plier.']);
      zone.append(h('p', {}, 'Sur une étiquette, « (s) » veut dire que le mot s’accorde tout seul quand tu le places.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
