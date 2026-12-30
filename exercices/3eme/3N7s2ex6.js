/*
 * 3N7s2ex6.js — « Retrouver connaissant l’image »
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
  const BORD = 5;
  // Ordonnées des extrémités et des sommets de la courbe (pour écarter au tirage les nombres trop proches)
  const sommets = function (f) {
    const l = [f(-BORD), f(BORD)];
    for (let i = -499; i < 500; i++) { const y = f(i / 100); if ((y - f((i - 1) / 100)) * (f((i + 1) / 100) - y) <= 0) l.push(y); }
    return l;
  };

  const exo = {
    id: '3N7s2ex6',
    titre: 'Retrouver connaissant l’image',
    questions: 10,
    essais: 2,
    modules: ['champs', 'deroulement', 'repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    get remarques() { return F().remarques(F().NOMBRE, { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut saisir toutes les réponses !' }); },
    messages: { faux: 'Faux !', nombre: 'Compte bien les points de la courbe qui ont cette ordonnée !', image: 'Tu as donné l’image de ce nombre, et non un nombre qui a cette image !' },
    preparer: function (alea) { return alea.melange([1, 2]).concat(alea.melange([3, 1, 2, 3, 1, 2, 3, alea.un([1, 3])])); },
    // m en dixièmes, à 0,2 au moins des sommets et des extrémités : le nombre de solutions est certain ; xs en millièmes
    tirer: function (numero, alea, partie) {
      const G = F(), type = partie.serie[numero - 1];
      return G.jusqua(function () {
        const k = alea.entier(0, 5), q = { type: type, f: alea.un(['f', 'g', 'h']), k: k, n: alea.entier(10, k === 1 || k === 4 ? 40 : 49), m: alea.entier(-25, 25) }, f = G.lisse(q.k, q.n), m = q.m / 10;
        if (Math.abs(q.m) < 2 || sommets(f).some(function (y) { return Math.abs(y - m) < .22; })) return null;
        q.xs = G.solutions(f, m, -BORD, BORD);
        if (type === 1 && !q.xs.length) return null;
        // courbe assez pentue pour lire l'abscisse à 0,1 près
        return q.xs.some(function (x) { return Math.abs(f(x / 1000 + .1) - f(x / 1000 - .1)) < .04; }) ? null : q;
      });
    },
    sols: function (q) { return q.xs.map(function (x) { return MEP.decimal(x, 3); }); },
    verifier: function (q, r) {
      const G = F();
      if (q.type === 3) {
        const etat = MEP.etatSelon(G.selon(5), r);
        return etat || (r.nb !== 'n' + q.xs.length ? 'nombre' : G.comparerSolutions(r, 5, exo.sols(q), '0,1') || 'juste');
      }
      const l = G.lire(r);
      if (l.code) return l.code;
      if (q.type === 2) return l.valeur.egale(q.xs.length) ? 'juste' : 'nombre';
      if (exo.sols(q).some(function (x) { return G.proche(l.valeur, x, '0,1'); })) return 'juste';
      return l.valeur.compare(5) <= 0 && l.valeur.compare(-5) >= 0 && G.proche(l.valeur, G.valeurLue(G.lisse(q.k, q.n), q.m), '0,1') ? 'image' : 'faux';
    },
    solution: function (q) {
      const x = q.xs.map(function (v) { return MEP.saisi(F().dixieme(v)); });
      if (q.type < 3) return q.type === 1 ? x[0] : String(x.length);
      return { nb: 'n' + x.length, x1: x[0] || '', x2: x[1] || '', x3: x[2] || '', x4: x[3] || '', x5: x[4] || '' };
    },
    autresJustes: function (q) { return q.type === 2 ? [] : F().voisines(exo, q).concat(q.type === 1 ? q.xs.slice(1).map(function (v) { return MEP.saisi(F().dixieme(v)); }) : []); },
    exemples: function (q) {
      const s = exo.solution(q);
      if (q.type === 1) { const v = MEP.saisi(F().valeurLue(F().lisse(q.k, q.n), q.m).arrondi(1)); return [['−', 'signes'], ['97', 'faux']].concat(exo.verifier(q, v) === 'image' ? [[v, 'image']] : []); }
      if (q.type === 2) return [['9', 'nombre'], ['−', 'signes']];
      const vide = { nb: '', x1: '', x2: '', x3: '', x4: '', x5: '' }, faux = q.xs.length ? { nb: 'n0' } : { nb: 'n1', x1: '1' }, l = [[Object.assign({}, vide, faux), 'nombre'], [Object.assign({}, vide, { nb: 'n2', x1: '1' }), 'incomplet']];
      if (q.xs.length) l.push([Object.assign({}, s, { x1: '9,9' }), 'faux'], [Object.assign({}, s, { x1: '−' }), 'signes']);
      return l;
    },
    explication: function (q) {
      const m = F().ecrit(q.m, 1), x = q.xs.map(function (v) { return F().dixieme(v).texte(); }), n = x.length;
      return F().blocs(['On trace la droite horizontale qui passe par l’ordonnée ' + m + '. ' + (!n ? 'Elle ne coupe pas la courbe : aucun nombre n’a pour image ' + m + ' par $' + q.f + '$.' : n === 1 ? 'Elle coupe la courbe en un seul point, d’abscisse ' + x[0] + ' environ.' : 'Elle coupe la courbe en ' + n + ' points, d’abscisses ' + x.slice(0, -1).join(' ; ') + ' et ' + x[n - 1] + ' environ.')]);
    },
    consigne: function (q, champ) {
      const m = F().ecrit(q.m, 1), f = '$' + q.f + '$', debut = 'Voici la courbe représentative d’une fonction ' + f + ' définie entre −5 et 5.';
      return F().blocs([debut].concat([['Retrouve un nombre ayant ' + m + ' pour image par ' + f + '. {reponse}', '(On donnera une valeur approchée à 0,1 près.)'], ['Combien de nombres ont ' + m + ' pour image par ' + f + ' ? {reponse}'],
        ['Complète : ' + m + ' est l’image de {nb} nombre(s) par ' + f + '.', '{zone:selon}', '(Donne ensuite ce ou ces nombres, avec des valeurs approchées à 0,1 près.)']][q.type - 1]), champ);
    },
    saisie: function (q) {
      const t = MEP.TOUCHES.relatif;
      if (q.type < 3) return { type: 'champs', touches: q.type === 1 ? t : MEP.TOUCHES.entierRelatif, max: q.type === 1 ? 5 : 1 };
      const c = { nb: { choix: [0, 1, 2, 3, 4, 5].map(function (n) { return ['n' + n, String(n)]; }), boutons: true } };
      [1, 2, 3, 4, 5].forEach(function (i) { c['x' + i] = { max: 5 }; });
      return { type: 'champs', touches: t, champs: c, selon: F().selon(5) };
    },
    figure: function (q, zone) {
      const l = MEP.creerLecture(zone, { repere: F().repereLecture(q), mode: ['horizontale', 'point'], finesse: .1 });
      return { corriger: function () { l.corriger([['horizontale', q.m / 10, '']].concat(q.xs.reduce(function (o, x) { return o.concat([['point', x / 1000, q.m / 10], ['pointilles', x / 1000, q.m / 10, { vers: 'x' }]]); }, []))); }, bloquer: l.bloquer };
    },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: -3, max: 5, nom: 'x' }, y: { min: -2, max: 4, nom: 'y' }, objets: [['courbe', [[-3, 3.5], [-2, 2], [0, -1], [3, 2], [4, 3], [5, 3.5]], 'C_k', { style: 1 }], ['horizontale', 2, '', { style: 'tirets' }], ['point', -2, 2], ['pointilles', -2, 2, { vers: 'x' }], ['point', 3, 2], ['pointilles', 3, 2, { vers: 'x' }]] });
      F().blocs(['Pour trouver les nombres qui ont 2 pour image par $k$ : on trace la droite horizontale qui passe par l’ordonnée 2. On cherche les points où elle coupe la courbe, puis on lit leurs abscisses : −2 et 3.', 'Donc 2 est l’image de deux nombres par $k$ : $k(−2) = 2$ et $k(3) = 2$.', 'Tu peux monter ou descendre la droite horizontale pour t’aider à lire.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
