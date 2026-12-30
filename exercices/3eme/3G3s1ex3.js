/*
 * 3G3s1ex3.js — « Calculs autour du disque »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Genres de l'original : 1 cercle (rayon), 2 cercle (diamètre), 3 disque (rayon), 4 disque (diamètre), 5 arc, 6 secteur.
  const exo = {
    id: '3G3s1ex3',
    titre: 'Calculs autour du disque',
    essais: 2,
    modules: ['champs', 'nombres-reels', 'formules', 'figures', 'exercices/communs/3G3s1calculs'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture de ce nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', valeur: 'La valeur arrondie est incorrecte !', pi: 'La valeur exacte doit être exprimée en fonction de π !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', diametre: 'As-tu confondu le rayon et le diamètre ?', cercle: 'As-tu confondu la longueur du cercle et l’aire du disque ?', entier: 'As-tu calculé pour le cercle ou le disque entier ?' },
    preparer: function (alea) { return alea.melange([1, 1, 2, 3, 3, 4]).concat(alea.melange([5, 5, 6, 6])); },
    tirer: function (numero, alea, partie) {
      const q = { genre: partie.serie[numero - 1] };
      do { q.r = alea.entier(20, 49); q.angle = q.genre > 4 ? alea.entier(40, 339) : 360; }
      while (q.angle === 180 || (exo.longueur(q) ? 2 * q.r * q.angle * 10 : q.r * q.r * q.angle) % 360 || MEP.ronds3G3.ambigu(exo.donnees(q))); // valeur exacte : deux décimales au plus
      return q;
    },
    longueur: function (q) { return [1, 2, 5].indexOf(q.genre) >= 0; },
    diametre: function (q) { return q.genre === 2 || q.genre === 4; },
    donnees: function (q) {
      const K = MEP.ronds3G3, r = K.dix(q.r), part = q.genre > 4 ? '×' + q.angle + '/360' : '', l = exo.longueur(q), tour = '2×' + r, disque = r + '²', d = exo.diametre(q);
      const e = {}, c = { coef: (l ? tour : disque) + part, rang: l ? 1 : 2, unite: l ? 'cm' : 'cm²', erreurs: e };
      e.diametre = l ? (d ? '4×' + r : r + part) : d ? '(2×' + r + ')²' : '(2×' + r + ')²' + part;
      e.cercle = (l ? disque : tour) + part;
      if (part) e.entier = l ? tour : disque;
      return c;
    },
    exacte: function (q) { return Object.assign({ exact: true }, exo.donnees(q)); },
    codes: function (q, r) { const K = MEP.ronds3G3; return { exact: K.verifier(exo.exacte(q), r.exact), approche: K.verifier(exo.donnees(q), r.approche) }; },
    verifier: function (q, r) {
      const c = exo.codes(q, r), l = [c.exact, c.approche], a = function (n) { return l.indexOf(n) >= 0; };
      if (c.exact === 'vide' && c.approche === 'vide') return 'vide';
      if (a('vide') || a('incomplet')) return 'incomplet';
      if (a('ecriture') || a('denominateur_nul')) return 'ecriture';
      if (a('zeros')) return 'zeros';
      const x = c.exact === 'non_simplifie' ? 'faux' : c.exact;
      return x !== 'juste' ? x : c.approche === 'juste' ? 'juste' : c.approche === 'arrondi' || c.approche === 'rang' ? c.approche : 'valeur';
    },
    fautes: function (q, r) { const c = exo.codes(q, r); return ['exact', 'approche'].filter(function (n) { return c[n] !== 'juste'; }); },
    solution: function (q) { const K = MEP.ronds3G3; return { exact: K.solution(exo.exacte(q)), approche: K.solution(exo.donnees(q)) }; },
    autresJustes: function (q) { const s = exo.solution(q); return MEP.ronds3G3.autresJustes(exo.donnees(q)).map(function (a) { return { exact: s.exact, approche: a }; }); },
    exemples: function (q) {
      const K = MEP.ronds3G3, s = exo.solution(q), l = [];
      K.exemples(exo.exacte(q)).filter(function (x) { return x[1] !== 'non_simplifie'; }).forEach(function (x) { l.push([{ exact: x[0], approche: s.approche }, x[1] === 'denominateur_nul' ? 'ecriture' : x[1]]); });
      K.exemples(exo.donnees(q)).forEach(function (x) { l.push([{ exact: s.exact, approche: x[0] }, ['arrondi', 'rang', 'ecriture', 'zeros'].indexOf(x[1]) >= 0 ? x[1] : 'valeur']); });
      return l.concat([[{ exact: s.exact, approche: '' }, 'incomplet']]);
    },
    enonce: function (q) {
      const r = MEP.decimal(exo.diametre(q) ? 2 * q.r : q.r, 1).texte() + ' cm', de = exo.diametre(q) ? 'de diamètre ' + r : 'de rayon ' + r;
      return ['', 'Calcule la longueur d’un cercle ' + de + '.', 'Calcule la longueur d’un cercle ' + de + '.', 'Calcule l’aire d’un disque ' + de + '.', 'Calcule l’aire d’un disque ' + de + '.', 'Calcule la longueur de l’arc de cercle ' + de + ' et d’angle ' + q.angle + '°, en gras sur la figure.', 'Calcule l’aire du secteur de disque ' + de + ' et d’angle ' + q.angle + '°, coloré sur la figure.'][q.genre];
    },
    consigne: function (q, champ) {
      const K = MEP.ronds3G3, u = ' ' + exo.donnees(q).unite;
      return [K.p(exo.enonce(q)), K.p(['Valeur exacte : ', champ('exact'), u]), K.p(['Valeur arrondie ' + K.RANGS[exo.donnees(q).rang] + ' : ', champ('approche'), u])];
    },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',π'); }, max: 9, champs: { exact: { etiquette: 'Valeur exacte' }, approche: { etiquette: 'Valeur arrondie' } } },
    explication: function (q) {
      const K = MEP.ronds3G3, c = exo.donnees(q), l = exo.longueur(q), r = MEP.decimal(q.r, 1).texte(), part = q.genre > 4 ? '×' + q.angle + '/360' : '';
      const lignes = [];
      if (exo.diametre(q)) lignes.push(['Le rayon est la moitié du diamètre : ' + r + ' cm.']);
      lignes.push([MEP.formule((l ? 'L = 2×π×r' : 'A = π×r²') + part)], [MEP.formule((l ? 'L = 2×π×' + r : 'A = π×' + r + '²') + part + ' = ' + K.pourLire(Object.assign({ exact: true }, c))), ' ' + c.unite]);
      lignes.push([(l ? 'L' : 'A') + ' ≈ ' + MEP.arrondiReel(K.calcul(c), c.rang + 2).texte() + ', soit ' + K.arrondi(c).texte(c.rang) + ' ' + c.unite + ' ' + K.RANGS[c.rang] + '.']);
      return lignes.map(function (x) { return MEP.html('div', { style: 'margin:.3em 0' }, x); });
    },
    dessiner: function (zone, q, texte, classe) {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 330', 'class': classe || 'figure', role: 'img', 'aria-label': texte.nom }), O = [200, 165], R = 130, d = 20, pt = function (a, k) { const t = a * Math.PI / 180; return [O[0] + (k || R) * Math.cos(t), O[1] - (k || R) * Math.sin(t)]; };
      zone.append(svg);
      const disque = [3, 4].indexOf(q.genre) >= 0, A = pt(d), B = pt(d + q.angle), arc = 'A' + R + ' ' + R + ' 0 ' + (q.angle > 180 ? 1 : 0) + ' 0 ' + B.join(' ');
      MEP.svg('circle', { cx: O[0], cy: O[1], r: R, style: 'stroke:#22303c;stroke-width:' + (q.genre < 3 ? 5 : 2) + ';fill:' + (disque ? '#d6e6f4' : 'none') }, svg);
      const ligne = function (P, Q) { MEP.svg('path', { style: 'stroke:#22303c;stroke-width:2.5;fill:none', d: 'M' + P.join(' ') + 'L' + Q.join(' ') }, svg); };
      if (q.genre > 4) {
        if (q.genre === 6) MEP.svg('path', { d: 'M' + O.join(' ') + 'L' + A.join(' ') + arc + 'Z', style: 'fill:#d6e6f4;stroke:#22303c;stroke-width:3' }, svg);
        else MEP.svg('path', { d: 'M' + A.join(' ') + arc, style: 'fill:none;stroke:#0b4f9c;stroke-width:8' }, svg);
        ligne(O, A); ligne(O, B);
        const a = pt(d, 30), b = pt(d + q.angle, 30), m = pt(d + q.angle / 2, 62);
        MEP.svg('path', { d: 'M' + a.join(' ') + 'A30 30 0 ' + (q.angle > 180 ? 1 : 0) + ' 0 ' + b.join(' '), style: 'fill:none;stroke:#7a1010;stroke-width:2.5' }, svg);
        MEP.svg('text', { x: m[0], y: m[1] + 8, 'class': 'cote', 'text-anchor': 'middle' }, svg, texte.angle);
      } else ligne(exo.diametre(q) ? pt(d + 180) : O, A);
      MEP.svg('circle', { cx: O[0], cy: O[1], r: 4, style: 'fill:#22303c' }, svg);
      const t = q.genre > 4 ? pt(d - 13, 74) : exo.diametre(q) ? pt(d + 110, 20) : pt(d + 18, 66), dessous = q.genre > 4;
      MEP.svg('text', { x: t[0] + (dessous ? 6 : 0), y: t[1] + (dessous ? 14 : 0), 'class': 'cote', 'text-anchor': 'middle', transform: 'rotate(' + -d + ' ' + t.join(' ') + ')' }, svg, texte.cote);
      return svg;
    },
    figure: function (q, zone) {
      const c = MEP.decimal(exo.diametre(q) ? 2 * q.r : q.r, 1).texte() + ' cm';
      exo.dessiner(zone, q, { nom: ['', 'Cercle', 'Cercle', 'Disque', 'Disque', 'Arc de cercle', 'Secteur de disque'][q.genre] + ', ' + (exo.diametre(q) ? 'diamètre ' : 'rayon ') + c + (q.genre > 4 ? ', angle ' + q.angle + ' degrés' : ''), cote: c, angle: q.angle + '°' });
    },
    aide: function (zone) {
      const K = MEP.ronds3G3, f = function (t, x) { zone.append(MEP.html('p', {}, x ? [t, MEP.formule(x[0]), x[1] || ''] : t)); };
      f('Longueur d’un cercle de rayon r : ', ['2×π×r']);
      f('Aire d’un disque de rayon r : ', ['π×r²']);
      f('Longueur d’un arc et aire d’un secteur sont proportionnelles à l’angle. Pour un angle de a degrés, on multiplie la longueur du cercle ou l’aire du disque par ', ['a/360', '.']);
      f('Si on te donne le diamètre, calcule d’abord le rayon.');
      f('Exemple : arc de rayon 9 cm et d’angle 80°. ', ['L = 2×π×9×80/360 = 4π', ' cm ; 4 × π ≈ 12,566, soit 12,6 cm au dixième.']);
      f('Exemple : secteur de rayon 9 cm et d’angle 80°. ', ['A = π×9²×80/360 = 18π', ' cm² ; 18 × π ≈ 56,549, soit 56,55 cm² au centième.']);
      zone.append(K.p('La valeur exacte s’écrit avec π. La valeur arrondie est un nombre décimal : regarde le premier chiffre supprimé ; à partir de 5, on arrondit au-dessus.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
