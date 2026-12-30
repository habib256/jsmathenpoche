/*
 * 4G5s2ex3.js — « Patron du cône (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const RAD = Math.PI / 180;
  const ACTIONS = [['On double', 'fois', 2], ['On divise par deux', 'div', 2], ['On multiplie par deux', 'fois', 2], ['On multiplie par trois', 'fois', 3], ['On triple', 'fois', 3], ['On divise par trois', 'div', 3]];
  const MOTS = { 2: 'deux', 3: 'trois' };
  // Génératrices, en cm : 360 divisé par la génératrice est un entier, donc l'angle est toujours exact.
  const GENERATRICES = { '6': [60, '5.5'], '7,2': [50, '6'], '9': [40, '7.9'], '12': [30, '7.8'], '18': [20, '7.7'] };
  const BUTS = [['6', [4, 9]], ['9', [3, 8]], ['12', [2, 6]], ['18', [2, 4]]]; // l'angle vaut 360° × un nombre de dixièmes
  const DESSINS = [72, 144, 30]; // angles des trois dessins de la première question ; le premier est le bon

  // Rayon à régler : le patron et l'angle suivent.
  const reglage = function (q, plus) {
    const g = Number(q.g.replace(',', '.')), k = GENERATRICES[q.g][0], max = Number(GENERATRICES[q.g][1]), haut = Math.max(0, -Math.cos(k * max / 2 * RAD)) * g, e = Math.min(390 / (haut + g + 2 * max), 640 / (2 * g));
    return Object.assign({
      type: 'figure-dynamique:reglage', grandeurs: { r: { nom: 'Rayon du disque', min: 2, max: Number(GENERATRICES[q.g][1]), pas: .1, initial: q.rang === 3 ? 3 : 2, unite: 'cm' } },
      mesures: [{ nom: 'angle', calcul: function (v) { return v.r.fois(k); }, unite: '°' }],
      dessin: function (v, groupe) { MEP.dessinerPatron(groupe, MEP.solide('cone', { rayon: v.r, hauteur: 1 }), { rayon: v.r, generatrice: g, angle: k * v.r, echelle: e, centre: [360, 12 + e * haut], cadre: [20, 10, 680, 400], noms: false, marqueAngle: true, cotes: [['generatrice', q.g + ' cm']] }); }
    }, plus);
  };

  const exo = {
    id: '4G5s2ex3',
    titre: 'Patron du cône (découverte)',
    questions: 5,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'tableaux', 'figures', 'solides', 'patrons', 'zones', 'figure-dynamique'],
    tirer: function (numero, alea) {
      const q = { rang: numero };
      if (numero === 1) q.ordre = alea.melange([0, 1, 2]);
      if (numero === 2) { q.r = alea.entier(2, 3); q.tour = alea.entier(0, 3); }
      if (numero === 3) q.g = alea.un(Object.keys(GENERATRICES));
      if (numero === 4) { q.action = alea.entier(0, 5); q.ordre = alea.melange(['fois', 'div', 'plus', 'moins', 'pareil']); }
      if (numero === 5) q.cas = BUTS.map(function (b) { return { g: b[0], dixiemes: alea.entier(b[1][0], b[1][1]) }; });
      return q;
    },

    /* ---------- 1. Choisir le patron ---------- */
    choisir: function (q) {
      return [{
        consigne: function () { return 'Ce cône a pour rayon 3 cm et pour génératrice 15 cm. Sélectionne le dessin pouvant être un patron de ce cône.'; },
        saisie: { type: 'choix', choix: [1, 2, 3].map(function (i) { return [String(i), 'Dessin ' + i]; }) },
        remarques: { vide: 'Tu dois choisir l’un des trois dessins !' },
        messages: { long: 'Faux ! L’arc de ce dessin est trop long pour faire le tour du disque.', court: 'Faux ! L’arc de ce dessin est trop court pour faire le tour du disque.' },
        verifier: function (q, r) { return !r ? 'vide' : ['juste', 'long', 'court'][q.ordre[Number(r) - 1]]; },
        solution: function (q) { return String(q.ordre.indexOf(0) + 1); },
        exemples: function (q) { return [[String(q.ordre.indexOf(1) + 1), 'long'], [String(q.ordre.indexOf(2) + 1), 'court']]; },
        explication: 'Quand on replie le patron, l’arc fait exactement le tour du disque de base : ils ont la même longueur.',
        figure: function (q, zone) {
          const svg = MEP.svg('svg', { viewBox: '0 0 720 400', role: 'img', 'aria-label': 'Un cône, puis trois dessins numérotés' }, zone), cone = MEP.solide('cone', { rayon: 3, hauteur: Math.sqrt(216) });
          MEP.dessinerSolide(svg, cone, { vue: [0, 18], echelle: 13, cadre: [10, 60, 120, 260], noms: false, points: { _O: 'base', _S: 'sommet', _A: ['cercle', 'base', 0] }, segments: [['_O', '_A', 'fin'], ['_O', '_S', 'fin']], droits: [['_S', '_O', '_A']], cotes: [['_O', '_A', '3 cm'], ['_S', '_A', '15 cm']] });
          q.ordre.forEach(function (n, i) {
            MEP.svg('text', { 'class': 'legende', x: 0, y: 24, style: 'font-weight:bold' }, svg, 'Dessin ' + (i + 1));
            const l = [1, 2, 3].map(function (x, j) { return Math.sin(DESSINS[q.ordre[j]] / 2 * RAD) * 2 * 15 + 1.5; }), e = 540 / (l[0] + l[1] + l[2]) < 11 ? 540 / (l[0] + l[1] + l[2]) : 11, x = 165 + (555 - e * (l[0] + l[1] + l[2])) / 2 + e * (l.slice(0, i).reduce(function (s, v) { return s + v; }, 0) + l[i] / 2);
            svg.lastChild.setAttribute('x', x);
            MEP.dessinerPatron(svg, cone, { generatrice: 15, angle: DESSINS[n], rayon: 3, echelle: e, centre: [x, 60], cadre: [0, 40, 720, 350], noms: false });
          });
        }
      }];
    },

    /* ---------- 2. Déplier, puis colorier ---------- */
    colorier: function () {
      return [{
        titre: 'Le patron',
        observer: true,
        consigne: function () { return 'Active le développement du cône : appuie sur « Lancer » et observe.'; },
        figure: function (q, zone) { MEP.depliage(zone, ['cone', { rayon: q.r, hauteur: Math.sqrt(64 - q.r * q.r) }], { duree: 6, titre: 'Cône et son patron', etapes: [[0, 'Le cône est fermé. Appuie sur « Lancer ».'], [.01, 'La surface latérale se déroule.'], [1, 'Voici le patron : un disque et une portion de disque.']] }); }
      }, {
        titre: 'Génératrice et rayon',
        consigne: function () { return 'Sur le patron, colorie avec une couleur un rayon du disque de base, avec l’autre couleur une ou deux génératrices du cône.'; },
        saisie: { type: 'zones', nombre: 'libre', couleurs: [['r', 'rayon du disque de base'], ['g', 'génératrice du cône']], dessin: false, fond: function (svg) { MEP.svg('g', { 'class': 'patron-4G5s2ex3' }, svg); }, zones: function (q) { return exo.zones(q); } },
        remarques: { vide: 'Tu dois utiliser les deux couleurs !', deux: 'Tu dois utiliser les deux couleurs !' },
        messages: { faux: 'Faux !', echange: 'Tu confonds génératrice et rayon du disque !' },
        verifier: function (q, r) {
          const l = (r && r.zones || '').split(' ').filter(function (x) { return x; }).map(function (x) { return x.split(':'); }), de = function (c) { return l.filter(function (x) { return x[1] === c; }).map(function (x) { return x[0]; }); }, dans = function (a, b) { return a.length && a.every(function (x) { return b.indexOf(x) >= 0; }); };
          if (!l.length) return 'vide';
          if (!de('r').length || !de('g').length) return 'deux';
          return dans(de('r'), ['OM']) && dans(de('g'), ['SA', 'SB']) ? 'juste' : dans(de('g'), ['OM']) && dans(de('r'), ['SA', 'SB']) ? 'echange' : 'faux';
        },
        solution: function () { return { zones: 'SA:g SB:g OM:r' }; },
        autresJustes: function () { return [{ zones: 'SA:g OM:r' }, { zones: 'SB:g OM:r' }]; },
        exemples: function () { return [[{ zones: 'SA:r OM:g' }, 'echange'], [{ zones: 'SA:g' }, 'deux'], [{ zones: 'arc:g OM:r' }, 'faux'], [{ zones: 'SA:g cercle:r' }, 'faux']]; },
        explication: 'Les deux segments qui bordent la portion de disque sont des génératrices : ils se rejoignent quand on replie. Le rayon du disque de base joint son centre à un point du cercle.',
        figure: function (q, zone, champ) {
          zone.append(champ('zones'));
          const g = zone.querySelector('g.patron-4G5s2ex3'), P = exo.places(q);
          MEP.dessinerPatron(g, MEP.solide('cone', { rayon: q.r, hauteur: 1 }), { rayon: q.r, generatrice: 8, angle: 45 * q.r, echelle: P.e, centre: P.S, cadre: [0, 0, 720, 420], noms: { S: 'S', A: 'A', B: 'B', M: 'M' } });
          MEP.svg('path', { 'class': 'trait', d: 'M' + P.O.join(' ') + 'L' + P.M.join(' ') }, g);
          MEP.svg('circle', { cx: P.O[0], cy: P.O[1], r: 3.5, style: 'fill:#1c2733' }, g);
          MEP.svg('text', { 'class': 'lettre sol-nom', x: P.O[0] - 14, y: P.O[1], dy: '.35em' }, g, 'O');
        }
      }];
    },
    places: function (q) {
      const e = 360 / (8 + 2 * q.r), S = [360, 30], G = 8 * e, a = 45 * q.r, bord = function (t) { return [S[0] + G * Math.cos(t * RAD), S[1] + G * Math.sin(t * RAD)]; }, O = [S[0], S[1] + G + e * q.r], arc = [], cercle = [];
      for (let i = 0; i <= 30; i++) arc.push(bord(90 - a / 2 + a * i / 30));
      for (let i = 0; i <= 60; i++) cercle.push([O[0] + e * q.r * Math.cos(6 * i * RAD), O[1] + e * q.r * Math.sin(6 * i * RAD)]);
      return { e: e, S: S, A: bord(90 + a / 2), B: bord(90 - a / 2), O: O, M: [O[0] + e * q.r, O[1]], arc: arc, cercle: cercle };
    },
    zones: function (q) {
      const P = exo.places(q);
      return [{ id: 'SA', forme: ['segment', P.S, P.A], etiquette: 'segment [SA]' }, { id: 'SB', forme: ['segment', P.S, P.B], etiquette: 'segment [SB]' }, { id: 'arc', forme: ['ligne', P.arc], etiquette: 'arc AB' }, { id: 'OM', forme: ['segment', P.O, P.M], etiquette: 'segment [OM]' }, { id: 'cercle', forme: ['ligne', P.cercle], etiquette: 'cercle de centre O' }];
    },

    /* ---------- 3. Relever, puis conclure ---------- */
    relever: function (q) {
      return [{
        titre: 'Relevés',
        sansFaute: true, // comme dans l'original, faire les relevés donne toujours le point
        consigne: function (q, champ) { return [MEP.html('p', {}, 'La génératrice de ce cône mesure ' + q.g + ' cm. Fais varier le rayon du disque de base et relève au moins cinq mesures de l’angle de la surface latérale.'), MEP.html('p', {}, 'D’après tes relevés, l’angle est-il proportionnel au rayon ?'), champ('prop')]; },
        saisie: [{ type: 'choix', groupes: { prop: { choix: [['oui', 'Oui'], ['non', 'Non']], etiquette: 'L’angle est-il proportionnel au rayon ?' } }, colonnes: 2 }, reglage(q, { releves: { min: 5, max: 8, colonnes: ['r', 'angle'], entetes: ['Rayon (en cm)', 'Angle (en degrés)'] } })],
        remarques: { vide: 'Change le rayon, puis relève les mesures !', incomplet: 'Il faut au moins cinq relevés différents !', choix: 'Réponds aussi à la question !', quotient: 'Calcule angle ÷ rayon pour chacun de tes relevés, puis choisis l’autre réponse !' },
        verifier: function (q, r) { const c = !r || !r.releves ? 'vide' : MEP.verifierReleves(r.releves, 5); return c !== 'juste' ? c : !r.prop ? 'choix' : r.prop === 'oui' ? 'juste' : 'quotient'; },
        solution: function (q) { return { prop: 'oui', r: '3.5', releves: MEP.releverFigure(reglage(q, { releves: { min: 5, max: 8, colonnes: ['r', 'angle'] } }), ['3.1', '3.2', '3.3', '3.4', '3.5'].map(function (r) { return { r: r }; })) }; },
        explication: 'Le quotient de l’angle par le rayon est le même pour tous les relevés : l’angle est proportionnel au rayon.',
        figure: function (q, zone, champ) { zone.append(champ('reglage'), champ('releves')); }
      }, {
        titre: 'Conclusion',
        observer: true,
        consigne: function (q) {
          const k = GENERATRICES[q.g][0];
          return [MEP.html('p', {}, 'Dans chaque colonne, le quotient de l’angle par le rayon est ' + k + '. C’est toujours le même nombre.'), MEP.html('p', {}, 'La mesure de l’angle de la surface latérale est proportionnelle au rayon du disque de base.'), MEP.html('p', {}, 'Le coefficient de proportionnalité est 360 ÷ (longueur de la génératrice) = 360 ÷ ' + q.g + ' = ' + k + '.')];
        },
        figure: function (q, zone, champ, reponses) {
          const l = MEP.lireReleves(reponses[0].releves), k = GENERATRICES[q.g][0];
          zone.append(MEP.tableauDonnees([['Rayon (en cm)'].concat(l.map(function (x) { return x[0].texte(); })), ['Angle (en degrés)'].concat(l.map(function (x) { return x[1].texte(); })), ['Angle ÷ rayon'].concat(l.map(function () { return String(k); }))]));
        }
      }];
    },

    /* ---------- 4. Prévoir ---------- */
    prevoir: function (q) {
      const a = ACTIONS[q.action], k = a[2], textes = { fois: 'Elle est multipliée par ' + k + '.', div: 'Elle est divisée par ' + k + '.', plus: 'Elle est augmentée de ' + k + '°.', moins: 'Elle est diminuée de ' + k + '°.', pareil: 'Elle ne change pas.' };
      return [{
        consigne: function () { return [MEP.html('p', {}, 'La longueur de la génératrice d’un cône est fixée. ' + a[0] + ' le rayon du disque de base de ce cône. Il reste inférieur à la longueur de la génératrice.'), MEP.html('p', {}, 'Quel va être l’effet sur la mesure de l’angle de la surface latérale ?')]; },
        saisie: { type: 'choix', choix: q.ordre.map(function (n) { return [n, textes[n]]; }), colonnes: 1 },
        remarques: { vide: 'Tu dois choisir l’une des propositions !' },
        messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r ? 'vide' : r === a[1] ? 'juste' : 'faux'; },
        solution: function () { return a[1]; },
        explication: 'La mesure de l’angle est proportionnelle au rayon : si on ' + (a[1] === 'fois' ? 'multiplie' : 'divise') + ' le rayon par ' + MOTS[k] + ', l’angle est aussi ' + (a[1] === 'fois' ? 'multiplié' : 'divisé') + ' par ' + MOTS[k] + '.',
        figure: function (q, zone) { const svg = MEP.svg('svg', { viewBox: '0 0 480 360', role: 'img', 'aria-label': 'Patron d’un cône' }, zone); MEP.dessinerPatron(svg, MEP.solide('cone', { rayon: 2, hauteur: 1 }), { rayon: 2, generatrice: 6, angle: 120, noms: false, marqueAngle: true, cotes: [['rayon', 'rayon'], ['generatrice', 'génératrice']] }); }
      }];
    },

    /* ---------- 5. Atteindre un angle pour quatre génératrices, puis conclure ---------- */
    rayon: function (c) { return MEP.nb(c.g).fois(c.dixiemes).divise(10); },
    atteindre: function (q) {
      const reglages = q.cas.map(function (c, i) {
        const but = 36 * c.dixiemes, bon = exo.rayon(c);
        return {
          titre: ['Premier', 'Deuxième', 'Troisième', 'Quatrième'][i] + ' cas',
          consigne: function () { return 'La génératrice de ce cône mesure ' + c.g + ' cm. Règle le rayon du disque de base pour que l’angle de la surface latérale mesure ' + but + '°.'; },
          saisie: reglage({ rang: 5, g: c.g }),
          sansFaute: true, // comme dans l'original, on cherche jusqu'à la réussite et le point est toujours donné
          remarques: { vide: 'Modifie le rayon du disque !', petit: 'L’angle est trop petit : change encore le rayon !', grand: 'L’angle est trop grand : change encore le rayon !' },
          verifier: function (q, r) { if (!r || !r.r) return 'vide'; const s = MEP.nb(r.r.replace('.', ',')).compare(bon); return s < 0 ? 'petit' : s > 0 ? 'grand' : 'juste'; },
          solution: function () { return { r: bon.texte().replace(',', '.') }; },
          exemples: function () { return [[{ r: '2.1' }, 'petit'], [{ r: GENERATRICES[c.g][1] }, 'grand']]; },
          explication: 'Pour cette génératrice, le quotient de l’angle par le rayon est 360 ÷ ' + c.g + ' = ' + GENERATRICES[c.g][0] + '. Le rayon doit être ' + but + ' ÷ ' + GENERATRICES[c.g][0] + ' = ' + bon.texte() + ' cm.',
          figure: function (q, zone, champ) { zone.append(champ('reglage')); }
        };
      });
      return reglages.concat({
        titre: 'Conclusion',
        observer: true,
        consigne: function (q) {
          const h = MEP.html;
          return q.cas.map(function (c, i) {
            const k = MEP.decimal(c.dixiemes, 1).texte();
            return h('p', {}, 'Cas ' + (i + 1) + ' : ' + exo.rayon(c).texte() + ' ÷ ' + c.g + ' = ' + k + ' et ' + 36 * c.dixiemes + ' ÷ 360 = ' + k + '.');
          }).concat(h('p', {}, ['Dans chacun des cas, ces quotients sont égaux : ', MEP.fraction('rayon', 'génératrice'), ' = ', MEP.fraction('angle', '360')]), h('p', {}, 'Cette égalité est vraie pour tous les cônes de révolution.'));
        },
        figure: function (q, zone) {
          const ligne = function (titre, f) { return [titre].concat(q.cas.map(f)); };
          zone.append(MEP.tableauDonnees([ligne('', function (c, i) { return 'Cas ' + (i + 1); }), ligne('Rayon (en cm)', function (c) { return exo.rayon(c).texte(); }), ligne('Génératrice (en cm)', function (c) { return c.g; }), ligne('Angle (en degrés)', function (c) { return String(36 * c.dixiemes); })]));
        }
      });
    },

    temps: function (q) { return [exo.choisir, exo.colorier, exo.relever, exo.prevoir, exo.atteindre][q.rang - 1](q); },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 400 260', 'class': 'schema', role: 'img', 'aria-label': 'Patron d’un cône, avec les mots génératrice et rayon' }, zone);
      MEP.dessinerPatron(svg, MEP.solide('cone', { rayon: 2, hauteur: 1 }), { rayon: 2, generatrice: 8, angle: 90, noms: false, cotes: [['generatrice', 'génératrice'], ['rayon', 'rayon']], accent: ['arc', 'perimetre'] });
      zone.append(h('ul', {}, ['Une génératrice du cône joint le sommet à un point du cercle de base.', 'Le patron d’un cône est formé d’un disque, la base, et d’une portion de disque, la surface latérale. Le rayon de cette portion de disque est la génératrice.', 'Quand on replie, l’arc fait exactement le tour du disque de base : les deux lignes en trait épais ont la même longueur.', 'Deux grandeurs sont proportionnelles si on passe de l’une à l’autre en multipliant toujours par le même nombre.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
