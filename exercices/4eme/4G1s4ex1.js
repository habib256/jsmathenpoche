/*
 * 4G1s4ex1.js — « Conjecture »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/4G1s4mesures'];
  const U = 30; // unités pour 1 cm
  const carre2 = function (g, a, b) { const d = g.distance(a, b) / U; return d * d; };
  // Noms de l'énoncé : A et B, extrémités du plus long côté ; C, troisième sommet.
  const N = function (q, t) { return t.replace(/[ABC]/g, function (c) { return q.n[c]; }); };
  const nom = function (q, r) { return { nom: q.n[r] }; };

  // Question 2 : C mobile, [AB] fixe.
  const deplacer = function (q) {
    const x = U * q.ab / 2, aimants = [];
    for (let a = 14; a <= 166; a += 2) [1, -1].forEach(function (s) {
      const t = a * Math.PI / 180, p = [360 + x * Math.cos(t), q.y - s * x * Math.sin(t)];
      if (p[1] > 20 && p[1] < 400) aimants.push(p);
    });
    const somme = N(q, 'AC² + CB²');
    return {
      objets: { A: ['point', 360 - x, q.y, nom(q, 'A')], B: ['point', 360 + x, q.y, nom(q, 'B')], C: ['point', q.c[0], q.c[1], nom(q, 'C')], t: ['polygone', 'A', 'B', 'C'] },
      mobiles: ['C'], pas: 1, garder: ['C'], aimants: aimants, accepte: function (g) { return g.distance('C', 'AB') >= 24; },
      mesures: [{ nom: N(q, 'AC²'), valeur: function (g) { return carre2(g, 'A', 'C'); }, arrondi: 1 }, { nom: N(q, 'CB²'), valeur: function (g) { return carre2(g, 'C', 'B'); }, arrondi: 1 },
        { nom: N(q, 'AB²'), valeur: function (g) { return carre2(g, 'A', 'B'); }, arrondi: 1 }, { nom: somme, calcul: function (v) { return v[N(q, 'AC²')].plus(v[N(q, 'CB²')]); }, arrondi: 1 }]
    };
  };
  // Question 3 : C fixe, A et B symétriques par rapport au milieu, à 0,1 cm près chacun. Tout est exact au centième.
  const regler = function (q) {
    const h = MEP.decimal(q.h, 1), d = MEP.decimal(q.d, 1), carre = function (v) { return v.fois(v); };
    const demi = function (v) { return v.AB.fois(MEP.nb('0,5')); };
    return {
      type: 'figure-dynamique:reglage', hauteur: 330,
      grandeurs: { AB: { nom: N(q, 'AB'), min: 2, max: 14, pas: 0.2, initial: q.initial, unite: 'cm' } },
      mesures: [{ nom: N(q, 'AC²'), calcul: function (v) { return carre(demi(v).plus(d)).plus(carre(h)); }, arrondi: 2 }, { nom: N(q, 'CB²'), calcul: function (v) { return carre(demi(v).moins(d)).plus(carre(h)); }, arrondi: 2 },
        { nom: N(q, 'AB²'), calcul: function (v) { return carre(v.AB); }, arrondi: 2 }, { nom: N(q, 'AC² + CB²'), calcul: function (v) { return carre(demi(v)).fois(2).plus(carre(d).fois(2)).plus(carre(h).fois(2)); }, arrondi: 2 }],
      objets: function (v) { return { A: ['point', 360 - 15 * v.AB, 280, nom(q, 'A')], B: ['point', 360 + 15 * v.AB, 280, nom(q, 'B')], C: ['point', 360 + 3 * q.d, 280 - 3 * q.h, nom(q, 'C')], t: ['polygone', 'A', 'B', 'C'] }; }
    };
  };
  const releverNomme = function (q) { return MEP.mesures41.renommer(relever(q), q.n); };
  // Question 4 : angle en A fixe, C se déplace sur une demi-droite.
  const relever = function (q) {
    // Au bout de la demi-droite, AB² − (AC² + CB²) vaut −30 : le graphique contient tous les relevés.
    const c = q.ab, a = q.angle * Math.PI / 180, k = c * Math.cos(a), bout = U * (k + Math.sqrt(k * k + 60)) / 2, difference = N(q, 'AB² − (AC² + CB²)'), angle = N(q, 'angle en C');
    return {
      objets: { A: ['point', 200, 370, nom(q, 'A')], B: ['point', 200 + U * c, 370, nom(q, 'B')], X: ['point', 200 + bout * Math.cos(a), 370 - bout * Math.sin(a), { cache: true }], s: ['segment', 'A', 'X', { style: 'fin' }],
        C: ['sur', 's', q.t, nom(q, 'C')], t: ['polygone', 'A', 'B', 'C'], k: ['angle', 'A', 'C', 'B', { droit: false }] },
      mobiles: ['C'], pas: 6, accepte: function (g) { return g.distance('A', 'C') >= 24; },
      mesures: [{ nom: angle, valeur: function (g) { return g.angle('A', 'C', 'B'); }, unite: '°' }, { nom: difference, valeur: function (g) { return carre2(g, 'A', 'B') - carre2(g, 'A', 'C') - carre2(g, 'C', 'B'); }, arrondi: 1 }],
      releves: { min: 4, max: 8, colonnes: [angle, difference], entetes: ['Angle en ' + q.n.C + ' (en °)', difference],
        graphique: { x: { min: 0, max: 180, pas: 30, nom: 'Angle (°)' }, y: { min: -30, max: 20, pas: 10, nom: '' },
          courbe: [['courbe', function (x) { // côtés donnés par l'angle en A, l'angle en C et AB
            const g = x * Math.PI / 180, b = Math.PI - a - g;
            return x < 12 || b <= 0.01 ? NaN : -2 * c * c * Math.sin(a) * Math.sin(b) * Math.cos(g) / Math.pow(Math.sin(g), 2);
          }]] } }
    };
  };
  const PHRASE = 'Si, dans un triangle, le carré de la longueur du plus long côté est égal à la somme des carrés des longueurs des deux autres côtés, alors ce triangle est ';
  const NOMS = { rectangle: 'rectangle', isocele: 'isocèle', equilateral: 'équilatéral', quelconque: 'quelconque' };

  const question = {
    consigne: function (q, champ) {
      const F = MEP.mesures41, t = function (s) { return N(q, s); };
      if (q.numero === 1) return [F.p(t('Mesure les longueurs AC, CB et AB avec la règle graduée, en centimètres, puis complète le tableau.')),
        MEP.tableauDonnees(['AC²', 'CB²', 'AB²', 'AC² + CB²'].map(function (c, i) { return [t(c), champ('c' + i)]; }))];
      if (q.numero === 2) return F.p(t('Déplace le sommet C afin que AB² soit égal à AC² + CB².'));
      if (q.numero === 3) return F.p(t('Fais varier la distance AB afin que AB² soit égal à AC² + CB².'));
      if (q.numero === 4) return [F.p(t('Déplace le sommet C et relève au moins quatre valeurs différentes de l’angle en C, puis complète la phrase.')),
        F.p([t('Dans le triangle ABC, plus la mesure de l’angle en C est proche de '), MEP.html('span', { style: 'white-space:nowrap' }, [champ('mesure'), '°,']), t(' plus AB² − (AC² + CB²) est proche de 0.')])];
      return [F.p('Complète la propriété que tu viens de mettre en évidence.'), F.p([PHRASE + '…'])];
    },
    saisie: function (q) {
      if (q.numero === 1) return { type: 'champs', touches: '1234567890,'.split(''), champs: ['AC²', 'CB²', 'AB²', 'AC² + CB²'].reduce(function (o, c, i) { o['c' + i] = { max: 8, etiquette: N(q, c) }; return o; }, {}) };
      if (q.numero === 2) {
        // Le point s'accroche seulement où les deux nombres affichés sont vraiment égaux.
        const d = deplacer(q);
        return Object.assign({ type: 'figure-dynamique' }, d, { aimants: d.aimants.filter(function (p) { return question.verifier(q, { figure: MEP.ecrireFigure(d, { C: p }) }) === 'juste'; }) });
      }
      if (q.numero === 3) return regler(q);
      if (q.numero === 4) return [Object.assign({ type: 'figure-dynamique' }, releverNomme(q)), { type: 'champs', touches: '1234567890'.split(''), champs: { mesure: { max: 3, etiquette: 'Mesure en degrés' } } }];
      return { type: 'choix', colonnes: 1, choix: q.ordre.map(function (c) { return [c, NOMS[c]]; }) };
    },
    figure: function (q, zone, champ) {
      if (q.numero === 1) return MEP.mesures41.feuille(zone, ['regle'], [{ type: 'segment', a: q.A, b: q.B }, { type: 'segment', a: q.A, b: q.C }, { type: 'segment', a: q.C, b: q.B },
        { type: 'point', p: q.A, nom: q.n.A, lettre: [-20, 20] }, { type: 'point', p: q.B, nom: q.n.B, lettre: [20, 20] }, { type: 'point', p: q.C, nom: q.n.C, lettre: [0, -24] }]);
      if (q.numero === 2) { zone.append(champ('figure')); return; }
      if (q.numero === 3) { zone.append(champ('reglage')); return; }
      if (q.numero === 4) { zone.append(champ('figure'), champ('releves')); return; }
      zone.hidden = true;
    },
    // Question 1 : la somme est jugée avec les carrés de l'élève.
    carres: function (q, r) {
      const F = MEP.mesures41, n = [0, 1, 2, 3].map(function (i) { return F.nb(r['c' + i]); }), l = [q.b, q.a, q.c];
      // Longueur lue à 1 mm près, au demi-millimètre au plus : son carré doit être exact.
      const bons = l.map(function (v, i) { return !!n[i] && [-10, -5, 0, 5, 10].some(function (e) { return n[i].egale(MEP.decimal((10 * v + e) * (10 * v + e), 4)); }); });
      return { lus: n, bons: bons.concat(!!n[0] && !!n[1] && !!n[3] && n[3].egale(n[0].plus(n[1]))) };
    },
    verifier: function (q, r) {
      const F = MEP.mesures41;
      if (q.numero === 1) {
        const v = F.vides(r, ['c0', 'c1', 'c2', 'c3']), c = question.carres(q, r);
        if (v || c.lus.some(function (n) { return !n; })) return v || 'ecriture';
        return c.bons.every(Boolean) ? 'juste' : c.bons[0] && c.bons[1] && c.bons[2] ? 'somme' : 'faux';
      }
      if (q.numero === 2) {
        if (!r.figure) return 'vide';
        const g = MEP.figureDe(deplacer(q), r.figure);
        return !g.illisible && g.distance('C', 'AB') >= 20 && g.mesure(N(q, 'AB²')).egale(g.mesure(N(q, 'AC² + CB²'))) ? 'juste' : 'faux';
      }
      if (q.numero === 3) return !r.AB ? 'vide' : MEP.nb(r.AB.replace('.', ',')).egale(MEP.decimal(q.but, 1)) ? 'juste' : 'faux';
      if (q.numero === 4) {
        if (MEP.verifierReleves(r.releves, 4) !== 'juste') return 'releves';
        return !r.mesure ? 'phrase' : r.mesure === '90' ? 'juste' : Number(r.mesure) === 180 - q.angle ? 'plat' : 'faux';
      }
      return !r ? 'vide' : r === 'rectangle' ? 'juste' : 'faux';
    },
    // Une somme juste n'est pas marquée quand l'erreur vient d'un des carrés.
    fautes: function (q, r) { return q.numero === 1 ? question.carres(q, r).bons.map(function (b, i) { return b || i === 3 && r.c3 === question.solution(q).c3; }).map(function (b, i) { return b ? '' : 'c' + i; }).filter(Boolean) : q.numero === 4 ? ['mesure'] : []; },
    solution: function (q) {
      const c = function (n) { return MEP.saisi(MEP.decimal(n, 2)); };
      if (q.numero === 1) return { c0: c(q.b * q.b), c1: c(q.a * q.a), c2: c(q.c * q.c), c3: c(q.a * q.a + q.b * q.b) };
      if (q.numero === 2) return { figure: MEP.ecrireFigure(deplacer(q), { C: [360, q.y - U * q.ab / 2] }) };
      if (q.numero === 3) return { AB: String(q.but / 10) };
      if (q.numero === 4) { return { figure: '', releves: MEP.releverFigure(releverNomme(q), MEP.mesures41.places([{ C: .3 }, { C: .5 }, { C: .7 }, { C: 1 }], q.n)), mesure: '90' }; }
      return 'rectangle';
    },
    explication: function (q) {
      const t = function (s) { return N(q, s); }, mm = function (v) { return MEP.saisi(MEP.decimal(v, 1)); };
      if (q.numero === 1) return t('On mesure AC = ') + mm(q.b) + ' cm, ' + t('CB = ') + mm(q.a) + ' cm et ' + t('AB = ') + mm(q.c) + ' cm, puis on calcule les carrés. La somme est ' + t('AC² + CB².');
      if (q.numero === 2) return t('Quand AB² = AC² + CB², le point C est sur le cercle de diamètre [AB]. Observe l’angle en C.');
      if (q.numero === 3) return t('Pour AB = ') + mm(q.but) + ' cm, les deux nombres sont égaux. ' + t('Observe l’angle en C.');
      if (q.numero === 4) return t('Quand l’angle en C est proche de 90°, AB² − (AC² + CB²) est proche de 0.');
      return 'C’est la réciproque du théorème de Pythagore.';
    }
  };

  const exo = {
    id: '4G1s4ex1',
    figures: { deplacer: deplacer, regler: regler, relever: relever }, // pour tests/constructions/
    titre: 'Conjecture',
    questions: 5,
    // Un seul temps par question : la première seule se fait avec un instrument, sans rien construire.
    temps: function () { return [{ essais: 2, consigne: question.consigne, saisie: question.saisie, figure: question.figure, verifier: question.verifier, fautes: question.fautes, solution: question.solution, explication: question.explication }]; },
    modules: ['instruments', 'nombres', 'champs', 'choix', 'formules', 'figures', 'tableaux', 'figure-dynamique', 'deroulement'].concat(COMMUNS),
    styles: ['instruments'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', releves: 'Il faut faire prendre au moins quatre valeurs différentes à l’angle !', phrase: 'Il faut compléter la phrase !', plat: 'Oui, mais dans ce cas les trois points sont alignés : ce n’est pas un triangle ! Trouve une autre réponse !' },
    messages: { faux: 'Faux !', somme: 'Les trois premiers carrés sont corrects, mais pas la somme !' },
    preparer: function (alea) { const l = alea.parmi(3, 'ABCDEFGH'.split('')); return { A: l[0], B: l[1], C: l[2] }; },
    tirer: function (numero, alea, partie) {
      const q = { numero: numero, n: partie.serie };
      if (numero === 1) for (;;) {
        const c = alea.entier(60, 110), b = alea.entier(42, 105), a = alea.entier(42, 105), x = (c * c + b * b - a * a) / (2 * c), h = Math.sqrt(b * b - x * x);
        if (h >= 25 && h <= 95 && x > 5 && x < c - 5 && Math.abs(a - b) >= 5) return Object.assign(q, { c: c, b: b, a: a, A: [360 - 1.5 * c, 350], B: [360 + 1.5 * c, 350], C: [360 - 1.5 * c + 3 * x, 350 - 3 * h] });
      }
      if (numero === 2) {
        q.ab = alea.entier(6, 9); q.y = 250;
        for (;;) { q.c = [alea.entier(180, 540), alea.entier(40, 200)]; const d = Math.hypot(q.c[0] - 360, q.c[1] - q.y); if (Math.abs(d - U * q.ab / 2) >= 40) return q; }
      }
      if (numero === 3) {
        // [décalage, hauteur, distance de C au milieu], en dixièmes de centimètre : triplets pythagoriciens
        const t = alea.un([[18, 24, 30], [21, 28, 35], [24, 32, 40], [15, 36, 39], [16, 30, 34], [21, 20, 29], [20, 21, 29], [12, 35, 37], [24, 18, 30], [9, 40, 41]]), s = alea.signe();
        do { q.initial = alea.un([3, 4, 5, 9, 10, 11, 12]); } while (Math.abs(10 * q.initial - 2 * t[2]) < 14);
        return Object.assign(q, { d: s * t[0], h: t[1], but: 2 * t[2] });
      }
      if (numero === 4) return Object.assign(q, { ab: alea.entier(6, 7), angle: alea.entier(30, 44), t: alea.un([.3, .4, .9, 1]) });
      return Object.assign(q, { ordre: alea.melange(Object.keys(NOMS)) });
    },
    aide: function (zone, q) {
      const F = MEP.mesures41;
      F.li(zone, ['Pour mesurer une longueur, place le zéro de la règle sur une extrémité du segment et lis la graduation de l’autre extrémité.', 'Le carré d’un nombre est le produit de ce nombre par lui-même. Exemple : 5,2² = 5,2 × 5,2 = 27,04.',
        'Quand la figure bouge, observe les deux nombres à rendre égaux : déplace d’abord vite, puis lentement quand ils deviennent proches.', 'Pour chaque position, appuie sur « Relever ». Observe ensuite pour quel angle la courbe coupe l’axe horizontal.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo;
  else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
