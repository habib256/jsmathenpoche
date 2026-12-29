/*
 * 5G6s1ex5.js — « Parallélisme, orthogonalité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5G6s1ex5',
    titre: 'Parallélisme, orthogonalité',
    essais: 2,
    modules: ['figures', 'solides', 'exercices/communs/5G6cube'],
    remarques: {
      vide: function (q) { return q.type === 'faces' ? 'Il faut toucher une face !' : 'Il faut toucher une arête !'; },
      orthogonales: 'Ces deux arêtes ne sont pas dans un même plan : elles sont orthogonales, mais pas perpendiculaires !'
    },
    messages: { memeface: 'Elles sont bien parallèles, mais il y a une face qui les contient toutes les deux !', faux: 'Faux !' },
    preparer: function (alea) { return alea.melange(['face-para', 'para', 'para', 'loin', 'loin', 'faces', 'face-perp', 'face-perp', 'perp', 'perp']); },
    // donne : rangs des sommets de l'arête ou de la face donnée ; debut : première lettre.
    tirer: function (numero, alea, partie) {
      const K = MEP.cube5, type = partie.serie[numero - 1];
      let donne;
      do { donne = alea.un(/face/.test(type) ? K.FACES : K.ARETES); } while (partie.precedentes.some(function (p) { return p.type === type && p.donne === donne; }));
      return { type: type, donne: donne, noms: String.fromCharCode.apply(null, [0, 1, 2, 3, 4, 5, 6, 7].map(function (d) { return d + this; }, alea.entier(65, 82))) };
    },
    bons: function (q) {
      const K = MEP.cube5, d = q.donne, D = K.droitePlan;
      if (q.type === 'faces') return K.FACES.filter(function (f) { return f !== d && K.plans.paralleles(f, d); });
      return K.ARETES.filter(function (a) {
        if (q.type === 'face-para') return D.paralleles(a, d);
        if (q.type === 'face-perp') return D.perpendiculaires(a, d);
        if (a === d) return false;
        if (q.type === 'perp') return K.orthogonales(a, d) && K.coplanaires(a, d);
        return K.paralleles(a, d) && (q.type === 'para' || !exo.memeFace(a, d));
      });
    },
    memeFace: function (a, b) { return MEP.cube5.FACES.some(function (f) { return (a + b).split('').every(function (r) { return f.indexOf(r) >= 0; }); }); },
    nom: function (q, r) { const n = MEP.cube5.nom(r, q.noms); return r.length === 2 ? '[' + n + ']' : n; },
    solide: function (q) { return ['pave', { longueur: 5, largeur: 3.6, hauteur: 3, noms: q.noms }]; },
    // Nom de l'élément tel que l'écrit le solide.
    ecrire: function (q, r) {
      const K = MEP.cube5, s = MEP.solide('pave', exo.solide(q)[1]);
      return (r.length === 2 ? s.nomsAretes : s.nomsFaces).filter(function (n) { return K.memes(K.rangs(n, q.noms), r); })[0];
    },
    verifier: function (q, r) {
      if (!r.solide) return 'vide';
      const K = MEP.cube5, x = K.rangs(r.solide, q.noms);
      if (exo.bons(q).some(function (b) { return K.memes(b, x); })) return 'juste';
      if (q.type === 'perp' && K.orthogonales(x, q.donne)) return 'orthogonales';
      return q.type === 'loin' && x !== q.donne && K.paralleles(x, q.donne) ? 'memeface' : 'faux';
    },
    solution: function (q) { return { solide: exo.ecrire(q, exo.bons(q)[0]) }; },
    autresJustes: function (q) { return exo.bons(q).slice(1).map(function (b) { return { solide: exo.ecrire(q, b) }; }); },
    exemples: function (q) {
      const K = MEP.cube5, l = q.type === 'faces' ? K.FACES : K.ARETES;
      return l.filter(function (x) { return x !== q.donne; }).map(function (x) { const r = { solide: exo.ecrire(q, x) }; return [r, exo.verifier(q, r)]; }).filter(function (x) { return x[1] !== 'juste'; });
    },
    explication: function (q) {
      const l = exo.bons(q).map(function (b) { return exo.nom(q, b); }), n = exo.nom(q, q.donne);
      const debut = {
        'face-para': 'Une arête est parallèle à la face ' + n + ' si elle est parallèle à un côté de cette face.',
        'face-perp': 'Dans un pavé droit, les arêtes qui partent d’un sommet de la face ' + n + ' sans être dans cette face lui sont perpendiculaires.',
        faces: 'Dans un pavé droit, deux faces opposées sont parallèles.',
        para: 'Les faces d’un pavé droit sont des rectangles : leurs côtés opposés sont parallèles.',
        loin: 'Quatre arêtes ont la même direction, dont ' + n + '. Une seule des trois autres n’a aucune face commune avec elle.',
        perp: 'Les arêtes qui partent d’une extrémité de ' + n + ' forment un angle droit avec elle.'
      }[q.type];
      return debut + (l.length > 1 ? ' Réponses justes : ' + l.join(', ') + '.' : ' La réponse est ' + l[0] + '.');
    },
    consigne: function (q) {
      const h = MEP.html, n = exo.nom(q, q.donne);
      const t = {
        'face-para': ['une arête parallèle', 'à la face ' + n], 'face-perp': ['une arête perpendiculaire', 'à la face ' + n], faces: ['une face parallèle', 'à la face ' + n],
        para: ['une arête parallèle', 'à l’arête ' + n], perp: ['une arête perpendiculaire', 'à l’arête ' + n], loin: ['une arête parallèle', 'à l’arête ' + n + ', mais qui ne soit pas dans une même face que ' + n]
      }[q.type];
      return [h('p', {}, ['Sur ce pavé droit, touche ', h('strong', {}, t[0]), ' ' + t[1] + '.']),
        h('p', { 'class': 'mode' }, (/face/.test(q.type) ? 'La face ' : 'L’arête ') + n + ' est mise en évidence. Tu peux faire tourner le pavé' + (q.type === 'faces' ? ' pour toucher les faces cachées.' : '.'))];
    },
    saisie: function (q) {
      const K = MEP.cube5, faces = q.type === 'faces', dessin = q.donne.length === 2 ? { aretes: [[q.noms[q.donne[0]], q.noms[q.donne[1]], 'fort']] } : { polygones: [{ points: q.donne.split('').map(function (r) { return q.noms[r]; }), style: 'fort' }] };
      return { type: 'solides:tourner', solide: exo.solide(q), vue: 'cavaliere', choisir: faces ? 'faces' : 'aretes', nombre: 1, dessin: dessin,
        parmi: (faces ? K.FACES : K.ARETES).filter(function (x) { return x !== q.donne; }).map(function (x) { return exo.ecrire(q, x); }) };
    },
    figure: function (q, zone, champ) { zone.append(champ('solide')); },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 400 260', 'class': 'schema', role: 'img', 'aria-label': 'Pavé droit KLMNPQRS' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('pave', { longueur: 5, largeur: 3.6, hauteur: 3, noms: 'KLMNPQRS' }), { vue: 'cavaliere' });
      zone.append(h('ul', {}, ['Toutes les faces d’un pavé droit sont des rectangles, même si le dessin les déforme.', 'Arêtes parallèles : deux côtés opposés d’un rectangle. Exemple : [KL] et [PQ]. De proche en proche, [KL] est aussi parallèle à [SR], sans face commune.',
        'Arêtes perpendiculaires : elles ont un sommet commun et forment un angle droit. Exemple : [KL] et [LM].', 'Deux arêtes comme [KL] et [MR] ne se coupent pas et ne sont pas parallèles : aucun plan ne les contient toutes les deux.',
        'Arête perpendiculaire à une face : elle est perpendiculaire à deux côtés de cette face. Exemple : [LQ] et la face KLMN.', 'Arête parallèle à une face : elle ne la coupe pas. Exemple : [PQ] et la face KLMN.', 'Deux faces opposées sont parallèles. Exemple : KLMN et PQRS.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
