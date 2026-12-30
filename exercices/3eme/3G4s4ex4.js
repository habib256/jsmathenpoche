/*
 * 3G4s4ex4.js — « Polygones et périmètres »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const TRIGO = [['cos', 'cos'], ['sin', 'sin'], ['tan', 'tan']];
    const ecrire = function (x, k) { return x.toFixed(k).replace('.', ','); }; // valeurs approchées, montrées à l'élève seulement
    const compteur = function (zone, debut, fin, ecart) {
      const h = MEP.html, dessin = h('div', {}), texte = h('p', { 'aria-live': 'polite' }), boutons = []; let n = debut;
      const montrer = function () {
        dessin.textContent = ''; C.dessinPolygone(dessin, n, { cercle: true });
        const p = 2 * n * Math.sin(Math.PI / n), c = 2 * Math.PI;
        texte.textContent = 'Nombre de côtés : ' + n + '. Périmètre du polygone : environ ' + ecrire(p, 4) + ' cm. Périmètre du cercle : environ ' + ecrire(c, 4) + ' cm.' + (ecart ? ' Écart : environ ' + ecrire(c - p, 4) + ' cm.' : '');
        boutons[0].disabled = n === debut; boutons[1].disabled = n === fin;
      };
      const bouton = function (t, nom, f) { const b = h('button', { type: 'button', 'aria-label': nom, style: 'min-width:56px;min-height:48px;margin:4px' }, t); b.addEventListener('click', function () { f(); montrer(); }); boutons.push(b); return b; };
      zone.append(dessin, texte, h('div', {}, [bouton('− 1', 'Un côté de moins', function () { n = Math.max(debut, n - 1); }), bouton('+ 1', 'Un côté de plus', function () { n = Math.min(fin, n + 1); }), bouton('Revenir à ' + debut + ' côtés', 'Revenir à ' + debut + ' côtés', function () { n = debut; })]));
      montrer();
      return { corriger: function () { if (ecart) { n = 33; montrer(); } } };
    };
    return C.exercice({
      id: '3G4s4ex4',
      titre: 'Polygones et périmètres',
      tirer: function (numero, alea) { return { numero: numero, n: numero === 3 ? alea.entier(7, 10) : 0, t: alea.entier(0, 11) * 5 }; },
      page: function (q) {
        const i = q.numero;
        if (i === 1) return { fig: function (zone) { C.dessinPolygone(zone, 4, { cercle: true, centre: 'O', rayons: [0, 1], noms: { 0: 'A', 1: 'B', 2: 'C', 3: 'D' }, titre: 'Carré ABCD inscrit dans un cercle de centre O' }); }, texte: ['ABCD est un carré inscrit dans un cercle de centre O et de rayon 1 cm.', 'Écris la valeur exacte de son périmètre *p*, avec un nombre entier le plus petit possible sous le radical :', '*p* = {a} √ {b} cm'], att: { a: C.nombre(4), b: C.nombre(2) }, noms: { a: 'Nombre devant le radical', b: 'Nombre sous le radical' },
          juger: function (r) { const a = MEP.lireNombre(r.a).valeur, b = MEP.lireNombre(r.b).valeur; return a && b && a.signe() > 0 && a.fois(a).fois(b).egale(MEP.nb(32)) && !b.egale(MEP.nb(2)) ? 'radical' : ''; }, plus: [[{ a: '2', b: '8' }, 'radical'], [{ a: '1', b: '32' }, 'radical'], [{ a: '2', b: '4' }, 'faux']],
          exp: 'Le triangle OAB est rectangle et isocèle en O : d’après le théorème de Pythagore, AB² = 1² + 1² = 2, donc AB = √2 cm. Donc *p* = 4√2 cm.' };
        if (i === 2) return { fig: function (zone) { C.dessinPolygone(zone, 6, { cercle: true, centre: 'O', rayons: [0, 1], noms: { 0: 'A', 1: 'B', 2: 'C', 3: 'D', 4: 'E', 5: 'F' }, titre: 'Hexagone régulier ABCDEF inscrit dans un cercle de centre O' }); }, texte: ['ABCDEF est un hexagone régulier inscrit dans un cercle de centre O et de rayon 1 cm.', 'Son périmètre *p* est donné par :', '*p* = {a} cm'], att: { a: C.nombre(6) }, exp: 'OA = OB et ^AOB^ = 360° ÷ 6 = 60°, donc le triangle OAB est équilatéral et AB = OA = 1 cm. Donc *p* = 6 × 1 = 6 cm.' };
        if (i === 3) return { fig: function (zone) { C.dessinPolygone(zone, q.n, { cercle: true, centre: 'O', rayons: [0, 1], hauteur: true, noms: { 0: 'A', 1: 'B' }, titre: 'Polygone régulier de centre O, triangle OAB et sa hauteur [OH]' }); }, signes: ['n'],
          texte: ['[AB] est un côté d’un polygone régulier à *n* côtés inscrit dans un cercle de centre O et de rayon 1 cm. (OH) est la hauteur issue de O du triangle OAB.', '^AOB^ = {a} ÷ {b} (en degrés).', 'Le triangle OAB est isocèle en O, donc (OH) est aussi la {c} de l’angle ^AOB^ : ^AOH^ = {d} ÷ {e}', 'Le triangle OAH est rectangle en H et OA = 1, donc AH = {f} ^AOH^.', 'H est aussi le {g} de [AB], donc AB = 2 × AH.', 'Donc le périmètre, en cm, est : *p* = {h} × {i} × {j} ( {k} ÷ {l} )'],
          att: { a: C.nombre(360), b: C.lettre('n'), c: C.motPresque(['bissectrice'], ['bisectrice', 'bissectrices', 'bissèctrice']), d: C.nombre(180), e: C.lettre('n'), f: C.liste('sin', TRIGO), g: C.mot('milieu'), h: C.nombre(2), i: C.lettre('n'), j: C.liste('sin', TRIGO), k: C.nombre(180), l: C.lettre('n') }, echange: [['h', 'i']],
          exp: ['^AOB^ = 360 ÷ *n*. Dans le triangle isocèle OAB, la hauteur (OH) est aussi la bissectrice de ^AOB^ et la médiane : ^AOH^ = 180 ÷ *n* et H est le milieu de [AB].', 'sin ^AOH^ = AH ÷ OA, donc AH = sin ^AOH^. Le polygone a *n* côtés de longueur 2 × AH, donc *p* = 2 × *n* × sin (180 ÷ *n*).'] };
        if (i === 4) return { fig: function (zone) { return compteur(zone, 3, 60, false); }, texte: ['Un polygone régulier est inscrit dans un cercle de rayon 1 cm. Augmente le nombre de ses côtés, et observe.', 'Quand le nombre de côtés augmente, le périmètre du polygone tend à se rapprocher du périmètre du cercle.', '{a}'], att: { a: Object.assign(C.liste('vrai', [['vrai', 'Vrai'], ['faux', 'Faux']]), { boutons: true }) },
          exp: 'C’est vrai : plus le polygone a de côtés, plus il se rapproche du cercle. Son périmètre se rapproche de 2π cm, le périmètre du cercle.' };
        return { fig: function (zone) { return compteur(zone, 20, 60, true); }, texte: ['Un polygone régulier est inscrit dans un cercle de rayon 1 cm. Son périmètre est *p*, celui du cercle est 2π cm.', 'À partir de combien de côtés l’écart entre les deux périmètres est-il inférieur à un centième de centimètre ?', 'À partir de {a} côtés.'], att: { a: C.nombre(33) },
          juger: function (r) { const v = MEP.lireNombre(r.a).valeur; return v && v.moins(MEP.nb(20)).signe() < 0 ? 'petit' : ''; }, plus: [[{ a: '32' }, 'faux'], [{ a: '34' }, 'faux'], [{ a: '12' }, 'petit']], exp: 'Pour 32 côtés, l’écart est environ 0,0101 cm, un peu plus qu’un centième. Pour 33 côtés, il est environ 0,0095 cm : c’est inférieur à 0,01 cm.' };
      },
      outils: ['calculatrice'],
      remarques: { radical: 'Le nombre sous le radical doit être le plus petit possible !', petit: 'Il faut au moins 20 côtés : utilise les boutons sous la figure !', vide: function (q) { return q.numero === 4 ? 'Tu dois choisir une réponse !' : 'Il faut donner une réponse !'; } },
      aide: function (zone, c) {
        const i = c && c.question ? c.question.numero : 1;
        C.puces(zone, [['Les diagonales d’un carré sont perpendiculaires : quelle est la nature du triangle OAB ?', 'Le théorème de Pythagore permet de calculer AB. Le périmètre est la somme des longueurs des quatre côtés.', 'Exemple d’écriture : √75 = √(25 × 3) = 5√3, et 3 est le plus petit nombre possible sous le radical.'], ['Calcule d’abord l’angle au centre ^AOB^, puis cherche la nature du triangle OAB.', 'Le périmètre est la somme des longueurs des côtés.'],
          ['Les *n* angles au centre ont la même mesure, et leur somme est 360°.', 'Dans un triangle isocèle, la hauteur issue du sommet principal partage l’angle au sommet en deux angles de même mesure, et coupe la base en deux segments de même longueur.', 'Dans un triangle rectangle : cosinus = côté adjacent ÷ hypoténuse, sinus = côté opposé ÷ hypoténuse, tangente = côté opposé ÷ côté adjacent.', 'Exemple pour un côté de l’angle droit : dans un triangle RST rectangle en S, si RT = 1, repère si le côté cherché est opposé ou adjacent à l’angle connu.'],
          ['Avec les boutons, passe de 3 côtés à 10, puis à 30 côtés, et compare à chaque fois les deux périmètres.'], ['Augmente le nombre de côtés avec les boutons, et surveille l’écart.', 'Un centième s’écrit 0,01. Exemple : 0,013 est plus grand que 0,01, et 0,008 est plus petit.']][i - 1]);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
