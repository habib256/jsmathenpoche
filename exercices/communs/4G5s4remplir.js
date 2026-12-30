/*
 * exercices/communs/4G5s4remplir.js — remplir deux récipients de même base et de même hauteur (4G5s4ex1, 4G5s4ex2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const V = function () { return MEP.volumes4G5; };

  // Les deux couples : un cylindre et un cône, un cube et une pyramide.
  const TYPES = {
    cone: {
      grand: 'cylindre', petit: 'cône', leGrand: 'le cylindre', duGrand: 'du cylindre', lePetit: 'le cône', duPetit: 'du cône', nomG: 'Cylindre', nomP: 'Cône',
      grandeurs: { r1: 'Rayon du cylindre', h1: 'Hauteur du cylindre', r2: 'Rayon du cône', h2: 'Hauteur du cône' }, bornes: { r: [2, 5], h: [4, 9] }, base: function (v) { return v.r1 === v.r2; }, haut: function (v) { return v.h1 === v.h2; },
      but: 'Règle les dimensions du cylindre et du cône : ils doivent avoir la même hauteur, et leurs disques de base doivent avoir le même rayon.', meme: 'Les deux solides ont la même hauteur et leurs disques de base ont le même rayon.', baseFaux: 'Les rayons des bases ne sont pas égaux !',
      solides: function (v) { return [MEP.solide('cylindre', { rayon: v.r1, hauteur: v.h1 }), MEP.solide('cone', { rayon: v.r2, hauteur: v.h2, renverse: true })]; }, dims: { r1: 3, h1: 6, r2: 3, h2: 6 }, pi: 'π'
    },
    pyramide: {
      grand: 'cube', petit: 'pyramide', leGrand: 'le cube', duGrand: 'du cube', lePetit: 'la pyramide', duPetit: 'de la pyramide', nomG: 'Cube', nomP: 'Pyramide',
      grandeurs: { c1: 'Côté du cube', c2: 'Côté de la base de la pyramide', h2: 'Hauteur de la pyramide' }, bornes: { c: [3, 7], h: [3, 7] }, base: function (v) { return v.c1 === v.c2; }, haut: function (v) { return v.c1 === v.h2; },
      but: 'Règle les dimensions du cube et de la pyramide à base carrée : ils doivent avoir la même hauteur et des bases identiques.', meme: 'Les deux solides ont la même hauteur et leurs bases sont identiques.', baseFaux: 'Les bases ne sont pas identiques !',
      solides: function (v) { return [carre('prisme', v.c1, v.c1), carre('pyramide', v.c2, v.h2)]; }, dims: { c1: 5, c2: 5, h2: 5 }, pi: ''
    }
  };
  const coins = function (c) { return [[-c / 2, -c / 2], [c / 2, -c / 2], [c / 2, c / 2], [-c / 2, c / 2]]; };
  const carre = function (genre, c, h) { return MEP.solide(genre, { base: coins(c), hauteur: h, renverse: genre === 'pyramide' }); };
  const lire = function (T, r) { const v = {}; Object.keys(T.grandeurs).forEach(function (n) { v[n] = r[n]; }); return v; };
  const chiffres = '1234567890,'.split('');

  const R = MEP.remplir4G5 = {
    TYPES: TYPES,
    // Côté ou rayon : 3 × k dixièmes ; le même aux questions 4 et 5.
    preparer: function (alea) { return { k: alea.entier(5, 15) }; },
    tirer: function (type, numero, alea, partie) {
      const T = TYPES[type], q = { rang: numero, k: partie.serie.k };
      if (numero === 1) {
        do { q.depart = {}; Object.keys(T.grandeurs).forEach(function (n) { const b = T.bornes[n.charAt(0)]; q.depart[n] = alea.entier(b[0], b[1]); }); } while (T.base(q.depart) || T.haut(q.depart));
      }
      if (numero === 2 || numero === 3) q.v = 3 * alea.entier(6, 14);
      return q;
    },
    // Volumes exacts, en millièmes de cm³ (sans π) : 36k³ et 12k³ pour le cylindre et le cône, 27k³ et 9k³ pour le cube et la pyramide.
    volumes: function (type, q) { const n = (type === 'cone' ? 36 : 27) * q.k * q.k * q.k; return { grand: MEP.decimal(n, 3), petit: MEP.decimal(n / 3, 3) }; },
    attendu: function (type, q) { return q.rang === 2 ? MEP.decimal(3 * q.v, 0) : q.rang === 3 ? MEP.decimal(q.v / 3, 0) : R.volumes(type, q)[q.rang === 4 ? 'grand' : 'petit']; },

    temps: function (type, q) { return q.rang === 1 ? [R.regler(type, q)] : q.rang < 4 ? [R.observer(type, q), R.nombre(type, q)] : [R.nombre(type, q)]; },
    dessin: function (T) {
      return function (v, zone) {
        T.solides(v).forEach(function (s, i) {
          MEP.dessinerSolide(MEP.svg('g', {}, zone), s, { vue: [T.pi ? 0 : 25, 18], cadre: [i ? 370 : 20, 20, 330, 350], echelle: 30, pose: 'bas', transparent: true, noms: false });
          MEP.svg('text', { x: i ? 535 : 185, y: 402, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: '#1c2733' }, zone).textContent = i ? T.nomP : T.nomG;
        });
      };
    },
    regler: function (type, q) {
      const T = TYPES[type], g = {};
      Object.keys(T.grandeurs).forEach(function (n) { const b = T.bornes[n.charAt(0)]; g[n] = { nom: T.grandeurs[n], min: b[0], max: b[1], pas: .5, initial: q.depart[n], unite: 'cm' }; });
      return {
        titre: 'Les dimensions',
        consigne: function () { return [V().p(T.but)]; },
        saisie: { type: 'figure-dynamique:reglage', grandeurs: g, dessin: R.dessin(T) },
        figure: function (x, zone, champ) { zone.append(champ('reglage')); },
        remarques: { vide: 'Il faut régler les dimensions !' },
        messages: { base: T.baseFaux, haut: 'Les solides n’ont pas la même hauteur !', faux: 'Faux !' },
        verifier: function (x, r) {
          if (!r || Object.keys(T.grandeurs).some(function (n) { return !r[n]; })) return 'vide';
          const v = lire(T, r), b = T.base(v), h = T.haut(v);
          return b && h ? 'juste' : h ? 'base' : b ? 'haut' : 'faux';
        },
        solution: function () { const s = {}; Object.keys(T.dims).forEach(function (n) { s[n] = String(T.dims[n]); }); return s; },
        explication: function () { return V().blocs([T.meme, 'Voici un exemple. Les questions suivantes utilisent deux solides de ce genre.']); }
      };
    },
    observer: function (type, q) {
      const T = TYPES[type];
      return {
        titre: 'Le remplissage', observer: true,
        consigne: function () { return [V().p(T.meme + ' Les deux robinets ont le même débit.'), V().p(q.rang === 2 ? 'Appuie sur « Lancer » et observe bien le niveau. Des traits partagent la hauteur ' + T.duGrand + ' en trois parties égales.' : 'Appuie sur « Lancer » et observe bien les durées de remplissage.')]; },
        figure: function (x, zone) {
          const s = T.solides(T.dims), h = T.pi ? T.dims.h1 : T.dims.c1, d = {}, duree = q.rang === 2 ? 30 : 24;
          if (q.rang === 2 && T.pi) d.cercles = [1, 2].map(function (i) { return { centre: [0, 0, h * i / 3], rayon: T.dims.r1 }; });
          if (q.rang === 2 && !T.pi) {
            d.points = {};
            d.segments = [];
            [1, 2].forEach(function (i) { coins(h).forEach(function (p, j) { d.points['_' + i + j] = [p[0], p[1], h * i / 3]; d.segments.push(['_' + i + j, '_' + i + (j + 1) % 4, 'fin']); }); });
          }
          MEP.remplissage(zone, { recipients: [{ solide: s[0], nom: T.nomG, duree: duree, dessin: d }, { solide: s[1], nom: T.nomP, duree: duree / 3 }], vue: [T.pi ? 0 : 25, 18] });
        }
      };
    },
    nombre: function (type, q) {
      const T = TYPES[type], pi = q.rang > 3 ? T.pi : '', bon = R.attendu(type, q), c = MEP.decimal(3 * q.k, 1).texte(), vols = R.volumes(type, q);
      const ecrit = function (n) { return MEP.saisi(n).replace(/\s/g, ''); };
      return {
        titre: 'Le volume',
        consigne: function (x, champ) {
          const p = V().p, l = q.rang === 2 ? ['Si ' + T.lePetit + ' a un volume de ' + q.v + ' cm³, quel volume prévoir pour ' + T.leGrand + ' ?']
            : q.rang === 3 ? ['Si ' + T.leGrand + ' a un volume de ' + q.v + ' cm³, quel volume prévoir pour ' + T.lePetit + ' ?']
            : q.rang === 4 ? [T.pi ? 'Les disques de base du cylindre ont un rayon de ' + c + ' cm. Sa hauteur mesure ' + MEP.decimal(4 * q.k, 1).texte() + ' cm.' : 'Le côté du cube mesure ' + c + ' cm.', 'Quelle est la valeur exacte de son volume ?']
            : [T.meme, 'La valeur exacte du volume ' + T.duGrand + ' est ' + vols.grand.texte() + pi + ' cm³. Quel doit être le volume ' + T.duPetit + ' ?'];
          return l.map(function (t) { return p(t); }).concat([p(['Volume = ', champ('reponse'), (pi ? ' ' + pi : '') + ' cm³'])]);
        },
        saisie: { type: 'champs', touches: chiffres, max: 7, etiquette: 'Volume' },
        remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
        messages: Object.assign({ faux: q.rang === 2 ? 'Faux ! Regarde bien les graduations !' : q.rang === 3 ? 'Faux ! Regarde bien les durées !' : 'Faux !' }, q.rang === 4 ? {} : { confusion: 'Tu confonds tiers et triple !' }),
        verifier: function (x, r) {
          if (!r) return 'vide';
          const k = MEP.comparerReels(r, ecrit(bon), { forme: 'exacte', renommer: { valeur_exacte: 'faux', signe: 'faux' } });
          if (k !== 'faux' || q.rang === 4) return k;
          return MEP.comparerReels(r, q.rang === 2 ? q.v + '/3' : q.rang === 3 ? '3×' + q.v : '3×' + ecrit(vols.grand), { forme: 'exacte' }) === 'juste' ? 'confusion' : 'faux';
        },
        solution: function () { return ecrit(bon); },
        exemples: function () { return [['', 'vide'], ['2,,5', 'ecriture'], ['01', 'zeros'], ['1', 'faux']].concat(q.rang === 2 ? [[String(q.v / 3), 'confusion']] : q.rang === 3 ? [[String(3 * q.v), 'confusion']] : []); },
        explication: function () {
          const f = MEP.formule;
          if (q.rang === 2) return V().blocs(['Quand ' + T.lePetit + ' est ' + (T.pi ? 'plein' : 'pleine') + ', le niveau dans ' + T.leGrand + ' est au premier trait : le volume ' + T.duGrand + ' est le triple du volume ' + T.duPetit + '.', f(q.v + '×3 = ' + 3 * q.v)]);
          if (q.rang === 3) return V().blocs(['La durée de remplissage ' + T.duPetit + ' est le tiers de celle ' + T.duGrand + ' : son volume est le tiers du volume ' + T.duGrand + '.', f(q.v + '/3 = ' + q.v / 3)]);
          if (q.rang === 4) return V().blocs(T.pi ? ['Volume d’un cylindre = π × rayon² × hauteur.', f('V = π×' + ecrit(MEP.decimal(3 * q.k, 1)) + '²×' + ecrit(MEP.decimal(4 * q.k, 1)) + ' = ' + MEP.saisi(bon) + 'π')] : ['Volume d’un cube = côté × côté × côté.', f('V = ' + ecrit(MEP.decimal(3 * q.k, 1)) + '³ = ' + MEP.saisi(bon))]);
          return V().blocs(['D’après les activités précédentes, le volume ' + T.duPetit + ' est le tiers du volume ' + T.duGrand + '.', f('V = (' + ecrit(vols.grand) + pi + ')/3 = ' + MEP.saisi(bon) + pi)]);
        },
        figure: q.rang < 4 ? undefined : function (x, zone) {
          const svg = MEP.svg('svg', { viewBox: '0 0 720 420', 'class': 'figure', role: 'img', 'aria-label': T.nomG + ' et ' + T.petit + ' de même base et de même hauteur' });
          zone.append(svg);
          R.dessin(T)(T.pi ? { r1: 4.5, h1: 6, r2: 4.5, h2: 6 } : { c1: 6, c2: 6, h2: 6 }, svg);
        }
      };
    },
    aide: function (type, zone) {
      const T = TYPES[type], p = V().p;
      zone.append(p('Régler les dimensions : compare les nombres écrits à côté des réglages. ' + T.but), p('Remplissage : les deux robinets versent la même quantité d’eau par seconde. Un récipient qui met deux fois plus de temps à se remplir a donc un volume deux fois plus grand.'),
        p('Regarde le niveau dans ' + T.leGrand + ' au moment où ' + T.lePetit + ' est ' + (T.pi ? 'plein' : 'pleine') + '. Tu peux déplacer le curseur pour revenir en arrière.'),
        p('Le triple d’un nombre, c’est ce nombre multiplié par 3. Le tiers, c’est ce nombre divisé par 3. Exemple : le triple de 12 est 36, le tiers de 12 est 4.'),
        p(T.pi ? 'Volume d’un cylindre = π × rayon² × hauteur. Exemple : rayon 2 cm, hauteur 5 cm : π × 2² × 5 = 20π cm³.' : 'Volume d’un cube = côté × côté × côté. Exemple : côté 2 cm : 2³ = 8 cm³.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
