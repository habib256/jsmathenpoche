/*
 * 6G2s1ex5.js — « Décodage de parallèles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2codages']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const S = 'seul', P = 'par';
    const QUESTIONS = [
      { semis: [[P, 0], [S, 1], [S, 2], [S, 3]], classes: 4, long: 300, par: 1 },
      { semis: [[P, 0], [S, 1], [S, 2], [S, 3]], classes: 4, long: 300, points: 2, par: 1 },
      { semis: [[P, 0], [S, 1], [S, 2], [S, 3]], classes: 4, long: 320, points: 3, par: 1 },
      { semis: [[P, 0], [P, 1], [P, 2], [P, 3], [P, 4]], classes: 5, long: 215, points: 2, par: 2, haut: 520 },
      { figures: ['parallelogramme'], par: 2 },
      { figures: ['hexagone'], tout: true },
      { figures: ['milieux'], par: 3 },
      { figures: ['sept'], par: 3 },
      { figures: ['trapezes'], tout: true },
      { semis: [[P, 0], [P, 1], [P, 2], [P, 3], [P, 4]], classes: 5, long: 215, points: 2, par: 5, haut: 520 }
    ];
    const NOMBRES = ['', 'Une réponse juste', 'Deux réponses justes', 'Trois réponses justes', 'Quatre réponses justes'];

    const exo = {
      id: '6G2s1ex5',
      titre: 'Décodage de parallèles',
      essais: 2,
      modules: MODULES.concat('champs'),
      remarques: { vide: 'Ta réponse est incomplète !', incomplet: 'Ta réponse est incomplète !', ecriture: 'La notation est incorrecte ! Regarde les consignes.' },
      messages: {
        manque: 'C’est bien, mais ta réponse est incomplète !',
        partiel: 'Des erreurs dans une réponse incomplète !',
        quelques: function (q, r) { return NOMBRES[MEP.g2.compterPaires(q, MEP.g2.lireListe(r.paires), q.par).bonnes] + ', mais il y a des erreurs !'; },
        faux: 'Faux !'
      },
      tirer: function (numero, alea) {
        const g2 = MEP.g2, s = QUESTIONS[numero - 1], q = g2.tirerCodage(alea, s);
        if (s.tout) q.par = g2.relations(q.figure.droites).par.filter(function (p) { return s.figures[0] === 'trapezes' || p[0] < 3; }); // toutes les paires d'une même famille
        if (numero < 4) q.simple = true;
        q.par.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
        return q;
      },
      // reponse : { a, b } aux trois premières questions, puis { paires: '(AB)//(CD);…' }.
      verifier: function (q, r) {
        const g2 = MEP.g2;
        if (q.simple) {
          if (!r.a || !r.b) return r.a || r.b ? 'incomplet' : 'vide';
          const c = g2.compterPaires(q, [[r.a, r.b]], q.par);
          return c.illisible ? 'ecriture' : c.bonnes ? 'juste' : 'faux';
        }
        if (!r.paires) return 'vide';
        const l = g2.lireListe(r.paires);
        if (!l) return 'ecriture';
        const c = g2.compterPaires(q, l, q.par);
        if (c.illisible) return 'ecriture';
        if (!c.fausses) return c.bonnes === q.par.length ? 'juste' : 'manque';
        if (c.bonnes + c.fausses < q.par.length) return 'partiel';
        return c.bonnes ? 'quelques' : 'faux';
      },
      ecrire: function (q, paires) { return paires.map(function (p) { return MEP.g2.nomSimple(q, p[0]) + '//' + MEP.g2.nomSimple(q, p[1]); }).join(';'); },
      solution: function (q) { return q.simple ? { a: MEP.g2.nomSimple(q, q.par[0][0]), b: MEP.g2.nomSimple(q, q.par[0][1]) } : { paires: exo.ecrire(q, q.par) }; },
      autresJustes: function (q) {
        const s = exo.solution(q);
        if (q.simple) return [{ a: s.b, b: s.a }].concat(q.noms ? [] : [{ a: s.a[0] + s.a[2] + s.a[1] + s.a[3], b: s.b }]);
        return [{ paires: exo.ecrire(q, q.par.slice().reverse().map(function (p) { return [p[1], p[0]]; })) + ';' }, { paires: s.paires + ';' + s.paires }];
      },
      exemples: function (q) {
        const g2 = MEP.g2, s = exo.solution(q), n = q.figure.droites.length, l = [], pris = q.par.map(function (p) { return g2.cle(p[0], p[1]); });
        const fausses = [];
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (pris.indexOf(i + '-' + j) < 0) fausses.push([i, j]);
        if (q.simple) return [[{ a: g2.nomSimple(q, fausses[0][0]), b: g2.nomSimple(q, fausses[0][1]) }, 'faux'], [{ a: s.a, b: s.a }, 'faux'], [{ a: s.a.slice(1), b: s.b }, 'ecriture'], [{ a: s.a, b: '' }, 'incomplet']];
        l.push([{ paires: exo.ecrire(q, q.par.slice(1).concat([fausses[0]])) }, 'quelques'], [{ paires: exo.ecrire(q, fausses.slice(0, q.par.length)) }, 'faux'],
          [{ paires: exo.ecrire(q, q.par.slice(1)) }, 'manque'], [{ paires: exo.ecrire(q, [fausses[0]]) }, 'partiel'], [{ paires: s.paires.replace('//', ';') }, 'ecriture'], [{ paires: s.paires.slice(0, -1) }, 'ecriture']);
        return l;
      },
      consigne: function (q, champ) {
        const h = MEP.html;
        if (q.simple) return ['Le codage des couleurs utilisé dans cette figure montre que les droites ', champ('a'), ' et ', champ('b'), ' sont parallèles.'];
        return [h('p', {}, 'Le codage des couleurs te montre des droites parallèles. Note toutes les paires de droites parallèles codées.'), champ('paires')];
      },
      saisie: function (q) {
        const touches = MEP.g2.touchesNoms(q, q.simple ? [] : ['//', ';']);
        return q.simple ? { type: 'champs', touches: touches, champs: { a: { max: 4, etiquette: 'Première droite' }, b: { max: 4, etiquette: 'Deuxième droite' } } }
          : { type: 'champs', touches: touches, champs: { paires: { max: 70, classe: 'long', etiquette: 'Paires de droites parallèles' } } };
      },
      explication: function (q) {
        return MEP.g2.riche(q.par.map(function (p) { return MEP.g2.nomSimple(q, p[0]) + ' // ' + MEP.g2.nomSimple(q, p[1]); }).join(' ; ') + ' : même couleur et même numéro. On peut nommer ' + (q.noms ? 'les droites dans l’ordre que l’on veut.' : 'chaque droite avec deux de ses points, dans l’ordre que l’on veut.'));
      },
      figure: function (q, zone) { MEP.g2.dessinerCodage(zone, q, { par: q.par, perp: [] }); },
      regles: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Une droite se note entre parenthèses, avec deux de ses points : (BF). N’oublie pas les parenthèses.'),
          h('p', {}, 'Pour écrire deux droites parallèles, utilise la touche // : (BF)//(CH).'),
          h('p', {}, 'S’il y a plusieurs paires, sépare-les par un point-virgule : (BF)//(CH);(DC)//(FH).'),
          h('p', {}, 'Si trois droites ont le même codage, elles forment trois paires.'));
      },
      aide: function (zone) {
        const h = MEP.html;
        MEP.g2.schemaCodage(zone, { par: true });
        zone.append(h('p', {}, 'Deux droites parallèles ont le même codage : même couleur et même numéro. Ici, le codage montre que (EF)//(HG).'),
          h('p', {}, 'Les deux autres droites n’ont pas de codage : on ne peut rien dire.'));
        exo.regles(zone);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
