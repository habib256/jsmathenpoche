/*
 * 4G5s3ex4.js — « Aire latérale d’un cône (découverte) »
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
    id: '4G5s3ex4',
    titre: 'Aire latérale d’un cône (découverte)',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres', 'nombres-reels', 'formules', 'champs', 'tableaux', 'deroulement', 'exercices/communs/4G5s3solides'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['cos', 'sin', 'tan', 'acos', 'asin', 'atan', '^', 'inverse', '×10^'] },
    brouillon: { avec: ['π', '≈'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut saisir les trois nombres !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Effectue le calcul du nombre placé devant π !' },
    messages: {
      faux: function (q) { return q.n === 1 ? 'Des erreurs dans le tableau de proportionnalité !' : 'Faux !'; },
      arrondi: function (q) { return 'L’arrondi de ' + (q.n === 2 ? 'a' : 'A') + ' est incorrect !'; },
      pi: 'Tu dois exprimer l’aire en fonction de π !', piLongueur: 'Tu dois exprimer les longueurs en fonction de π !',
      cites: 'Tu dois écrire les trois nombres cités !', lignes: 'Il faut lire l’intitulé des lignes du tableau !', disque: '360° correspond à l’aire du disque de rayon OB !'
    },
    preparer: function (alea) { // un seul cône pour les cinq questions ; r et g en dixièmes de centimètre
      let d;
      do {
        const r = alea.entier(30, 45), k = r * alea.entier(15, 35), g = Math.floor((k + 5) / 10);
        d = { r: r, g: g };
        d.net = MEP.loinDuMilieu('360×' + r + '/' + g, 0);
        d.a = Number(MEP.arrondiReel('360×' + r + '/' + g, 0).texte());
      } while (!d.net || !MEP.loinDuMilieu(d.a + '×' + d.g * d.g + '×π/36000', 2) || d.a * d.g * d.g % 36000 === 0);
      return { r: d.r, g: d.g, a: d.a };
    },
    tirer: function (numero, alea, partie) { return Object.assign({ n: numero }, partie.serie); },
    carre: function (q) { return MEP.decimal(q.g * q.g, 2); }, // g²
    angle: function (q) { return '360×' + q.r + '/' + q.g; },
    aire: function (q) { return q.a + '×' + MEP.saisi(exo.carre(q)) + '×π/360'; },
    arc: function (q, x) { return MEP.decimal(2 * x, 1); },
    // Question 4 : lequel des trois nombres cités a été tapé ?
    cite: function (q, t) {
      const c = MEP.saisi(exo.carre(q));
      return MEP.comparerReels(t, '360') === 'juste' ? '360' : MEP.comparerReels(t, String(q.a)) === 'juste' ? 'a' : MEP.comparerReels(t, MEP.aires4G5.pi(exo.carre(q))) === 'juste' ? 'pi' : MEP.comparerReels(t, c) === 'juste' ? 'sansPi' : '';
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.n === 1 || q.n === 4) {
        const l = Object.keys(exo.solution(q)), n = l.filter(function (x) { return r[x]; }).length;
        if (n < l.length) return n ? 'incomplet' : 'vide';
      }
      const K = MEP.aires4G5;
      if (q.n === 1) {
        const c = [MEP.comparerReels(r.angle, '360'), MEP.comparerReels(r.disque, K.pi(exo.arc(q, q.g))), MEP.comparerReels(r.arc, K.pi(exo.arc(q, q.r)))];
        const mal = c.filter(function (x) { return x === 'ecriture' || x === 'zeros'; })[0];
        if (mal) return mal;
        if (c.every(function (x) { return x === 'juste'; })) return 'juste';
        const f = { forme: 'exacte' }, sansPi = [MEP.comparerReels(r.disque, K.pi(exo.arc(q, q.g)), f), MEP.comparerReels(r.arc, K.pi(exo.arc(q, q.r)), f)];
        return c[0] === 'juste' && sansPi.some(function (x) { return x === 'valeur_exacte' || x === 'pi_oublie'; }) ? 'piLongueur' : 'faux';
      }
      if (q.n === 4) {
        const mal = [r.x1, r.x2, r.y1].map(function (t) { return MEP.comparerReels(t, '360'); }).filter(function (x) { return x === 'ecriture' || x === 'zeros'; })[0];
        if (mal) return mal;
        const l = [r.x1, r.x2, r.y1].map(function (t) { return exo.cite(q, t); });
        if (l.indexOf('sansPi') >= 0) return 'pi';
        if (['360', 'a', 'pi'].some(function (x) { return l.indexOf(x) < 0; })) return 'cites';
        if (l[2] !== 'pi') return 'lignes';
        return l[0] === '360' ? 'juste' : 'disque';
      }
      if (q.n === 3) return MEP.comparerReels(r, K.pi(exo.carre(q)), { forme: 'simplifiee', renommer: { valeur_exacte: 'pi', pi_oublie: 'pi' } });
      return MEP.comparerReels(r, q.n === 2 ? exo.angle(q) : exo.aire(q), { forme: 'arrondie', rang: q.n === 2 ? 0 : 2, renommer: { tronque: 'arrondi', rang: 'arrondi', approche: 'arrondi' } });
    },
    fautes: function (q, r) {
      const s = exo.solution(q);
      if (typeof s === 'string') return ['reponse'];
      return Object.keys(s).filter(function (n) { return MEP.comparerReels(r[n], s[n]) !== 'juste'; });
    },
    solution: function (q) {
      const K = MEP.aires4G5;
      if (q.n === 1) return { angle: '360', disque: K.ecrirePi(exo.arc(q, q.g)), arc: K.ecrirePi(exo.arc(q, q.r)) };
      if (q.n === 2) return String(q.a);
      if (q.n === 3) return K.ecrirePi(exo.carre(q));
      if (q.n === 4) return { x1: '360', x2: String(q.a), y1: K.ecrirePi(exo.carre(q)) };
      return MEP.saisi(MEP.arrondiReel(exo.aire(q), 2));
    },
    autresJustes: function (q) { return q.n === 1 ? [{ angle: '360', disque: '2×' + MEP.saisi(MEP.decimal(q.g, 1)) + '×π', arc: '2×' + MEP.saisi(MEP.decimal(q.r, 1)) + 'π' }] : []; },
    exemples: function (q) {
      const s = exo.solution(q), K = MEP.aires4G5;
      if (q.n === 1) return [[{ angle: '360', disque: s.arc, arc: s.disque }, 'faux'], [{ angle: '360', disque: MEP.saisi(exo.arc(q, q.g)), arc: MEP.saisi(exo.arc(q, q.r)) }, 'piLongueur'], [{ angle: '180', disque: s.disque, arc: s.arc }, 'faux'], [{ angle: '360', disque: '', arc: '' }, 'incomplet']];
      if (q.n === 2) return [['12', 'faux']].concat(360 * q.r % q.g ? [[MEP.saisi(MEP.arrondiReel(exo.angle(q), 4)), 'arrondi']] : []);
      if (q.n === 3) return [[MEP.saisi(exo.carre(q)), 'pi'], [MEP.saisi(MEP.decimal(q.g, 1)) + '×' + MEP.saisi(MEP.decimal(q.g, 1)) + '×π', 'non_simplifie'], [K.ecrirePi(exo.arc(q, q.g)), 'faux']];
      if (q.n === 4) return [[{ x1: s.x2, x2: '360', y1: s.y1 }, 'disque'], [{ x1: s.y1, x2: s.x2, y1: '360' }, 'lignes'], [{ x1: s.x2, x2: s.x2, y1: s.y1 }, 'cites'], [{ x1: '360', x2: s.x2, y1: MEP.saisi(exo.carre(q)) }, 'pi'], [{ x1: '360', x2: s.x2, y1: '' }, 'incomplet']];
      return [[MEP.saisi(MEP.arrondiReel(exo.aire(q), 5)), 'arrondi'], ['1', 'faux']];
    },
    explication: function (q) {
      const g = MEP.decimal(q.g, 1).texte(), r = MEP.decimal(q.r, 1).texte(), c = exo.carre(q).texte(), G = exo.arc(q, q.g).texte(), R = exo.arc(q, q.r).texte();
      if (q.n === 1) return 'Le cercle de rayon OB a pour périmètre 2 × ' + g + ' × π = ' + G + 'π. L’arc BC a la même longueur que le cercle de base du cône : 2 × ' + r + ' × π = ' + R + 'π.';
      if (q.n === 2) { const exact = 360 * q.r % q.g === 0; return 'a = (360 × ' + R + 'π) ÷ (' + G + 'π) ' + (exact ? '= ' : '≈ ') + q.a + '.'; }
      if (q.n === 3) return 'Aire du disque de rayon OB : ' + g + '² × π = ' + c + 'π.';
      if (q.n === 4) return '360° correspond au disque entier de rayon OB, dont l’aire est ' + c + 'π. L’angle BOC, de ' + q.a + '°, correspond à l’aire latérale A.';
      return 'A = (' + q.a + ' × ' + c + ' × π) ÷ 360 ≈ ' + MEP.arrondiReel(exo.aire(q), 2).texte() + ', en cm².';
    },
    consigne: function (q, champ) {
      const K = MEP.aires4G5, p = K.p, c = exo.carre(q).texte(), l = [p('Voici un cône de révolution et son patron. Le disque de base a pour rayon ' + K.cm(q.r) + ' et la génératrice [OB] mesure ' + K.cm(q.g) + '.')];
      const tableau = function (lignes) { return MEP.tableauDonnees(lignes, { entetes: 'colonne' }); }, G = exo.arc(q, q.g).texte() + 'π', R = exo.arc(q, q.r).texte() + 'π';
      if (q.n === 1) return l.concat([p('La mesure a de l’angle BOC est proportionnelle à la longueur de l’arc BC. Un angle de 360° correspond au périmètre du cercle de rayon OB.'), p('Complète le tableau de proportionnalité. Donne les longueurs en fonction de π.'),
        tableau([['Angle (°)', champ('angle'), 'a'], ['Arc (cm)', champ('disque'), champ('arc')]])]);
      if (q.n === 2) return l.concat([tableau([['Angle (°)', '360', 'a'], ['Arc (cm)', G, R]]), p(['Calcule la valeur de a' + (360 * q.r % q.g ? ', arrondie au degré' : '') + ' : ', champ('reponse'), ' °'])]);
      if (q.n === 3) return l.concat([p('L’angle BOC mesure ' + (360 * q.r % q.g ? 'environ ' : '') + q.a + '°.'), p('Exprime en fonction de π l’aire du disque de rayon OB :'), K.champ(champ, 'reponse')]);
      if (q.n === 4) return l.concat([p('L’aire latérale A du cône est proportionnelle à la mesure de l’angle BOC. Un angle de 360° correspond à l’aire du disque de rayon OB.'), p('Écris dans le tableau les nombres 360, ' + q.a + ' et ' + c + 'π.'),
        tableau([['Angle (°)', champ('x1'), champ('x2')], ['Aire (cm²)', champ('y1'), 'A']])]);
      return l.concat([tableau([['Angle (°)', '360', String(q.a)], ['Aire (cm²)', c + 'π', 'A']]), p('Calcule l’aire latérale A de ce cône, arrondie au centième :'), K.champ(champ, 'reponse')]);
    },
    saisie: function (q) {
      const K = MEP.aires4G5;
      if (q.n === 1) return K.saisiePi({ angle: { max: 4, etiquette: 'Angle du disque entier' }, disque: { etiquette: 'Périmètre du cercle de rayon OB' }, arc: { etiquette: 'Longueur de l’arc BC' } });
      if (q.n === 3) return K.saisiePi({ reponse: { etiquette: 'Aire du disque de rayon OB' } });
      if (q.n === 4) return K.saisiePi({ x1: { etiquette: 'Premier angle' }, x2: { etiquette: 'Second angle' }, y1: { etiquette: 'Première aire' } });
      return { type: 'champs', touches: '1234567890,'.split(''), max: 7, champs: { reponse: { etiquette: q.n === 2 ? 'Mesure de a en degrés' : 'Aire latérale en cm²' } } };
    },
    figure: function (q, zone) {
      const K = MEP.aires4G5, svg = K.svg(zone, 'Un cône et son patron : un secteur d’angle BOC et un disque', 720, 430), solide = MEP.solide('cone', { rayon: q.r / 10, hauteur: K.hauteurCone(q.r, q.g) / 10 });
      const haut = Math.min(330, 190 * q.g / (2 * q.r));
      MEP.dessinerSolide(svg, solide, { vue: [0, 18], cadre: [24, 215 - haut / 2, 180, haut], points: { _S: 'sommet', _O: 'base', _A: ['cercle', 'base', 0] }, cotes: [['_O', '_A', K.cm(q.r)], ['_S', '_A', K.cm(q.g)]] });
      MEP.dessinerPatron(svg, solide, { generatrice: q.g / 10, cadre: [270, 34, 420, 362], accent: ['arc', 'perimetre'], noms: { S: 'O', A: 'B', B: 'C' }, cotes: [['rayon', K.cm(q.r)], ['generatrice', K.cm(q.g)]], marqueAngle: q.n < 3 ? 'a' : q.a + '°' });
    },
    aide: function (zone) {
      const K = MEP.aires4G5, svg = K.svg(zone, 'Patron d’un cône de rayon 2 cm et de génératrice 6 cm', 400, 330);
      MEP.dessinerPatron(svg, ['cone', { rayon: 2, hauteur: 5 }], { generatrice: 6, cadre: [30, 26, 340, 276], accent: ['arc', 'perimetre'], noms: { S: 'O', A: 'B', B: 'C' }, cotes: [['rayon', '2 cm'], ['generatrice', '6 cm']], marqueAngle: 'a' });
      ['Quand on reforme le cône, l’arc BC entoure exactement le disque de base : il a pour longueur le périmètre de ce disque.',
        'Exemple : rayon 2 cm et génératrice 6 cm. L’arc BC mesure 2 × 2 × π = 4π. Le cercle entier de rayon OB mesure 2 × 6 × π = 12π.',
        '360° correspond à 12π et a correspond à 4π : a = (360 × 4π) ÷ (12π) = 120.',
        'Le disque de rayon OB a pour aire 6² × π = 36π. L’aire latérale est (120 × 36 × π) ÷ 360 = 12π, soit environ 37,70 cm².'].forEach(function (t) { zone.append(K.p(t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
