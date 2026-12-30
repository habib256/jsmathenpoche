/*
 * 5G4arcs.js — longueur d’un arc et aire d’un secteur, par proportionnalité (5G4s6ex2 et 5G4s6ex3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// aire : false pour l'arc, true pour le secteur. r : rayon en dixièmes de centimètre ; k : l'angle vaut k dixièmes de tour, soit 36 × k degrés.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  MEP.arcs5 = function (aire) {
    const D = function (n, d) { return MEP.decimal(n, d); }, t = function (n) { return MEP.aires.texte(n); }, unite = aire ? 'cm²' : 'cm';
    const X = {
      tirer: function (numero, alea) { return { r: numero < 3 ? 10 : alea.entier(10, 29), k: numero + 1 }; },
      angle: function (q) { return 36 * q.k; },
      entier: function (q) { return aire ? D(q.r * q.r, 2) : D(2 * q.r, 1); }, // nombre devant π pour 360°
      part: function (q, k) { return X.entier(q).fois(D(k === undefined ? q.k : k, 1)); },
      pieges: [
        function (q) { return { autre: aire ? D(2 * q.r, 1) : D(q.r * q.r, 2), rayon: D(q.r, 1) }; },
        function (q) { return { entier: X.entier(q), reste: X.part(q, 10 - q.k) }; }
      ],
      verifier: function (rang, bon) {
        return function (q, r) {
          const lu = MEP.decimaux.lire(r), p = X.pieges[rang](q);
          if (lu.code) return lu.code;
          if (lu.valeur.egale(bon(q))) return 'juste';
          return Object.keys(p).filter(function (n) { return lu.valeur.egale(p[n]); })[0] || 'faux';
        };
      },
      exemples: function (rang, bon) {
        return function (q) {
          const s = MEP.saisi(bon(q)), p = X.pieges[rang](q), v = X.verifier(rang, bon);
          return [s + ',', '0' + s, MEP.saisi(bon(q).plus(50)), MEP.saisi(bon(q).fois(3))].concat(Object.keys(p).map(function (n) { return MEP.saisi(p[n]); })).map(function (x) { return [x, v(q, x)]; }).filter(function (x) { return x[1] !== 'juste'; });
        };
      },
      tableau: function (q, champ, rang) {
        const cellule = function (contenu) { return MEP.html('span', { style: Array.isArray(contenu) ? '' : 'white-space:nowrap' }, contenu); }, h = aire ? 'Aire (en cm²)' : 'Longueur (en cm)';
        const fois = function (c) { return MEP.html('span', { style: 'display:inline-flex;align-items:center;white-space:nowrap' }, [MEP.html('span', { style: 'max-width:100px;white-space:normal' }, c), MEP.html('span', { style: 'margin-left:6px' }, '× π')]); }; // « × π » reste à côté de la case ; la réponse barrée passe dessous
        const l = [['Angle (en degrés)', '360'], [h, cellule(rang ? t(X.entier(q)) + ' × π' : fois(champ('reponse')))]];
        if (rang) { l[0].push(String(X.angle(q))); l[1].push(cellule(fois(champ('reponse')))); }
        return MEP.tableauProportionnel(l);
      },
      consigne: function (q) { return [MEP.aires.p((aire ? 'Un disque' : 'Un cercle') + ' a pour rayon ' + t(D(q.r, 1)) + ' cm.')]; },
      figure: function (q, zone, avec) {
        const svg = MEP.aires.feuille(zone, 420, 330, (aire ? 'Disque' : 'Cercle') + ' de rayon ' + t(D(q.r, 1)) + ' cm' + (avec ? (aire ? ', secteur' : ', arc') + ' d’angle ' + X.angle(q) + '° tracé en rouge' : '')), O = [210, 165], R = 135, a = X.angle(q);
        const pt = function (d, r) { return [O[0] + r * Math.cos(d * Math.PI / 180), O[1] - r * Math.sin(d * Math.PI / 180)]; }, S = MEP.svg;
        S('circle', { 'class': aire ? 'forme' : 'trait', style: aire ? '' : 'fill:none', cx: O[0], cy: O[1], r: R }, svg);
        const rayon = function (d, style) { MEP.aires.trait(svg, O, pt(d, R)).setAttribute('style', style); };
        if (avec) {
          const u = pt(0, R), v = pt(a, R), arc = 'M' + u.join(' ') + 'A' + R + ' ' + R + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + v.join(' ');
          S('path', { d: arc + (aire ? 'L' + O.join(' ') + 'Z' : ''), style: 'stroke:#a81414;stroke-width:5;fill:' + (aire ? '#f3b0a0;fill-opacity:.8' : 'none') }, svg);
          if (!aire) [0, a].forEach(function (d) { rayon(d, 'stroke-dasharray:7 5'); });
          const x = pt(0, 30), y = pt(a, 30);
          S('path', { d: 'M' + x.join(' ') + 'A30 30 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + y.join(' '), 'class': 'trait', style: 'fill:none' }, svg);
          const m = pt(a / 2, 58);
          MEP.aires.cartouche(svg, m[0], m[1], a + '°');
          const n = pt(-60, R * .55);
          rayon(-60, 'stroke:#0b4f9e');
          MEP.aires.cartouche(svg, n[0] + 34, n[1], t(D(q.r, 1)) + ' cm');
        } else { rayon(0, 'stroke:#0b4f9e'); MEP.aires.cartouche(svg, 278, 143, t(D(q.r, 1)) + ' cm'); }
        MEP.croix(O[0], O[1], svg);
      },
      temps: function () {
        const P = MEP.aires.p, saisie = { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Nombre devant π' }, part = function (q) { return X.part(q); };
        return [
          { titre: aire ? 'Le disque entier' : 'Le cercle entier', saisie: saisie, essais: 2,
            consigne: function (q, champ) { return [P(aire ? 'Le disque entier est un secteur d’angle 360°. Complète avec son aire exacte.' : 'Le cercle entier est un arc d’angle 360°. Complète avec sa longueur exacte.'), X.tableau(q, champ, 0)]; },
            figure: function (q, zone) { X.figure(q, zone, false); },
            verifier: X.verifier(0, X.entier), exemples: X.exemples(0, X.entier), solution: function (q) { return MEP.saisi(X.entier(q)); },
            messages: { faux: aire ? 'Rappelle-toi la formule qui donne l’aire d’un disque !' : 'Rappelle-toi la formule qui donne la longueur d’un cercle !',
              autre: aire ? 'Tu as calculé la longueur du cercle, pas l’aire du disque !' : 'Tu as calculé l’aire du disque, pas la longueur du cercle !', rayon: aire ? 'Dans la formule, on multiplie deux fois par le rayon !' : 'Et le 2 de la formule ?' },
            explication: function (q) { const r = t(D(q.r, 1)); return (aire ? 'Aire du disque = π × r × r = π × ' + r + ' × ' + r : 'Longueur du cercle = 2 × π × r = 2 × π × ' + r) + ' = ' + t(X.entier(q)) + ' × π, donc ' + t(X.entier(q)) + ' × π ' + unite + '.'; } },
          { titre: aire ? 'Le secteur' : 'L’arc', saisie: saisie, essais: 2,
            consigne: function (q, champ) { return [P('Calcule ' + (aire ? 'l’aire du secteur' : 'la longueur de l’arc') + ' d’angle ' + X.angle(q) + '°, en rouge. Garde π dans ta réponse.'), X.tableau(q, champ, 1)]; },
            figure: function (q, zone) { X.figure(q, zone, true); },
            verifier: X.verifier(1, part), exemples: X.exemples(1, part), solution: function (q) { return MEP.saisi(part(q)); },
            messages: { entier: aire ? 'C’est l’aire du disque entier !' : 'C’est la longueur du cercle entier !', reste: aire ? 'Tu as calculé l’aire de l’autre secteur !' : 'Tu as calculé la longueur de l’autre arc !' },
            explication: function (q) {
              const e = t(X.entier(q)), a = X.angle(q);
              return (aire ? 'L’aire du secteur' : 'La longueur de l’arc') + ' est proportionnelle à la mesure de l’angle. ' + a + ' ÷ 360 = ' + t(D(q.k, 1)) + ', donc on multiplie ' + e + ' × π par ' + t(D(q.k, 1)) + ' : ' + e + ' × ' + t(D(q.k, 1)) + ' = ' + t(part(q)) + '. Réponse : ' + t(part(q)) + ' × π ' + unite + '.';
            } }
        ];
      },
      aide: function (zone) {
        const A = MEP.aires;
        zone.append(A.p((aire ? 'L’aire d’un secteur est proportionnelle' : 'La longueur d’un arc de cercle est proportionnelle') + ' à la mesure de son angle : si l’angle est deux fois plus grand, ' + (aire ? 'l’aire' : 'la longueur') + ' l’est aussi.'),
          A.liste([aire ? 'Le disque entier est un secteur d’angle 360°. Son aire est π × r × r.' : 'Le cercle entier est un arc d’angle 360°. Sa longueur est 2 × π × r.',
            aire ? 'Exemple : pour un rayon de 4 cm, l’aire du disque est π × 4 × 4 = 16 × π cm².' : 'Exemple : pour un rayon de 4 cm, la longueur du cercle est 2 × π × 4 = 8 × π cm.',
            'Pour un angle de 90° : 90 = 360 ÷ 4, donc on divise aussi par 4. ' + (aire ? '16 ÷ 4 = 4 : l’aire du secteur est 4 × π cm².' : '8 ÷ 4 = 2 : la longueur de l’arc est 2 × π cm.'),
            'Pour un autre angle, divise-le par 360 : tu obtiens le nombre par lequel il faut multiplier.']));
      }
    };
    return X;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
