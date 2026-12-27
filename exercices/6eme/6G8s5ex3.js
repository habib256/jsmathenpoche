/*
 * 6G8s5ex3.js — « Aires de figures usuelles »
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
    id: '6G8s5ex3',
    titre: 'Aires de figures usuelles',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', moitie: 'N’oublie pas de diviser par 2 !' },
    noms: { parallelogramme: 'ce parallélogramme', losange: 'ce losange', isocele: 'ce triangle isocèle', trapeze: 'ce trapèze rectangle', triangle: 'ce triangle' },
    // Deux questions par figure : longueurs écrites, puis longueurs à mesurer. larg : hauteur (ou petite diagonale, petite base) ; long : base.
    tirer: function (numero, alea) {
      const e = alea.entier, forme = Object.keys(exo.noms)[Math.floor((numero - 1) / 2)], regle = numero % 2 === 0, q = { forme: forme, regle: regle };
      if (forme === 'trapeze' && !regle) { q.larg = 2 * e(2, 4); q.long = q.larg + 3; q.haut = q.larg - 2; return q; }
      const m = numero === 8 ? [2, 10, 2, 10] : numero === 10 ? [2, 9, 2, 10] : [2, 6, 2, numero === 4 || numero === 6 ? 8 : 9];
      do { q.larg = e(m[0], m[1]); q.long = e(m[2], m[3]); if (numero === 8) q.haut = e(2, 4); } while (q.larg >= q.long || q.haut === q.larg || q.haut === q.long);
      if (forme === 'triangle') q.pied = e(1, q.long - 1);
      return q;
    },
    regle: function (q) { return q.regle; },
    produit: function (q) { return q.forme === 'trapeze' ? q.haut * (q.larg + q.long) : q.larg * q.long; },
    aire: function (q) { return q.forme === 'parallelogramme' ? MEP.nb(exo.produit(q)) : MEP.decimal(exo.produit(q) * 5, 1); },
    pieges: function (q) { return q.forme === 'parallelogramme' ? [] : [[exo.produit(q), 'moitie']]; },
    verifier: function (q, r) { return !r || !r.texte ? 'vide' : MEP.aires.verifier(r.texte, exo.aire(q), exo.pieges(q)); },
    solution: function (q) { return MEP.saisi(exo.aire(q)); },
    textes: function (q) { return MEP.aires.exemples(exo.aire(q), exo.pieges(q)).concat([[MEP.saisi(exo.aire(q).plus('0,5')), exo.pieges(q).some(function (p) { return exo.aire(q).plus('0,5').egale(p[0]); }) ? 'moitie' : 'faux'], ['', 'vide']]); },
    // Dessin à l'échelle, 30 unités = 1 cm. cotes : [point, point, longueur, place du texte] ; interieurs : traits en pointillés ; droits : angles droits.
    plan: function (q) {
      const u = 30, X = 360, Y = 178, l = q.larg * u, L = q.long * u, H = (q.haut || 0) * u;
      if (q.forme === 'parallelogramme') {
        const x = X - L / 2, a = [x, Y - l / 2], b = [x + L, Y - l / 2], c = [x + l, Y + l / 2], d = [x + l - L, Y + l / 2], p = [x, Y + l / 2];
        return { sommets: [a, b, c, d], interieurs: [[a, p]], droits: [[p, a, c]], cotes: [[a, b, q.long, [0, -20]], [a, p, q.larg, [44, 0]]], correction: [[b, [x + L, Y + l / 2]], [c, [x + L, Y + l / 2]]] };
      }
      if (q.forme === 'losange') {
        const g = [X - l / 2, Y], h = [X, Y - L / 2], d = [X + l / 2, Y], b = [X, Y + L / 2];
        return { sommets: [g, h, d, b], interieurs: [[g, d], [h, b]], droits: [[[X, Y], h, d]], cotes: [[g, d, q.larg, [l / 2 + 40, 0]], [h, b, q.long, [0, -L / 2 - 20]]], correction: exo.cadre(X - l / 2, Y - L / 2, l, L) };
      }
      if (q.forme === 'trapeze') {
        const x = X - L / 2, a = [x, Y - H / 2], b = [x + l, Y - H / 2], c = [x + L, Y + H / 2], d = [x, Y + H / 2];
        return { sommets: [a, b, c, d], interieurs: [], droits: [[a, b, d], [d, a, c]], cotes: [[a, b, q.larg, [0, -20]], [d, c, q.long, [0, 22]], [a, d, q.haut, [-40, 0]]], correction: [[b, [x + l, Y + H / 2]]] };
      }
      const base = q.forme === 'isocele' ? l : L, h = q.forme === 'isocele' ? L : l, x = X - base / 2, s = [q.forme === 'isocele' ? X : x + q.pied * u, Y - h / 2], p = [s[0], Y + h / 2], g = [x, Y + h / 2], d = [x + base, Y + h / 2];
      const large = d[0] - p[0] > 90, cote = q.forme === 'isocele' ? [base / 2 + 40, 0] : large ? [42, h / 2 - 16] : [-42, h / 2 - 16];
      return { sommets: [g, s, d], interieurs: [[s, p]], droits: [[p, s, d]], egaux: q.forme === 'isocele' ? [[g, s], [s, d]] : [], cotes: [[g, d, base / u, [0, 22]], [s, p, h / u, cote]], correction: exo.cadre(x, Y - h / 2, base, h) };
    },
    cadre: function (x, y, l, h) { return [[[x, y], [x + l, y]], [[x + l, y], [x + l, y + h]], [[x + l, y + h], [x, y + h]], [[x, y + h], [x, y]]]; },
    etapes: function (q) {
      if (!q.regle) return [{ texte: exo.idee(q) }];
      return exo.plan(q).cotes.map(function (c) { return MEP.aires.mesurer(c[0], c[1], 'On mesure cette longueur : ' + c[2] + ' cm.'); });
    },
    idee: function (q) {
      return { parallelogramme: 'En déplaçant le triangle de gauche à droite, on obtient un rectangle : aire = base × hauteur.', losange: 'Le losange est la moitié d’un rectangle : aire = diagonale × diagonale ÷ 2.',
        trapeze: 'Le trapèze est formé d’un rectangle et d’un triangle rectangle. On peut aussi calculer (grande base + petite base) × hauteur ÷ 2.' }[q.forme] || 'Le triangle est la moitié d’un rectangle : aire = base × hauteur ÷ 2.';
    },
    explication: function (q) {
      const a = exo.aire(q).texte(), p = exo.produit(q), fin = ' L’aire est ' + MEP.aires.cm2(exo.aire(q)) + '.';
      if (q.forme === 'parallelogramme') return exo.idee(q) + ' ' + q.long + ' × ' + q.larg + ' = ' + a + '.' + fin;
      if (q.forme === 'trapeze') return exo.idee(q) + ' (' + q.long + ' + ' + q.larg + ') × ' + q.haut + ' ÷ 2 = ' + p + ' ÷ 2 = ' + a + '.' + fin;
      return exo.idee(q) + ' ' + q.long + ' × ' + q.larg + ' ÷ 2 = ' + p + ' ÷ 2 = ' + a + '.' + fin;
    },
    consigne: function (q, champ) {
      const A = MEP.aires, l = [A.p((q.regle ? 'Mesure les longueurs utiles avec la règle, puis calcule' : 'Calcule') + ' l’aire de ' + exo.noms[q.forme] + '.')];
      if (/losange|trapeze|parallelogramme/.test(q.forme)) l.push(A.p('Approfondissement : l’aire de cette figure ne s’apprend pas en 6e.', 'mode'));
      if (q.regle) l.push(A.p('Les longueurs utiles sont des nombres entiers de centimètres.', 'mode'));
      return l.concat(A.p(['Aire : ', champ('reponse'), ' cm²']));
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Aire en centimètres carrés' },
    figure: function (q, zone) {
      const A = MEP.aires, d = exo.plan(q);
      return A.planMesure(zone, exo.etapes(q), function (g) {
        A.polygone(g, d.sommets);
        d.interieurs.forEach(function (t) { A.trait(g, t[0], t[1], true); });
        d.droits.forEach(function (t) { A.droit(g, t[0], t[1], t[2]); });
        (d.egaux || []).forEach(function (t) { A.egal(g, t[0], t[1]); });
        if (!q.regle) d.cotes.forEach(function (c) { A.cartouche(g, (c[0][0] + c[1][0]) / 2 + c[3][0], (c[0][1] + c[1][1]) / 2 + c[3][1], A.cm(c[2])); });
      }, !q.regle, function (g) { d.correction.forEach(function (t) { MEP.svg('path', { style: 'fill:none;stroke:#1d6b32;stroke-width:3;stroke-dasharray:9 6', d: 'M' + t[0].join(' ') + 'L' + t[1].join(' ') }, g); }); });
    },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('On compare la figure à un rectangle. Les traits en pointillés de la figure font un angle droit : ce sont des hauteurs ou des diagonales.'),
        A.liste(['Parallélogramme : base × hauteur. La hauteur n’est pas le côté penché.', 'Losange : diagonale × diagonale ÷ 2.', 'Triangle : base × hauteur ÷ 2. La hauteur part d’un sommet et fait un angle droit avec la base.', 'Trapèze : (grande base + petite base) × hauteur ÷ 2.',
          'Exemple : un triangle de base 11 cm et de hauteur 12 cm. 11 × 12 ÷ 2 = 132 ÷ 2 = 66, donc 66 cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
