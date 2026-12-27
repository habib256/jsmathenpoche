/*
 * demo11.js — demi-carreaux à compter et à colorier, trois nombres à aligner
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Aire en demi-carreaux, écrite en français : 7 donne 3,5.
  const enCarreaux = function (demis) { return MEP.decimal(demis * 5, 1).texte(); };
  const exo = {
    id: 'demo11',
    titre: 'Démonstration : demi-carreaux et trois nombres',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'quadrillage', 'operations-posees', 'champs'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Il faut poser tous les nombres !' },
    messages: { moities: 'Une moitié de carreau ne compte pas pour un carreau entier !', aire: 'Ce n’est pas la bonne aire !', aligne: 'Aligne les chiffres des unités !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const x = alea.entier(1, 3), y = alea.entier(1, 2), l = alea.entier(2, 4);
      if (numero === 1) { // un trapèze : l carreaux entiers par rangée, une moitié de chaque côté
        const d = [];
        for (let i = 1; i <= l; i++) d.push([x + i, y]);
        d.push([x, y, 'bd'], [x + l + 1, y, 'bg']);
        return { genre: 'compter', demis: MEP.ecrireDemis(d) };
      }
      if (numero === 2) return { genre: 'compter', points: [[x + 1, y], [x + 1 + l, y], [x + l, y + 1], [x + l, y + 3], [x, y + 3], [x, y + 1]] };
      if (numero === 3) return { genre: 'colorier', but: 2 * l + 1 };
      if (numero === 4) { // figure à compléter par symétrie : les moitiés aussi se retournent
        const d = [[x, y], [x - 1, y, 'bd'], [x, y + 1, 'hg'], [x + 1, y, 'hd']], e = { hg: 'hd', hd: 'hg', bg: 'bd', bd: 'bg' }, diagonales = {};
        const s = d.map(function (c) { return c[2] ? [9 - c[0], c[1], e[c[2]]] : [9 - c[0], c[1]]; });
        for (let i = 5; i < 10; i++) for (let j = 0; j < 5; j++) diagonales[i + ';' + j] = alea.un(['/', '\\']); // partout, pour ne rien montrer
        s.forEach(function (c) { if (c[2]) diagonales[c[0] + ';' + c[1]] = /hg|bd/.test(c[2]) ? '/' : '\\'; });
        return { genre: 'symetrie', donnees: d, diagonales: diagonales, solution: MEP.ecrireDemis(s) };
      }
      return { genre: 'aligner', nombres: { a: String(alea.entier(11, 99)), b: MEP.decimal(alea.entier(11, 99), 1).texte(), c: MEP.decimal(alea.entier(101, 999), 2).texte() } };
    },
    aire: function (q) { return q.demis ? MEP.aireDemis(q.demis) : MEP.airePolygone(q.points); },
    verifier: function (q, r) {
      if (q.genre === 'aligner') {
        const v = ['haut', 'milieu', 'bas'].map(function (l) { return r[l]; }), n = v.filter(Boolean).length;
        return !n ? 'vide' : n < 3 ? 'incomplet' : v.every(function (t) { return t.split(':')[1] === v[0].split(':')[1]; }) ? 'juste' : 'aligne';
      }
      if (q.genre === 'compter') {
        const lu = MEP.lireNombre(r).valeur;
        if (!r) return 'vide';
        return lu && lu.fois(2).egale(exo.aire(q)) ? 'juste' : lu && q.demis && lu.egale(q.demis.split(' ').length) ? 'moities' : 'faux';
      }
      if (!r.figure) return 'vide';
      if (q.genre === 'colorier') return MEP.aireDemis(r.figure) === q.but ? 'juste' : 'aire';
      return r.figure === q.solution ? 'juste' : 'faux';
    },
    solution: function (q) {
      if (q.genre === 'aligner') return { haut: 'a:3', milieu: 'b:3', bas: 'c:3' };
      if (q.genre === 'compter') return enCarreaux(exo.aire(q));
      if (q.genre === 'symetrie') return { figure: q.solution };
      const d = [[0, 0, 'hg']];
      for (let i = 1; 2 * i < q.but; i++) d.push([i, 0]);
      return { figure: MEP.ecrireDemis(d) };
    },
    explication: function (q) { return q.genre === 'aligner' ? 'Les chiffres des unités sont dans la même colonne.' : q.genre === 'symetrie' ? 'Chaque moitié se retourne, comme dans un miroir.' : 'Deux moitiés de carreau font un carreau entier.'; },
    consigne: function (q, champ) {
      if (q.genre === 'aligner') return [MEP.html('p', {}, 'Pose l’addition des trois nombres.'), champ('alignement')];
      return q.genre === 'compter' ? 'L’unité d’aire est le carreau. Quelle est l’aire de la figure ? {reponse}' : q.genre === 'colorier' ? 'Colorie une figure de ' + enCarreaux(q.but) + ' carreaux.' : 'Colorie la figure symétrique.';
    },
    saisie: function (q) {
      if (q.genre === 'aligner') return { type: 'alignement', nombres: q.nombres, colonnes: 7, signe: '+' };
      if (q.genre === 'compter') return { type: 'champs', touches: '1234567890'.split('').concat(','), max: 5 };
      return { type: 'quadrillage', colonnes: 10, lignes: 5, champs: { figure: { genre: 'demis', diagonales: q.diagonales || '/' } },
        fond: q.donnees ? MEP.formes([['demis', q.donnees], ['axe', [5, 0], [5, 5], '(d)']]) : null };
    },
    figure: function (q, zone, champ) {
      if (q.genre === 'aligner') { zone.hidden = true; return; }
      if (q.genre !== 'compter') { zone.append(champ('quadrillage')); return; }
      MEP.dessinerQuadrillage(zone, { colonnes: 10, lignes: 6, titre: 'Figure sur un quadrillage', fond: MEP.formes([q.demis ? ['demis', MEP.lireDemis(q.demis)] : ['polygone', q.points]]) });
    },
    aide: function (zone) {
      MEP.dessinerQuadrillage(zone, { colonnes: 6, lignes: 3, titre: 'Deux moitiés de carreau et un carreau entier', fond: MEP.formes([['demis', [[1, 1, 'bd'], [2, 1], [3, 1, 'hg']]]]) });
      zone.append(MEP.html('p', {}, 'Ici, un carreau entier et deux moitiés : l’aire est de 2 carreaux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
