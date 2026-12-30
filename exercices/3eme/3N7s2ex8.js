/*
 * 3N7s2ex8.js — « Lecture d’image et d’antécédent »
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
  const NOMBRES = [['n0', 'aucun antécédent'], ['n1', 'exactement un antécédent'], ['n2', 'exactement deux antécédents'], ['n3', 'exactement trois antécédents']];
  const AVANT = ['qui est :', 'qui sont :'];

  const exo = {
    id: '3N7s2ex8',
    titre: 'Lecture d’image et d’antécédent',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    get remarques() { return F().remarques(F().NOMBRE, { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les réponses !' }); },
    messages: { faux: 'Faux !', nombre: 'Le nombre d’antécédents est faux !', image: 'L’image est fausse !', antecedent: 'L’image est juste, mais pas tous les antécédents !' },
    preparer: function (alea) { return alea.melange(['affine', 'deux', 'aucun', 'trois', 'seul']); },
    // x : nombre dont on lit l'image, en dixièmes, loin des extrémités et des antécédents
    tirer: function (numero, alea, partie) {
      const G = F(), genre = partie.serie[numero - 1], f = alea.un(['f', 'g', 'h']);
      return G.jusqua(function () {
        const q = Object.assign({ f: f, genre: genre }, G.tirerLecture(genre, alea, genre === 'trois' ? 26 : genre === 'seul' ? 15 : 30)), c = G.cadre(G.js(q.P), q.de / 10, q.a / 10, q.y / 10);
        q.x = alea.entier(q.de + 5, q.a - 5);
        return c.y.max - c.y.min > 19 || Math.abs(q.x) < 3 || !q.y || q.xs.some(function (v) { return Math.abs(v - q.x) < 5; }) ? null : q;
      });
    },
    image: function (q) { return F().image(q.P, q.x, 1); },
    tolerance: function (q) { return q.genre === 'seul' ? '0,4' : '0,25'; },
    verifier: function (q, r) {
      const G = F(), etat = MEP.etatSelon(G.selon(3), r);
      if (!r.im && etat === 'vide') return 'vide';
      if (!r.im || etat) return 'incomplet';
      const l = G.lire(r.im);
      if (l.code) return l.code;
      const bon = r.nb === 'n' + q.xs.length, code = bon ? G.comparerSolutions(r, 3, q.xs.map(function (x) { return MEP.decimal(x, 1); }), '0,15', true) : '';
      if (code && code !== 'faux') return code;
      const image = G.proche(l.valeur, exo.image(q), exo.tolerance(q), true);
      return !bon ? image ? 'nombre' : 'faux' : code ? image ? 'antecedent' : 'faux' : image ? 'juste' : 'image';
    },
    solution: function (q) { const x = q.xs.map(function (v) { return MEP.saisi(MEP.decimal(v, 1)); }); return { nb: 'n' + x.length, im: MEP.saisi(exo.image(q).arrondi(1)), x1: x[0] || '', x2: x[1] || '', x3: x[2] || '' }; },
    autresJustes: function (q) { return F().voisines(exo, q); },
    exemples: function (q) {
      const s = exo.solution(q), n = q.xs.length, vide = { nb: '', im: s.im, x1: '', x2: '', x3: '' }, l = [[Object.assign({}, vide, n ? { nb: 'n0' } : { nb: 'n1', x1: '1' }), 'nombre'], [Object.assign({}, s, { im: '97' }), 'image'], [Object.assign({}, s, { im: '−' }), 'signes'], [Object.assign({}, vide), 'incomplet']];
      if (n) l.push([Object.assign({}, s, { x1: '9,9' }), 'antecedent'], [Object.assign({}, s, { im: '97', x1: '9,9' }), 'faux']);
      return l;
    },
    explication: function (q) {
      const G = F(), x = G.ecrit(q.x, 1), y = G.ecrit(q.y, 1), im = exo.image(q), r = im.arrondi(1), l = q.xs.map(function (v) { return G.ecrit(v, 1); }), n = l.length;
      return G.blocs(['Le point de la courbe d’abscisse ' + x + ' a pour ordonnée ' + r.texte() + (im.egale(r) ? '' : ' environ') + ' : c’est l’image de ' + x + '.', 'La droite horizontale qui passe par l’ordonnée ' + y + (!n ? ' ne coupe pas la courbe : ' + y + ' n’a pas d’antécédent.' : n === 1 ? ' coupe la courbe en un seul point, d’abscisse ' + l[0] + '.' : ' coupe la courbe en ' + (n === 2 ? 'deux' : 'trois') + ' points, d’abscisses ' + l.slice(0, -1).join(' ; ') + ' et ' + l[n - 1] + '.')]);
    },
    consigne: function (q, champ) {
      return F().blocs([F().definition(q), 'Complète :', 'L’image de ' + F().ecrit(q.x, 1) + ' par $' + q.f + '$ est : {im}', 'Le nombre ' + F().ecrit(q.y, 1) + ' admet :', '{nb}', '{zone:selon}', '(On donnera des valeurs approchées à 0,1 près.)'], champ);
    },
    saisie: function () { return { type: 'champs', touches: MEP.TOUCHES.relatif, champs: { im: { max: 5, etiquette: 'Image' }, nb: { choix: NOMBRES }, x1: { max: 5 }, x2: { max: 5 }, x3: { max: 5 } }, selon: F().selon(3, AVANT) }; },
    figure: function (q, zone) {
      const u = F().js(q.P), c = F().cadre(u, q.de / 10, q.a / 10, q.y / 10);
      c.x.petit = .1; c.y.pas = 1;
      const l = MEP.creerLecture(zone, { repere: Object.assign(c, { norme: false, titre: 'Courbe représentative de ' + q.f, objets: [['courbe', u, 'C_' + q.f, { de: q.de / 10, a: q.a / 10, bornes: true, style: 1 }]] }), mode: ['point', 'horizontale'], finesse: .1 });
      return { corriger: function () { l.corriger([['horizontale', q.y / 10, 'y = ' + F().ecrit(q.y, 1)], ['point', q.x / 10, u(q.x / 10)], ['pointilles', q.x / 10, u(q.x / 10)]].concat(q.xs.reduce(function (o, x) { return o.concat([['point', x / 10, q.y / 10], ['pointilles', x / 10, q.y / 10, { vers: 'x' }]]); }, []))); }, bloquer: l.bloquer };
    },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: -3, max: 5, nom: 'x' }, y: { min: -2, max: 5, nom: 'y' }, objets: [['courbe', [[-3, 3.5], [-2, 2], [0, -1], [3, 2], [4, 3], [5, 3.5]], 'C_k', { style: 1 }], ['horizontale', 2, 'y = 2', { style: 'tirets' }], ['point', -2, 2], ['pointilles', -2, 2, { vers: 'x' }], ['point', 3, 2], ['pointilles', 3, 2, { vers: 'x' }], ['point', 4, 3], ['pointilles', 4, 3, { valeurs: true }]] });
      F().blocs(['Image de 4 par $k$ : on part de 4 sur l’axe des abscisses, on rejoint la courbe, puis on lit l’ordonnée 3. Donc $k(4) = 3$.', 'Antécédents de 2 par $k$ : la droite horizontale qui passe par l’ordonnée 2 coupe la courbe en deux points. Leurs abscisses, −2 et 3, sont les antécédents de 2.', 'Tu peux faire glisser le point sur la courbe et déplacer la droite horizontale pour t’aider à lire.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
