/*
 * 6G2s1ex3.js — « Droites visiblement parallèles ou perpendiculaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2couleurs']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const S = 'seul';
    // demande : les paires à trouver, dans l'ordre des groupes ; les directions ne sont jamais proches à 0° ou à 90° près.
    const QUESTIONS = [
      { demande: 'par', groupes: [['equerre', 0]], classes: 1, long: 300 },
      { demande: 'perp', groupes: [['equerre', 0]], classes: 1, long: 300 },
      { demande: 'par', groupes: [['par', 0], [S, 1], [S, 2]], classes: 3, long: 300 },
      { demande: 'perp', groupes: [['perp', 0], ['par', 1]], classes: 2, long: 300 },
      { demande: 'deux', groupes: [['par', 0], ['perp', 1]], classes: 2, long: 300 },
      { demande: 'deux', groupes: [['par', 0], ['perp', 1], [S, 2], [S, 3]], classes: 4, long: 250 },
      { demande: 'deux', groupes: [['par', 0], ['perp', 1], [S, 2], [S, 3]], classes: 4, long: 250 },
      { demande: 'quatre', groupes: [['par', 0], ['perp', 1], ['par', 2], ['perp', 3], [S, 4], [S, 5]], classes: 6, long: 200 },
      { demande: 'quatre', groupes: [['par', 0], ['perp', 1], ['par', 2], ['perp', 3], [S, 4], [S, 5]], classes: 6, long: 200 },
      { demande: 'quatre', groupes: [['par', 0], ['perp', 1], ['par', 2], ['perp', 3], [S, 4], [S, 5]], classes: 6, long: 200 }
    ];
    const USAGES = ['parallèles', 'perpendiculaires', 'parallèles', 'perpendiculaires'];
    const COMBIEN = { par: [1, 0], perp: [0, 1], deux: [1, 1], quatre: [2, 2] }; // paires de parallèles, de perpendiculaires

    const exo = {
      id: '6G2s1ex3',
      titre: 'Droites visiblement parallèles ou perpendiculaires',
      essais: 2,
      modules: MODULES,
      remarques: {
        vide: 'Colorie des droites avant de valider !',
        incomplet: 'Ta réponse est incomplète ! Il reste des droites à colorier.',
        double: 'Tu as utilisé plus de deux fois la même couleur !'
      },
      messages: { confusion: 'Tu confonds parallèles et perpendiculaires !', faux: 'Faux !' },
      tirer: function (numero, alea) {
        const s = QUESTIONS[numero - 1], angles = MEP.g2.directions(alea, s.classes, 90);
        // Une moitié des classes tourne d'un quart de tour : toutes les directions du plan servent.
        return { demande: s.demande, lignes: MEP.g2.semer(alea, s.groupes, { angles: angles.map(function (a) { return a + 90 * alea.entier(0, 1); }), long: s.long }) };
      },
      // reponse : { l0: '1', … } ; couleurs 1 et 3 : parallèles ; 2 et 4 : perpendiculaires.
      verifier: function (q, r) {
        const g2 = MEP.g2, voulu = COMBIEN[q.demande], paires = [0, 0], valeurs = q.lignes.map(function (l, i) { return r['l' + i]; }), n = valeurs.filter(Boolean).length;
        let envers = 0;
        if (!n) return 'vide';
        if (n < 2 * (voulu[0] + voulu[1])) return 'incomplet';
        const groupes = [1, 2, 3, 4].map(function (c) { return q.lignes.filter(function (l, i) { return valeurs[i] === String(c); }); });
        if (groupes.some(function (l) { return l.length > 2; })) return 'double';
        groupes.forEach(function (l, k) {
          if (l.length !== 2) return;
          const par = g2.paralleles(l[0], l[1]), perp = g2.perpendiculaires(l[0], l[1]);
          if (k % 2 ? perp : par) paires[k % 2]++;
          else if (par || perp) envers++;
        });
        if (n === 2 * (voulu[0] + voulu[1]) && paires[0] === voulu[0] && paires[1] === voulu[1]) return 'juste';
        return envers ? 'confusion' : 'faux';
      },
      solution: function (q) {
        const g = { par: ['1', '', '1'], perp: ['2', '2', ''], deux: ['1', '1', '2', '2'], quatre: ['1', '1', '2', '2', '3', '3', '4', '4'] }[q.demande];
        return q.lignes.reduce(function (r, l, i) { r['l' + i] = (q.demande === 'par' && q.lignes.length > 3 ? ['1', '1'] : g)[i] || ''; return r; }, {});
      },
      autresJustes: function (q) {
        return q.demande === 'quatre' ? [exo.changer(q, { 1: '3', 3: '1' }), exo.changer(q, { 2: '4', 4: '2' })] : [];
      },
      changer: function (q, vers) { const s = exo.solution(q); Object.keys(s).forEach(function (k) { s[k] = vers[s[k]] || s[k]; }); return s; },
      exemples: function (q) {
        const s = exo.solution(q), mis = Object.keys(s).filter(function (k) { return s[k]; }), l = [[Object.assign({}, s, { [mis[0]]: '' }), 'incomplet']];
        l.push([exo.changer(q, { 1: '2', 2: '1', 3: '4', 4: '3' }), 'confusion']);
        if (mis.length > 2) {
          l.push([Object.assign({}, s, { [mis[0]]: '2' }), 'double'], [Object.assign({}, s, { [mis[0]]: '2', [mis[2]]: '1' }), 'faux']);
        }
        return l;
      },
      explication: function (q) {
        const c = COMBIEN[q.demande];
        return (c[0] ? 'Les parallèles ont la même direction : elles ne se coupent pas, même prolongées. ' : '') + (c[1] ? 'Les perpendiculaires se coupent en formant un angle droit.' : '');
      },
      consigne: function (q) {
        if (q.demande === 'par' || q.demande === 'perp') return 'Colorie deux droites visiblement ' + (q.demande === 'par' ? 'parallèles' : 'perpendiculaires') + '. Choisis la couleur qui convient.';
        return 'Colorie ' + (q.demande === 'deux' ? 'une paire de droites visiblement parallèles et une paire' : 'deux paires de droites visiblement parallèles et deux paires') + ' de droites visiblement perpendiculaires, avec les couleurs indiquées.';
      },
      saisie: [],
      figure: function (q, zone) {
        return MEP.g2.colorier(q, zone, { couleurs: q.demande === 'quatre' ? 4 : 2, usages: USAGES, solution: exo.solution(q), etiquette: q.lignes.length + ' droites à observer',
          droits: function (c) {
            const l = [];
            c.forEach(function (x, i) { const j = c.indexOf(x, i + 1); if (x && j > 0 && x % 2 === 0) l.push([i, j]); });
            return l;
          } });
      },
      regles: function (zone) {
        zone.append(MEP.html('p', {}, 'Chaque couleur a un sens : il est écrit sur son bouton. Colorie les deux droites d’une paire avec la même couleur.'));
        MEP.g2.reglesCouleurs(zone);
      },
      aide: function (zone) {
        const h = MEP.html;
        MEP.g2.schemaPositions(zone, ['parallèles', 'perpendiculaires', 'sécantes']);
        zone.append(h('p', {}, 'Parallèles : les deux droites ne se coupent jamais, même si on les prolonge très loin.'),
          h('p', {}, 'Perpendiculaires : les deux droites se coupent en formant un angle droit. Imagine le coin de ton équerre à cet endroit.'),
          h('p', {}, 'Deux droites peuvent aussi être sécantes sans être perpendiculaires.'));
        exo.regles(zone);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
