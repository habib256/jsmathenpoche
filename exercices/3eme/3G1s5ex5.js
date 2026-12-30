/*
 * 3G1s5ex5.js — « Le compas de réduction »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '3G1s5ex5',
    titre: 'Le compas de réduction',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/3G1s3espace'],
    outils: ['calculatrice'],
    remarques: {
      vide: function (q) { return !q || q.numero < 3 ? 'Il faut saisir une réponse !' : 'Il faut déplacer le compas !'; },
      ecriture: 'Le nombre est mal écrit !', trace: 'Il faut tracer un segment !', precis: 'Donne la valeur exacte : elle s’écrit avec deux chiffres au plus après la virgule.'
    },
    messages: {
      faux: 'Faux !', envers: 'Faux ! Regarde bien lequel des deux segments est le plus long !',
      pose: function (q) { return 'Faux ! Les deux pointes du bas doivent être posées sur ' + (q ? q.n.B + ' et ' + q.n.C : 'les extrémités du segment donné') + ' !'; },
      pivot: 'Faux ! Vérifie la graduation du pivot !', inverse: 'Faux ! Tu as inversé les deux parties des branches !'
    },
    // Branches de 120 graduations ; pivot sur la graduation 10 × g, comptée depuis les pointes du haut. Les quotients entiers sont écartés.
    preparer: function (alea) { return alea.entier(0, 1); },
    tirer: function (numero, alea, partie) {
      const l = alea.parmi(4, 'ABCDEFGH'.split('')), avant = partie.precedentes[partie.precedentes.length - 1], q = { numero: numero, n: { B: l[0], C: l[1], D: l[2], E: l[3] } };
      q.g = alea.un([2, 3, 4, 5, 7].filter(function (x) { return !avant || Math.abs(x - avant.g) > 1; }));
      const f = function (a, b) { return b ? f(b, a % b) : a; }, p = f(q.g, 12 - q.g);
      q.num = q.g / p; q.den = (12 - q.g) / p;
      if (numero < 3) { // longueurs en centièmes
        q.cherche = (partie.serie + numero) % 2 ? 'DE' : 'BC'; q.unite = alea.un(['cm', 'dm', 'm']);
        const bc = 12 * alea.entier(25, 58);
        q.donne = q.cherche === 'DE' ? bc : Math.round(bc * q.num / q.den);
        q.haut = q.donne * (q.cherche === 'DE' ? q.num : q.den); q.bas = q.cherche === 'DE' ? q.den : q.num; // réponse : haut / bas centièmes
        return q;
      }
      q.bc = 2 * alea.entier(50, 82);
      q.x = alea.entier(345, 415) - q.bc / 2; q.y = alea.entier(355, 375); // B ; [BC] est horizontal
      const h = alea.un([4, 5, 6, 7, 8].filter(function (x) { return Math.abs(x - q.g) > 1; }));
      q.depart = { g: h, w: 90, x: 105, y: 385, t: 0 };
      return q;
    },
    nom: function (q, t) { return t.split('').map(function (r) { return q.n[r]; }).join(''); },
    exact: function (q) { return q.haut % q.bas === 0; },
    valeur: function (q) { return MEP.decimal(Math.round(q.haut / q.bas), 2); },

    /* ---------- État du compas : { g, w (écart des pointes du bas), x, y (pointe du bas à gauche), t (segment du haut tracé) } ---------- */

    S: 300, // longueur d'une branche
    ecrire: function (e) { return [e.g, e.w, e.x, e.y, e.t ? 'oui' : 'non'].join(';'); },
    lire: function (t) { const l = t.split(';'), v = l.map(Number); return { g: v[0], w: v[1], x: v[2], y: v[3], t: l[4] === 'oui' ? 1 : 0 }; },
    large: function (g) { return Math.floor(1.88 * exo.S * (12 - g) / 12); }, // plus grand écart permis en bas
    sommets: function (e) {
      const l = exo.S * (12 - e.g) / 12, h = Math.sqrt(l * l - e.w * e.w / 4), k = e.g / (12 - e.g), A = [e.x + e.w / 2, e.y - h];
      return { B: [e.x, e.y], C: [e.x + e.w, e.y], A: A, D: [A[0] + k * (A[0] - e.x), A[1] - k * h], E: [A[0] + k * (A[0] - e.x - e.w), A[1] - k * h] };
    },
    juste: function (q) { return { g: q.g, w: q.bc, x: q.x, y: q.y, t: 1 }; },
    solution: function (q) { return q.numero < 3 ? { r: MEP.saisi(exo.valeur(q)) } : exo.ecrire(exo.juste(q)); },
    verifier: function (q, r) {
      if (q.numero < 3) {
        if (!r || !r.r) return 'vide';
        const v = MEP.lireNombre(r.r).valeur;
        if (!v) return 'ecriture';
        const e = v.fois(q.bas).moins(MEP.decimal(q.haut, 2)), un = MEP.decimal(q.bas, 2), pres = e.compare(un) < 0 && e.compare(un.fois(-1)) > 0; // |v − exact| < 0,01
        if (exo.exact(q)) { if (v.egale(exo.valeur(q))) return 'juste'; if (pres) return 'precis'; } else if (pres) return 'juste';
        return (q.haut > q.bas * q.donne) !== (v.compare(MEP.decimal(q.donne, 2)) > 0) ? 'envers' : 'faux';
      }
      if (!r) return 'vide';
      const e = exo.lire(r), d = q.depart;
      if (e.g === d.g && e.w === d.w && e.x === d.x && e.y === d.y) return 'vide';
      if (!e.t) return 'trace';
      if (Math.abs(e.w * e.g * q.den - q.bc * q.num * (12 - e.g)) < 3 * q.den * (12 - e.g)) return 'juste'; // longueur tracée à 1 mm près, comme dans l'original
      if (Math.abs(e.x - q.x) > 4 || Math.abs(e.y - q.y) > 4 || Math.abs(e.x + e.w - q.x - q.bc) > 4) return 'pose';
      return e.g === 12 - q.g ? 'inverse' : 'pivot';
    },
    fautes: function (q) { return q.numero < 3 ? ['r'] : []; },
    autresJustes: function (q) {
      if (q.numero > 2) return MEP.espace3G1s3.voisines(exo.solution(q)).slice(0, 1); // un cran plus haut ou plus bas : même longueur
      if (exo.exact(q)) return [];
      return MEP.espace3G1s3.voisines(exo.solution(q).r).concat(MEP.saisi(exo.valeur(q).moins(MEP.decimal(1, 2)))).map(function (v) { return { r: v }; }).filter(function (r) { return exo.verifier(q, r) === 'juste'; });
    },
    exemples: function (q) {
      const s = exo.solution(q), d = q.depart;
      if (q.numero < 3) {
        const v = exo.valeur(q), l = [[{ r: ',' }, 'ecriture'], [{ r: q.haut > q.bas * q.donne ? '0,01' : '400' }, 'envers'], [{ r: MEP.saisi(MEP.decimal(q.donne + (q.haut > q.bas * q.donne ? 1 : -1), 2)) }, 'faux']];
        return l.concat(exo.exact(q) ? [[{ r: MEP.saisi(v.plus(MEP.decimal(4, 3))) }, 'precis']] : [[{ r: MEP.saisi(MEP.decimal(Math.floor(q.haut / q.bas), 2)) }, 'juste'], [{ r: MEP.saisi(MEP.decimal(Math.ceil(q.haut / q.bas), 2)) }, 'juste']]);
      }
      const avec = function (o) { return exo.ecrire(Object.assign(exo.juste(q), o)); }, autre = [4, 5, 6, 3].filter(function (g) { return Math.abs(g - q.g) > 1 && g !== 12 - q.g; })[0], l = [
        [avec({ g: autre }), 'pivot'], [avec({ t: 0 }), 'trace'], [exo.ecrire(d), 'vide'], [avec({ x: 105, y: 385, w: 60 }), 'pose'], [avec({ x: 110, y: 380 }), 'juste']];
      if (q.bc <= exo.large(12 - q.g)) l.push([avec({ g: 12 - q.g }), 'inverse']);
      return l;
    },
    explication: function (q) {
      const n = function (r) { return exo.nom(q, r); }, h = MEP.html, f = MEP.fraction, g = 10 * q.g, r = 120 - g, v = function (x) { return MEP.decimal(x, 2).texte(); }, p = MEP.t4.p, de = q.cherche === 'DE';
      const parts = 'Du pivot aux pointes du haut, il y a ' + g + ' graduations ; du pivot aux pointes du bas, il y en a 120 − ' + g + ' = ' + r + '.';
      if (q.numero > 2) return h('div', {}, [p(parts), p(['Les deux segments sont parallèles. D’après la propriété de Thalès, la longueur du segment tracé vaut ', f(g, r), ' = ', f(q.num, q.den), ' de ' + n('BC') + '.'])]);
      return h('div', {}, [p(parts), p(['(' + n('DE') + ') et (' + n('BC') + ') sont parallèles. D’après la propriété de Thalès : ', f(n('DE'), n('BC')), ' = ', f(g, r), ' = ', f(q.num, q.den), '.']),
        p([n(q.cherche) + ' = ', de ? f(q.num, q.den) : q.num === 1 ? String(q.den) : f(q.den, q.num), ' × ' + v(q.donne) + (exo.exact(q) ? ' = ' : ' ≈ ') + exo.valeur(q).texte() + String.fromCharCode(160) + q.unite + '.'])]);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, p = T.p, n = function (r) { return exo.nom(q, r); }, h = MEP.html;
      const presente = p('Le compas de réduction a deux branches de même longueur, graduées de 10 en 10, de 0 à 120. Elles se croisent au pivot, réglé sur la même graduation des deux branches.');
      if (q.numero < 3) return [presente, p('On sait que ' + T.egal(n(q.cherche === 'DE' ? 'BC' : 'DE'), T.mesure(q.donne, 2, q.unite)) + '. En utilisant le compas dessiné, calcule ' + n(q.cherche) + '.'),
        h('p', {}, [n(q.cherche) + (exo.exact(q) ? ' = ' : ' ≈ '), T.unite(champ('r'), q.unite), '.'])].concat(exo.exact(q) ? [] : h('p', { 'class': 'note' }, 'On donnera une valeur approchée à 0,01 près.'));
      return [presente, p(['On a construit un segment [' + n('BC') + ']. Règle le compas, pose ses pointes du bas sur ' + n('B') + ' et ' + n('C') + ', puis trace avec ses pointes du haut un segment dont la longueur vaut ', MEP.fraction(q.num, q.den), ' de ' + n('BC') + '.'])];
    },
    saisie: function (q) { return q.numero < 3 ? { type: 'champs', touches: MEP.t4.DECIMAL, max: 7, champs: { r: { etiquette: 'Longueur' } } } : []; },

    /* ---------- Dessin ---------- */

    compas: function (svg, e) { // les deux branches, le pivot et les graduations
      const P = exo.sommets(e), T = MEP.t4, G = MEP.g3, g = MEP.svg('g', {}, svg);
      const chemin = function (l, a) { return MEP.svg('path', Object.assign({ d: l.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') }, a), g); };
      [['D', 'B', -1], ['E', 'C', 1]].forEach(function (b) {
        const a = P[b[0]], z = P[b[1]], d = G.distance(a, z), v = [-(z[1] - a[1]) / d, (z[0] - a[0]) / d], bord = function (k, s) { const m = T.sur(a, z, k); return [m[0] + s * v[0] * 7, m[1] + s * v[1] * 7]; };
        chemin([a, bord(0.03, 1), bord(0.97, 1), z, bord(0.97, -1), bord(0.03, -1), a], { fill: '#f3ead2', 'fill-opacity': 0.85, stroke: '#1c2733', 'stroke-width': 1.5 });
        for (let i = 1; i < 12; i++) chemin([bord(i / 12, 1), bord(i / 12, -1)], { fill: 'none', stroke: '#1c2733', 'stroke-width': 1.2 });
      });
      [['D', 'B', -1], ['E', 'C', 1]].forEach(function (b) { // nombres à l'extérieur du croisement
        for (let i = 1; i < 12; i++) { const m = T.sur(P[b[0]], P[b[1]], i / 12), s = i >= e.g ? b[2] : -b[2]; if (i % 2 === 0 || i === e.g) G.ecrire([m[0] + s * 25, m[1]], String(10 * i), g); }
      });
      MEP.svg('circle', { cx: P.A[0].toFixed(1), cy: P.A[1].toFixed(1), r: 8, fill: '#fff', stroke: '#1c2733', 'stroke-width': 3 }, g);
      return g;
    },
    segment: function (svg, a, b, noms, o) {
      const G = MEP.g3, g = MEP.svg('g', { 'class': (o || {}).classe || '' }, svg), c = (o || {}).couleur || '#1c2733', bas = (o || {}).bas;
      MEP.svg('path', { d: 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1), fill: 'none', stroke: c, 'stroke-width': 4, 'stroke-dasharray': (o || {}).tirets ? '8 6' : 'none' }, g);
      [a, b].forEach(function (p, i) { MEP.svg('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 5, fill: c }, g); if (noms) G.ecrire([p[0], p[1] + (bas || -20)], noms[i], g, 'lettre'); });
      return g;
    },
    fixe: function (zone, e, bc, ed, titre, classe) {
      const P = exo.sommets(e), svg = MEP.g3.feuille(zone, [Math.min(P.B[0], P.E[0]) - 50, Math.min(P.D[1], P.E[1]) - 40, Math.max(P.C[0], P.D[0]) - Math.min(P.B[0], P.E[0]) + 100, P.B[1] - P.D[1] + 80].map(Math.round), titre, classe);
      exo.compas(svg, e);
      exo.segment(svg, P.B, P.C, bc, { bas: 22 }); exo.segment(svg, P.E, P.D, ed);
    },
    figure: function (q, zone) {
      const n = function (r) { return exo.nom(q, r); };
      if (q.numero < 3) { exo.fixe(zone, { g: q.g, w: Math.min(170, exo.large(q.g) - 30), x: 0, y: 0 }, [n('B'), n('C')], [n('E'), n('D')], 'Compas de réduction, pivot sur la graduation ' + 10 * q.g + ' : [' + n('DE') + '] en haut, [' + n('BC') + '] en bas'); return; }
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 600 430', 'class': 'mobile', role: 'group', 'aria-label': 'Segment [' + n('BC') + '] et compas de réduction' }, zone), e = Object.assign({}, q.depart), B = [q.x, q.y];
      let touche = false, bloque = false, prise = null, dessin = null;
      exo.segment(svg, B, [q.x + q.bc, q.y], [n('B'), n('C')], { bas: 37 });
      const calque = MEP.svg('g', {}, svg), etat = h('p', { 'class': 'mode', role: 'status' });
      const pose = function () { return e.x === B[0] && e.y === B[1]; }, posees = function () { return pose() && e.w === q.bc; };
      const afficher = function () {
        if (dessin) calque.removeChild(dessin);
        dessin = MEP.svg('g', {}, calque);
        svg.setAttribute('data-etat', exo.ecrire(e));
        const P = exo.sommets(e);
        exo.compas(dessin, e);
        if (e.t) exo.segment(dessin, P.E, P.D, null, { couleur: '#0b4f9e' });
        if (!bloque) [['pointe', P.B], ['ecart', P.C], ['pivot', P.A]].forEach(function (x) { MEP.svg('circle', { cx: x[1][0].toFixed(1), cy: x[1][1].toFixed(1), r: 24, fill: '#b36b00', 'fill-opacity': 0.14, stroke: '#b36b00', 'stroke-width': 1.5, 'data-prise': x[0] }, dessin); });
        etat.textContent = 'Pivot sur la graduation ' + 10 * e.g + '. ' + (posees() ? 'Les pointes du bas sont sur ' + n('B') + ' et ' + n('C') + '.' : pose() ? 'La pointe de gauche est sur ' + n('B') + '.' : 'Fais glisser une pointe du bas ou le pivot.') + (e.t ? ' Le segment est tracé.' : '');
      };
      // Une seule entrée pour tous les réglages ; le tracé s'efface dès que le compas bouge.
      const regler = function (o, aimant) {
        if (bloque) return;
        const s = Object.assign({}, e, o);
        s.g = Math.max(1, Math.min(10, s.g));
        if (exo.large(s.g) < s.w) { if (o.g !== undefined) while (exo.large(s.g) < s.w) s.g--; else s.w = exo.large(s.g); }
        s.w = Math.max(60, Math.round(s.w)); s.x = Math.max(30, Math.min(570 - s.w, Math.round(s.x))); s.y = Math.max(330, Math.min(400, Math.round(s.y)));
        if (aimant && o.x !== undefined && MEP.g3.distance([s.x, s.y], B) < 14) { s.x = B[0]; s.y = B[1]; }
        if (aimant && o.w !== undefined && s.y === q.y && Math.abs(s.x + s.w - q.x - q.bc) < 12 && q.x + q.bc - s.x <= exo.large(s.g)) s.w = q.x + q.bc - s.x;
        if (['g', 'w', 'x', 'y'].some(function (c) { return s[c] !== e[c]; })) { s.t = 0; touche = true; }
        Object.assign(e, s);
        afficher();
      };
      const ici = function (v) { const p = svg.createSVGPoint(); p.x = v.clientX; p.y = v.clientY; const m = p.matrixTransform(svg.getScreenCTM().inverse()); return [m.x, m.y]; };
      svg.addEventListener('pointerdown', function (v) {
        if (bloque || prise || v.button) return;
        const p = ici(v), P = exo.sommets(e), l = [['pointe', P.B], ['ecart', P.C], ['pivot', P.A]].map(function (x) { return [x[0], MEP.g3.distance(p, x[1]), x[1]]; }).sort(function (a, b) { return a[1] - b[1]; })[0];
        if (l[1] > 45) return;
        v.preventDefault();
        prise = { quoi: l[0], id: v.pointerId, d: [l[2][0] - p[0], l[2][1] - p[1]] };
        svg.setPointerCapture(v.pointerId);
      });
      svg.addEventListener('pointermove', function (v) {
        if (!prise || v.pointerId !== prise.id) return;
        const m = ici(v), p = [m[0] + prise.d[0], m[1] + prise.d[1]];
        if (prise.quoi === 'pointe') regler({ x: p[0], y: p[1] }, true);
        else if (prise.quoi === 'ecart') regler({ w: p[0] - e.x }, true);
        else {
          let mieux = e.g, moins = Infinity;
          for (let g = 1; g < 11; g++) if (exo.large(g) >= e.w) { const d = MEP.g3.distance(p, exo.sommets(Object.assign({}, e, { g: g })).A); if (d < moins) { moins = d; mieux = g; } }
          regler({ g: mieux });
        }
      });
      ['pointerup', 'pointercancel'].forEach(function (t) { svg.addEventListener(t, function (v) { if (prise && v.pointerId === prise.id) prise = null; }); });
      const bouton = function (nom, long, clic) { return h('button', { type: 'button', 'class': 'touche', 'aria-label': long, clic: clic }, nom); };
      const commandes = h('div', { 'class': 'commandes' }, [
        bouton('Pivot −', 'Pivot : graduation précédente', function () { regler({ g: e.g - 1 }); }), bouton('Pivot +', 'Pivot : graduation suivante', function () { regler({ g: e.g + 1 }); }),
        bouton('Fermer', 'Fermer un peu le compas', function () { regler({ w: e.w - 2 }); }), bouton('Ouvrir', 'Ouvrir un peu le compas', function () { regler({ w: e.w + 2 }); }),
        bouton('←', 'Compas vers la gauche', function () { regler({ x: e.x - 5, y: e.y }); }), bouton('→', 'Compas vers la droite', function () { regler({ x: e.x + 5, y: e.y }); }),
        bouton('Tracer le segment du haut', 'Tracer le segment du haut', function () { if (!bloque) { e.t = 1; afficher(); } })]);
      zone.append(etat, commandes);
      afficher();
      return {
        lire: function () { return touche || e.t ? exo.ecrire(e) : ''; },
        corriger: function () {
          const eleve = Object.assign({}, e), P = exo.sommets(eleve), faux = eleve.t && exo.verifier(q, exo.ecrire(eleve)) !== 'juste';
          bloque = true; Object.assign(e, exo.juste(q), { t: 0 }); afficher();
          const J = exo.sommets(e);
          if (faux) exo.segment(svg, P.E, P.D, null, { classe: 'reponse-svg refuse', couleur: '#9b1c1c', tirets: true });
          exo.segment(svg, J.E, J.D, null, { classe: 'reponse-svg corrige', couleur: '#1d6b32' });
          etat.textContent = 'Pivot sur la graduation ' + 10 * q.g + ' ; en trait plein : le bon segment.' + (faux ? ' En pointillés : le tien.' : '');
          commandes.hidden = true;
        },
        bloquer: function () { if (bloque) return; bloque = true; commandes.hidden = true; afficher(); }
      };
    },
    aide: function (zone) {
      const p = MEP.t4.p, f = MEP.fraction;
      exo.fixe(zone, { g: 6, w: 130, x: 0, y: 0 }, ['R', 'S'], ['U', 'V'], 'Compas de réduction, pivot sur la graduation 60', 'schema');
      zone.append(p('Les deux branches ont la même longueur et le pivot est sur la même graduation : le segment du haut et celui du bas sont parallèles. On peut donc utiliser la propriété de Thalès dans les deux triangles qui se touchent au pivot.'),
        p('Compte les graduations du pivot aux pointes du haut, puis du pivot aux pointes du bas. En tout, il y en a 120.'),
        p(['Exemple : si le pivot est sur 60, il y a 60 graduations de chaque côté : ', f('UV', 'RS'), ' = ', f('60', '60'), ' et les deux segments ont la même longueur. Si le pivot est sur 10, il y a 10 graduations en haut et 110 en bas : ', f('UV', 'RS'), ' = ', f('10', '110'), ' = ', f('1', '11'), '.']),
        p('Pour régler le compas : fais glisser le pivot le long des branches, la pointe de gauche pour déplacer le compas, la pointe de droite pour l’ouvrir ou le fermer. Les boutons font la même chose.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
