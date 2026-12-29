/*
 * 5G3s2ex5.js — « Parallélogramme ou pas ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Chaque croquis : f(v) renvoie le codage de ABCD (O : croisement des diagonales) ; v : longueurs a, b, c différentes, angle g de 60° à 80°.
  // cotes, marques : [AB, BC, CD, DA] ; demis, demisMarques : [OA, OB, OC, OD] ; angles, droits : sommets [A, B, C, D] ; par : côtés parallèles.
  const NON = [
    [function (v) { return { demis: [v.a, 0, v.b, 0] }; }, 'les diagonales ne se coupent pas en leur milieu'],
    [function (v) { return { demisMarques: [1, 0, 1, 0], demis: [0, v.a, 0, v.b] }; }, 'l’une des diagonales n’est pas coupée en son milieu'],
    [function (v) { return { demis: [v.a, v.b, v.a, v.c] }; }, 'l’une des diagonales n’est pas coupée en son milieu'],
    [function (v) { return { cotes: [v.a, 0, v.b, 0] }; }, 'deux côtés opposés n’ont pas la même longueur'],
    [function (v) { return { cotes: [v.a, 0, v.b, 0], par: ['AB'] }; }, 'deux côtés opposés n’ont pas la même longueur'],
    [function (v) { return { marques: [1, 0, 1, 0], cotes: [0, v.a, 0, v.b] }; }, 'deux côtés opposés n’ont pas la même longueur'],
    [function (v) { return { cotes: [0, v.a, 0, v.b], par: ['AB'] }; }, 'deux côtés opposés n’ont pas la même longueur'],
    [function (v) { return { cotes: v.b < 3 * v.a ? [v.a, v.a, v.a, v.b] : [v.b, v.b, v.b, v.a] }; }, 'deux côtés opposés n’ont pas la même longueur'],
    [function (v) { return { cotes: [v.a, v.b, v.a, v.c] }; }, 'deux côtés opposés n’ont pas la même longueur'],
    [function (v) { return { angles: [v.g, 0, v.g + 15, 0] }; }, 'deux angles opposés n’ont pas la même mesure'],
    [function (v) { return { angles: [v.g, 180 - v.g, v.g + 10, 170 - v.g] }; }, 'les angles opposés n’ont pas la même mesure'],
    [function (v) { return { angles: [v.g, v.g, 180 - v.g, 180 - v.g] }; }, 'les angles opposés n’ont pas la même mesure'],
    [function (v) { return { angles: [v.g, 180 - v.g, 180 - v.g, 0] }; }, 'deux angles opposés n’ont pas la même mesure'],
    [function (v) { return { angles: [v.g, v.g + 10, 0, 0] }; }, 'deux angles consécutifs ne sont pas supplémentaires (leur somme n’est pas 180°)'],
    [function (v) { return { droits: [1, 1, 0, 0], angles: [0, 0, v.g, 0] }; }, 'deux angles opposés n’ont pas la même mesure'],
    [function (v) { return { droits: [1, 0, 0, 0], angles: [0, 0, v.g, 0] }; }, 'deux angles opposés n’ont pas la même mesure'],
    [function (v) { return { droits: [1, 0, 0, 0], angles: [0, v.g, 0, 0] }; }, 'deux angles consécutifs ne sont pas supplémentaires (leur somme n’est pas 180°)']
  ];
  const OUI = [
    [function () { return { marques: [1, 2, 1, 2] }; }, 'ses côtés opposés ont la même longueur'],
    [function () { return { marques: [1, 1, 1, 1] }; }, 'ses côtés opposés ont la même longueur ; c’est même un losange'],
    [function (v) { return { cotes: [v.a, v.b, v.a, v.b] }; }, 'ses côtés opposés ont la même longueur'],
    [function (v) { return { cotes: [v.a, v.a, v.a, v.a] }; }, 'ses côtés opposés ont la même longueur ; c’est même un losange'],
    [function (v) { return { marques: [1, 0, 1, 0], cotes: [0, v.a, 0, v.a] }; }, 'ses côtés opposés ont la même longueur'],
    [function () { return { demisMarques: [1, 2, 1, 2] }; }, 'ses diagonales se coupent en leur milieu'],
    [function (v) { return { demis: [v.a, v.b, v.a, v.b] }; }, 'ses diagonales se coupent en leur milieu'],
    [function (v) { return { demisMarques: [1, 0, 1, 0], demis: [0, v.a, 0, v.a] }; }, 'ses diagonales se coupent en leur milieu'],
    [function () { return { demisMarques: [1, 1, 1, 1] }; }, 'ses diagonales se coupent en leur milieu ; c’est même un rectangle'],
    [function () { return { marques: [1, 0, 1, 0], par: ['AB'] }; }, 'deux côtés opposés sont parallèles et de même longueur'],
    [function (v) { return { cotes: [v.a, 0, v.a, 0], par: ['AB'] }; }, 'deux côtés opposés sont parallèles et de même longueur'],
    [function () { return { par: ['AB', 'BC'] }; }, 'ses côtés opposés sont parallèles deux à deux'],
    [function () { return { droits: [1, 1, 1, 0] }; }, 'trois angles droits en font un rectangle, qui est un parallélogramme'],
    [function () { return { droits: [1, 1, 1, 1] }; }, 'quatre angles droits en font un rectangle, qui est un parallélogramme'],
    [function () { return { anglesMarques: [1, 2, 1, 2] }; }, 'ses angles opposés ont la même mesure'],
    [function (v) { return { angles: [v.g, 180 - v.g, v.g, 180 - v.g] }; }, 'ses angles opposés ont la même mesure'],
    [function (v) { return { angles: [v.g, 0, v.g, 180 - v.g] }; }, 'le quatrième angle se calcule : les angles opposés ont la même mesure']
  ];
  const DOUTE = [
    [function () { return { marques: [1, 0, 1, 0] }; }, 'on ne sait rien des deux autres côtés'],
    [function () { return { par: ['AB'] }; }, 'on ne sait rien des deux autres côtés : ce peut être un trapèze'],
    [function () { return { marques: [0, 1, 0, 1], par: ['AB'] }; }, 'ce peut être un trapèze dont deux côtés ont la même longueur'],
    [function () { return { demisMarques: [1, 0, 1, 0] }; }, 'on ne sait rien de l’autre diagonale'],
    [function () { return { anglesMarques: [1, 0, 1, 0] }; }, 'on ne sait rien des deux autres angles'],
    [function () { return { droits: [1, 0, 1, 0] }; }, 'on ne sait rien des deux autres angles'],
    [function () { return { marques: [1, 2, 2, 1] }; }, 'ce peut être un cerf-volant ou un losange']
  ];
  const VERDICTS = { non: 'ce n’est pas un parallélogramme', oui: 'c’est un parallélogramme', doute: 'on ne peut pas savoir' };
  // Trois formes tracées à main levée : elles ne disent rien de la vraie figure.
  const FORMES = [[[78, 40], [204, 48], [168, 144], [37, 138]], [[40, 46], [166, 38], [206, 138], [76, 147]], [[42, 50], [192, 40], [199, 136], [49, 146]]];
  const COTES = ['AB', 'BC', 'CD', 'DA'], DEMIS = ['AO', 'BO', 'CO', 'DO'], ANGLES = ['DAB', 'ABC', 'BCD', 'CDA'];

  const croquis = function (d) {
    const P = {}, pts = FORMES[d.forme], c = d.code, f = { points: P, polygones: ['ABCD'], lettres: false, segments: [], tirets: [], marques: {}, mesures: {}, angles: {}, droits: [], centre: MEP.g3.centre(pts) };
    'ABCD'.split('').forEach(function (n, i) { P[n] = pts[i]; });
    P.O = MEP.g3.croisement(P.A, P.C, P.B, P.D);
    if (c.demis || c.demisMarques) f.segments = ['AC', 'BD'];
    [0, 1, 2, 3].forEach(function (i) {
      if (c.marques && c.marques[i]) f.marques[COTES[i]] = c.marques[i];
      if (c.demisMarques && c.demisMarques[i]) f.marques[DEMIS[i]] = c.demisMarques[i];
      if (c.cotes && c.cotes[i]) f.mesures[COTES[i]] = MEP.g3.cm(c.cotes[i], 0);
      if (c.angles && c.angles[i]) f.angles[ANGLES[i]] = { texte: c.angles[i] + '°', rayon: 18 };
      if (c.anglesMarques && c.anglesMarques[i]) f.angles[ANGLES[i]] = { traits: c.anglesMarques[i], rayon: 22 };
      if (c.droits && c.droits[i]) f.droits.push(ANGLES[i]);
    });
    (c.par || []).forEach(function (s) { // les droites qui portent les côtés parallèles, en pointillés
      [s, s === 'AB' ? 'CD' : 'DA'].forEach(function (t) {
        const a = P[t[0]], b = P[t[1]], l = MEP.g3.distance(a, b), u = [(b[0] - a[0]) / l * 26, (b[1] - a[1]) / l * 26];
        P[t + 1] = [a[0] - u[0], a[1] - u[1]]; P[t + 2] = [b[0] + u[0], b[1] + u[1]];
        f.tirets.push([t[0], t + 1], [t[1], t + 2]);
      });
    });
    return { figure: f, demis: c.demis };
  };

  const exo = {
    id: '5G3s2ex5',
    titre: 'Parallélogramme ou pas ?',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Il faut toucher au moins un quadrilatère !' },
    messages: { faux: 'Des erreurs, regarde bien les codages !' },
    preparer: function (alea) { return alea.melange([1, 1, 2, 2, 3]); }, // nombre de « non » de chaque question
    tirer: function (numero, alea, partie) {
      const n = partie.serie[numero - 1], reste = OUI.map(function (x, i) { return ['oui', i]; }).concat(DOUTE.map(function (x, i) { return ['doute', i]; }));
      const choix = alea.parmi(n, NON.map(function (x, i) { return ['non', i]; })).concat(alea.parmi(3 - n, reste)), formes = alea.melange([0, 1, 2]);
      return { figures: alea.melange(choix).map(function (c, i) {
        const l = alea.parmi(3, [2, 3, 4, 5, 6]), d = { non: NON, oui: OUI, doute: DOUTE }[c[0]][c[1]];
        return { verdict: c[0], raison: d[1], code: d[0]({ a: l[0], b: l[1], c: l[2], g: 5 * alea.entier(12, 16) }), forme: formes[i] };
      }) };
    },
    verifier: function (q, r) { return !r.length ? 'vide' : r.join() === exo.solution(q).join() ? 'juste' : 'faux'; },
    solution: function (q) { return ['1', '2', '3'].filter(function (n, i) { return q.figures[i].verdict === 'non'; }); },
    autresJustes: function (q) { const s = exo.solution(q); return s.length === 3 ? [s] : []; }, // toutes les figures : rien à ajouter
    explication: function () { return 'La raison est écrite sous les figures.'; },
    consigne: function () { return 'D’après les codages, touche le ou les quadrilatères dont tu es certain que ce ne sont pas des parallélogrammes.'; },
    saisie: { type: 'cases', colonnes: 3, choix: [['1', 'Figure 1'], ['2', 'Figure 2'], ['3', 'Figure 3']] },
    exemples: function (q) {
      const juste = exo.solution(q).join();
      return [['1'], ['2'], ['3'], ['1', '2'], ['1', '3'], ['2', '3'], ['1', '2', '3']].map(function (r) { return [r, r.join() === juste ? 'juste' : 'faux']; });
    },
    figure: function (q, zone, champ) {
      const l = q.figures.map(croquis);
      MEP.g3.croquis(zone, champ('reponse'), [-4, 12, 250, 160], l.map(function (c) { return c.figure; }));
      // Les longueurs des demi-diagonales s'écrivent à côté d'elles.
      [].forEach.call(zone.querySelectorAll('svg.schema'), function (svg, i) {
        const P = l[i].figure.points;
        (l[i].demis || []).forEach(function (v, k) {
          if (!v) return;
          // chaque longueur se place du côté du sommet suivant : jamais deux dans le même triangle
          const s = P['ABCD'[k]], suivant = P['BCDA'[k]], p = MEP.g3.aCote(s, P.O, [2 * s[0] - suivant[0], 2 * s[1] - suivant[1]], 40, 14, 2);
          MEP.g3.ecrire(p, MEP.g3.cm(v, 0), svg);
        });
      });
      zone.append(MEP.html('p', { 'class': 'mode' }, 'Figures à main levée ; aucun quadrilatère n’est croisé.' + (q.figures.some(function (f) { return f.code.par; }) ? ' Les droites en pointillés, sur une même figure, sont parallèles' + (q.figures.some(function (f) { return f.code.par && f.code.par.length > 1; }) ? ' deux à deux.' : '.') : '')));
      let fait = false;
      return { bloquer: function () {
        if (fait) return;
        fait = true;
        zone.append(MEP.html('ul', {}, q.figures.map(function (f, i) { return MEP.html('li', {}, 'Figure ' + (i + 1) + ' : ' + VERDICTS[f.verdict] + ' ; ' + f.raison + '.'); })));
      } };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 460, 175], 'Un parallélogramme EFGH et ses diagonales qui se coupent en O', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [120, 35], F: [370, 35], G: [320, 140], H: [70, 140], O: [220, 87.5] }, polygones: ['EFGH'], segments: ['EG', 'FH'], marques: { EF: 1, GH: 1, FG: 2, HE: 2 }, centre: [220, 87.5], lettres: { O: [0, 22] } });
      zone.append(h('p', {}, 'Un parallélogramme a toujours : ses côtés opposés parallèles et de même longueur, ses angles opposés de même mesure, deux angles consécutifs supplémentaires, ses diagonales qui se coupent en leur milieu.'),
        h('p', {}, 'Si le codage montre qu’une seule de ces propriétés est fausse, tu es certain que ce n’est pas un parallélogramme. Exemple : EF = 5 cm et GH = 7 cm.'),
        h('p', {}, 'Si le codage ne dit pas tout, demande-toi : « Est-ce que ce pourrait quand même être un parallélogramme ? » Dans ce cas, ne le touche pas. Ne te fie pas à l’allure du dessin.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
