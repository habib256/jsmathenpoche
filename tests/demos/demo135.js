/*
 * tests/demos/demo135.js — balance : pesées libres, puis plateaux à garnir
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const M = function (n) { return String(n).replace('-', '−'); };
  const exo = {
    id: 'demo135',
    titre: 'Balances',
    questions: 6,
    essais: 2,
    modules: ['equations'],
    remarques: { vide: 'Il faut répondre !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux ! Regarde la balance.' },
    tirer: function (numero, alea) {
      const x = alea.entier(2, 6), c = alea.entier(1, 3), a = c + alea.entier(1, 2), b = alea.entier(1, 5);
      return { genre: numero % 3, p: alea.entier(2, 4), y: alea.entier(5, 7), x: x, g: a + 'x+' + b, d: (c > 1 ? c : '') + 'x+' + ((a - c) * x + b), a: a - c, b: (a - c) * x, c: c, k: b };
    },
    consigne: function (q) { return !q.genre ? 'Une masse x pèse ' + q.p + ', une masse y pèse ' + q.y + '. Mets sur le plateau de gauche des masses x et y pour équilibrer la balance.' : q.genre === 1 ? 'Trouve la valeur de x qui met la balance en équilibre. Tu peux faire autant de pesées que tu veux.' : 'Retire les mêmes masses des deux côtés, jusqu’à ne plus avoir que des masses x à gauche et un nombre à droite.'; },
    figure: function (q, zone, champ) { zone.append(champ('balance')); },
    saisie: function (q) { return !q.genre ? { type: 'equations:balance', droite: exo.poids(q), masses: ['x', 'y'], plateaux: 'gauche', valeurs: { x: String(q.p), y: String(q.y) } } : q.genre === 1 ? { type: 'equations:pesee', gauche: q.g, droite: q.d } : { type: 'equations:balance', gauche: q.g, droite: q.d, masses: ['x', '1'], ensemble: true, ajouter: false, etat: 'equilibre' }; },
    poids: function (q) { return String(q.a * q.p + q.y); },
    verifier: function (q, r) { if (!q.genre) { const b = MEP.lireBalance(r.balance); return b.code || (MEP.etatBalance(b.gauche, b.droite, { x: String(q.p), y: String(q.y) }) === 'equilibre' ? 'juste' : 'faux'); } return q.genre === 1 ? !r.x ? 'vide' : !MEP.lireNombre(r.x).valeur ? 'ecriture' : MEP.lireNombre(r.x).valeur.egale(q.x) ? 'juste' : 'faux' : MEP.comparerBalance(r.balance, MEP.developper(q.a + 'x') + '|' + q.b); },
    solution: function (q) { return !q.genre ? { balance: MEP.developper(q.a + 'x+y') + '|' + exo.poids(q) } : q.genre === 1 ? { x: String(q.x) } : { balance: MEP.developper(q.a + 'x') + '|' + q.b }; },
    explication: function (q) { return !q.genre ? MEP.substituer(MEP.developper(q.a + 'x+y'), { x: String(q.p), y: String(q.y) }) + ' = ' + exo.poids(q) + '.' : 'La balance est en équilibre pour x = ' + q.x + '.'; },
    exemples: function (q) { return q.genre === 1 ? [[{ x: ',' }, 'ecriture']] : []; },
    aide: function (zone) { const s = MEP.svg('svg', { viewBox: '0 0 720 304' }); MEP.dessinerBalance(s, { gauche: '2x+1', droite: '7', etat: 'equilibre' }); zone.append(s, MEP.html('p', {}, 'Ici, 2 masses x et 1 pèsent autant que 7 : une masse x pèse 3.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
