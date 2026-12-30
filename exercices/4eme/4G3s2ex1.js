/*
 * 4G3s2ex1.js — « Découverte »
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
  const U = 30, G = 180; // unités pour 1 cm ; demi-longueur utile de la droite
  const rad = function (a) { return a * Math.PI / 180; };
  // Tout part de H, pied de la perpendiculaire issue de M. s : place de P sur la droite, comptée à partir de H vers x.
  const sur = function (q, s) { return [q.H[0] + s * Math.cos(rad(q.pente)), q.H[1] + s * Math.sin(rad(q.pente))]; };
  const M = function (q) { return [q.H[0] + q.cote * 3 * q.d * -Math.sin(rad(q.pente)), q.H[1] + q.cote * 3 * q.d * Math.cos(rad(q.pente))]; };
  const longueur = function (q, s) { return Math.sqrt(s * s + 9 * q.d * q.d) / U; };
  const angle = function (q, s) { return 90 + Math.atan(s / (3 * q.d)) * 180 / Math.PI; }; // angle MPx, en degrés
  const LETTRE = function (q, dedans) { return [0, q.cote * (dedans ? -24 : 24)]; };
  const bout = function (q) { return q.numero === 4 ? 175 : 320; };
  const relevement = function (q) { return (180 - Math.asin(q.d / q.but) * 180 / Math.PI) ; };
  // Écart de P à H, en unités, quand MP = q.but (dixièmes de cm).
  const ecart = function (q) { return 3 * Math.sqrt(q.but * q.but - q.d * q.d); };

  const dynamique = function (q) {
    const W = sur(q, -G), E = sur(q, bout(q)), m = M(q), t = function (s) { return (s + G) / (G + bout(q)); };
    const o = {
      W: ['point', W[0], W[1], { cache: true }], E: ['point', E[0], E[1], { cache: true }], M: ['point', m[0], m[1], { lettre: LETTRE(q) }], l: ['droite', 'W', 'E'],
      s: ['segment', 'W', 'E', { cache: true }], P: ['sur', 's', t(q.s), { lettre: LETTRE(q, true) }], v: ['segment', 'M', 'P'], a: ['angle', 'M', 'P', 'E', { mesure: q.numero === 5 }], x: ['texte', E[0], E[1] - q.cote * 16, 'x']
    };
    if (q.numero === 4) o.l = ['segment', 'W', 'E']; // la droite ne doit pas traverser le graphique
    return {
      objets: o, mobiles: ['P'], pas: 1,
      aimants: q.numero === 3 ? [sur(q, ecart(q)), sur(q, -ecart(q))] : [q.H],
      accepte: function (g) { const p = g.point('P'), s = (p[0] - q.H[0]) / Math.cos(rad(q.pente)); return s > -G + 8 && s < Math.min(bout(q) - 8, 200); },
      mesures: [{ nom: 'ang(MPx)', valeur: function (g) { return g.angle('M', 'P', 'E'); }, unite: '°' }].concat(q.numero === 5 ? [] : [{ nom: 'MP', valeur: function (g) { return g.distance('M', 'P'); }, unite: 'cm' }]),
      dessin: q.numero === 4 ? function (g, zone) { graphique(q, g, zone); } : undefined
    };
  };
  const X = function (a) { return 440 + 1.4 * a; }, Y = function (l) { return 370 - 38 * l; };
  // Graphique tracé en même temps que P se déplace : 1,4 unité par degré, 38 par centimètre.
  const graphique = function (q, g, zone) {
    const trait = function (d, style) { MEP.svg('path', { d: d, style: style }, zone); }, mot = function (x, y, t, ancre) { MEP.svg('text', { x: x, y: y, style: 'font-size:16px;fill:#1d2733;text-anchor:' + (ancre || 'middle') }, zone, t); };
    for (let a = 0; a <= 180; a += 30) { trait('M' + X(a) + ' ' + Y(0) + 'V' + Y(8), 'stroke:#c3ccd6;stroke-width:1;fill:none'); mot(X(a), Y(0) + 20, String(a)); }
    for (let l = 1; l <= 8; l++) { trait('M' + X(0) + ' ' + Y(l) + 'H' + X(180), 'stroke:#c3ccd6;stroke-width:1;fill:none'); mot(X(0) - 8, Y(l) + 5, String(l), 'end'); }
    trait('M' + X(0) + ' ' + Y(8.6) + 'V' + Y(0) + 'H' + X(186), 'stroke:#1d2733;stroke-width:2;fill:none');
    mot(X(0) - 20, Y(8.8), 'MP (en cm)', 'start'); mot(X(180), Y(0) + 40, 'Angle (en °)', 'end');
    const p = g.point('P'), s = (p[0] - q.H[0]) / Math.cos(rad(q.pente)), pts = [];
    for (let u = -165; u < s; u += 5) pts.push(u);
    pts.push(s);
    trait('M' + pts.map(function (u) { return X(angle(q, u)).toFixed(1) + ' ' + Y(longueur(q, u)).toFixed(1); }).join('L'), 'stroke:#0b4f9e;stroke-width:3;fill:none');
    MEP.svg('circle', { cx: X(angle(q, s)), cy: Y(longueur(q, s)), r: 5, style: 'fill:#0b4f9e' }, zone);
  };
  const DROITES = { secantes: 'sécantes', paralleles: 'parallèles', perpendiculaires: 'perpendiculaires', confondues: 'confondues' };
  const entier = function (t) { return /^\d+$/.test(t || '') ? Number(t) : NaN; };

  const question = {
    consigne: function (q, champ) {
      const F = MEP.mesures41, a = function () { return F.f('ang(MPx)'); }, deg = function (c) { return MEP.html('span', { style: 'white-space:nowrap' }, [champ(c), ' °']); };
      const deja = q.deja.length ? [MEP.tableauDonnees([['Angle (en °)'].concat(q.deja.map(function (s) { return String(Math.round(angle(q, s))); })), ['MP (en cm)'].concat(q.deja.map(function (s) { return MEP.saisi(MEP.decimal(Math.round(longueur(q, s) * 10), 1)); }))])] : [];
      if (q.numero < 3) return deja.concat([F.p(['Donne une mesure de l’angle ', a(), ' au degré près et la longueur MP au millimètre près.']), F.p([a(), ' ≈ ', deg('angle')]), F.p(['MP ≈ ', champ('longueur'), ' cm'])]);
      if (q.numero === 3) return deja.concat([F.p('Déplace le point P pour que la longueur MP soit égale à ' + MEP.saisi(MEP.decimal(q.but, 1)) + ' cm. Relève les mesures approchées des deux valeurs possibles de l’angle.'), F.p(['Premier angle : ', deg('a1')]), F.p(['Deuxième angle : ', deg('a2')])]);
      if (q.numero === 4) return [F.p('Déplace le point P vers la droite et observe la courbe, puis complète la phrase.'), F.p(['La distance MP semble minimale quand ', a(), ' = ', deg('angle'), ', c’est-à-dire quand (MP) et (Px) sont ', champ('droites'), '.']), F.p('On dit alors que cette longueur minimale est la distance de M à la droite (Px).')];
      return F.p(['Déplace le point P pour faire varier la mesure de l’angle ', a(), '. Place P de telle sorte que la distance MP semble la plus petite possible.']);
    },
    saisie: function (q) {
      const F = MEP.mesures41, d = function (n) { return { max: 3, etiquette: n }; }, dyn = Object.assign({ type: 'figure-dynamique' }, q.numero > 2 ? dynamique(q) : {});
      if (q.numero < 3) return { type: 'champs', touches: F.DECIMAL, champs: { angle: d('Mesure de l’angle en degrés'), longueur: { max: 4, etiquette: 'Longueur MP en centimètres' } } };
      if (q.numero === 3) return [dyn, { type: 'champs', touches: F.DECIMAL.slice(0, 10), champs: { a1: d('Premier angle en degrés'), a2: d('Deuxième angle en degrés') } }];
      if (q.numero === 4) return [dyn, { type: 'champs', touches: F.DECIMAL.slice(0, 10), champs: { angle: d('Angle en degrés'), droites: { choix: q.ordre.map(function (c) { return [c, DROITES[c]]; }) } } }];
      return dyn;
    },
    figure: function (q, zone, champ) {
      if (q.numero > 2) { zone.append(champ('figure')); return; }
      const P = sur(q, q.s), E = sur(q, 330);
      return MEP.mesures41.feuille(zone, ['regle', 'rapporteur'], [{ type: 'segment', a: sur(q, -G), b: E }, { type: 'segment', a: M(q), b: P }, { type: 'point', p: M(q), nom: 'M', lettre: LETTRE(q) }, { type: 'point', p: P, nom: 'P', lettre: LETTRE(q, true) }, { type: 'point', p: E, nom: 'x', lettre: LETTRE(q, true) }]);
    },
    bons: function (q, r) {
      const F = MEP.mesures41;
      if (q.numero < 3) { const n = F.nb(r.angle); return [!!n && F.proche(n, angle(q, q.s), 2), F.proche(F.nb(r.longueur), longueur(q, q.s), 0.15)]; }
      const a = relevement(q), pres = function (n) { return Math.abs(n - a) <= 2 ? 1 : Math.abs(n - 180 + a) <= 2 ? 2 : 0; };
      return [pres(entier(r.a1)), pres(entier(r.a2))];
    },
    verifier: function (q, r) {
      const F = MEP.mesures41;
      if (q.numero < 3) {
        const v = F.vides(r, ['angle', 'longueur']), b = question.bons(q, r);
        if (v || !F.nb(r.angle) || !F.nb(r.longueur)) return v || 'ecriture';
        return b[0] && b[1] ? 'juste' : b[0] ? 'longueur' : b[1] ? 'angle' : 'faux';
      }
      if (q.numero === 3) {
        const v = F.vides(r, ['a1', 'a2']), b = question.bons(q, r), e = Math.abs(entier(r.a1) - entier(r.a2));
        if (v) return v;
        if (e === 0) return 'egaux';
        if (e <= 1 || b[0] && b[0] === b[1]) return 'memes';
        return b[0] && b[1] ? 'juste' : b[0] ? 'second' : b[1] ? 'premier' : 'faux';
      }
      if (q.numero === 4) return !r.angle || !r.droites ? 'cases' : r.angle === '90' && r.droites === 'perpendiculaires' ? 'juste' : 'faux';
      if (!r.figure) return 'deplacer';
      const g = MEP.figureDe(dynamique(q), r.figure);
      return !g.illisible && g.mesure('ang(MPx)').egale(90) ? 'juste' : 'faux';
    },
    fautes: function (q, r) {
      if (q.numero < 4) { const c = q.numero < 3 ? ['angle', 'longueur'] : ['a1', 'a2'], b = question.bons(q, r); return c.filter(function (n, i) { return !b[i]; }); }
      return q.numero === 4 ? [r.angle === '90' ? '' : 'angle', r.droites === 'perpendiculaires' ? '' : 'droites'].filter(Boolean) : [];
    },
    solution: function (q) {
      if (q.numero < 3) return { angle: String(Math.round(angle(q, q.s))), longueur: MEP.saisi(MEP.decimal(Math.round(10 * longueur(q, q.s)), 1)) };
      if (q.numero === 3) { const a = Math.round(relevement(q)); return { figure: MEP.ecrireFigure(dynamique(q), { P: sur(q, ecart(q)) }), a1: String(180 - a), a2: String(a) }; }
      if (q.numero === 4) return { figure: MEP.ecrireFigure(dynamique(q), { P: q.H }), angle: '90', droites: 'perpendiculaires' };
      return { figure: MEP.ecrireFigure(dynamique(q), { P: q.H }) };
    },
    // Deux degrés ou un millimètre d'écart de lecture, dans l'ordre que l'on veut.
    autresJustes: function (q) {
      const s = question.solution(q), l = [];
      const pose = function (o) { const r = Object.assign({}, s, o); if (question.verifier(q, r) === 'juste') l.push(r); };
      if (q.numero < 3) { [-3, -2, -1, 1, 2, 3].forEach(function (e) { pose({ angle: String(Number(s.angle) + e) }); }); [-1, 1, 2].forEach(function (e) { pose({ longueur: MEP.saisi(MEP.nb(s.longueur).plus(MEP.decimal(e, 1))) }); }); pose({ longueur: s.longueur + '7' }); pose({ longueur: s.longueur.replace(/\d$/, '0') }); }
      if (q.numero === 3) { pose({ a1: s.a2, a2: s.a1 }); [-3, -2, -1, 1, 2, 3].forEach(function (e) { pose({ a1: String(Number(s.a1) + e) }); pose({ a2: String(Number(s.a2) + e) }); }); }
      return l;
    },
    explication: function (q) {
      const F = MEP.mesures41;
      if (q.numero < 3) return 'Place le centre du rapporteur sur P, puis le zéro de la règle sur P ou sur M.';
      if (q.numero === 3) return ['Il y a deux positions de P, une de chaque côté. Les deux angles sont supplémentaires : ', F.f(String(180 - Math.round(relevement(q))) + ' + ' + Math.round(relevement(q)) + ' = 180'), '.'];
      return ['MP est minimale quand l’angle ', F.f('ang(MPx)'), ' est droit : (MP) et (Px) sont alors perpendiculaires. Cette longueur est la distance de M à la droite (Px).'];
    }
  };

  const exo = {
    id: '4G3s2ex1',
    titre: 'Découverte',
    questions: 5,
    dynamique: dynamique, ecart: ecart, sur: sur, // pour tests/constructions/
    // Un seul temps par question : les deux premières se font avec des instruments, sans rien construire.
    temps: function () { return [Object.assign({ essais: 2 }, ['consigne', 'saisie', 'figure', 'verifier', 'fautes', 'solution', 'autresJustes', 'explication'].reduce(function (o, c) { o[c] = question[c]; return o; }, {}))]; },
    modules: ['rapporteur', 'instruments', 'nombres', 'champs', 'formules', 'figures', 'tableaux', 'figure-dynamique', 'deroulement'].concat(COMMUNS),
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', egaux: 'Les deux réponses doivent être différentes !', memes: 'Ce sont deux valeurs approchées du même angle !', cases: 'Les deux cases doivent être complétées !', deplacer: 'Il faut déplacer le point P !' },
    messages: { faux: 'Faux !', longueur: 'Seule la mesure de l’angle est correcte !', angle: 'Seule la mesure de la longueur est correcte !', second: 'Seule la première mesure est correcte !', premier: 'Seule la deuxième mesure est correcte !' },
    preparer: function (alea) {
      const figure = function () { const cote = alea.signe(); return { H: [alea.entier(212, 226), cote > 0 ? 130 : 290], pente: alea.signe() * alea.entier(6, 20), cote: cote, d: alea.entier(26, 38) }; };
      const f = figure(), g = figure(), s = [], bord = function (d, e) { return Math.ceil(Math.sqrt((3 * d + e) * (3 * d + e) - 9 * d * d)); };
      s.push(alea.signe() * alea.entier(bord(f.d, 55), 160)); // question 1 : MP dépasse la distance d'au moins 1,8 cm
      s.push(alea.signe() * alea.entier(15, Math.floor(bord(f.d, 20)))); // question 2 : au plus de 0,7 cm
      return { f: f, g: g, s: s, but: f.d + alea.entier(5, 14), depart: alea.signe() * 160, fin: alea.signe() * alea.entier(70, 160), ordre: alea.melange(Object.keys(DROITES)) };
    },
    tirer: function (numero, alea, partie) {
      const p = partie.serie;
      return Object.assign({ numero: numero, s: numero < 3 ? p.s[numero - 1] : [p.depart, -165, p.fin][numero - 3], but: p.but, ordre: p.ordre, deja: numero === 5 ? [] : p.s.slice(0, Math.min(2, numero - 1)) }, numero === 5 ? p.g : p.f);
    },
    aide: function (zone) {
      const F = MEP.mesures41;
      F.li(zone, ['Mesurer un angle avec le rapporteur : place le centre du rapporteur sur le sommet de l’angle, puis une des deux graduations 0 sur un des côtés. En restant sur la même série de graduations, lis la mesure de l’angle sur l’autre côté.', 'Un angle aigu mesure moins de 90°, un angle obtus mesure plus de 90°.', 'Mesurer une longueur : place le zéro de la règle sur une extrémité du segment et lis la graduation de l’autre extrémité.', 'Déplace le point N ci-dessous et observe la longueur AN : pour quelle position est-elle la plus petite ?']);
      const place = MEP.html('div', {}); zone.append(place);
      MEP.creerFigure(place, { objets: { A: ['point', 330, 90, { lettre: [0, -22] }], W: ['point', 60, 300, { cache: true }], E: ['point', 660, 330, { cache: true }], d: ['segment', 'W', 'E'], N: ['sur', 'd', .15, { lettre: [0, 26] }], s: ['segment', 'A', 'N'] }, mobiles: ['N'], pas: 3, mesures: [{ nom: 'AN', valeur: function (g) { return g.distance('A', 'N'); }, unite: 'cm' }] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo;
  else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
