/*
 * 5G4s3ex7.js — « Aire et médiane »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const memes = function (r, noms) { return noms.indexOf(r) >= 0; };
  const AH = ['AH', 'HA'], IB = ['IB', 'BI'], IC = ['IC', 'CI'];

  const exo = {
    id: '5G4s3ex7',
    titre: 'Aire et médiane',
    questions: 5,
    essais: 2,
    modules: ['figures', 'figure-dynamique', 'choix', 'champs', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut répondre avant de valider !', construire: 'Il faut construire quelque chose !', bouger: 'Déplace d’abord les sommets du triangle, et observe les aires !', incomplet: 'Ta réponse est incomplète !', autre: 'IB = IC, c’est vrai. Mais pour chaque triangle, écris le côté de ce triangle.' },
    messages: {
      milieu: 'Tu dois construire I, milieu de [BC] !', trait: 'Ta figure est incomplète : trace la droite (AI) !', pied: 'Le pied de la hauteur doit se nommer H !', hauteur: 'Ta figure est fausse ou incomplète !', deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.',
      observer: 'Regarde bien les deux aires affichées pendant que tu déplaces les sommets !', formule: 'Pour l’aire d’un triangle, il faut un côté et la hauteur relative à ce côté !', faux: 'Faux !'
    },
    // Le même triangle pour toute la partie ; le pied de la hauteur issue de A est toujours sur [BC], loin de I.
    preparer: function (alea) {
      let t;
      do t = { A: [alea.entier(170, 300), alea.entier(60, 95)], B: [alea.entier(560, 630), alea.entier(280, 340)], C: [alea.entier(100, 150), alea.entier(320, 370)], ordre: alea.melange([0, 1, 2]) };
      while (Math.abs(exo.pied(t) - .5) < .11 || exo.pied(t) < .1 || Math.abs(exo.pied(t) - .25) < .065); // ni sur I, ni sur un codage
      return t;
    },
    pied: function (t) { const u = [t.B[0] - t.C[0], t.B[1] - t.C[1]]; return ((t.A[0] - t.C[0]) * u[0] + (t.A[1] - t.C[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); }, // 0 en C, 1 en B
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie); },

    /* ---------- Figures ---------- */

    base: function (q) {
      const o = { A: ['point', q.A[0], q.A[1]], B: ['point', q.B[0], q.B[1]], C: ['point', q.C[0], q.C[1]], t: ['polygone', 'A', 'B', 'C', { style: 'vide' }] };
      if (q.numero > 1) Object.assign(o, { I: ['milieu', 'B', 'C'], m: ['droite', 'A', 'I', { style: '1' }], c1: ['codage', 'B', 'I', 2], c2: ['codage', 'I', 'C', 2] });
      return o;
    },
    // Quand on déplace les sommets, le triangle garde une taille raisonnable et la hauteur issue de A coupe [BC].
    accepte: function (g) {
      const t = { A: g.point('A'), B: g.point('B'), C: g.point('C') }, k = exo.pied(t);
      return g.aire('A', 'B', 'C') > 9000 && g.distance('B', 'C') > 120 && k > .04 && k < .96;
    },
    depart: function (q) { return { objets: exo.base(q), accepte: exo.accepte }; },
    observer: function (q) {
      const aire = function (a, b) { return { nom: 'Aire de A' + a + b, valeur: function (g) { return g.aire('A', a, b); }, unite: 'cm²' }; };
      return { objets: exo.base(q), mobiles: ['A', 'B', 'C'], pas: 6, accepte: exo.accepte, mesures: [aire('I', 'B'), aire('I', 'C')], titre: 'Triangle ABC et sa médiane (AI)', conseil: 'Tire les sommets A, B et C.' };
    },
    condition: function (q) {
      return q.numero === 1
        ? function (g) { return !g.existe('I') || !g.estMilieu('I', 'B', 'C') ? 'milieu' : g.unTrace(function (n) { return g.sur('A', n) && g.sur('I', n); }) ? true : 'trait'; }
        : function (g) {
          if (!g.unTrace(function (n) { return g.sur('A', n) && g.perpendiculaire(n, 'BC'); })) return 'hauteur';
          return g.existe('H') && g.sur('H', 'BC') && g.perpendiculaire('AH', 'BC') ? true : 'pied';
        };
    },

    /* ---------- Réponses ---------- */

    solution: function (q) {
      if (q.numero === 1) return { figure: MEP.ecrireConstruction({ I: ['milieu', 'B', 'C'], d1: ['droite', 'A', 'I'] }) };
      if (q.numero === 2) return { figure: MEP.ecrireFigure(exo.observer(q), { A: [q.A[0] + 60, q.A[1]] }), reponse: 'oui' };
      if (q.numero === 3) return { figure: MEP.ecrireConstruction({ d1: ['perpendiculaire', 'BC', 'A'], H: ['intersection', 'd1', 'BC'] }) };
      return q.numero === 4 ? { n1: 'AH', n2: 'IB', n3: 'AH', n4: 'IC' } : { fin: 'aire' };
    },
    verifier: function (q, r) {
      if (q.numero === 1 || q.numero === 3) { const c = MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); return c === 'vide' ? 'construire' : c; }
      if (q.numero === 2) return !r.figure ? 'bouger' : !r.reponse ? 'vide' : r.reponse === 'oui' ? 'juste' : 'observer';
      if (q.numero === 5) return !r.fin ? 'vide' : r.fin === 'aire' ? 'juste' : 'faux';
      const l = ['n1', 'n2', 'n3', 'n4'].map(function (n) { return r[n] || ''; });
      if (l.every(function (t) { return !t; })) return 'vide';
      if (l.some(function (t) { return !t; })) return 'incomplet';
      const paire = function (a, b, cote) { return memes(a, AH) && memes(b, cote) || memes(b, AH) && memes(a, cote); }, tous = IB.concat(IC);
      if (paire(l[0], l[1], IB) && paire(l[2], l[3], IC)) return 'juste';
      return paire(l[0], l[1], tous) && paire(l[2], l[3], tous) ? 'autre' : 'formule';
    },
    fautes: function (q, r) {
      if (q.numero !== 4) return [];
      const bon = function (a, b, cote) { return memes(r[a], AH) && memes(r[b], cote) || memes(r[b], AH) && memes(r[a], cote); };
      return (bon('n1', 'n2', IB) ? [] : ['n1', 'n2']).concat(bon('n3', 'n4', IC) ? [] : ['n3', 'n4']);
    },
    autresJustes: function (q) { return q.numero === 4 ? [{ n1: 'BI', n2: 'HA', n3: 'AH', n4: 'CI' }, { n1: 'HA', n2: 'BI', n3: 'IC', n4: 'HA' }] : []; },
    exemples: function (q) {
      if (q.numero === 4) return [[{ n1: 'AH', n2: 'IB', n3: '', n4: '' }, 'incomplet'], [{ n1: 'AH', n2: 'IC', n3: 'AH', n4: 'IB' }, 'autre'], [{ n1: 'AI', n2: 'IB', n3: 'AI', n4: 'IC' }, 'formule'], [{ n1: 'AH', n2: 'AH', n3: 'AH', n4: 'IC' }, 'formule'], [{ n1: 'AH', n2: 'BC', n3: 'AH', n4: 'BC' }, 'formule']];
      return q.numero === 5 ? [[{ fin: 'perimetre' }, 'faux'], [{ fin: 'forme' }, 'faux']] : [];
    },
    explication: function (q) {
      return ['La médiane issue de A passe par A et par le milieu I du côté [BC].', 'Quelle que soit la position des sommets, les deux aires affichées sont égales.', 'La hauteur issue de A est la droite perpendiculaire à (BC) qui passe par A. Elle coupe [BC] en H.',
        '(AH) est perpendiculaire à (BC) : AH est la hauteur relative à [IB] dans le triangle AIB, et la hauteur relative à [IC] dans le triangle AIC. Comme IB = IC, les deux aires sont égales.', 'Les deux triangles ont la même aire, car IB = IC et la hauteur AH est la même.'][q.numero - 1];
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (t) { return h('p', {}, t); };
      if (q.numero === 1) return p('Dans le triangle ABC, trace la médiane (AI) issue du sommet A. Nomme I le milieu de [BC].');
      if (q.numero === 2) return [p('Déplace les sommets du triangle et observe les aires des triangles AIB et AIC. Semblent-elles égales ?'), champ('reponse')];
      if (q.numero === 3) return p('Dans le triangle ABC, trace la hauteur (AH) issue du sommet A. Nomme H le pied de cette hauteur, sur [BC].');
      if (q.numero === 4) return [p('Complète avec des longueurs de la figure :'), p(['Aire de AIB = ', champ('n1'), ' × ', champ('n2'), ' ÷ 2']), p(['Aire de AIC = ', champ('n3'), ' × ', champ('n4'), ' ÷ 2'])];
      return [p('On a donc démontré dans cet exercice que la médiane d’un triangle le partage en deux triangles…'), champ('fin')];
    },
    saisie: function (q) {
      if (q.numero === 1) return { type: 'figure-dynamique:outils', outils: ['milieu', 'droite', 'segment', 'nommer'], noms: ['I'], depart: exo.depart(q) };
      if (q.numero === 3) return { type: 'figure-dynamique:outils', outils: ['perpendiculaire', 'intersection', 'droite', 'nommer'], noms: ['H'], depart: exo.depart(q) };
      if (q.numero === 2) return [Object.assign({ type: 'figure-dynamique' }, exo.observer(q)), { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 }];
      if (q.numero === 5) { const c = [['aire', 'de même aire'], ['perimetre', 'de même périmètre'], ['forme', 'de même forme']]; return { type: 'choix', groupes: { fin: { choix: q.ordre.map(function (i) { return c[i]; }), etiquette: 'Fin de la phrase' } } }; }
      const l = { max: 2, etiquette: 'Une longueur, avec deux lettres' };
      return { type: 'champs', touches: ['A', 'B', 'C', 'H', 'I'], champs: { n1: l, n2: l, n3: l, n4: l } };
    },
    figure: function (q, zone, champ) {
      if (q.numero < 4) { zone.append(champ('figure')); return; }
      const o = Object.assign(exo.base(q), { H: ['projete', 'A', 'BC'], h: ['droite', 'A', 'H', { style: '2' }], d: ['angle', 'A', 'H', 'B', { droit: true }] });
      const f = MEP.creerFigure(zone, { objets: o, mobiles: [], titre: 'Triangle ABC, sa médiane (AI) et sa hauteur (AH)' });
      return { bloquer: f.bloquer };
    },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, A = MEP.aires, F = MEP.aires5, S = [3, 0], R = [0, 5], T = [10, 5], K = [5, 5], H = [3, 5];
      const dessin = function (titre, o) { F.schema(zone, titre, Object.assign({ contour: [S, T, R], noms: ['S', 'T', 'R'] }, o)); };
      if (n === 1) { dessin('Triangle RST et sa médiane issue de S', { traits: [{ a: S, b: K }], egaux: [[R, K], [K, T]] }); zone.append(A.p('Une médiane passe par un sommet et par le milieu du côté opposé.'), A.liste(['Outil « Milieu » : touche les deux extrémités du côté.', 'Outil « Nommer » : donne son nom au point.', 'Outil « Droite » : touche les deux points par où passe la droite.'])); }
      else if (n === 2) zone.append(A.p('Tire un sommet du triangle, lentement, et compare les deux aires affichées. Recommence avec un autre sommet.'));
      else if (n === 3) { dessin('Triangle RST et sa hauteur issue de S', { hauteurs: [{ s: S, u: R, v: T }] }); zone.append(A.p('La hauteur issue d’un sommet est la perpendiculaire au côté opposé qui passe par ce sommet.'), A.liste(['Outil « Perpendiculaire » : touche le côté, puis le sommet.', 'Outil « Intersection » : touche la droite, puis le côté : le pied de la hauteur apparaît.', 'Outil « Nommer » : donne son nom au pied.'])); }
      else if (n === 4) { dessin('Triangle RST, côté b et hauteur h', { hauteurs: [{ s: S, u: R, v: T, texte: 'h' }], cotes: [{ a: R, b: T, texte: 'b' }] }); zone.append(A.p('Aire d’un triangle = b × h ÷ 2, où b est un côté du triangle et h la hauteur relative à ce côté.'), A.p('Dans le triangle AIB, choisis le côté porté par la droite (BC). Quelle est la hauteur qui va avec ?')); }
      else zone.append(A.p('Relis les réponses des questions 2 et 4 : qu’a-t-on comparé ?'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
