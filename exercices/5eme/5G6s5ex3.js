/*
 * 5G6s5ex3.js — « Parallélisme, orthogonalité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = 'ABCDEFGH';
  // Les vingt questions de l'original. donne : ce qui est donné ; bon(réponse, donné, cube5) ; plan : on répond par un plan.
  const PARALLELES = 'Deux droites parallèles ont la même direction : on peut suivre les côtés opposés des rectangles tracés sur le cube.';
  const loin = function (x, d, K) { return !K.coplanaires(x, d); };
  const TYPES = [
    { donne: 'ARETES', texte: 'une droite parallèle à DONNEE et distincte d’elle', bon: function (x, d, K) { return K.paralleles(x, d); }, pourquoi: PARALLELES },
    { donne: 'DIAGONALES', texte: 'une droite parallèle à DONNEE et distincte d’elle', bon: function (x, d, K) { return K.paralleles(x, d); }, pourquoi: PARALLELES },
    { donne: 'DIAGONALES', texte: 'une droite portée par une arête, non coplanaire à DONNEE', bon: function (x, d, K) { return K.arete(x) && loin(x, d, K); }, pourquoi: 'Il faut une arête qui ne coupe pas la droite donnée et qui ne lui est pas parallèle.' },
    { donne: 'ARETES', texte: 'une droite non portée par une arête, et non coplanaire à DONNEE', bon: function (x, d, K) { return !K.arete(x) && loin(x, d, K); }, pourquoi: 'Il faut une diagonale qui ne coupe pas la droite donnée et qui ne lui est pas parallèle.' },
    { donne: 'DIAGONALES', texte: 'une droite sécante à DONNEE, non portée par une arête et qui ne lui soit pas perpendiculaire', bon: function (x, d, K) { return !K.arete(x) && !K.paralleles(x, d) && K.coplanaires(x, d) && !K.orthogonales(x, d); }, pourquoi: 'Il faut une diagonale qui coupe la droite donnée sans former un angle droit avec elle.' },
    { donne: 'ARETES', texte: 'une droite portée par une arête et perpendiculaire à DONNEE', bon: function (x, d, K) { return K.arete(x) && K.orthogonales(x, d) && K.coplanaires(x, d); }, pourquoi: 'Les arêtes perpendiculaires partent d’une extrémité de l’arête donnée.' },
    { donne: 'ARETES', texte: 'une droite portée par une arête, non coplanaire à DONNEE, mais parallèle à une droite qui lui est perpendiculaire', note: 'De telles droites sont dites orthogonales.', bon: function (x, d, K) { return K.arete(x) && K.orthogonales(x, d) && loin(x, d, K); }, pourquoi: 'Il faut une arête parallèle à une arête perpendiculaire, mais qui ne coupe pas la droite donnée.' },
    { donne: 'ARETES', texte: 'une droite non portée par une arête, non coplanaire à DONNEE, mais contenue dans un plan perpendiculaire à cette droite', bon: function (x, d, K) { return !K.arete(x) && K.orthogonales(x, d) && loin(x, d, K); }, pourquoi: 'Deux faces du cube sont perpendiculaires à la droite donnée : il faut une diagonale d’une de ces faces, celle qui ne coupe pas la droite.' },
    { donne: 'ARETES', texte: 'une droite non portée par une arête et perpendiculaire à DONNEE', bon: function (x, d, K) { return !K.arete(x) && K.orthogonales(x, d) && K.coplanaires(x, d); }, pourquoi: 'Deux faces du cube sont perpendiculaires à la droite donnée : il faut une diagonale d’une de ces faces, celle qui coupe la droite.' },
    { donne: 'DIAGONALES', texte: 'une droite non portée par une arête, non coplanaire à DONNEE, mais parallèle à une droite qui lui est perpendiculaire', note: 'De telles droites sont dites orthogonales.', bon: function (x, d, K) { return !K.arete(x) && K.orthogonales(x, d) && loin(x, d, K); }, pourquoi: 'Les deux diagonales d’une face carrée sont perpendiculaires. Sur la face opposée, une diagonale est parallèle à l’une d’elles et ne coupe pas l’autre. Certaines droites qui traversent le cube conviennent aussi.' },
    { donne: 'FACES', texte: 'une droite portée par une arête, parallèle à DONNEE et non incluse dans ce plan', bon: function (x, d, K) { return K.arete(x) && K.droitePlan.paralleles(x, d) && !K.droitePlan.incluse(x, d); }, pourquoi: 'Les côtés de la face opposée sont parallèles au plan donné.' },
    { donne: 'FACES', texte: 'une droite non portée par une arête, parallèle à DONNEE et non incluse dans ce plan', bon: function (x, d, K) { return !K.arete(x) && K.droitePlan.paralleles(x, d) && !K.droitePlan.incluse(x, d); }, pourquoi: 'Les diagonales de la face opposée sont parallèles au plan donné.' },
    { donne: 'FACES', texte: 'une droite portée par une arête et perpendiculaire à DONNEE', bon: function (x, d, K) { return K.arete(x) && K.droitePlan.perpendiculaires(x, d); }, pourquoi: 'Une arête perpendiculaire à deux côtés de la face est perpendiculaire à son plan.' },
    { donne: 'PLANS', texte: 'une droite perpendiculaire à DONNEE', bon: function (x, d, K) { return K.droitePlan.perpendiculaires(x, d); }, pourquoi: 'Le plan donné contient une diagonale d’une face. L’autre diagonale de cette face est perpendiculaire au plan.' },
    { donne: 'ARETES', plan: true, texte: 'un plan perpendiculaire à DONNEE', bon: function (x, d, K) { return K.droitePlan.perpendiculaires(d, x); }, pourquoi: 'Une arête est perpendiculaire aux deux faces qui la touchent seulement par un sommet.' },
    { donne: 'DIAGONALES', plan: true, texte: 'un plan perpendiculaire à DONNEE', bon: function (x, d, K) { return K.droitePlan.perpendiculaires(d, x); }, pourquoi: 'Le plan cherché contient l’autre diagonale de la face et les arêtes perpendiculaires à cette face.' },
    { donne: 'FACES', plan: true, texte: 'un plan parallèle à DONNEE et distinct de lui', bon: function (x, d, K) { return K.plans.paralleles(x, d); }, pourquoi: 'Deux faces opposées sont dans des plans parallèles.' },
    { donne: 'FACES', plan: true, texte: 'un plan perpendiculaire à DONNEE et porté par une face', bon: function (x, d, K) { return K.face(x) && K.plans.perpendiculaires(x, d); }, pourquoi: 'Deux faces du cube qui ont une arête commune sont perpendiculaires.' },
    { donne: 'PLANS', plan: true, texte: 'un plan perpendiculaire à DONNEE et porté par une face', bon: function (x, d, K) { return K.face(x) && K.plans.perpendiculaires(x, d); }, pourquoi: 'Le plan donné contient quatre sommets et deux arêtes du cube. Ces deux arêtes sont perpendiculaires à deux faces : ce sont les faces cherchées.' },
    { donne: 'PLANS', plan: true, texte: 'un plan perpendiculaire à DONNEE et non porté par une face', bon: function (x, d, K) { return !K.face(x) && K.plans.perpendiculaires(x, d); }, pourquoi: 'Le plan cherché passe par les deux autres arêtes parallèles à celles du plan donné.' }
  ];

  const exo = {
    id: '5G6s5ex3',
    titre: 'Parallélisme, orthogonalité',
    essais: 2,
    modules: ['figures', 'solides', 'exercices/communs/5G6cube'],
    remarques: {
      vide: function (q) { return 'Il faut toucher ' + (TYPES[q.type].plan ? 'quatre' : 'deux') + ' sommets du cube !'; },
      incomplet: function (q) { return 'Il manque des sommets : il en faut ' + (TYPES[q.type].plan ? 'quatre' : 'deux') + ' !'; },
      plan: 'Ces quatre sommets ne sont pas dans un même plan !'
    },
    messages: { donnee: function (q) { return TYPES[q.type].plan ? 'C’est le plan donné !' : 'C’est la droite donnée !'; }, faux: 'Faux !' },
    preparer: function (alea) { return alea.parmi(10, TYPES.map(function (t, i) { return i; })); },
    tirer: function (numero, alea, partie) { const K = MEP.cube5, type = partie.serie[numero - 1]; return { type: type, donne: alea.un(K[TYPES[type].donne]) }; },
    candidats: function (q) { const K = MEP.cube5; return TYPES[q.type].plan ? K.tousPlans() : K.toutesDroites(); },
    bons: function (q) { const K = MEP.cube5; return exo.candidats(q).filter(function (x) { return x !== q.donne && TYPES[q.type].bon(x, q.donne, K); }); },
    nom: function (r) { const n = MEP.cube5.nom(r, NOMS); return '(' + n + ')'; },
    ecrire: function (r) { return { solide: r.split('').map(function (i) { return NOMS[i]; }).join(' ') }; },
    verifier: function (q, r) {
      const K = MEP.cube5, x = K.rangs(r.solide || '', NOMS), n = TYPES[q.type].plan ? 4 : 2;
      if (!r.solide) return 'vide';
      if (x.length < n) return 'incomplet';
      if (!exo.candidats(q).some(function (c) { return K.memes(c, x); })) return 'plan';
      if (K.memes(x, q.donne)) return 'donnee';
      return exo.bons(q).some(function (b) { return K.memes(b, x); }) ? 'juste' : 'faux';
    },
    solution: function (q) { return exo.ecrire(exo.bons(q)[0]); },
    autresJustes: function (q) { // les sommets se touchent dans n'importe quel ordre
      const ordres = function (s) { return s.length < 2 ? [s] : [].concat.apply([], s.split('').map(function (c, i) { return ordres(s.slice(0, i) + s.slice(i + 1)).map(function (r) { return c + r; }); })); };
      return [].concat.apply([], exo.bons(q).map(ordres)).slice(1).map(exo.ecrire);
    },
    exemples: function (q) {
      const l = [[{ solide: 'A' }, 'incomplet']], K = MEP.cube5;
      if (TYPES[q.type].plan) l.push([{ solide: 'A B C E' }, 'plan'], [{ solide: 'A B C' }, 'incomplet']);
      if ((q.donne.length === 4) === !!TYPES[q.type].plan) l.push([exo.ecrire(q.donne), 'donnee']);
      const bons = exo.bons(q);
      return l.concat(exo.candidats(q).filter(function (c) { return c !== q.donne && !bons.some(function (b) { return K.memes(b, c); }); }).slice(0, 12).map(function (c) { return [exo.ecrire(c), 'faux']; }));
    },
    explication: function (q) {
      const l = exo.bons(q).map(exo.nom);
      return TYPES[q.type].pourquoi + (l.length > 1 ? ' Réponses justes : ' + l.join(', ') + '.' : ' Une seule réponse est possible : ' + l[0] + '.');
    },
    consigne: function (q) {
      const h = MEP.html, t = TYPES[q.type], donnee = (q.donne.length === 2 ? 'la droite ' : 'le plan ') + exo.nom(q.donne);
      return [h('p', {}, 'En touchant ' + (t.plan ? 'quatre' : 'deux') + ' sommets du cube, trace ' + t.texte.replace('DONNEE', donnee).replace('à le plan', 'au plan') + '.'), t.note ? h('p', {}, t.note) : null,
        h('p', { 'class': 'mode' }, (q.donne.length === 2 ? 'La droite donnée est tracée' : 'Le plan donné est colorié') + ' sur le cube. Tu peux faire tourner le cube.' + (t.plan ? ' Touche les sommets en faisant le tour de la section.' : ''))].filter(Boolean);
    },
    saisie: function (q) {
      const l = q.donne.split('').map(function (r) { return NOMS[r]; });
      return { type: 'solides:tourner', solide: ['cube', { cote: 4, noms: NOMS }], vue: { cavaliere: [35, .5] }, choisir: 'sommets', ordre: true, nombre: TYPES[q.type].plan ? 4 : 2,
        dessin: l.length === 2 ? { segments: [[l[0], l[1], 'fort']] } : { polygones: [{ points: l, style: 'fort' }] } };
    },
    figure: function (q, zone, champ) { zone.append(champ('solide')); },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 400 250', 'class': 'schema', role: 'img', 'aria-label': 'Pavé droit KLMNPQRS' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('pave', { longueur: 5, largeur: 3.6, hauteur: 3, noms: 'KLMNPQRS' }), { vue: 'cavaliere' });
      zone.append(h('ul', {}, ['Une droite portée par une arête passe par deux sommets voisins, comme (KL). La droite (KM), diagonale d’une face, n’est pas portée par une arête.',
        'Droites coplanaires : un même plan les contient. Elles sont alors sécantes ou parallèles. (KL) et (SR) sont coplanaires, car parallèles.', 'Droites non coplanaires : aucun plan ne les contient toutes les deux, comme (KL) et (MR).',
        'Droites perpendiculaires : elles se coupent à angle droit, comme (KL) et (LM). Droites orthogonales : l’une est parallèle à une perpendiculaire à l’autre, comme (KL) et (MR).',
        'Une droite perpendiculaire à un plan est orthogonale à toutes les droites de ce plan. Exemple : (LQ) et le plan (KLM).', 'Un plan peut couper le solide en diagonale, comme le plan (KLRS).',
        'Deux plans sont perpendiculaires si l’un contient une droite perpendiculaire à l’autre.', 'Fais tourner le solide pour mieux voir. Le dessin déforme les angles : pense au vrai cube.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
