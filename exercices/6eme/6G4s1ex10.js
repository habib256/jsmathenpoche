/*
 * 6G4s1ex10.js — « Placer le bon angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const FIGURES = ['couleurs1', 'couleurs1', 'couleurs2', 'couleurs2', 'couleurs2', 'couleurs3', 'couleurs3', 'couleurs4', 'couleurs4', 'couleurs4']; // une par question
  const COULEURS = [['rouge', '#ef7f7f'], ['orange', '#f0a830'], ['jaune', '#f5e04a'], ['vert', '#7fcf86'], ['bleu', '#6fb1ea'], ['violet', '#c09be6'], ['gris', '#b4bcc4']];
  const RANGS = [0, 1, 2], CHAMPS = ['c1', 'c2', 'c3'];

  const exo = {
    id: '6G4s1ex10',
    titre: 'Placer le bon angle',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G4figures'],
    remarques: {
      vide: 'Choisis une couleur, puis touche un angle de la figure !',
      incomplet: function (q) { return q.figure === 'couleurs1' ? 'Tu dois colorier les trois angles !' : 'Tu dois colorier trois angles !'; }
    },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const F = MEP.figuresAngles, nom = FIGURES[numero - 1], f = F.figure(nom), lettres = alea.lettres(f.points.length);
      const angles = alea.parmi(3, f.angles.map(function (a, i) { return i; }));
      return { figure: nom, lettres: lettres, angles: angles, couleurs: alea.parmi(3, COULEURS.map(function (c, i) { return i; })),
        noms: angles.map(function (a) { return alea.un(F.noms(f.angles[a], lettres)); }) };
    },
    // reponse : { c1, c2, c3 }, rang (à partir de 1) de l'angle qui a reçu chaque couleur, ou ''.
    fautes: function (q, r) { return CHAMPS.filter(function (n, i) { return r[n] !== String(q.angles[i] + 1); }); },
    verifier: function (q, r) {
      const vides = CHAMPS.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      return exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    solution: function (q) { return { c1: String(q.angles[0] + 1), c2: String(q.angles[1] + 1), c3: String(q.angles[2] + 1) }; },
    exemples: function (q) {
      const s = exo.solution(q);
      return [[{ c1: s.c2, c2: s.c1, c3: s.c3 }, 'faux'], [{ c1: s.c1, c2: '', c3: s.c3 }, 'incomplet']];
    },
    explication: function (q) {
      const f = MEP.figuresAngles.figure(q.figure);
      return RANGS.reduce(function (t, i) { return t.concat(i ? ', ' : 'Sommets : ', q.lettres[f.angles[q.angles[i]].sommet - 1] + ' pour ', MEP.chapeau(q.noms[i])); }, []).concat('. Le sommet est la lettre du milieu.');
    },
    saisie: [], // tout se fait sur la figure
    consigne: function () { return 'Repère les angles dans la figure, en les coloriant comme indiqué dans le tableau.'; },

    figure: function (q, zone) {
      const h = MEP.html, F = MEP.figuresAngles, f = F.figure(q.figure), recu = {}, elements = {}; // recu[i] : couleur de rang i -> angle
      const couleur = function (i) { return COULEURS[q.couleurs[i]]; };
      let choisie = 0, bloque = false, calque = null, numeros = null;

      const boutons = RANGS.map(function (i) {
        return h('button', { type: 'button', 'class': 'touche', 'data-rang': i + 1, 'aria-pressed': 'false', style: 'display:flex;align-items:center;justify-content:center;padding:4px 6px;font-size:20px', clic: function () { if (!bloque) { choisie = i; afficher(); } } },
          [h('span', { style: 'margin-right:10px;padding:3px 8px;border:2px solid #1c2733;border-radius:6px;font-size:16px;color:#1c2733;background:' + couleur(i)[1] }, (i + 1) + ' ' + couleur(i)[0]), MEP.chapeau(q.noms[i])]);
      });
      zone.append(h('div', { role: 'group', 'aria-label': 'Couleurs et angles', style: 'display:grid;grid-template-columns:repeat(3,1fr);grid-gap:6px;padding:4px' }, boutons));

      const afficher = function () {
        boutons.forEach(function (b, i) {
          b.setAttribute('aria-pressed', String(i === choisie && !bloque));
          b.setAttribute('aria-label', 'Couleur ' + (i + 1) + ', ' + couleur(i)[0] + ', pour l’angle ' + q.noms[i].split('').join(' '));
        });
        MEP.vider(numeros);
        f.angles.forEach(function (a, k) {
          const i = RANGS.filter(function (n) { return recu[n] === k; })[0];
          elements[k].firstChild.setAttribute('style', i === undefined ? 'fill:#fff;fill-opacity:1' : 'fill:' + couleur(i)[1] + ';fill-opacity:1');
          elements[k].setAttribute('aria-label', 'Angle à colorier' + (i === undefined ? '' : ', couleur ' + (i + 1)));
          if (i !== undefined) F.numero(F.milieuSecteur(f, a, a.r - 14), String(i + 1), numeros);
        });
      };
      const colorier = function (k) { // la couleur choisie va sur cet angle ; un second appui l'enlève
        if (bloque) return;
        const avant = recu[choisie];
        RANGS.forEach(function (n) { if (recu[n] === k) delete recu[n]; });
        if (avant !== k) recu[choisie] = k;
        const libre = RANGS.filter(function (n) { return recu[n] === undefined; })[0];
        if (avant !== k && libre !== undefined) choisie = libre; // la couleur suivante est prête
        afficher();
      };
      const svg = F.dessiner(zone, q.figure, q.lettres, { avant: function (parent) {
        calque = MEP.svg('g', {}, parent);
        // Les grands secteurs d'abord : on touche toujours le secteur que l'on voit.
        f.angles.map(function (a, k) { return k; }).sort(function (u, v) { return f.angles[v].r - f.angles[u].r; }).forEach(function (k) {
          const g = elements[k] = F.secteur(f, f.angles[k], null, calque);
          g.setAttribute('data-angle', k + 1);
          g.setAttribute('role', 'button');
          g.setAttribute('tabindex', '0');
          g.style.cursor = 'pointer';
          g.addEventListener('click', function () { colorier(k); });
          g.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); colorier(k); } });
        });
      } });
      svg.setAttribute('role', 'group');
      numeros = MEP.svg('g', {}, svg);
      afficher();
      const lire = function () { return CHAMPS.reduce(function (r, n, i) { r[n] = recu[i] === undefined ? '' : String(recu[i] + 1); return r; }, {}); };
      return {
        lire: lire,
        corriger: function () { RANGS.forEach(function (i) { recu[i] = q.angles[i]; }); afficher(); },
        bloquer: function () { bloque = true; afficher(); }
      };
    },
    regles: function (zone) {
      zone.append(MEP.html('p', {}, 'Pour colorier un angle : touche une couleur du tableau, puis l’angle sur la figure.'),
        MEP.html('p', {}, 'Pour changer : touche une couleur, puis un autre angle ; la couleur se déplace.'));
    },
    aide: function (zone) {
      MEP.figuresAngles.aideNoms(zone);
      exo.regles(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
