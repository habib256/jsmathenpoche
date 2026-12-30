/*
 * 3G3s1ex4.js — « Triangles dans l’espace »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Triangles de l'original, par solide et par nature.
  const CAS = [
    { solide: 'pave', nature: 'isocele', l: ['ABI', 'IGC', 'GIE', 'FIH', 'FCI'] }, { solide: 'pave', nature: 'rectangle', l: ['AEB', 'ACG', 'DBF', 'GCH', 'EDC'] },
    { solide: 'cube', nature: 'isocele', l: ['IAB', 'CIG', 'HGI', 'IAE', 'EIF'] }, { solide: 'cube', nature: 'rectangle', l: ['FEC', 'FED', 'HGB', 'FGD', 'GCE'] }, { solide: 'cube', nature: 'rectangle-isocele', l: ['HGC', 'AEB', 'BFG', 'ADH', 'ABD'] }, { solide: 'cube', nature: 'equilateral', l: ['AFC', 'EBD', 'EDG', 'AFH', 'HCF'] },
    { solide: 'pyramide', nature: 'rectangle', l: ['SIA', 'SBI', 'ISC', 'SID'] }, { solide: 'pyramide', nature: 'isocele', l: ['SAB', 'ASC', 'BDS', 'SAD'] }, { solide: 'cone', nature: 'isocele', l: ['SAB', 'ASC', 'BCS', 'SBD'] }, { solide: 'cone', nature: 'rectangle', l: ['SEA', 'SBE', 'ESC', 'SED'] }
  ];
  const AVEC = ['isocele', 'rectangle', 'rectangle-isocele']; // natures qui ont un sommet

  const exo = {
    id: '3G3s1ex4',
    titre: 'Triangles dans l’espace',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'figures', 'solides', 'exercices/communs/3G3s1triangles'],
    remarques: { vide: 'Il faut choisir une réponse !', incomplet: 'Ta réponse est incomplète ! Écris le nom du sommet.', precis: 'C’est juste, mais tu peux être plus précis dans ta réponse !' },
    messages: { faux: 'Faux !', sommet: 'Le nom du sommet est incorrect !' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) { const c = partie.serie[numero - 1]; return { cas: c, triangle: alea.un(CAS[c].l) }; },
    // Dimensions quelconques : aucun triangle n'est particulier par hasard.
    solide: function (q) {
      return { pave: function () { return MEP.solide('pave', { longueur: 5, largeur: 3.1, hauteur: 3.9, noms: 'ABCDEFGH' }); }, cube: function () { return MEP.solide('cube', { cote: 4, noms: 'ABCDEFGH' }); },
        pyramide: function () { return MEP.solide('pyramide', { cotes: 4, cote: 4, hauteur: 4.7, noms: 'ABCDS' }); }, cone: function () { return MEP.solide('cone', { rayon: 2.4, hauteur: 5 }); } }[CAS[q.cas].solide]();
    },
    reperes: function (q) {
      return { pave: { I: ['milieu', 'A', 'G'] }, cube: { I: ['milieu', 'A', 'G'] }, pyramide: { I: ['intersection', 'A', 'C', 'B', 'D'] }, cone: { S: 'sommet', E: 'base', A: ['cercle', 'base', -155], B: ['cercle', 'base', -40], C: ['cercle', 'base', 25], D: ['cercle', 'base', 140] } }[CAS[q.cas].solide];
    },
    nature: function (q) {
      const s = exo.solide(q), p = exo.reperes(q), n = MEP.triangles3G3.nature(q.triangle.split('').map(function (l) { return MEP.pointSolide(s, l, p); }));
      return { nature: n.nature, sommet: n.sommet < 0 ? '' : q.triangle[n.sommet] };
    },
    selon: { champ: 'nature', valeurs: { isocele: 'en {sommet}', rectangle: 'en {sommet}', 'rectangle-isocele': 'en {sommet}', equilateral: [], quelconque: [] } },
    verifier: function (q, r) {
      const n = exo.nature(q), s = (r.sommet || '').trim().toUpperCase(), avec = AVEC.indexOf(r.nature) >= 0;
      if (!r.nature) return 'vide';
      if (avec && !s) return 'incomplet';
      if (r.nature === n.nature) return !avec || s === n.sommet ? 'juste' : 'sommet';
      if (n.nature === 'equilateral' && r.nature === 'isocele') return q.triangle.indexOf(s) >= 0 ? 'precis' : 'sommet';
      if (n.nature === 'rectangle-isocele' && (r.nature === 'isocele' || r.nature === 'rectangle')) return s === n.sommet ? 'precis' : 'sommet';
      return 'faux';
    },
    fautes: function (q, r) { return exo.verifier(q, r) === 'sommet' ? ['sommet'] : ['nature']; },
    solution: function (q) { return exo.nature(q); },
    exemples: function (q) {
      const n = exo.nature(q), t = q.triangle, autre = t.split('').filter(function (l) { return l !== n.sommet; })[0], l = [[{ nature: 'quelconque', sommet: '' }, 'faux']];
      if (n.sommet) l.push([{ nature: n.nature, sommet: autre }, 'sommet'], [{ nature: n.nature, sommet: '' }, 'incomplet'], [{ nature: 'equilateral', sommet: '' }, 'faux']);
      if (n.nature === 'equilateral') l.push([{ nature: 'isocele', sommet: autre }, 'precis'], [{ nature: 'rectangle', sommet: autre }, 'faux'], [{ nature: 'isocele', sommet: 'X' }, 'sommet']);
      if (n.nature === 'rectangle-isocele') l.push([{ nature: 'isocele', sommet: n.sommet }, 'precis'], [{ nature: 'rectangle', sommet: n.sommet }, 'precis']);
      return l;
    },
    texte: function (q) {
      return { pave: 'ABCDEFGH est un pavé droit de centre I : I est le point d’intersection de ses diagonales. Ses trois dimensions sont différentes.', cube: 'ABCDEFGH est un cube de centre I : I est le point d’intersection de ses diagonales.',
        pyramide: 'SABCD est une pyramide régulière de sommet S. Sa base est le carré ABCD, de centre I.', cone: 'Ce solide est un cône de révolution de sommet S. Sa base est le disque de centre E. A, B, C et D sont des points du cercle de base.' }[CAS[q.cas].solide];
    },
    consigne: function (q) { return [MEP.html('p', {}, exo.texte(q)), MEP.html('p', {}, 'Quelle est la nature du triangle ' + q.triangle + ' ? Donne la réponse la plus précise.')]; },
    saisie: function () {
      return [{ type: 'choix', colonnes: 2, groupes: { nature: { choix: MEP.triangles3G3.choix, etiquette: 'Nature du triangle' } } }, { type: 'champs', selon: exo.selon, touches: 'ABCDEFGHIS'.split(''), max: 1, champs: { sommet: { etiquette: 'Nom du sommet' } } }];
    },
    explication: function (q) {
      const n = exo.nature(q), t = q.triangle, s = n.sommet, a = t.split('').filter(function (l) { return l !== s; }), g = CAS[q.cas].solide, c = s ? ['[' + s + a[0] + ']', '[' + s + a[1] + ']'] : [], nom = 'Le triangle ' + t + ' est ';
      const deux = 'Les côtés ' + c[0] + ' et ' + c[1] + ' ';
      if (n.nature === 'equilateral') return 'Les trois côtés sont des diagonales de faces du cube : ils ont la même longueur. ' + nom + 'équilatéral.';
      if (n.nature === 'rectangle-isocele') return deux + 'sont deux arêtes du cube, perpendiculaires et de même longueur. ' + nom + 'rectangle isocèle en ' + s + '.';
      if (n.nature === 'isocele') return deux + (g === 'cone' ? 'sont des génératrices du cône' : g === 'pyramide' ? 'sont des arêtes latérales de la pyramide régulière' : 'joignent le centre I à deux sommets') + ' : ils ont la même longueur. ' + nom + 'isocèle en ' + s + '.';
      if (g === 'pyramide' || g === 'cone') return 'La hauteur [S' + s + '] est perpendiculaire au plan de la base, donc à [' + s + a.filter(function (l) { return l !== 'S'; })[0] + ']. ' + nom + 'rectangle en ' + s + '.';
      return deux + 'sont perpendiculaires : ' + (exo.memeFace(t) ? 'ils forment un angle d’une face rectangulaire.' : 'l’un est une arête, perpendiculaire à la face qui contient l’autre.') + ' ' + nom + 'rectangle en ' + s + '.';
    },
    memeFace: function (t) { return ['ABCD', 'EFGH', 'ABFE', 'BCGF', 'CDHG', 'DAEH'].some(function (f) { return t.split('').every(function (l) { return f.indexOf(l) >= 0; }); }); },
    dessiner: function (svg, q, corrige) {
      const g = CAS[q.cas].solide, t = q.triangle, n = corrige ? exo.nature(q) : null, o = { points: exo.reperes(q), polygones: [t], segments: [[t[0], t[1], 'fort'], [t[1], t[2], 'fort'], [t[2], t[0], 'fort']], vue: g === 'cone' ? [0, 22] : g === 'pyramide' ? [25, 20] : 'cavaliere' };
      if (g === 'pyramide') o.segments.push(['A', 'C'], ['B', 'D']);
      if (n && /^rectangle/.test(n.nature)) { const a = t.split('').filter(function (l) { return l !== n.sommet; }); o.droits = [[a[0], n.sommet, a[1]]]; }
      MEP.dessinerSolide(svg, exo.solide(q), o);
    },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 440 380', 'class': 'figure', role: 'img', 'aria-label': 'Solide en perspective, triangle ' + q.triangle + ' en gras' });
      zone.append(svg);
      exo.dessiner(svg, q);
      return { corriger: function () { MEP.vider(svg); exo.dessiner(svg, q, true); } };
    },
    aide: function (zone) {
      ['En perspective, les longueurs et les angles sont déformés : ne te fie pas au dessin, utilise les propriétés du solide.', 'Dans un pavé droit, chaque arête est perpendiculaire à deux faces, donc à toutes les droites de ces faces qui la coupent. Le centre est à la même distance de tous les sommets.',
        'Dans un cube, toutes les arêtes ont la même longueur et toutes les diagonales des faces aussi.', 'Dans une pyramide régulière, les arêtes latérales ont la même longueur. La hauteur joint le sommet au centre de la base ; elle est perpendiculaire à la base.',
        'Dans un cône de révolution, les génératrices (du sommet au cercle de base) ont la même longueur. L’axe joint le sommet au centre de la base ; il est perpendiculaire à la base.',
        'Un triangle isocèle a deux côtés de même longueur : son sommet principal est leur point commun. Un triangle rectangle se nomme par le sommet de son angle droit.'].forEach(function (t) { zone.append(MEP.html('p', {}, t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
