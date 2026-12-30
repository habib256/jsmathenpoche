/*
 * 3N8s1decouverte.js — découverte des fonctions linéaires et affines sur un repère (3N8, série 1)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Les deux exercices ont le même déroulé : placer quatre points, lire une image et un antécédent sur la droite, puis régler la droite.
// Une situation réunit ce qui les distingue. Tout est exact : a en dixièmes, b en demis, le reste en texte ('-2.5').
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };
  const F = function () { return MEP.fonctions3N7; };
  const abs = Math.abs;

  const S = {
    clim: {
      f: 'f', debut: 'On note $f$ la fonction qui, à une température extérieure $x$ (en °C), fait correspondre la température $y = f(x)$ (en °C) produite par un climatiseur réversible.',
      entetes: ['x (en °C)', 'y = f(x) (en °C)'], repere: { x: { min: -37, max: 47, pas: 5, ecrire: [0, 5], nom: 'x' }, y: { min: -37, max: 37, pas: 5, ecrire: [0, 5], nom: 'y' }, norme: true },
      finesse: [1, .1], lecture: [1, .1], limites: { a: [-3.5, 3.5] },
      tolerances: { hauteur: ['0.5', '1'], abscisse: [null, ['0.5', '1'], ['0.75', '1.5']] } // strictement moins : juste, puis « plus précis »
    },
    fruits: {
      f: 'g', debut: 'Un commerçant vend des fruits dans un panier dont le prix est fixé. On note $g$ la fonction qui, à la masse $x$ (en kg) de fruits, fait correspondre le prix $y = g(x)$ (en €) du panier rempli.',
      entetes: ['x (en kg)', 'y = g(x) (en €)'], repere: { x: { min: -1.4, max: 10.5, pas: 1, ecrire: [0, 1], nom: 'x' }, y: { min: -1.4, max: 8.5, pas: 1, ecrire: [0, 1], nom: 'y' }, norme: true },
      finesse: .1, lecture: [.5, .01], limites: { a: [-2, 2], b: [-1, 8] },
      tolerances: { hauteur: ['0.067', '0.14'], abscisse: [null, ['0.067', '0.14'], ['0.1', '0.2']] }
    }
  };

  const E = MEP.decouverte3N8 = {
    S: S,
    type: function (numero) { return ['hauteur', 'hauteur', 'abscisse', 'abscisse', 'image', 'antecedent', 'pente', 'pente', 'point', 'point'][numero - 1]; },
    image: function (a, b, x) { return D().ecrire(D().image(a, b, x)); },
    preparer: function (s, alea) {
      if (s === 'clim') { let a; do a = alea.signe() * alea.entier(5, 20); while (abs(a - 10) <= 2); return { a: a, b: 0 }; }
      const b = alea.entier(4, 10);
      return { a: alea.entier(2, Math.floor((83 - 5 * b) / 5)), b: b };
    },
    // Tirage : essaie, et relâche la condition « autre abscisse que les précédentes » si aucune ne reste
    tirer: function (s, numero, alea, partie) {
      const a = partie.serie.a, b = partie.serie.b, vues = partie.precedentes.map(function (q) { return Number(q.x); }), n = function (u, v) { return alea.entier(u, v); };
      const q = { n: numero, type: E.type(numero), a: MEP.ecrireRepere(MEP.quotient(a, 10)), b: D().demi(b) };
      const loin = function (x, d) { return vues.every(function (v) { return abs(v - x) > d; }); };
      let x, k = 0;
      if (s === 'clim') {
        const borne = function (m) { while (abs(a) * m > 350) m -= 5; return m; };
        if (numero < 3) x = numero === 1 ? n(5, borne(45)) : -n(5, borne(35));
        else if (numero < 7) do x = (numero === 4 ? -Math.sign(vues[2]) : alea.signe()) * n(numero < 5 ? 5 : 10, 35); while (abs(a * x) >= 350 || k++ < 300 && !loin(x, numero < 5 ? 5 : 0));
        else {
          let p;
          do {
            x = numero === 7 ? n(10, 40) : numero === 9 ? n(10, 40) : -n(10, 30);
            p = numero === 7 ? n(5, 25) : numero === 8 ? -n(5, 25) : alea.signe() * n(5, 25);
          } while (abs(p * x) >= 350 || abs(p - a) <= (numero < 9 ? 1 : 5));
          q.cible = [MEP.ecrireRepere(MEP.quotient(p, 10)), '0'];
        }
      } else if (numero < 7) {
        let max = 10;
        while (a * max + 5 * b > (numero < 3 ? 80 : 84)) max--;
        do x = n(1, max); while (k++ < 300 && !(k < 200 ? loin(x, 0) : vues[4] !== x));
      } else if (numero < 9) {
        const amax = Math.floor((83 - 5 * b) / 5);
        let p;
        do { x = n(2, 9); p = numero === 7 ? n(1, 20) : -n(2, 20); } while (p === a || numero === 7 && (p > amax || p * x + 5 * b > 83) || numero === 8 && p * x + 5 * b < -12);
        q.cible = [MEP.ecrireRepere(MEP.quotient(p, 10)), q.b];
      } else {
        let p, d, c, y;
        do { x = n(2, 9); p = numero === 9 ? n(1, 9) : -n(2, 9); d = 10 * n(1, 6); c = n(numero === 9 ? 10 : 5, 80); y = p * x + c; } while (abs(c - d) <= 5 || y > 80 || y < -10);
        q.a = MEP.ecrireRepere(MEP.quotient(p, 10)); q.b = String(d / 10);
        q.cible = [q.a, MEP.ecrireRepere(MEP.quotient(c, 10))];
      }
      q.x = String(x);
      q.y = q.cible ? E.image(q.cible[0], q.cible[1], q.x) : E.image(q.a, q.b, q.x);
      q.deja = numero > 1 && numero < 7 ? partie.precedentes.slice(0, 4).map(function (p) { return [p.x, p.y]; }) : [];
      return q;
    },
    regle: function (q) { return !!q.cible; },
    juger: function (s, q, r) { // positions : juste, precis (il manque peu) ou faux
      const p = r.split(';'), h = q.type === 'hauteur', t = h ? S[s].tolerances.hauteur : S[s].tolerances.abscisse[q.n - 2];
      const e = D().Q(p[h ? 1 : 0]).moins(D().Q(h ? q.y : q.x)), ecart = e.compare(0) < 0 ? e.fois(-1) : e;
      return ecart.compare(D().Q(t[0])) < 0 ? 'juste' : ecart.compare(D().Q(t[1])) < 0 ? 'precis' : 'faux';
    },
    verifier: function (s, q, r) {
      if (q.type === 'image' || q.type === 'antecedent') return D().verifier({ reponse: q.type === 'image' ? q.y : q.x }, r);
      if (!q.cible) return !r.M ? 'geste' : E.juger(s, q, r.M);
      if (!r.droite) return 'geste';
      return MEP.fautesDroite(r.droite, MEP.droiteRepere(q.cible[0], q.cible[1])) === 'juste' ? 'juste' : s === 'clim' && q.type === 'point' ? 'passe' : 'valeur';
    },
    solution: function (q) { return q.type === 'image' ? D().fr(q.y) : q.type === 'antecedent' ? D().fr(q.x) : q.cible ? { droite: MEP.droiteRepere(q.cible[0], q.cible[1]) } : { M: MEP.pointRepere([q.x, q.y]) }; },
    exemples: function (q) { return q.type === 'image' ? D().exemplesNombre(q.y, q.x) : q.type === 'antecedent' ? D().exemplesNombre(q.x, q.y) : []; },
    messages: function (s) {
      const m = { faux: 'Faux !', precis: 'Il faut être plus précis !', valeur: function (q) { return 'La valeur y n’est pas égale à ' + D().fr(q.y) + ' !'; } };
      return s === 'clim' ? Object.assign(m, { passe: 'La droite ne passe pas par le point S !' }) : m;
    },
    remarques: function () { return D().remarques({ vide: 'Il faut écrire une réponse !', geste: 'Il faut d’abord régler la figure !' }); },
    consigne: function (s, q, champ) {
      const f = S[s].f, x = D().fr(q.x), y = D().fr(q.y), table = function () { return MEP.tableauDonnees([[S[s].entetes[0], x], [S[s].entetes[1], y]], { entetes: 'colonne' }); }, e = D().expr(q.a, q.b);
      const debut = q.n < 7 ? [S[s].debut] : [];
      if (q.type === 'hauteur') return F().blocs(debut.concat('Le point M a pour abscisse $x = ' + x + '$. Règle sa hauteur pour qu’il représente ces valeurs, le plus précisément possible :', table()));
      if (q.type === 'abscisse') return F().blocs(debut.concat('Le point M a pour ordonnée $y = ' + y + '$. Déplace-le vers la gauche ou vers la droite pour qu’il représente ces valeurs, le plus précisément possible :', table()));
      if (q.type === 'image') return F().blocs(debut.concat('Les points placés sont alignés : la droite représente la fonction $' + f + '$. Fais glisser le point sur la droite.', 'L’image de ' + x + ' par $' + f + '$ est {reponse}.'), champ);
      if (q.type === 'antecedent') return F().blocs(debut.concat('La droite représente la fonction $' + f + '$. Fais glisser le point sur la droite.', 'Le nombre $x$ tel que $' + f + '(x) = ' + y + '$ est {reponse}.'), champ);
      if (s === 'clim') {
        return F().blocs(q.type === 'pente' ? ['On s’intéresse maintenant à la fonction $f$ définie par $f(x) = ax$. Règle le nombre $a$ pour que l’image de ' + x + ' par $f$ soit égale à ' + y + '.']
          : ['Règle le nombre $a$ pour que la droite passe par le point S.', 'Lis d’abord les coordonnées de S : elles sont écrites sur les axes.']);
      }
      return F().blocs((q.n === 7 ? ['Le prix au kg est de ' + D().fr(q.a) + ' € et le prix du panier vide est de ' + D().fr(q.b) + ' €, donc $g(x) = ' + e + '$. On s’intéresse maintenant à cette fonction $g$ sans tenir compte des fruits.'] : []).concat(q.type === 'pente'
        ? 'La fonction $g$ est définie par $g(x) = ax + b$, avec $b = ' + D().fr(q.b) + '$. Règle le nombre $a$ pour que l’image de ' + x + ' par $g$ soit égale à ' + y + '.'
        : 'La fonction $g$ est définie par $g(x) = ax + b$, avec $a = ' + D().fr(q.a) + '$. Règle le nombre $b$ pour que l’image de ' + x + ' par $g$ soit égale à ' + y + '.'));
    },
    repere: function (s, objets) { return Object.assign({ titre: 'Repère de la fonction ' + S[s].f, objets: objets }, S[s].repere); },
    deja: function (q) { return q.deja.map(function (p) { return ['point', p[0], p[1]]; }); },
    saisie: function (s, q) {
      const lu = [['pointilles', q.x, q.y, { valeurs: true }]];
      if (q.type === 'image' || q.type === 'antecedent') return D().champs(['reponse']);
      if (!q.cible) return { type: 'repere:points', points: ['M'], finesse: S[s].finesse, precis: true, projections: true, coordonnees: true, repere: E.repere(s, E.deja(q)), depart: { M: q.type === 'hauteur' ? [q.x, 0] : [0, q.y] }, glisse: { M: q.type === 'hauteur' ? 'y' : 'x' }, correction: lu };
      const bouts = s === 'clim' && q.type === 'point';
      return { type: 'repere:droite', par: 'reglage', depart: [q.a, q.b], pas: { a: .1, b: .1 }, fixe: s === 'fruits' && q.type === 'point' ? 'a' : 'b', limites: S[s].limites, fonction: S[s].f, image: bouts ? undefined : q.x, repere: E.repere(s, bouts ? [['point', q.x, q.y, 'S'], ['pointilles', q.x, q.y, { valeurs: true }]] : []) };
    },
    figure: function (s, q, zone, champ) {
      if (q.type !== 'image' && q.type !== 'antecedent') { zone.append(champ('repere')); return undefined; }
      const l = MEP.creerLecture(zone, { repere: E.repere(s, [['droite', q.a, q.b, '', { style: 1 }]].concat(E.deja(q))), mode: 'point', finesse: S[s].lecture, depart: 0, coordonnees: true });
      return D().montrer(function () { l.corriger([['point', q.x, q.y], ['pointilles', q.x, q.y, { valeurs: true }]]); }, function () { l.bloquer(); });
    },
    explication: function (s, q) {
      const f = S[s].f, x = D().fr(q.x), y = D().fr(q.y);
      if (!q.cible) return F().blocs([q.type === 'hauteur' || q.type === 'abscisse' ? 'Le point M a pour coordonnées (' + x + ' ; ' + y + ') : son abscisse est ' + x + ' et son ordonnée est $' + f + '(' + x + ') = ' + y + '$.' : 'Le point de la droite de coordonnées (' + x + ' ; ' + y + ') montre que $' + f + '(' + x + ') = ' + y + '$.']);
      const a = D().fr(q.cible[0]), b = D().fr(q.cible[1]), p = function (t) { return t[0] === '−' ? '(' + t + ')' : t; };
      const calcul = s === 'clim' ? '$' + f + '(' + x + ') = ' + a + ' × ' + p(x) + ' = ' + y + '$. Donc $f(x) = ' + D().expr(q.cible[0], 0) + '$.' : '$' + f + '(' + x + ') = ' + a + ' × ' + x + ' + ' + b + ' = ' + y + '$. Donc $g(x) = ' + D().expr(q.cible[0], q.cible[1]) + '$.';
      return F().blocs([calcul, s === 'clim' ? 'Le coefficient de proportionnalité ' + a + ' est appelé le coefficient directeur (ou la pente) de la droite, ou encore le coefficient de linéarité de la fonction $f$.'
        : 'Le coefficient ' + a + ' est appelé le coefficient directeur (ou la pente) de la droite et le nombre ' + b + ' est appelé l’ordonnée à l’origine de la droite.']);
    },
    // Pour tests/constructions : réponses au doigt fausses, et juste sans être exacte
    cas: function (s, q, juste) {
      const Q = D().Q, p = function (dx, dy) { return { M: MEP.pointRepere([Q(q.x).plus(Q(dx)), Q(q.y).plus(Q(dy))]) }; }, h = q.type === 'hauteur', v = Number(h ? q.y : q.x), d = function (v) { return h ? p('0', v) : p(v, '0'); };
      if (!q.cible) return s === 'clim' ? [[d(v > 0 ? '-5' : '5'), 'faux'], [d(v > 0 ? '-7' : '7'), 'faux']].concat(h ? [[d('0.4'), 'juste'], [d('0.5'), 'precis']] : [[d('1'), q.n === 4 ? 'precis' : 'faux']], [[{ M: '' }, 'geste']]) : [[d('-1'), 'faux'], [d('-0.5'), 'faux'], [d('0.1'), 'precis'], [{ M: '' }, 'geste']];
      const code = s === 'clim' && q.type === 'point' ? 'passe' : 'valeur', r = function (a, b) { return { droite: MEP.droiteRepere(Q(q.cible[0]).plus(Q(a)), Q(q.cible[1]).plus(Q(b))) }; }, b = s === 'fruits' && q.type === 'point';
      return [[b ? r('0', '0.1') : r('0.1', '0'), code], [b ? r('0', '-0.3') : r('-0.2', '0'), code], [{ droite: '' }, 'geste']];
    },
    aide: function (s, zone, q) {
      const lin = s === 'clim', f = 'h', n = q ? q.n : 1, y = lin ? 1 : 3, dessin = function (o) { D().exemple(zone, '0.5', lin ? 0 : 2, o); };
      if (n < 7) {
        D().blocs(zone, ['La représentation graphique d’une fonction $h$ est formée des points de coordonnées ($x$ ; $y$) avec $y = h(x)$. L’abscisse $x$ se lit sur l’axe horizontal et l’ordonnée $y$ sur l’axe vertical.', 'Exemple : si $h(2) = ' + y + '$, alors le point de coordonnées (2 ; ' + y + ') est sur la droite.']);
        dessin([['point', 2, y], ['pointilles', 2, y, { valeurs: true }]]);
        D().blocs(zone, [n < 5 ? 'Les pointillés qui partent du point te montrent son abscisse et son ordonnée. Les boutons fléchés le déplacent tout doucement.' : n === 5 ? 'Pour trouver l’image de 2, on cherche le point de la droite d’abscisse 2 : la réponse est son ordonnée.' : 'Pour trouver le nombre qui a pour image ' + y + ', on cherche le point de la droite d’ordonnée ' + y + ' : la réponse est son abscisse.']);
        return;
      }
      if (lin) {
        D().blocs(zone, ['La représentation graphique d’une fonction linéaire est une droite passant par l’origine. Une fonction linéaire est définie par une expression de la forme $h(x) = ax$. Le nombre $a$ est le coefficient directeur (ou la pente) de la droite.']);
        dessin([['point', 2, 1], ['pointilles', 2, 1, { valeurs: true }]]);
        D().blocs(zone, ['Ici, $h(2) = 1$ : le coefficient directeur est égal à 1 ÷ 2 = 0,5.', 'Quand on augmente $a$, la droite tourne autour de l’origine et monte plus vite. Si $a$ est négatif, elle descend.']);
      } else {
        D().blocs(zone, ['La représentation graphique d’une fonction affine est une droite. Une fonction affine est définie par une expression de la forme $h(x) = ax + b$. Le nombre $a$ est le coefficient directeur (ou la pente) de la droite et $b$ est son ordonnée à l’origine.']);
        dessin([['point', 0, 2], ['point', 2, 3], ['pointilles', 2, 3, { valeurs: true }]]);
        D().blocs(zone, ['Ici, $b = 2$ et $h(2) = 3$ : le coefficient directeur est égal à (3 − 2) ÷ 2 = 0,5.', 'Quand on change $a$, la droite tourne autour de son point d’abscisse 0. Quand on change $b$, elle monte ou elle descend sans tourner.']);
      }
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
