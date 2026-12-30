/*
 * 3N7s2ex7.js — « Lecture d’antécédents »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const NOMBRES = [['n0', 'n’a pas d’antécédent.'], ['n1', 'admet exactement un antécédent.'], ['n2', 'admet exactement deux antécédents.'], ['n3', 'admet exactement trois antécédents.'], ['plus', 'admet plus de trois antécédents.']];
  const GENRES = [null, 'affine', 'deux', 'deux', 'aucun', 'aucun', 'trois', 'trois', 'seul', 'seul', 'vague'];
  // Vague : c + d sin(ax + b), tous les coefficients en dixièmes
  const courbe = function (q) { return q.vague ? function (x) { const v = q.vague; return (v[0] + v[1] * Math.sin((v[2] * x + v[3]) / 10)) / 10; } : F().js(q.P); };

  const exo = {
    id: '3N7s2ex7',
    titre: 'Lecture d’antécédents',
    questions: 10,
    essais: 2,
    modules: ['repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    tirer: function (numero, alea, partie) {
      const G = F(), genre = GENRES[partie.serie[numero - 1]], f = alea.un(['f', 'g', 'h']);
      if (genre === 'vague') {
        const v = [10 * G.nonNul(alea, -3, 3), alea.entier(10, 30), alea.entier(15, 29), alea.entier(15, 31)], beaucoup = alea.un([true, false]);
        const y = beaucoup ? v[0] + alea.entier(-3, 3) : v[0] + alea.signe() * (v[1] + alea.entier(5, 15));
        return { f: f, vague: v, y: y, de: -5 * alea.entier(12, 16), a: 5 * alea.entier(12, 16), bon: beaucoup ? 'plus' : 'n0' };
      }
      return G.jusqua(function () {
        const q = Object.assign({ f: f }, G.tirerLecture(genre, alea, 30)), u = courbe(q);
        if (genre === 'affine') { // y au hasard autour des valeurs prises, à plus de 0,2 des extrémités
          const e = [u(q.de / 10), u(q.a / 10)].sort(function (a, b) { return a - b; });
          q.y = alea.entier(Math.floor(10 * e[0]) - 15, Math.ceil(10 * e[1]) + 15);
          if (e.some(function (v) { return Math.abs(v - q.y / 10) <= .25; })) return null;
          q.xs = q.y / 10 > e[0] && q.y / 10 < e[1] ? [0] : [];
        }
        const c = G.cadre(u, q.de / 10, q.a / 10, q.y / 10);
        if (c.y.max - c.y.min > 25) return null; // sommets faciles à distinguer
        q.bon = 'n' + q.xs.length;
        delete q.xs;
        return q;
      });
    },
    verifier: function (q, r) { return !r ? 'vide' : r === q.bon ? 'juste' : 'faux'; },
    solution: function (q) { return q.bon; },
    explication: function (q) { return F().blocs(['La droite horizontale qui passe par l’ordonnée ' + F().ecrit(q.y, 1) + { n0: ' ne coupe pas la courbe', n1: ' coupe la courbe en un seul point', n2: ' coupe la courbe en deux points', n3: ' coupe la courbe en trois points', plus: ' coupe la courbe en plus de trois points' }[q.bon] + '. Donc ' + F().ecrit(q.y, 1) + ' ' + NOMBRES.filter(function (n) { return n[0] === q.bon; })[0][1]]); },
    consigne: function (q) { return F().blocs([q.vague ? 'Entre ' + F().ecrit(q.de, 1) + ' et ' + F().ecrit(q.a, 1) + ', on donne la représentation graphique d’une fonction $' + q.f + '$.' : F().definition(q), 'Pour la fonction représentée, le nombre ' + F().ecrit(q.y, 1) + ' :']); },
    saisie: { type: 'choix', choix: NOMBRES },
    figure: function (q, zone) {
      const u = courbe(q), c = F().cadre(u, q.de / 10, q.a / 10, q.y / 10);
      const l = MEP.creerLecture(zone, { repere: Object.assign(c, { norme: false, titre: 'Courbe représentative de ' + q.f, objets: [['courbe', u, 'C_' + q.f, { de: q.de / 10, a: q.a / 10, bornes: true, style: 1 }]] }), mode: 'horizontale', finesse: .1, coordonnees: true });
      return { corriger: function () { l.corriger([['horizontale', q.y / 10, 'y = ' + F().ecrit(q.y, 1)]].concat(F().solutions(u, q.y / 10, q.de / 10, q.a / 10).map(function (x) { return ['point', x / 1000, q.y / 10]; }))); }, bloquer: l.bloquer };
    },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: -3, max: 5, nom: 'x' }, y: { min: -2, max: 5, nom: 'y' }, objets: [['courbe', [[-3, 3.5], [-2, 2], [0, -1], [3, 2], [4, 3], [5, 3.5]], 'C_k', { style: 1 }], ['horizontale', 2, 'y = 2', { style: 'tirets' }], ['point', -2, 2], ['point', 3, 2]] });
      F().blocs(['Les antécédents de 2 par la fonction $k$ sont les abscisses des points de la courbe qui ont pour ordonnée 2.', 'On trace la droite horizontale qui passe par l’ordonnée 2 : elle coupe la courbe en deux points. Donc 2 admet exactement deux antécédents par $k$.', 'Tu peux monter ou descendre la droite horizontale pour t’aider.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
