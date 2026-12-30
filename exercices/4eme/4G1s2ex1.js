/*
 * 4G1s2ex1.js — « Découverte »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['nombres', 'instruments', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g3 = MEP.g3, g = MEP.g41, A = [210, 210], B = [510, 210], I = [360, 210], R = 150, NOMS = ['C', 'D', 'E'];
    const MOTS = [['rectangle', 'rectangle'], ['isocele', 'isocèle'], ['equilateral', 'équilatéral'], ['quelconque', 'quelconque']];
    const exo = g3.construire({
      id: '4G1s2ex1',
      titre: 'Découverte',
      modules: g.PLAN.concat('champs'),
      remarques: {
        vide: function (q) { return q.numero < 4 ? 'Il faut placer le point ' + NOMS[q.numero - 1] + ' !' : q.numero === 4 ? 'Il faut tracer un cercle !' : 'Il faut compléter les phrases !'; },
        reste: 'Il faut compléter les deux phrases !',
        proche: 'Ce serait trop facile ! Place ton point plus loin de ceux qui sont déjà là.',
        incomplet: 'Oui, mais ton cercle n’est pas complet ! Termine le tracé et valide à nouveau !'
      },
      messages: {
        petit: 'Faux ! Ton angle est plus petit qu’un angle droit.', grand: 'Faux ! Ton angle est plus grand qu’un angle droit.',
        centre: 'Faux ! La pointe du compas n’est pas en I.', rayon: 'Faux ! Ton cercle ne passe pas par A.', une: 'Une erreur !', deux: 'Deux erreurs !'
      },
      // Trois exemples de points, un de chaque côté de (AB) au moins, bien séparés.
      preparer: function (alea) {
        const s = alea.signe(), r = alea.signe();
        return [s * alea.entier(35, 60), s * alea.entier(110, 145), -s * (90 + r * alea.entier(10, 50))].map(function (c) { return g3.vers(I, R, c); });
      },
      tirer: function (numero, alea, partie) { return { numero: numero, points: partie.serie }; },
      montres: function (q) { return Math.min(q.numero - 1, 3); }, // points déjà sur la figure
      verifier: function (q, r) {
        const geo = MEP.geo;
        if (q.numero === 5) {
          const m = r && r.texte || {}, vides = ['m1', 'm2'].filter(function (n) { return !m[n]; }).length;
          return vides === 2 ? 'vide' : vides ? 'reste' : ['juste', 'une', 'deux'][(m.m1 !== 'rectangle') + (m.m2 !== 'rectangle')];
        }
        if (!r || !r.gestes) return 'vide';
        if (q.numero === 4) {
          const l = g.arcs(r);
          if (!l.length) return 'vide';
          if (l.some(function (o) { return geo.estArc(o, I, R, 3); })) return geo.couverture(l, I, R, 3) >= 355 ? 'juste' : 'incomplet';
          return l.some(function (o) { return geo.distance(o.centre, I) <= geo.TOL.centre; }) ? 'rayon' : 'centre';
        }
        const p = g3.place(r, NOMS[q.numero - 1]);
        if (!p) return 'vide';
        if ([A, B].concat(q.points.slice(0, q.numero - 1)).some(function (s) { return geo.distance(s, p) < 40; })) return 'proche';
        const d = g3.deg(A, p, B);
        return Math.abs(d - 90) <= 4 ? 'juste' : d < 90 ? 'petit' : 'grand'; // tolérance de l'original : 4° environ
      },
      donnees: function (q) {
        const l = [{ type: 'point', p: A, nom: 'A', lettre: [-22, 0] }, { type: 'point', p: B, nom: 'B', lettre: [22, 0] }, g3.seg(A, B)];
        q.points.slice(0, exo.montres(q)).forEach(function (p, i) { l.push({ type: 'point', p: p, nom: NOMS[i], lettre: g3.lettreVers(p, I) }, g3.seg(A, p), g3.seg(B, p)); });
        if (q.numero > 3) l.push({ type: 'point', p: I, nom: 'I', lettre: [0, 24] });
        if (q.numero > 4) l.push({ type: 'cercle', centre: I, rayon: R });
        return l;
      },
      plan: function (q) {
        return { outils: q.numero < 4 ? ['crayon', 'gomme', 'regle', 'equerre'] : q.numero === 4 ? ['gomme', 'compas'] : ['regle', 'equerre'], modes: q.numero < 4 ? ['point', 'segment'] : [], noms: q.numero < 4 ? [NOMS[q.numero - 1]] : [], objets: exo.donnees(q) };
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, exo.plan(q)), n = exo.montres(q), f = { points: { A: A, B: B, I: I }, droits: [], marques: {} };
        q.points.slice(0, n).forEach(function (p, i) { f.points[NOMS[i]] = p; f.droits.push('A' + NOMS[i] + 'B'); });
        if (q.numero > 3) { f.marques = { AI: 2, IB: 2 }; }
        g.coder(zone, f);
        return { lire: function (texte) { return q.numero < 5 ? plan.lire() : { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
      },
      saisie: function (q) { return q.numero < 5 ? [] : { type: 'champs', champs: { m1: { choix: MOTS, etiquette: 'Premier mot' }, m2: { choix: MOTS, etiquette: 'Second mot' } } }; },
      solution: function (q) { return q.numero < 5 ? undefined : { m1: 'rectangle', m2: 'rectangle' }; },
      fautes: function (q, r) { return q.numero < 5 ? [] : ['m1', 'm2'].filter(function (n) { return r.texte[n] !== 'rectangle'; }); },
      etapes: function (q) {
        const n = NOMS[q.numero - 1], p = q.points[q.numero - 1];
        if (q.numero < 4) return [{ texte: 'On place l’équerre pour que les côtés de son angle droit passent par A et par B.', instruments: { equerre: g3.equerre(p, A, B) } },
          { texte: 'Le point ' + n + ' est au sommet de l’angle droit : l’angle ' + 'A' + n + 'B est droit.', objets: [g3.point(p, n), g3.seg(A, p), g3.seg(B, p)] }];
        if (q.numero === 4) return [{ texte: 'La pointe est en I ; on écarte la mine jusqu’à A, puis on fait un tour complet.', instruments: { compas: g3.compas(I, A) }, objets: [g3.cercle(I, A)] }];
        return [{ texte: '[IA], [IB] et [IC] sont des rayons du même cercle.', objets: [g3.seg(I, q.points[0])] }];
      },
      explication: function (q) {
        return q.numero < 4 ? 'Voici une position possible. Il y en a beaucoup d’autres !' : q.numero === 4 ? 'Le cercle passe aussi par B, C, D et E.' : 'Un triangle est rectangle quand un de ses côtés est un diamètre de son cercle circonscrit ; ce côté est l’hypoténuse.';
      },
      consigne: function (q, champ) {
        const n = NOMS[q.numero - 1];
        if (q.numero < 4) return 'Place un point ' + n + (q.numero > 1 ? ', loin des autres,' : '') + ' pour que le triangle AB' + n + ' soit rectangle en ' + n + '.';
        if (q.numero === 4) return 'I est le milieu de [AB]. Trace le cercle de centre I passant par A. Que remarques-tu ?';
        return [MEP.html('p', {}, 'Observe la figure, puis complète.'), MEP.g3.phrase('Si un triangle est {m1}, alors le milieu de son hypoténuse est le centre de son cercle circonscrit.', champ), MEP.g3.phrase('Si un triangle est inscrit dans un cercle et a un côté pour diamètre, alors il est {m2}.', champ)];
      },
      aide: function (zone, q) {
        g3.liseAide(zone, 'Pour placer un point :', ['Pose l’équerre et fais-la tourner : un côté de l’angle droit doit passer par A, l’autre par B.', 'Marque le sommet de l’angle droit avec le crayon.'], 'Pour compléter les phrases, regarde les triangles de la figure et leur codage : où est leur côté [AB] dans le cercle ?');
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
