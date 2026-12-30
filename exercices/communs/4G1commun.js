/*
 * exercices/communs/4G1commun.js — triangle rectangle : figures, segments à toucher, comparaison des carrés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g41 = MEP.g41 || {};

  G.MODULES = ['nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun'];

  /* ---------- Triangles ---------- */

  // Triangle de base horizontale, dessiné aux bons angles (degrés) ; coordonnées entières.
  G.placerTriangle = function (a, b, cadre) {
    const rad = Math.PI / 180, ac = Math.sin(b * rad) / Math.sin((180 - a - b) * rad);
    return MEP.g3.cadrer([[0, 0], [1, 0], [ac * Math.cos(a * rad), -ac * Math.sin(a * rad)]], cadre || [90, 70, 540, 260]);
  };
  // droit : 0, 1 ou 2 (rang du sommet de l'angle droit).
  G.triangleRectangle = function (alea, droit) {
    const u = alea.entier(20, 70), angles = [[90, u], [u, 90], [u, 90 - u]][droit];
    return G.placerTriangle(angles[0], angles[1]);
  };
  // Angle de 88° ou 89° : le triangle a l'air rectangle, mais rien ne le code.
  G.trianglePresque = function (alea, rang) {
    const u = alea.entier(20, 70), p = alea.entier(88, 89);
    return G.placerTriangle(rang ? u : p, rang ? p : u);
  };
  G.nommer = function (l, pts) { const P = {}; l.forEach(function (n, i) { P[n] = pts[i]; }); return P; };
  // Nom de l'angle droit de sommet l[i], pour MEP.g3.dessiner.
  G.angle = function (l, i) { return l[(i + 1) % 3] + l[i] + l[(i + 2) % 3]; };

  /* ---------- Segments à toucher ---------- */

  const versSegment = function (p, a, b) {
    const u = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])));
    return MEP.g3.distance(p, [a[0] + t * u[0], a[1] + t * u[1]]);
  };
  G.versSegment = versSegment;
  // Le milieu de chaque segment est assez loin des autres segments : un doigt ne peut pas s'y tromper.
  G.bienSepares = function (P, noms, ecart) {
    return noms.every(function (s) {
      const m = MEP.g3.milieu(P[s[0]], P[s[1]]);
      return noms.every(function (t) { return t === s || versSegment(m, P[t[0]], P[t[1]]) >= ecart; });
    });
  };
  const barres = function (svg, a, b, classe) { // codage « deux traits » au milieu du segment
    const d = MEP.g3.distance(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], m = MEP.g3.milieu(a, b);
    [-4, 4].forEach(function (e) {
      const x = m[0] + u[0] * e, y = m[1] + u[1] * e, v = [-u[1] * 11 + u[0] * 4, u[0] * 11 + u[1] * 4];
      MEP.svg('line', { 'class': 'marque', x1: (x - v[0]).toFixed(1), y1: (y - v[1]).toFixed(1), x2: (x + v[0]).toFixed(1), y2: (y + v[1]).toFixed(1) }, svg);
    });
  };
  G.barres = barres;
  // o : titre, figure (voir MEP.g3.dessiner), segments ['AB'…] que l'on peut toucher, coder (true : plusieurs segments, avec un codage), invite.
  // Se lit comme une chaîne : 'AB', ou 'OC OD' dans l'ordre de o.segments.
  G.toucher = function (zone, o) {
    const g3 = MEP.g3, P = o.figure.points, svg = g3.feuille(zone, [0, 0, 720, 420], o.titre, 'mobile');
    g3.dessiner(svg, o.figure);
    const traces = MEP.svg('g', {}, svg), corrige = MEP.svg('g', {}, svg), etat = MEP.html('p', { 'class': 'mode', role: 'status' });
    let choisis = [], bloque = false;
    const marquer = function (s, ou) {
      const a = P[s[0]], b = P[s[1]];
      if (o.coder) barres(ou, a, b); else MEP.svg('line', { 'class': 'marque', x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, ou);
    };
    const lire = function () { return o.segments.filter(function (s) { return choisis.indexOf(s) >= 0; }); };
    const crochets = function (l) { return l.map(function (s) { return '[' + s + ']'; }).join(', '); };
    const cibles = {};
    const afficher = function () {
      MEP.vider(traces);
      choisis.forEach(function (s) { marquer(s, traces); });
      o.segments.forEach(function (s) { cibles[s].setAttribute('aria-pressed', String(choisis.indexOf(s) >= 0)); });
      etat.textContent = !choisis.length ? o.invite : (o.coder ? (choisis.length > 1 ? 'Segments codés : ' : 'Segment codé : ') : 'Côté touché : ') + crochets(lire()) + '. Touche-le encore pour l’enlever.';
      if (o.coder && choisis.length > 1) etat.textContent = 'Segments codés : ' + crochets(lire()) + '. Touche un segment encore une fois pour enlever son codage.';
    };
    const basculer = function (s) {
      if (bloque) return;
      if (choisis.indexOf(s) >= 0) choisis = choisis.filter(function (t) { return t !== s; });
      else choisis = o.coder ? choisis.concat(s) : [s];
      afficher();
    };
    o.segments.forEach(function (s) {
      const c = cibles[s] = MEP.svg('line', { 'class': 'segment-a-toucher', x1: P[s[0]][0], y1: P[s[0]][1], x2: P[s[1]][0], y2: P[s[1]][1], stroke: 'transparent', 'stroke-width': 46, 'pointer-events': 'stroke',
        role: 'button', tabindex: 0, 'data-segment': s, 'aria-label': 'Segment ' + s, style: 'cursor:pointer' }, svg);
      c.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); basculer(s); } });
    });
    svg.addEventListener('click', function (e) { // le segment le plus proche du doigt
      const m = svg.getScreenCTM(), p = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d];
      let mieux = null, d = 26;
      o.segments.forEach(function (s) { const k = versSegment(p, P[s[0]], P[s[1]]); if (k < d) { d = k; mieux = s; } });
      if (mieux) basculer(mieux);
    });
    zone.append(etat);
    afficher();
    return {
      svg: svg,
      lire: function () { return lire().join(' '); },
      corriger: function (bons) {
        const faux = choisis.filter(function (s) { return bons.indexOf(s) < 0; }), refuse = MEP.svg('g', { 'class': 'reponse-svg refuse' }, corrige), juste = MEP.svg('g', { 'class': 'reponse-svg corrige' }, corrige);
        MEP.vider(traces);
        etat.setAttribute('data-champ', 'reponse'); // la bonne réponse, lisible par les tests comme celle d'un champ
        etat.setAttribute('data-valeur', bons.join(' '));
        faux.forEach(function (s) { marquer(s, refuse); });
        bons.forEach(function (s) { marquer(s, juste); });
        etat.textContent = 'La bonne réponse est ' + (o.coder ? 'codée' : 'tracée') + ' en trait épais : ' + crochets(bons) + '.' + (faux.length ? ' En pointillés : ' + crochets(faux) + ', à ne pas choisir.' : '');
      },
      bloquer: function () { bloque = true; }
    };
  };

  /* ---------- Aide : le vocabulaire du triangle rectangle ---------- */

  G.aideVocabulaire = function (zone) {
    const svg = MEP.g3.feuille(zone, [0, 0, 460, 180], 'Triangle KLM rectangle en L ; l’hypoténuse est [KM]', 'schema');
    MEP.g3.dessiner(svg, { points: { K: [110, 30], L: [110, 145], M: [330, 145] }, polygones: ['KLM'], droits: ['KLM'] });
    MEP.svg('line', { 'class': 'marque', x1: 110, y1: 30, x2: 330, y2: 145 }, svg);
    MEP.g3.ecrire([290, 70], 'hypoténuse', svg);
    zone.append(MEP.html('p', {}, 'KLM est rectangle en L : le petit carré code l’angle droit, de sommet L.'),
      MEP.html('p', {}, 'Le côté opposé à l’angle droit est l’hypoténuse : ici [KM]. C’est le plus long des trois côtés.'),
      MEP.html('p', {}, 'Les deux autres côtés, [LK] et [LM], sont les côtés de l’angle droit.'));
  };

  /* ---------- Comparer des carrés (4G1s3ex10, 4G1s4ex2, 4G1s4ex3) ---------- */
  // q.l : trois lettres ; q.t : longueurs en dixièmes de centimètre, la plus grande d'abord, des côtés l0l1, l0l2 et l2l1 ;
  // q.ordre : ordre dans l'énoncé ; q.rectangle.

  // Triplet pythagoricien m² + n², m² − n², 2mn, avec n < m.
  G.tirerRectangle = function (alea) {
    const m = alea.entier(3, 11), n = alea.entier(2, m - 1);
    return [m * m + n * n, m * m - n * n, 2 * m * n];
  };
  // Presque rectangle : les carrés diffèrent, mais de 1 cm² au plus.
  G.tirerNonRectangle = function (alea) {
    for (;;) {
      const a = alea.entier(100, 198), b = alea.entier(30, a - 1), c = alea.entier(30, a - 1), d = a * a - b * b - c * c;
      if (c < b && d !== 0 && Math.abs(d) <= 100) return [a, b, c];
    }
  };
  G.cotes = function (q) { return [q.l[0] + q.l[1], q.l[0] + q.l[2], q.l[2] + q.l[1]]; };
  G.carre = function (t) { return MEP.decimal(t * t, 2); };
  G.question = function (alea, t, rectangle) { return { l: MEP.g3.lettres(alea, 3, 3), t: t, ordre: alea.melange([0, 1, 2]), rectangle: rectangle }; };
  G.enonce = function (q) {
    const c = G.cotes(q), d = q.ordre.map(function (i) { return c[i] + ' = ' + MEP.g3.cm(q.t[i], 1); }), b = String.fromCharCode(160);
    return (d[0] + ', ' + d[1] + ' et ' + d[2]).split(' = ').join(b + '=' + b);
  };
  const NOMBRES = ['Aucune erreur', 'Une erreur', 'Deux erreurs', 'Trois erreurs', 'Quatre erreurs', 'Cinq erreurs', 'Six erreurs', 'Sept erreurs', 'Huit erreurs'];
  const TOUS = { sommet: 1, cote: 1, c1: 1, c2: 1, c3: 1, somme: 1, sommet2: 1 };
  const lire = function (v) { return MEP.lireNombre(v).valeur; };
  G.solutionCarres = function (q, noms, listes) {
    const s = { sommet: q.l[2], sommet2: q.l[2], cote: q.l[0] + q.l[1], c1: MEP.saisi(G.carre(q.t[0])), c2: MEP.saisi(G.carre(q.t[1])), c3: MEP.saisi(G.carre(q.t[2])), somme: MEP.saisi(G.carre(q.t[1]).plus(G.carre(q.t[2]))) }, r = {};
    noms.forEach(function (n) { r[n] = TOUS[n] ? s[n] : listes[n]; });
    return r;
  };
  // Noms des places fausses.
  G.fautesCarres = function (q, r, noms, listes) {
    const carres = q.t.map(G.carre), v = {}, l = [];
    ['c1', 'c2', 'c3', 'somme'].forEach(function (n) { v[n] = lire(r[n]); });
    // Les deux carrés peuvent être écrits dans l'un ou l'autre ordre.
    const paire = [[1, 2], [2, 1]].map(function (o) { return ['c2', 'c3'].filter(function (n, i) { return !v[n].egale(carres[o[i]]); }); }).sort(function (a, b) { return a.length - b.length; })[0];
    noms.forEach(function (n) {
      const juste = n === 'sommet' || n === 'sommet2' ? r[n] === q.l[2]
        : n === 'cote' ? MEP.g3.memesLettres(r[n], q.l[0] + q.l[1])
        : n === 'c1' ? v.c1.egale(carres[0])
        : n === 'c2' || n === 'c3' ? paire.indexOf(n) < 0
        : n === 'somme' ? v.somme.egale(carres[1].plus(carres[2])) : r[n] === listes[n];
      if (!juste) l.push(n);
    });
    return l;
  };
  G.comparaison = function (q) {
    const c = G.cotes(q), t = q.t.map(G.carre), somme = t[1].plus(t[2]);
    return c[0] + '² = ' + t[0].texte() + ' et ' + c[1] + '² + ' + c[2] + '² = ' + t[1].texte() + ' + ' + t[2].texte() + ' = ' + somme.texte();
  };
  // d : id, titre, champs (dans l'ordre), listes(q) -> valeurs attendues des listes, choixListes(q), tirer, phrases(q), demande, explication, aide.
  G.exerciceCarres = function (d) {
    const attendues = d.listes || function () { return {}; };
    const exo = {
      id: d.id, titre: d.titre, questions: 5, essais: 2, large: true,
      modules: G.MODULES.concat('champs'),
      outils: ['calculatrice'],
      remarques: { vide: 'Il faut compléter le calcul !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', nom: 'Un côté se nomme avec deux lettres différentes !' },
      messages: { faux: function (q, r) { return NOMBRES[G.fautesCarres(q, r, d.champs, attendues(q)).length] + ' !'; } },
      preparer: d.preparer,
      tirer: d.tirer,
      verifier: function (q, r) {
        const vides = d.champs.filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === d.champs.length ? 'vide' : 'incomplet';
        if (d.champs.indexOf('cote') >= 0 && !/^([A-Z])(?!\1)[A-Z]$/.test(r.cote)) return 'nom';
        if (['c1', 'c2', 'c3', 'somme'].some(function (n) { return !lire(r[n]); })) return 'ecriture';
        return G.fautesCarres(q, r, d.champs, attendues(q)).length ? 'faux' : 'juste';
      },
      fautes: function (q, r) { return G.fautesCarres(q, r, d.champs, attendues(q)).filter(function (n) { return !TOUS[n]; }); }, // l'original ne montre que les listes fausses
      solution: function (q) { return G.solutionCarres(q, d.champs, attendues(q)); },
      autresJustes: function (q) {
        const s = exo.solution(q), l = [Object.assign({}, s, { c2: s.c3, c3: s.c2 })];
        if (s.cote) l.push(Object.assign({}, s, { cote: s.cote[1] + s.cote[0] }));
        return l;
      },
      consigne: function (q, champ) {
        return [MEP.html('p', {}, d.demande(q))].concat(d.phrases(q).map(function (t) { return MEP.g3.phrase(t, champ); }));
      },
      saisie: {
        type: 'champs', touches: function (q) { return q.l.slice().sort().concat('1234567890'.split(''), ','); }, max: 6, majuscules: true, ordre: d.champs.filter(function (n) { return TOUS[n]; }),
        champs: function (q) {
          const c = { sommet: { max: 1, etiquette: 'Sommet de l’angle droit' }, sommet2: { max: 1, etiquette: 'Sommet de l’angle droit, dans la conclusion' }, cote: { max: 2, etiquette: 'Plus long côté' },
            c1: { etiquette: 'Carré du plus long côté' }, c2: { etiquette: 'Carré du deuxième côté' }, c3: { etiquette: 'Carré du troisième côté' }, somme: { etiquette: 'Somme des deux carrés' } }, l = d.choixListes ? d.choixListes(q) : {}, r = {};
          d.champs.forEach(function (n) { r[n] = TOUS[n] ? c[n] : { choix: l[n], etiquette: n === d.champs[d.champs.length - 1] ? 'Conclusion' : 'Première liste' }; });
          return r;
        }
      },
      exemples: function (q) {
        const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
        const l = [[avec({ c2: s.c3, c3: s.c2 }), 'juste'], [avec({ c1: s.c1 + (s.c1.indexOf(',') < 0 ? ',0' : '0') }), 'juste'], [avec({ sommet: q.l[0] }), 'faux'], [avec({ somme: '' }), 'incomplet'], [avec({ c1: ',5' }), 'ecriture'], [avec({ c2: s.c3 }), 'faux']];
        if (s.cote) l.push([avec({ cote: s.cote[1] + s.cote[0] }), 'juste'], [avec({ cote: q.l[0] }), 'nom'], [avec({ cote: q.l[0] + q.l[2] }), 'faux']);
        return l;
      },
      explication: d.explication,
      aide: d.aide
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
