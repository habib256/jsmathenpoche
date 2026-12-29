/*
 * 5G6s2ex1.js — « Patron à partir du solide »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Six solides sur huit : un patron juste et un faux, chacun dans une des trois dispositions.
  const exo = {
    id: '5G6s2ex1',
    titre: 'Patron à partir du solide',
    questions: 6,
    essais: 1,
    modules: ['instruments', 'solides', 'exercices/communs/5G6patrons'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut désigner un patron !' },
    messages: { faux: 'Faux ! Les mesures ne conviennent pas.', cote: 'Faux ! Regarde où sont placées les deux bases.' },
    // L'original commence par quatre solides à déplier, sans point : ils sont réunis avant la première question.
    presentation: function (zone) {
      const h = MEP.html, place = h('div'), S = [
        ['Prisme à base triangulaire', 'prisme', { base: [[0, 0], [3, 0], [1.5, 2]], hauteur: 4 }, 'Le prisme', 'deux triangles et trois rectangles'],
        ['Prisme à base en trapèze', 'prisme', { base: [[0, 0], [3, 0], [2, 1.5], [1, 1.5]], hauteur: 3 }, 'Le prisme', 'deux trapèzes et quatre rectangles'],
        ['Cylindre', 'cylindre', { rayon: 1, hauteur: 3 }, 'Le cylindre', 'deux disques et un rectangle'],
        ['Pavé droit', 'pave', { longueur: 4, largeur: 2, hauteur: 1.5 }, 'Le pavé droit', 'six rectangles, superposables deux à deux']
      ];
      const montrer = function (i) {
        const s = S[i];
        MEP.vider(place);
        MEP.depliage(place, [s[1], s[2]], { duree: 5, titre: s[0], etapes: [[0, s[3] + ' est fermé. Appuie sur « Lancer ».'], [.01, s[3] + ' s’ouvre.'], [1, 'Voici un de ses patrons : ' + s[4] + '.']] });
        boutons.forEach(function (b, j) { b.setAttribute('aria-pressed', String(i === j)); b.firstChild.textContent = (i === j ? '▸ ' : '') + S[j][0]; });
      };
      const boutons = S.map(function (s, i) { return h('button', { type: 'button', 'class': 'touche', clic: function () { montrer(i); } }, s[0]); });
      zone.append(h('p', {}, 'Avant de commencer, regarde ces solides se déplier.'), h('div', { 'class': 'commandes' }, boutons), place);
      montrer(0);
    },
    preparer: function (alea) { return alea.parmi(6, [0, 1, 2, 3, 4, 5, 6, 7]); },
    tirer: function (numero, alea, partie) {
      const un = function () { const k = alea.entier(0, 2); return { k: k, quart: k < 2 && alea.entier(0, 1) === 1 }; };
      return { solide: partie.serie[numero - 1], defaut: alea.parmi(1, ['base', 'largeur', 'hauteur', 'cote'])[0], rang: alea.entier(0, 1), juste: un(), faux: un() };
    },
    verifier: function (q, r) { return !r || !r.choix ? 'vide' : r.choix === 'AB'[q.rang] ? 'juste' : q.defaut === 'cote' ? 'cote' : 'faux'; },
    solution: function (q) { return 'AB'[q.rang]; },
    s: function (q) { return MEP.patrons5.SOLIDES[q.solide]; },
    explication: function (q) { const Q = MEP.patrons5; return Q.explication(exo.s(q)) + ' ' + Q.pourquoi(exo.s(q), q.defaut); },
    cadre: [2, 40, 150, 320],
    patron: function (q, i) { const Q = MEP.patrons5, v = i === q.rang ? q.juste : q.faux; return Q.placer(Q.patron(exo.s(q), v.k, i === q.rang ? '' : q.defaut), [153 + 355 * i, 35, 350, 325], v.quart); },
    etapes: function (q) { const Q = MEP.patrons5; return Q.etapes(exo.s(q), Q.geometrie(exo.s(q), exo.cadre), exo.patron(q, q.rang)); },
    consigne: function (q) { const s = exo.s(q); return [MEP.html('p', {}, 'Désigne le patron de ce ' + s.nom + '.'), MEP.html('p', { 'class': 'mode' }, s.rayon ? MEP.patrons5.noteCylindre : MEP.patrons5.note)]; },
    saisie: { type: 'choix', choix: [['A', 'Patron A'], ['B', 'Patron B']] },
    figure: function (q, zone) {
      const Q = MEP.patrons5;
      return Q.plan(zone, 860, 365, function (g) {
        Q.dessinerSolide(g, exo.s(q), exo.cadre);
        [0, 1].forEach(function (i) { Q.nommer(g, 328 + 355 * i, 16, 'Patron ' + 'AB'[i]); Q.dessinerPatron(g, exo.patron(q, i)); });
      }, function () { return exo.etapes(q); });
    },
    aide: function (zone) { MEP.patrons5.aide(zone, 'Élimine un dessin dès qu’une longueur ne convient pas, ou si les deux bases ne sont pas l’une en face de l’autre.'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
