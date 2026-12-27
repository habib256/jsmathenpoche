/*
 * 6G8s2ex3.js — « Compter les unités de longueur (bis) »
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
    id: '6G8s2ex3',
    titre: 'Compter les unités de longueur (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', mm: 'Il faut convertir ta réponse en cm !' },
    messages: { faux: 'Faux !', aire: 'Tu confonds avec l’aire !', unite: 'Attention à l’unité de longueur utilisée !' },
    tirer: function (numero, alea) {
      const c = alea.entier, t = {
        4: ['losange', c(1, 3)], 5: ['losange', c(1, 3)], 6: ['penche', c(1, 3)], 7: ['bateau', c(2, 5)], 8: ['moulin', c(1, 2)], 9: ['fleche', c(1, 2)], 10: ['escalier', c(2, 4)]
      }[numero];
      if (t) return { forme: t[0], taille: [t[1]] };
      let l, h;
      do { h = c(2, 6); l = c(2, 9); } while (l === h);
      return { forme: 'rectangle', taille: [l, h] };
    },
    contour: function (q) { return MEP.aires.FORMES[q.forme].apply(null, q.taille); },
    // Un carreau mesure 0,4 cm sur 0,3 cm, et sa diagonale 0,5 cm (4, 3 et 5 mm).
    millimetres: function (q) { const m = MEP.aires.mesurerForme(exo.contour(q)); return 4 * m[0] + 3 * m[1] + 5 * m[2]; },
    attendu: function (q) { return MEP.decimal(exo.millimetres(q), 1); },
    // Aire en carreaux, pour reconnaître la confusion entre aire et périmètre.
    carreaux: function (q) { return MEP.nb(MEP.airePolygone(exo.contour(q).map(function (p) { return [2 * p[0], 2 * p[1]]; })) / 8); },
    pieges: function (q) { return [[exo.millimetres(q), 'mm'], [exo.carreaux(q), 'aire'], [MEP.aires.mesurerForme(exo.contour(q)).reduce(function (s, n) { return s + n; }, 0), 'unite']]; },
    verifier: function (q, r) { return MEP.aires.verifier(r, exo.attendu(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.attendu(q)); },
    exemples: function (q) { return MEP.aires.exemples(exo.attendu(q), exo.pieges(q)); },
    explication: function (q) {
      const A = MEP.aires, m = A.mesurerForme(exo.contour(q)), mm = [4, 3, 5], l = [], s = [];
      ['horizontal', 'vertical', 'diagonale'].forEach(function (nom, i) {
        if (!m[i]) return;
        const pl = m[i] > 1;
        l.push(m[i] + (i === 2 ? ' ' + nom + (pl ? 's' : '') : ' côté' + (pl ? 's ' : ' ') + (pl ? nom.replace(/al$/, 'aux') : nom)) + ' de ' + A.cm(MEP.decimal(mm[i], 1)));
        s.push(m[i] + ' × ' + MEP.decimal(mm[i], 1).texte());
      });
      return 'Le contour est formé de ' + l.join(', ').replace(/, ([^,]+,\d[^,]*)$/, ' et $1') + '. ' + s.join(' + ') + ' = ' + exo.attendu(q).texte() + '. Le périmètre est ' + A.cm(exo.attendu(q)) + '.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Tous les carreaux ont les dimensions indiquées à gauche. Détermine le périmètre de la figure coloriée.'), p(['Le périmètre de cette figure est ', champ('reponse'), ' cm.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Périmètre en centimètres' },
    // Un carreau agrandi avec ses dimensions.
    modele: function (g, x, y, k) {
      const A = MEP.aires, w = 40 * k, h = 30 * k;
      MEP.svg('rect', { 'class': 'cartouche', x: x - 78, y: y - 22, width: w + 100, height: h + 64, rx: 8 }, g);
      MEP.svg('path', { 'class': 'trait', style: 'fill:#dce9f5;stroke-width:2.5', d: 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h' + -w + 'ZL' + (x + w) + ' ' + (y + h) }, g);
      A.ecrire(g, x - 8, y + h / 2, '0,3 cm', 'a-droite');
      A.ecrire(g, x + w / 2, y + h + 20, '0,4 cm');
      const t = MEP.svg('text', { 'class': 'legende', style: 'font-weight:bold;font-size:20px', transform: 'translate(' + (x + w / 2 + 8) + ' ' + (y + h / 2 - 12) + ') rotate(36.87)' }, g, '0,5 cm');
      return t;
    },
    figure: function (q, zone) {
      MEP.aires.quadriller(zone, { colonnes: 16, lignes: 9, pasX: 48, pasY: 36, gauche: 5, formes: [exo.contour(q)], titre: 'Figure sur un quadrillage de carreaux de 0,4 cm sur 0,3 cm, de diagonale 0,5 cm',
        unites: function (g) { exo.modele(g, 108, 110, 2.9); } });
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:440px' });
      zone.append(A.p('Un carreau est un rectangle : son côté horizontal, son côté vertical et sa diagonale n’ont pas la même longueur.'), d);
      A.quadriller(d, { colonnes: 7, lignes: 4, pasX: 48, pasY: 36, gauche: 0, formes: [[[0, 0], [2, 0], [3, 1], [3, 2], [0, 2]]], titre: 'Figure à cinq côtés' });
      zone.append(A.liste(['Fais le tour de la figure. Compte à part les côtés horizontaux, les côtés verticaux et les diagonales.', 'Ici : 5 côtés horizontaux de 0,4 cm, 3 côtés verticaux de 0,3 cm et 1 diagonale de 0,5 cm.', '5 × 0,4 + 3 × 0,3 + 1 × 0,5 = 2 + 0,9 + 0,5 = 3,4. Le périmètre est 3,4 cm.', 'Compter les carreaux donnerait l’aire, pas le périmètre.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
