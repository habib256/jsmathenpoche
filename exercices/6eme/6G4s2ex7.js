/*
 * 6G4s2ex7.js — « Construction d’un angle au degré »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LARGEUR = 460, HAUTEUR = 430, SOMMET = [230, 215], RAYON = 200;
  // Par question, d'après l'original : direction du côté donné (de, à), direction du point rouge au départ.
  const DEPARTS = [[0, 0, -45], [180, 180, -135], [-23, -10, 45], [-173, -160, 135], [10, 23, -45], [160, 173, -135], [10, 23, 45], [150, 164, 135], [-23, -10, -45], [-174, -160, -135]];

  const exo = {
    id: '6G4s2ex7',
    titre: 'Construction d’un angle au degré',
    essais: 2,
    modules: ['rapporteur', 'nombres', 'exercices/communs/6G4mesure'],
    remarques: {
      vide: 'Déplace le point rouge pour construire l’angle !',
      place: 'Il faut utiliser le rapporteur : pose son centre sur le sommet !',
      precis: 'Tu peux être plus précis !'
    },
    messages: { ligne: 'Tu t’es trompé de ligne de graduation !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const d = DEPARTS[numero - 1], cote = alea.entier(d[0], d[1]), ouvert = Math.abs(((d[2] - cote + 540) % 360 + 360) % 360 - 180);
      let m;
      do m = alea.entier(10, 170); while (Math.abs(m - ouvert) < 5); // le point ne part jamais de la bonne place
      return { sommet: SOMMET, cote: cote, depart: d[2], mesure: m };
    },
    ecart: function (q, direction) { return ((direction - q.cote + 540) % 360 + 360) % 360 - 180; },
    // reponse : { bouge, point : direction du point rouge en degrés, position du centre du rapporteur }
    verifier: function (q, r) {
      if (!r.bouge) return 'vide';
      if (!MEP.mesurer.auSommet(q, r.position)) return 'place';
      const m = Math.abs(exo.ecart(q, r.point)); // les deux côtés du côté donné conviennent
      if (Math.abs(m - q.mesure) <= .3) return 'juste';
      if (Math.abs(m - q.mesure) < 3) return 'precis';
      return Math.abs(m - (180 - q.mesure)) <= .3 ? 'ligne' : 'faux';
    },
    solution: function (q) { return q.mesure + '°'; },
    reponseJuste: function (q) { return { bouge: true, point: q.cote + exo.sens(q) * q.mesure, position: q.sommet }; },
    sens: function (q) { return exo.ecart(q, q.depart) < 0 ? -1 : 1; },
    exemples: function (q) {
      const s = exo.sens(q), r = function (m, plus) { return Object.assign({ bouge: true, point: q.cote + m, position: q.sommet }, plus); }, m = q.mesure;
      return [[r(s * (m > 90 ? m - 20 : m + 20)), 180 - m === (m > 90 ? m - 20 : m + 20) ? 'ligne' : 'faux'], [r(s * (180 - m)), Math.abs(180 - 2 * m) < 1 ? 'juste' : Math.abs(180 - 2 * m) < 3 ? 'precis' : 'ligne'], [r(-s * m), 'juste'],
        [r(s * m + 1), 'precis'], [r(s * m, { position: [230, 214] }), 'place'], [r(s * m, { bouge: false }), 'vide']];
    },
    explication: function (q) {
      const d = exo.derniere, m = d && d.q === q ? Math.abs(exo.ecart(q, d.r.point)) : null;
      return (m === null ? '' : 'Ton angle mesure ' + MEP.decimal(Math.round(m * 10), 1).texte() + '°. ') + 'Pour ' + q.mesure + '°, on part du zéro posé sur le côté donné et on suit la même ligne jusqu’à ' + q.mesure + '.';
    },
    consigne: function (q) { return 'Déplace le point rouge pour obtenir un angle de mesure ' + q.mesure + '°.'; },
    saisie: [], // tout se fait sur la figure

    figure: function (q, zone) {
      const h = MEP.html, x = SOMMET[0], y = SOMMET[1];
      const svg = MEP.svg('svg', { viewBox: '0 0 ' + LARGEUR + ' ' + HAUTEUR, 'class': 'mobile' }, zone), scene = MEP.svg('g', { id: 'scene' }, svg);
      if (window.matchMedia('(min-width: 900px)').matches) svg.style.maxHeight = 'calc(100vh - 200px)'; // place des deux rangées de boutons
      const outils = h('div', { 'class': 'outils', role: 'group', 'aria-label': 'Tourner le rapporteur' });
      const reglages = h('div', { 'class': 'outils', role: 'group', 'aria-label': 'Déplacer le point rouge' });
      zone.append(outils, reglages);
      const marque = MEP.svg('g', {}, scene);
      const rapporteur = MEP.creerRapporteur(svg, scene, { largeur: LARGEUR, hauteur: HAUTEUR, position: [140, 150], cible: q.sommet }, outils);
      const correction = MEP.svg('g', { style: 'pointer-events:none' }, scene), cotes = MEP.svg('g', { 'class': 'cotes' }, scene);
      MEP.trait([x, y], MEP.polaire(x, y, RAYON + 10, q.cote), cotes);
      const second = MEP.trait([x, y], [x, y], cotes);
      const point = MEP.svg('g', { 'class': 'point-rouge', style: 'cursor:grab', tabindex: 0, role: 'slider', 'aria-label': 'Point rouge. Flèches : tourner d’un demi-degré.' }, scene);
      const prise = MEP.svg('circle', { 'class': 'prise', r: 20 }, point);
      MEP.svg('circle', { r: 6, style: 'fill:#d3171c;stroke:#fff;stroke-width:1.5' }, point);
      let direction = q.depart, bouge = false, bloque = false, doigt = null, decalage = 0;
      const afficher = function () {
        const p = MEP.polaire(x, y, RAYON, direction);
        MEP.vider(marque);
        MEP.secteur(x, y, 50, q.cote, exo.ecart(q, direction) || .01, marque);
        second.setAttribute('x2', p[0]); second.setAttribute('y2', p[1]);
        point.setAttribute('transform', 'translate(' + p.join(' ') + ')');
      };
      const mener = function (d) {
        if (bloque) return;
        direction = Math.round(d * 2) / 2;
        bouge = true;
        afficher();
      };
      const cap = function (e) {
        const p = svg.createSVGPoint();
        p.x = e.clientX; p.y = e.clientY;
        const r = p.matrixTransform(svg.getScreenCTM().inverse());
        return MEP.direction([x, y], [r.x, r.y]);
      };
      point.addEventListener('pointerdown', function (e) {
        if (bloque || doigt !== null || e.button) return;
        e.stopPropagation();
        doigt = e.pointerId;
        decalage = direction - cap(e); // le point ne saute pas sous le doigt
        point.setPointerCapture(doigt);
      });
      point.addEventListener('pointermove', function (e) { if (e.pointerId === doigt) mener(cap(e) + decalage); });
      ['pointerup', 'pointercancel'].forEach(function (n) { point.addEventListener(n, function (e) { if (e.pointerId === doigt) doigt = null; }); });
      point.addEventListener('keydown', function (e) {
        const pas = { ArrowLeft: -.5, ArrowUp: -.5, ArrowRight: .5, ArrowDown: .5 }[e.key];
        if (pas) { e.preventDefault(); e.stopPropagation(); mener(direction + pas); }
      });
      reglages.append(h('span', { style: 'align-self:center;text-align:center;font-weight:bold;font-size:15px;line-height:1.1' }, 'Point rouge'));
      [['↺ 1°', -1, 'à gauche de 1 degré'], ['↺ ½°', -.5, 'à gauche d’un demi-degré'], ['↻ ½°', .5, 'à droite d’un demi-degré'], ['↻ 1°', 1, 'à droite de 1 degré']].forEach(function (b) {
        reglages.append(h('button', { type: 'button', 'class': 'touche', 'data-point': b[1], 'aria-label': 'Tourner le point rouge ' + b[2], clic: function () { mener(direction + b[1]); } }, b[0]));
      });
      const m = svg.getScreenCTM();
      if (m && m.a) prise.setAttribute('r', Math.max(20, 24 / m.a));
      afficher();
      return {
        lire: function () { const r = { bouge: bouge, point: direction, position: rapporteur.etat().position }; exo.derniere = { q: q, r: r }; return r; },
        corriger: function () { // le bon côté, en vert, du même côté que la réponse
          const sens = exo.ecart(q, direction) < 0 ? -1 : 1;
          rapporteur.poser(q.sommet, MEP.mesurer.rotationJuste({ cote: q.cote, sens: sens }));
          MEP.trait([x, y], MEP.polaire(x, y, RAYON + 12, q.cote + sens * q.mesure), correction).setAttribute('style', 'stroke:#1d6b32;stroke-width:3.5');
        },
        bloquer: function () { bloque = true; rapporteur.bloquer(); }
      };
    },
    aide: function (zone) {
      MEP.mesurer.aide(zone, [
        'Fais glisser le rapporteur pour poser son centre sur le sommet de l’angle.',
        'Tourne-le pour qu’un zéro soit sur le côté déjà tracé.',
        'Pars de ce zéro et suis la même ligne de graduation jusqu’à la mesure demandée. Ici, pour 40°, on part du zéro de droite, ligne intérieure.',
        'Fais glisser le point rouge jusqu’à cette graduation. Les boutons « Point rouge » le déplacent d’un demi-degré ou d’un degré.',
        'Vérifie : un angle de moins de 90° est aigu, un angle de plus de 90° est obtus.'
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
