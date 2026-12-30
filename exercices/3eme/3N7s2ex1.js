/*
 * 3N7s2ex1.js — « Vocabulaire et notations »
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
  const PHRASES = { 1: '$f({x1}) = {y1}$', 2: '{x2} a pour image {y2} par la fonction $f$.', 3: '{y3} a pour antécédent {x3} par la fonction $f$.', 4: 'Le point de coordonnées ({x4} ; {y4}) appartient à la courbe représentative de la fonction $f$.' };
  const dire = function (q, t) { return PHRASES[t].replace(/\{x\d\}/, F().ecrit(q.x)).replace(/\{y\d\}/, F().ecrit(q.y)); };

  const exo = {
    id: '3N7s2ex1',
    titre: 'Vocabulaire et notations',
    questions: 10,
    essais: 1,
    modules: ['champs', 'repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    get remarques() { return F().remarques(F().NOMBRE, { vide: 'Il faut compléter toutes les réponses !', incomplet: 'Il faut compléter toutes les réponses !' }); },
    messages: { faux: 'Non !', melange: 'Tu as mélangé image et antécédent !' },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, alea.entier(1, 4)]).concat(alea.melange([1, 2, 3, 4, alea.entier(1, 4)])); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1], x = alea.entier(-5, 4), y = F().jusqua(function () { return [alea.entier(-5, 4)]; }, function (v) { return v[0] !== x; })[0], autres = [1, 2, 3, 4].filter(function (t) { return t !== type; });
      return { type: type, x: x, y: y, but: numero < 6 ? [alea.un(autres)] : alea.melange(autres) };
    },
    verifier: function (q, r) {
      const G = F(), noms = Object.keys(exo.solution(q)), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const lus = noms.map(function (n) { return G.lire(r[n]); }), mal = lus.filter(function (l) { return l.code; })[0];
      if (mal) return mal.code;
      const tous = function (x, y) { return noms.every(function (n, i) { return lus[i].valeur.egale(n[0] === 'x' ? x : y); }); };
      return tous(q.x, q.y) ? 'juste' : tous(q.y, q.x) ? 'melange' : 'faux';
    },
    solution: function (q) { const s = {}; q.but.forEach(function (t) { s['x' + t] = F().ecrit(q.x); s['y' + t] = F().ecrit(q.y); }); return s; },
    fautes: function (q, r) { const s = exo.solution(q); return Object.keys(s).filter(function (n) { const v = F().lire(r[n]).valeur; return !v || !v.egale(MEP.nb(s[n])); }); },
    exemples: function (q) { const s = exo.solution(q), i = {}, m = Object.assign({}, s); Object.keys(s).forEach(function (n) { i[n] = F().ecrit(n[0] === 'x' ? q.y : q.x); }); m['x' + q.but[0]] = '−'; return [[i, 'melange'], [m, 'signes']]; },
    explication: function (q) { const x = F().ecrit(q.x), y = F().ecrit(q.y); return F().blocs([y + ' est l’image de ' + x + ' par $f$ et ' + x + ' est un antécédent de ' + y + ' par $f$ : $f(' + x + ') = ' + y + '$. Le point de coordonnées (' + x + ' ; ' + y + ') est sur la courbe.']); },
    consigne: function (q, champ) { return F().blocs([(q.type === 1 ? 'On sait que ' : 'On sait que : ') + dire(q, q.type).replace(/^Le/, 'le') + (q.type === 1 ? '.' : ''), q.but.length > 1 ? 'Complète les phrases suivantes. Donc :' : 'Complète la phrase suivante. Donc :'].concat(q.but.map(function (t) { return PHRASES[t]; })), champ); },
    saisie: function (q) { const c = {}; q.but.forEach(function (t) { (t === 3 ? ['y', 'x'] : ['x', 'y']).forEach(function (l) { c[l + t] = { max: 3 }; }); }); return { type: 'champs', touches: MEP.TOUCHES.entierRelatif, champs: c }; },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(F().p('Exemple avec une fonction $g$ telle que $g(6) = 2$ :'));
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: -1, max: 8, nom: 'x' }, y: { min: -1, max: 5, nom: 'y' }, objets: [['courbe', [[-1, 0], [2, 4], [6, 2], [8, 3]], 'C_g', { style: 1 }], ['point', 6, 2], ['pointilles', 6, 2, { valeurs: true }]] });
      F().blocs(['6 a pour image 2 par la fonction $g$ : l’image se lit sur l’axe des ordonnées.', '2 a pour antécédent 6 par la fonction $g$ : l’antécédent se lit sur l’axe des abscisses.', 'Le point de coordonnées (6 ; 2) appartient à la courbe représentative de $g$.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
