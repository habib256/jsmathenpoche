/*
 * 4G5s6ex3.js — « Hauteur dans un récipient »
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
    id: '4G5s6ex3',
    titre: 'Hauteur dans un récipient',
    questions: 5,
    essais: 2,
    pointParTemps: true, // dix points, comme dans l'original
    modules: ['deroulement', 'nombres', 'nombres-reels', 'figures', 'champs', 'formules', 'choix', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { choix: 'Il faut sélectionner une option !', vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien l’arrondi demandé !' },
    // [vase 1, vase 2], puis rapport des dimensions en dixièmes : quand le vase 2 déborde, quand il ne déborde pas.
    CAS: { 1: ['pyramide', 'cylindre', [31, 33], [28, 30]], 2: ['pyramide', 'cone', [18, 20], [15, 17]], 3: ['pyramide', 'pave', [18, 20], [15, 17]], 4: ['cone', 'cylindre', [18, 19], [16, 17]], 5: ['pave', 'cone', [11, 12], [9, 10]] },
    NOMS: { pyramide: 'une pyramide régulière à base carrée', cylindre: 'un cylindre de révolution', cone: 'un cône de révolution', pave: 'un pavé droit à base carrée' },
    cm: function (n) { return MEP.saisi(MEP.decimal(n, 1)); },
    aireBase: function (genre, x) { return (genre === 'cone' || genre === 'cylindre' ? 'π×' : '') + exo.cm(x) + '²'; }, // x : côté ou rayon
    volume: function (genre, x, h) { return exo.aireBase(genre, x) + '×' + exo.cm(h) + (genre === 'cone' || genre === 'pyramide' ? '/3' : ''); },
    // Trois débordements sur cinq, au hasard comme dans l'original. Le niveau dans un cône demanderait une racine cubique :
    // quand le vase 2 est un cône qui ne déborde pas, on demande le volume qui manque pour le remplir (q.manque).
    preparer: function (alea) {
      const debordent = alea.parmi(3, [1, 2, 3, 4, 5]);
      return { paires: alea.melange([1, 2, 3, 4, 5]).map(function (n) { return exo.vases(alea, n, debordent.indexOf(n) >= 0); }) };
    },
    vases: function (alea, n, deborde) {
      const k = exo.CAS[n], c = deborde ? k[2] : k[3], arr = MEP.arrondiReel;
      for (;;) {
        const d = alea.entier(10, 13), r = alea.entier(30, 45), b = Math.round(r * d / 10), a = Math.round(r * d * alea.entier(c[0], c[1]) / 100), h = 18 * d;
        const q = { cas: n, deborde: deborde, a: a, b: b, h: h }, V1 = exo.volume(k[0], a, h), V2 = exo.volume(k[1], b, h), ecart = MEP.reel(V1).moins(MEP.reel(V2)).arrondi(1).texte();
        if ((ecart.charAt(0) !== '−') !== deborde || ecart.replace(/,.*/, '').replace('−', '').length < 2) continue; // au moins 10 cm³ d'écart
        q.manque = !deborde && k[1] === 'cone';
        q.calcul = deborde ? V1 + '−' + V2 : q.manque ? V2 + '−' + V1 : '(' + V1 + ')/(' + exo.aireBase(k[1], b) + ')';
        q.rang = deborde || q.manque ? 0 : 1;
        if (!MEP.loinDuMilieu(q.calcul, q.rang)) continue;
        // Même réponse si l'élève arrondit chaque volume au dixième, ou à l'unité quand on cherche une différence de volumes.
        const v1 = MEP.saisi(arr(V1, 1)), v2 = MEP.saisi(arr(V2, 1)), u1 = MEP.saisi(arr(V1, 0)), u2 = MEP.saisi(arr(V2, 0)), aire = MEP.saisi(arr(exo.aireBase(k[1], b), 1)), bon = arr(q.calcul, q.rang);
        if (!(deborde ? [v1 + '−' + v2, u1 + '−' + u2] : q.manque ? [v2 + '−' + v1, u2 + '−' + u1] : [v1 + '/(' + aire + ')', v1 + '/(' + exo.aireBase(k[1], b) + ')']).every(function (t) { return arr(t.replace(/\s/g, ''), q.rang).egale(bon); })) continue;
        return q;
      }
    },
    tirer: function (numero, alea, partie) { return partie.serie.paires[numero - 1]; },
    // Premier temps : déborde ou non, un seul essai ; second temps : le volume renversé, la hauteur ou le volume manquant, deux essais.
    temps: function () {
      return [1, 2].map(function (n) {
        const avec = function (q) { return Object.assign({}, q, { partie: n }); };
        return {
          titre: n === 1 ? 'Débordement' : 'Calcul', essais: n,
          consigne: function (q, champ) { return exo.enonce(avec(q), champ); }, saisie: function (q) { return exo.champs(avec(q)); }, verifier: function (q, r) { return exo.juger(avec(q), r); },
          fautes: function (q, r) { return exo.marquer(avec(q), r); }, solution: function (q) { return exo.reponse(avec(q)); }, exemples: function (q) { return exo.essaisFaux(avec(q)); }, explication: function (q) { return exo.raisons(avec(q)); }
        };
      });
    },
    juger: function (q, r) {
      if (q.partie === 1) return !r || !r.deborde ? 'choix' : (r.deborde === 'oui') === q.deborde ? 'juste' : 'faux';
      return !r ? 'vide' : MEP.comparerReels(r, q.calcul, { forme: 'arrondie', rang: q.rang, renommer: { tronque: 'arrondi', signe: 'faux' } });
    },
    marquer: function (q, r) { return q.partie === 1 && r && r.deborde && (r.deborde === 'oui') !== q.deborde ? ['deborde'] : []; },
    reponse: function (q) { return q.partie === 1 ? { deborde: q.deborde ? 'oui' : 'non' } : MEP.volumes4G5.nombre(MEP.arrondiReel(q.calcul, q.rang)); },
    essaisFaux: function (q) {
      if (q.partie === 1) return [[{ deborde: '' }, 'choix'], [{ deborde: q.deborde ? 'non' : 'oui' }, 'faux']];
      const l = [['', 'vide'], ['1', 'faux'], ['2,,5', 'ecriture'], ['012', 'zeros']], t = MEP.reel(q.calcul).tronque(q.rang), n = MEP.volumes4G5.nombre;
      if (!t.egale(MEP.arrondiReel(q.calcul, q.rang))) l.push([n(t), 'arrondi']);
      return l;
    },
    consigne: function (q) {
      const k = exo.CAS[q.cas];
      return [MEP.volumes4G5.p('Le vase 1 est ' + exo.NOMS[k[0]] + '. Le vase 2 est ' + exo.NOMS[k[1]] + '. Ils ont la même hauteur : ' + MEP.decimal(q.h, 1).texte() + ' cm.')];
    },
    enonce: function (q, champ) {
      const p = MEP.volumes4G5.p, pi = q.cas === 3 ? '' : ' Utilise la touche π de la calculatrice.'; // ni cône ni cylindre au cas 3
      if (q.partie === 1) return [p('Si le vase 1 plein est versé dans le vase 2 vide :'), champ('deborde')];
      return q.deborde ? [p('Le vase 2 a débordé. Quelle quantité de liquide s’est renversée ? Tu arrondiras au cm³.' + pi), p([champ('reponse'), ' cm³ se sont renversés.'])]
        : q.manque ? [p('Le vase 2 n’a pas débordé. Quel volume de liquide faudrait-il ajouter pour le remplir ? Tu arrondiras au cm³.' + pi), p(['Il manque ', champ('reponse'), ' cm³ de liquide dans le vase 2.'])]
        : [p('Le vase 2 n’a pas débordé. Quelle hauteur le liquide atteint-il ? Tu arrondiras au millimètre.' + pi), p(['Le liquide atteint une hauteur de ', champ('reponse'), ' cm dans le vase 2.'])];
    },
    champs: function (q) {
      return q.partie === 1 ? { type: 'choix', groupes: { deborde: { choix: [['oui', 'Le vase 2 déborde.'], ['non', 'Le vase 2 ne déborde pas.']], etiquette: 'Débordement' } } }
        : { type: 'champs', touches: '1234567890,'.split(''), max: 7, etiquette: q.deborde ? 'Volume renversé' : q.manque ? 'Volume manquant' : 'Hauteur du liquide' };
    },
    raisons: function (q) {
      const V = MEP.volumes4G5, k = exo.CAS[q.cas], V1 = exo.volume(k[0], q.a, q.h), V2 = exo.volume(k[1], q.b, q.h), val = function (t) { return MEP.saisi(MEP.arrondiReel(t, 1)); };
      const f = function (t) { return /\/3$/.test(t) ? '(' + t.replace('/3', '') + ')/3' : t; }, l = [];
      const signe = function (t) { return t.indexOf('π') >= 0 || !MEP.reel(t).egale(MEP.reel(val(t).replace(/\s/g, ''))) ? ' ≈ ' : ' = '; };
      if (k[0] === 'cone' || k[1] === 'cone' || k[1] === 'cylindre') l.push('Le rayon est la moitié du diamètre.');
      l.push(MEP.formule('V1 = ' + f(V1) + signe(V1) + val(V1)), MEP.formule('V2 = ' + f(V2) + signe(V2) + val(V2)));
      if (q.partie === 1) l.push(q.deborde ? 'V1 est plus grand que V2 : le vase 2 déborde.' : 'V1 est plus petit que V2 : le vase 2 ne déborde pas.');
      else if (q.deborde) l.push('Le volume renversé est V1 − V2, soit environ ' + MEP.arrondiReel(q.calcul, 0).texte() + ' cm³.');
      else if (q.manque) l.push('Le volume qui manque est V2 − V1, soit environ ' + MEP.arrondiReel(q.calcul, 0).texte() + ' cm³.');
      else l.push('Hauteur du liquide = V1 ÷ aire de la base du vase 2.', MEP.formule('h = "V1"/(' + exo.aireBase(k[1], q.b) + ') ≈ ' + exo.reponse(q)), 'Le liquide atteint environ ' + MEP.arrondiReel(q.calcul, 1).texte() + ' cm.');
      return V.blocs(l);
    },
    // Un vase, ouvert en haut, dans son cadre ; plein : hauteur du liquide en cm.
    vase: function (svg, genre, x, h, cadre, liquide, nom) {
      const X = x / 10, H = h / 10, cm = ' cm', rond = genre === 'cone' || genre === 'cylindre', carre = [[-X / 2, -X / 2], [X / 2, -X / 2], [X / 2, X / 2], [-X / 2, X / 2]];
      const solide = genre === 'cone' ? MEP.solide('cone', { rayon: X, hauteur: H, renverse: true }) : genre === 'cylindre' ? MEP.solide('cylindre', { rayon: X, hauteur: H })
        : genre === 'pave' ? MEP.solide('prisme', { base: carre, hauteur: H }) : MEP.solide('pyramide', { base: carre, hauteur: H, renverse: true });
      // La hauteur est dans l'énoncé : dans un vase étroit, elle couperait les bords. Le diamètre est reporté au-dessus du vase ; le côté d'un carré s'écrit derrière l'ouverture.
      const y = rond ? 0 : X / 2, dx = rond ? X : X / 2, haut = rond ? H + .4 * X + .6 : H;
      const pts = { _A: [-dx, y, H], _B: [dx, y, H], _C: [-dx, y, haut], _D: [dx, y, haut], _O: [0, 0, 0], _P: [0, 0, H] }, o = { cadre: cadre, echelle: 11, noms: false, points: pts, segments: [['_O', '_P', 'fin']], cotes: [['_C', '_D', MEP.decimal(rond ? 2 * x : x, 1).texte() + cm, 'fin', 'haut']] };
      if (rond) o.segments.push(['_A', '_B', 'fin'], ['_A', '_C', 'fin'], ['_B', '_D', 'fin']);
      if (liquide) o.liquide = liquide;
      const g = MEP.svg('g', {}, svg);
      MEP.dessinerSolide(g, solide, o);
      MEP.svg('text', { x: cadre[0] + cadre[2] / 2, y: 396, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: '#1c2733' }, svg).textContent = nom;
      return g;
    },
    figure: function (q, zone) {
      const k = exo.CAS[q.cas], svg = MEP.svg('svg', { viewBox: '0 0 640 410', 'class': 'figure', role: 'img', 'aria-label': 'Deux vases posés sur des supports : le vase 1 est plein, le vase 2 est vide' });
      zone.append(svg);
      const G = [5, 5, 340, 365], D = [345, 5, 290, 365];
      exo.vase(svg, k[0], q.a, q.h, G, q.h / 10, 'Vase 1 (plein)');
      let g = exo.vase(svg, k[1], q.b, q.h, D, 0, 'Vase 2');
      return { bloquer: function () { // à la fin de la question : le vase 2 rempli
        const nombre = function (t) { return Number(String(MEP.saisi(MEP.arrondiReel(t, 1))).replace(/\s/g, '').replace(',', '.')); }; // dessin seulement
        const n = q.manque ? q.h / 10 * Math.pow(nombre(exo.volume(k[0], q.a, q.h)) / nombre(exo.volume(k[1], q.b, q.h)), 1 / 3) : nombre(q.calcul);
        g.remove();
        svg.lastChild.remove();
        g = exo.vase(svg, k[1], q.b, q.h, D, q.deborde ? q.h / 10 : n, q.deborde ? 'Vase 2 (plein, il a débordé)' : 'Vase 2');
      } };
    },
    aide: function (zone) {
      const p = MEP.volumes4G5.p;
      zone.append(p('Compare le volume V1 du liquide et le volume V2 du vase 2. Si V1 est plus grand que V2, le vase 2 déborde.'), p('Pyramide et cône : aire de la base × hauteur ÷ 3. Cylindre et pavé droit : aire de la base × hauteur. Aire d’un disque : π × rayon². Le rayon est la moitié du diamètre écrit sur la figure.'),
        p('Exemple 1 : V1 = 500 cm³ et V2 = 420 cm³. Il déborde 500 − 420 = 80 cm³.'), p('Exemple 2 : V1 = 300 cm³ dans un pavé droit dont la base a une aire de 40 cm². Le liquide atteint 300 ÷ 40 = 7,5 cm.'), p('Exemple 3 : V1 = 300 cm³ et V2 = 350 cm³. Il manque 350 − 300 = 50 cm³ pour remplir le vase 2.'), p('Garde des valeurs précises jusqu’à la fin du calcul et n’arrondis que le résultat. 1 mm = 0,1 cm.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
