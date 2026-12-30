/*
 * 3N8s6ex5.js — « Retrouver connaissant l’image »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const C = function () { return MEP.courbes3N8s4; };
  const exo = {
    id: '3N8s6ex5',
    titre: 'Retrouver connaissant l’image',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'repere', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines', 'exercices/communs/3N8s4courbes'],
    get remarques() { return Object.assign(A().remarques(), { seul: 'Il faut donner un seul nombre !', double: 'Tu as écrit deux fois le même nombre !' }); },
    messages: { faux: 'Faux !', manque: 'Il manque un nombre !', trop: 'Il y a un nombre en trop !', une: 'Un des nombres est faux !' },
    // Genre de courbe de chaque question : les dix ordres d'origine
    preparer: function (alea) { return alea.un([[2, 1, 3, 7, 4, 6, 8, 5, 9, 10], [1, 2, 3, 8, 4, 7, 9, 5, 6, 10], [3, 1, 2, 6, 4, 7, 9, 5, 8, 10], [1, 3, 2, 9, 4, 7, 8, 5, 6, 10], [3, 2, 1, 6, 4, 7, 9, 5, 8, 10], [2, 1, 3, 7, 5, 6, 9, 4, 8, 10], [1, 2, 3, 6, 5, 7, 8, 4, 9, 10], [3, 1, 2, 8, 5, 7, 9, 4, 6, 10], [1, 3, 2, 6, 5, 8, 7, 4, 9, 10], [3, 2, 1, 8, 5, 7, 6, 4, 9, 10]]); },
    tirer: function (numero, alea, partie) {
      const G = C(), type = partie.serie[numero - 1], genre = numero % 3 === 1 ? 'un' : numero % 3 === 2 ? 'nombre' : 'tous', q = G.unitesLecture(numero, alea);
      const t = A().jusqua(function () {
        const F = type === 6 ? { t: 'affine', a: [alea.signe() * alea.entier(1, 7), 2], k: alea.signe() * alea.entier(1, 4) } : type === 10 ? { t: 'cos', c: alea.signe() * alea.entier(4, 7), m: 4 } : G.tirer(type, alea);
        if (F.t === 'cube') { const k = alea.entier(-4, 4), n = G.nombre(F, k); return n && { F: F, k: k, n: n, l: [] }; }
        const N = G.noeuds(F), l = N.filter(function (n) { return type !== 10 || n % 2 === 0; }), n = l.length ? alea.un(l) : null;
        if (n === null || type === 1 && n < 1 || type === 9 && n === 0 || (type === 2 || type === 3) && (n === -F.h || -2 * F.h - n < -7 || -2 * F.h - n > 9)) return null;
        const k = G.entiere(F, n), s = N.filter(function (m) { return G.entiere(F, m) === k; });
        return type === 1 && s.length < 2 ? null : { F: F, k: k, n: s.length, l: s };
      });
      const K = G.y(q, t.k), l = t.l.map(function (n) { return G.x(q, n); });
      Object.assign(q, { F: t.F, k: t.k * q.py, genre: genre, liste: l, n: t.n, points: t.l.map(function (n) { return [n * q.px, t.k * q.py]; }) });
      q.bas = [G.definie(q), { un: 'Donne un nombre qui a pour image ' + K + ' par $f$ : {r}', nombre: 'Combien de nombres ont pour image ' + K + ' par $f$ ? {r}', tous: 'Donne tous les nombres qui ont pour image ' + K + ' par $f$ : {r}' }[genre]].concat(genre === 'tous' ? 'S’il y en a plusieurs, sépare-les par « ; ».' : []);
      const pluriel = t.n > 1;
      q.corr = ['On cherche les points de la courbe qui ont pour ordonnée ' + K + ' : il y en a ' + t.n + '. ', genre === 'nombre' ? 'Donc ' + (pluriel ? t.n + ' nombres ont' : 'un seul nombre a') + ' pour image ' + K + ' par $f$.' : pluriel ? 'Leurs abscisses sont ' + l.slice(0, -1).join(' ; ') + ' et ' + l[l.length - 1] + ' : ce sont les nombres qui ont pour image ' + K + ' par $f$.' + (genre === 'un' ? ' Un seul de ces nombres suffisait.' : '') : 'Son abscisse est ' + l[0] + ' : c’est le nombre qui a pour image ' + K + ' par $f$.'];
      return q;
    },
    verifier: function (q, r) {
      const v = (r.r || '').trim(), s = S();
      if (!v) return 'vide';
      if (q.genre === 'tous') { const c = MEP.comparerListe(v, q.liste); return c === 'faux' && v.split(';').length === q.liste.length && q.liste.length > 1 && v.split(';').some(function (t) { return q.liste.indexOf(t.trim()) >= 0; }) ? 'une' : c; }
      if (/;/.test(v)) return 'seul';
      const l = (q.genre === 'nombre' ? [String(q.n)] : q.liste).map(function (b) { return s.nombre(v, b); });
      return l.indexOf('juste') >= 0 ? 'juste' : l[0];
    },
    fautes: function () { return ['r']; },
    solution: function (q) { return { r: q.genre === 'nombre' ? String(q.n) : q.genre === 'un' ? q.liste[0] : q.liste.join(';') }; },
    autresJustes: function (q) { return q.genre === 'un' ? q.liste.slice(1).map(function (v) { return { r: v }; }) : q.genre === 'tous' && q.liste.length > 1 ? [{ r: q.liste.slice().reverse().join(';') }] : []; },
    exemples: function (q) {
      const l = [[{ r: '137' }, q.genre === 'tous' && q.liste.length > 1 ? null : 'faux'], [{ r: '7−' }, 'ecriture'], [{ r: '012' }, 'zeros']];
      if (q.genre === 'tous') { l.push([{ r: q.liste.concat(q.liste[0]).join(';') }, 'double'], [{ r: q.liste.concat('137').join(';') }, 'trop']); if (q.liste.length > 1) l.push([{ r: q.liste[0] }, 'manque'], [{ r: [q.liste[0], '137'].join(';') }, 'une']); }
      else l.push([{ r: '1;137' }, 'seul']);
      return l.map(function (e) { return [e[0], e[1] || exo.verifier(q, e[0])]; });
    },
    saisie: function (q) { return { type: 'expressions', lettres: [], avec: q.genre === 'nombre' ? [] : [';'], sans: ['²', '×', '(', ')', '+'], champs: { r: { max: 14, etiquette: 'Réponse' } } }; },
    figure: function (q, zone) { return C().lecture(q, zone, [['horizontale', q.k]].concat(q.points.map(function (p) { return ['point', p[0], p[1]]; }), q.points.map(function (p) { return ['pointilles', p[0], p[1], { valeurs: true }]; }))); },
    aide: function (zone) {
      A().aide(zone, ['Pour trouver les nombres qui ont une image donnée : on repère cette image sur l’axe des ordonnées, on trace la droite parallèle à l’axe des abscisses, puis on lit l’abscisse de chaque point commun avec la courbe.', 'Exemple : sur ce graphique, deux nombres ont pour image 5 par $g$ : −2 et 2. En revanche, aucun nombre n’a pour image 1.']);
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: -4, max: 4, nom: 'x' }, y: { min: -2, max: 6, nom: 'y' }, norme: true, objets: [['courbe', function (x) { return x * x / 2 + 3; }, 'C_g'], ['horizontale', 5], ['point', -2, 5], ['point', 2, 5], ['pointilles', -2, 5, { valeurs: true }], ['pointilles', 2, 5, { valeurs: true }]] });
      A().aide(zone, ['Regarde bien la valeur d’une graduation sur chaque axe. Sur la figure, tu peux déplacer le point le long de la courbe pour t’aider à lire.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
