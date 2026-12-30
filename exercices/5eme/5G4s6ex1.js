/*
 * 5G4s6ex1.js — « Figures complexes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const CODES = ['juste', 'une', 'deux', 'trois', 'quatre', 'cinq'], C60 = Math.sqrt(3) / 2;

  const exo = {
    id: '5G4s6ex1',
    titre: 'Figures complexes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', dixieme: 'Il faut arrondir l’aire totale au dixième !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !', trois: 'Trois erreurs !', quatre: 'Quatre erreurs !', cinq: 'Cinq erreurs !' },
    // Longueurs en millimètres. 1 : anneau ; 2 : disque percé d'un rectangle ; 3 : rectangle et deux demi-disques ; 4 : quarts de disque ; 5 : tiers de disque.
    tirer: function (numero, alea) {
      const e = alea.entier;
      if (numero === 1) return { genre: 1, r: e(25, 34), s: e(10, 19) };
      if (numero === 2) return { genre: 2, r: e(25, 34) };
      if (numero === 3) return { genre: 3, r: e(15, 24) };
      return numero === 4 ? { genre: 4, r: alea.un([6, 8, 10]) } : { genre: 5, r: alea.un([9, 12, 15]) };
    },
    // Termes du calcul. rayon et part : disque divisé en parts égales ; cotes : rectangle. Les termes de même groupe peuvent être échangés.
    termes: function (q) {
      const r = q.r, d = function (rayon, nom, signe, part, groupe) { return { rayon: rayon, part: part || 1, nom: nom, signe: signe || '', groupe: groupe || nom }; };
      if (q.genre === 1) return [d(r, 'du grand disque'), d(q.s, 'du petit disque', '−')];
      if (q.genre === 2) return [d(r, 'du disque'), { cotes: [2 * r - 10, 10], nom: 'du rectangle', signe: '−', groupe: 'rectangle' }];
      if (q.genre === 3) return [d(r, 'des deux demi-disques réunis'), { cotes: [4 * r, 2 * r], nom: 'du rectangle', signe: '+', groupe: 'rectangle' }];
      return (q.genre === 4 ? [4, 3, 2, 1] : [3, 2, 1]).map(function (k, i) { return d(k * r, ['du premier', 'du deuxième', 'du troisième', 'du quatrième'][i] + (q.genre === 4 ? ' quart' : ' tiers') + ' de disque', i ? '+' : '', q.genre === 4 ? 4 : 3, 'part'); });
    },
    // Aires en dix-millièmes de cm² (sans π pour un disque), avec un écart sur chaque mesure.
    valeur: function (t, e, f) { return t.cotes ? (t.cotes[0] + (e || 0)) * (t.cotes[1] + (f || 0)) * 100 : (t.rayon + (e || 0)) * (t.rayon + (e || 0)) * 100 / t.part; },
    cm2: function (n) { return MEP.decimal(n, 4); },
    // Aires admises : mesures justes à 1 mm près. Les tiers de disque ne tombent juste qu'avec la mesure exacte.
    admises: function (t) {
      if (t.part === 3) return [exo.valeur(t)];
      const l = [], E = [-1, 0, 1];
      E.forEach(function (e) { (t.cotes ? E : [0]).forEach(function (f) { l.push(exo.valeur(t, e, f)); }); });
      return l;
    },
    approche: function (q) { return q.genre === 2 || q.genre === 3; }, // total arrondi au dixième, sinon nombre placé devant π
    // Total calculé avec les aires données (nombres exacts), non arrondi.
    somme: function (q, aires) {
      return exo.termes(q).reduce(function (s, t, i) { const v = exo.approche(q) && !t.cotes ? aires[i].fois(MEP.aires.PI) : aires[i]; return t.signe === '−' ? s.moins(v) : s.plus(v); }, MEP.nb(0));
    },
    total: function (q) { const s = exo.somme(q, exo.termes(q).map(function (t) { return exo.cm2(exo.valeur(t)); })); return exo.approche(q) ? s.arrondi(1) : s; },
    noms: function (q) { return exo.termes(q).map(function (t, i) { return 'a' + (i + 1); }).concat('total'); },
    // Noms des champs faux. Le total est juste s'il est exact, ou s'il est bien calculé avec les aires écrites.
    faux: function (q, textes) {
      const l = [], libres = exo.termes(q), lus = exo.noms(q).map(function (n) { return MEP.aires5.lire(textes[n]).valeur; }), total = lus.pop();
      exo.termes(q).forEach(function (t, i) {
        const k = libres.findIndex(function (x) { return x.groupe === t.groupe && exo.admises(x).some(function (v) { return lus[i].egale(exo.cm2(v)); }); });
        if (k < 0) l.push('a' + (i + 1)); else libres.splice(k, 1);
      });
      const e = total.moins(exo.somme(q, lus)), m = exo.approche(q) ? '0,0502' : '0'; // la marge admet aussi la touche π d'une calculatrice
      return total.egale(exo.total(q)) || e.compare(m) <= 0 && e.compare(MEP.nb(0).moins(m)) >= 0 ? l : l.concat('total');
    },
    fautes: function (q, r) { return exo.faux(q, r && r.texte || r); },
    verifier: function (q, r) {
      const noms = exo.noms(q), t = r && r.texte || {}, vides = noms.filter(function (n) { return !t[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const lus = noms.map(function (n) { return MEP.aires5.lire(t[n]); }), codes = lus.map(function (x) { return x.code; }).filter(Boolean);
      if (codes.length) return codes[0];
      return exo.approche(q) && lus[lus.length - 1].valeur.decimales > 1 ? 'dixieme' : CODES[exo.faux(q, t).length];
    },
    solution: function (q) {
      const s = {};
      exo.termes(q).forEach(function (t, i) { s['a' + (i + 1)] = MEP.saisi(exo.cm2(exo.valeur(t))); });
      s.total = MEP.saisi(exo.total(q));
      return s;
    },
    textes: function (q) {
      const s = exo.solution(q), noms = exo.noms(q), avec = function (o) { return Object.assign({}, s, o); }, l = [], T = exo.termes(q);
      if (q.genre > 3) l.push([avec({ a1: s.a2, a2: s.a1 }), 'juste'], [avec({ a1: s.a2 }), 'une']);
      if (q.genre < 5) { // premier rayon lu 1 mm trop grand, total calculé avec cette mesure
        const v = T.map(function (t, i) { return exo.cm2(exo.valeur(t, i ? 0 : 1)); }), w = exo.somme(q, v);
        l.push([avec({ a1: MEP.saisi(v[0]), total: MEP.saisi(exo.approche(q) ? w.arrondi(1) : w) }), 'juste']);
      }
      let tout = {};
      noms.forEach(function (n, i) { tout = Object.assign({}, tout); tout[n] = '99' + i; l.push([avec(tout), CODES[i + 1]]); });
      if (exo.approche(q)) l.push([avec({ total: MEP.saisi(exo.total(q).plus('0,01')) }), 'dixieme']);
      l.push([avec({ total: '' }), 'incomplet'], [avec({ total: '12345' }), 'ecriture'], [avec({ a1: '012' }), 'zeros']);
      return l.concat([[noms.reduce(function (o, n) { o[n] = ''; return o; }, {}), 'vide']]);
    },
    // Dessin, 3 unités par millimètre : secteurs [centre, rayon, premier point, angle], centres et mesures [a, b].
    plan: function (q) {
      const u = 3 * q.r, O = [360, 172], p = function (x, y) { return [360 + x * u, y]; };
      if (q.genre === 1) return { centres: [O], mesures: [[O, [360 + u, 172]], [O, [360 - 3 * q.s, 172]]] };
      if (q.genre === 2) { const a = 360 - u + 15, b = 360 + u - 15; return { centres: [O], rect: [[a, 157], [b, 157], [b, 187], [a, 187]], mesures: [[O, [360, 172 - u]], [[a, 187], [b, 187]], [[a, 157], [a, 187]]] }; }
      if (q.genre === 3) { const g = p(-2, 172), d = p(2, 172), h = 172 - u, b = 172 + u; return { centres: [g, d], rect: [[g[0], h], [d[0], h], [d[0], b], [g[0], b]], mesures: [[g, [g[0] - u, 172]], [[g[0], b], [d[0], b]], [[d[0], h], [d[0], b]]] }; }
      if (q.genre === 4) {
        const f = function (x, y) { return [375 + x * u, 215 + y * u]; };
        return { centres: [f(0, 0), f(0, -1), f(1, -1), f(1, 0)], arcs: [[f(0, 0), 4, f(-4, 0), f(0, -4)], [f(0, -1), 3, f(0, -4), f(3, -1)], [f(1, -1), 2, f(3, -1), f(1, 1)], [f(1, 0), 1, f(1, 1), f(0, 0)]], mesures: [[f(0, 0), f(-4, 0)], [f(0, -1), f(3, -1)], [f(1, -1), f(1, 1)], [f(1, 0), f(1, 1)]] };
      }
      const f = function (x, y) { return [375 + x * u, 215 + y * u]; }, A = f(0, 0), B = f(.5, -C60), C = f(1, 0), haut = f(1.5, -3 * C60), bas = f(1.5, C60);
      return { centres: [A, B, C], arcs: [[A, 3, f(-3, 0), haut], [B, 2, haut, bas], [C, 1, bas, A]], mesures: [[A, f(-3, 0)], [B, haut], [C, bas]] };
    },
    etapes: function (q) {
      return exo.plan(q).mesures.map(function (m) {
        const l = MEP.aires5.cm(Math.round(MEP.geo.distance(m[0], m[1]) / 3)), rayon = exo.plan(q).centres.some(function (c) { return MEP.geo.distance(c, m[0]) < 1; });
        return MEP.aires.mesurer(m[0], m[1], (rayon ? 'On mesure un rayon, à partir du centre : ' : 'On mesure un côté du rectangle : ') + l + '.');
      });
    },
    explication: function (q) {
      const T = exo.termes(q), t = MEP.aires5.texte, mm = function (n) { return MEP.aires5.mm(n).texte(); }, a = function (x) { return t(exo.cm2(exo.valeur(x))) + (x.cotes ? '' : ' × π'); }, fin = t(exo.total(q));
      return T.map(function (x) { return 'Aire ' + x.nom + ' : ' + (x.cotes ? mm(x.cotes[0]) + ' × ' + mm(x.cotes[1]) : 'π × ' + mm(x.rayon) + ' × ' + mm(x.rayon) + (x.part > 1 ? ' ÷ ' + x.part : '')) + ' = ' + a(x) + '. '; }).join('') +
        T.map(function (x) { return (x.signe ? ' ' + x.signe + ' ' : '') + a(x); }).join('') + (exo.approche(q) ? ' ≈ ' + fin + ', donc environ ' + fin + ' cm².' : ' = ' + fin + ' × π, donc ' + fin + ' × π cm².') +
        (q.genre < 5 ? ' On mesure au millimètre près : une valeur proche est aussi une bonne réponse.' : '');
    },
    consigne: function (q, champ) {
      const A = MEP.aires, suite = [];
      exo.termes(q).forEach(function (t, i) { suite.push(MEP.html('span', { style: 'display:inline-block;white-space:nowrap;margin-bottom:5px' }, [t.signe ? ' ' + t.signe + ' ' : '', champ('a' + (i + 1)), t.cotes ? '' : ' × π']), ' '); });
      suite.push(MEP.html('span', { style: 'white-space:nowrap' }, [exo.approche(q) ? ' ≈ ' : ' = ', champ('total'), (exo.approche(q) ? '' : ' × π') + ' cm²']));
      const guide = { 1: 'La partie coloriée est un disque auquel on a ôté un disque de même centre.', 2: 'La partie coloriée est un disque auquel on a ôté un rectangle.', 3: 'La figure est formée d’un rectangle et de deux demi-disques de même rayon.', 4: 'La partie coloriée est formée de quatre quarts de disque.', 5: 'La partie coloriée est formée de trois tiers de disque.' }[q.genre];
      return [A.p('Mesure avec la règle, au millimètre près, puis complète le calcul de l’aire coloriée.'), A.p(guide + (q.genre < 3 ? ' Le centre du disque est marqué.' : ' Les centres sont marqués.') + (exo.approche(q) ? ' Arrondis le résultat au dixième, avec π ≈ ' + A.PI + '.' : ''), 'mode'), A.p(suite)];
    },
    saisie: function (q) {
      const champs = {};
      exo.termes(q).forEach(function (t, i) { champs['a' + (i + 1)] = { max: 8, etiquette: 'Aire ' + t.nom + (t.cotes ? '' : ', nombre placé devant π') }; });
      champs.total = { max: 8, etiquette: 'Aire coloriée' + (exo.approche(q) ? ', arrondie au dixième' : ', nombre placé devant π') };
      return { type: 'champs', touches: '1234567890, '.split(''), champs: champs };
    },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const A = MEP.aires, d = exo.plan(q), u = 3 * q.r;
      const plan = MEP.creerPlan(zone, { outils: ['regle'], modes: [], objets: d.centres.map(function (c) { return { type: 'point', p: c }; }), instruments: { regle: A.DEPART } });
      const g = MEP.svg('g', {}), calque = zone.querySelector('.calque-donnees');
      calque.insertBefore(g, calque.firstChild); // sous les centres
      const cercle = function (c, r, style) { MEP.svg('circle', { 'class': 'forme', style: style || '', cx: c[0], cy: c[1], r: r }, g); };
      if (q.genre < 3) cercle(d.centres[0], u);
      if (q.genre === 1) cercle(d.centres[0], 3 * q.s, 'fill:#fff');
      if (q.genre === 2) { A.polygone(g, d.rect, 'fill:#fff'); A.droits(g, d.rect); }
      if (q.genre === 3) {
        const r = d.rect;
        MEP.svg('path', { 'class': 'forme', d: 'M' + r[0].join(' ') + 'L' + r[1].join(' ') + 'A' + u + ' ' + u + ' 0 0 1 ' + r[2].join(' ') + 'L' + r[3].join(' ') + 'A' + u + ' ' + u + ' 0 0 1 ' + r[0].join(' ') + 'Z' }, g);
        A.trait(g, r[0], r[3], true); A.trait(g, r[1], r[2], true); A.droits(g, r);
      }
      (d.arcs || []).forEach(function (a) { MEP.svg('path', { 'class': 'forme', d: 'M' + a[0].join(' ') + 'L' + a[2].join(' ') + 'A' + a[1] * u + ' ' + a[1] * u + ' 0 0 1 ' + a[3].join(' ') + 'Z' }, g); });
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) {
      const A = MEP.aires, svg = A.feuille(zone, 360, 170, 'Demi-disque de rayon 6 cm posé sur un rectangle de 12 cm sur 2 cm', 'schema');
      MEP.svg('path', { 'class': 'forme', d: 'M90 100A90 90 0 0 1 270 100V130H90Z' }, svg);
      A.trait(svg, [90, 100], [270, 100], true);
      A.trait(svg, [180, 100], [180, 10]);
      A.ecrire(svg, 190, 60, '6 cm', 'a-gauche');
      A.ecrire(svg, 180, 150, '12 cm');
      A.ecrire(svg, 280, 116, '2 cm', 'a-gauche');
      zone.append(A.liste(['Aire d’un disque de rayon r = π × r × r. Pour un demi-disque, on divise par 2 ; pour un tiers, par 3 ; pour un quart, par 4.', 'Si les morceaux se touchent, on ajoute leurs aires. S’il y a un trou, on enlève son aire.',
        'Exemple : demi-disque : π × 6 × 6 ÷ 2 = 18 × π. Rectangle : 12 × 2 = 24. Aire totale : 18 × π + 24 ≈ 80,5, donc environ 80,5 cm².', 'Quand tous les morceaux sont des disques, on garde π : 18 × π + 5 × π = 23 × π.', 'Un rayon se mesure du centre au bord. C’est aussi la moitié du diamètre.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
