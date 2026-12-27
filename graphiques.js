/*
 * graphiques.js — diagrammes en barres, circulaires et semi-circulaires
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Dessin seul :  MEP.dessinerBarres(zone, diagramme)      MEP.dessinerSecteurs(zone, diagramme)
//   diagramme en barres : { barres: [['velo', 'À vélo', 8], …], max: 15, pas: 1, graduation: 5, titreX, titreY }
//     (valeur en 3e position ; un libellé vide ou absent laisse la place à un champ : d.sous('velo') -> [x, y] pour MEP.surFigure)
//   diagramme circulaire : { parts: [['mer', 'Mer', 40], …], total: 100, demi: false, unite: '%', valeurs: false, inconnue: 'mer' }
// À construire : saisie { type: 'barres', diagramme: … ou fonction(question) } ; réponse { velo: '8', … }
//                saisie { type: 'secteurs', diagramme: …, pas: 5 }              ; réponse { mer: '40', … }
//   valeurs entières, multiples de « pas » ; '' tant que l'élève n'a rien réglé. Une courbe ou un nuage de points : quadrillage.js.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};

  /* ---------- Barres ---------- */

  const L = 640, H = 400, X0 = 64, Y0 = 326, HAUT = 256;
  const axes = function (svg, d) {
    const n = d.barres.length, large = (L - X0 - 24) / n, pas = d.pas || 1, y = function (v) { return Y0 - v * HAUT / d.max; }, milieu = function (i) { return X0 + (i + .5) * large; };
    let fins = '';
    for (let v = pas; v <= d.max; v += pas) if (HAUT * pas / d.max >= 7) fins += 'M' + X0 + ' ' + y(v) + 'H' + (L - 24);
    MEP.svg('path', { 'class': 'carreaux', d: fins }, svg);
    for (let v = 0; v <= d.max; v += d.graduation || pas) {
      MEP.svg('path', { 'class': 'trait', d: 'M' + (X0 - 6) + ' ' + y(v) + 'h6' }, svg);
      if (v) MEP.svg('path', { 'class': 'carreaux fort', d: 'M' + X0 + ' ' + y(v) + 'H' + (L - 24) }, svg);
      MEP.texteSvg(svg, X0 - 10, y(v), v, 'legende a-droite');
    }
    MEP.svg('path', { 'class': 'trait', d: 'M' + X0 + ' ' + Y0 + 'V' + (Y0 - HAUT - 26) + 'm-5 8l5 -8l5 8M' + X0 + ' ' + Y0 + 'H' + (L - 8) }, svg);
    if (d.titreY) MEP.texteSvg(svg, 8, 18, d.titreY, 'legende a-gauche');
    if (d.titreX) MEP.texteSvg(svg, L - 8, H - 10, d.titreX, 'legende a-droite');
    d.barres.forEach(function (b, i) { // un libellé long passe sur deux lignes
      if (!b[1]) return;
      const mots = b[1].split(' '), demi = Math.ceil(mots.length / 2), lignes = b[1].length * 9 > large && mots.length > 1 ? [mots.slice(0, demi).join(' '), mots.slice(demi).join(' ')] : [b[1]];
      lignes.forEach(function (t, j) { MEP.texteSvg(svg, milieu(i), Y0 + 28 + 18 * j, t); });
    });
    return { y: y, milieu: milieu, large: Math.min(56, large * .6), valeur: function (py) { return Math.max(0, Math.min(d.max, Math.round((Y0 - py) * d.max / HAUT / pas) * pas)); } };
  };
  const barre = function (parent, a, i, v, classe) {
    MEP.svg('rect', { 'class': classe, x: a.milieu(i) - a.large / 2, y: a.y(v), width: a.large, height: Y0 - a.y(v) }, parent);
  };
  MEP.dessinerBarres = function (zone, d) {
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, role: 'img', 'aria-label': 'Diagramme en barres' }, zone), a = axes(svg, d);
    d.barres.forEach(function (b, i) { if (b[2]) barre(svg, a, i, b[2], 'barre-pleine'); });
    return { svg: svg, sous: function (nom) { return [a.milieu(d.barres.findIndex(function (b) { return b[0] === nom; })), Y0 + 36]; } };
  };

  MEP.saisies.barres = function (options, question, changer) {
    const d = typeof options.diagramme === 'function' ? options.diagramme(question) : options.diagramme, pas = d.pas || 1;
    const s = MEP.surface('graphique', 'barres', L, H, 'Diagramme en barres à construire. Flèches haut et bas : changer la hauteur.'), a = axes(s.svg, d);
    const noms = d.barres.map(function (b) { return b[0]; }), hauteurs = {}, groupes = {};
    let choisi = noms[0];
    const dire = MEP.html('p', { 'class': 'mode' }, 'Fais glisser le haut de chaque barre.');
    const montrer = function () {
      noms.forEach(function (nom, i) {
        const g = groupes[nom], v = Number(hauteurs[nom] || 0);
        g.r.setAttribute('y', a.y(v));
        g.r.setAttribute('height', Y0 - a.y(v));
        g.poignee.setAttribute('transform', 'translate(' + a.milieu(i) + ' ' + a.y(v) + ')');
        g.setAttribute('data-valeur', hauteurs[nom]);
        g.classList.toggle('choisi', nom === choisi);
      });
    };
    const regler = function (nom, v) {
      if (s.bloquee) return;
      choisi = nom;
      hauteurs[nom] = String(Math.max(0, Math.min(d.max, v)));
      groupes[nom].classList.remove('faute');
      montrer();
      changer();
    };
    noms.forEach(function (nom, i) {
      hauteurs[nom] = '';
      const g = groupes[nom] = MEP.svg('g', { 'class': 'barre-a-tirer', 'data-champ': nom }, s.svg), zone = (L - X0 - 24) / noms.length;
      g.colonne = MEP.svg('rect', { 'class': 'toucher', x: X0 + i * zone, y: 0, width: zone, height: H }, g);
      g.r = MEP.svg('rect', { 'class': 'barre-pleine', x: a.milieu(i) - a.large / 2, width: a.large }, g);
      g.poignee = MEP.svg('g', { 'class': 'poignee-barre' }, g);
      MEP.svg('path', { 'class': 'niveau', d: 'M' + -a.large / 2 + ' 0h' + a.large }, g.poignee);
      MEP.svg('circle', { 'class': 'rond', r: 13 }, g.poignee);
      MEP.svg('path', { 'class': 'fleche', d: 'M-5 -3L0 -8L5 -3M-5 3L0 8L5 3' }, g.poignee);
      const prise = MEP.svg('circle', { 'class': 'prise', r: 24 }, g.poignee);
      s.taille(function (k) { prise.setAttribute('r', Math.max(22, 23 / k)); });
      s.glisser(g, function (p) { // on tire de la prise : la barre ne saute pas sous le doigt
        const depart = a.y(Number(hauteurs[nom] || 0)) - p[1];
        choisi = nom;
        montrer();
        return function (q) { const v = a.valeur(q[1] + depart); if (String(v) !== hauteurs[nom]) regler(nom, v); };
      }, function (p, appui, annule) { if (appui && !annule && p[1] < Y0 && Math.abs(p[1] - a.y(Number(hauteurs[nom] || 0))) > 16) regler(nom, a.valeur(p[1])); else montrer(); });
    });
    s.noeud.insertBefore(dire, s.bas);
    s.bouton('−', 'Barre choisie : plus basse', function () { regler(choisi, Number(hauteurs[choisi] || 0) - pas); });
    s.bouton('+', 'Barre choisie : plus haute', function () { regler(choisi, Number(hauteurs[choisi] || 0) + pas); });
    s.noeud.position = function (nom, v) { return s.ecran(a.milieu(noms.indexOf(nom)), a.y(v)); };
    montrer();
    return {
      elements: { graphique: s.noeud }, ou: 'consigne',
      lire: function () { return Object.assign({}, hauteurs); },
      clavier: function (e) {
        const i = noms.indexOf(choisi), sens = { ArrowUp: 1, ArrowDown: -1 }[e.key], cote = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (s.bloquee || !sens && !cote) return false;
        if (sens) regler(choisi, Number(hauteurs[choisi] || 0) + sens * pas);
        else { choisi = noms[(i + cote + noms.length) % noms.length]; montrer(); }
        return true;
      },
      marquer: function (fautes) { fautes.forEach(function (n) { if (groupes[n]) groupes[n].classList.add('faute'); }); },
      corriger: function (bonnes) {
        choisi = null;
        dire.textContent = 'Les barres ont la bonne hauteur ; en pointillés : ta réponse.';
        noms.forEach(function (nom, i) {
          const g = groupes[nom], avant = hauteurs[nom];
          g.classList.remove('faute');
          g.classList.add(avant === bonnes[nom] ? 'bon' : 'corrige');
          hauteurs[nom] = bonnes[nom];
          if (avant && avant !== bonnes[nom]) barre(s.svg, a, i, Number(avant), 'barre-refuse');
          MEP.texteSvg(s.svg, a.milieu(i), a.y(Number(bonnes[nom])) - 14, bonnes[nom], 'lettre');
        });
        montrer();
      },
      bloquer: s.bloquer
    };
  };
  MEP.saisies.barres.manipulable = true;

  /* ---------- Secteurs ---------- */

  const R = 130, CX = 200, LARGE = 640;
  let suite = 0; // chaque dessin a ses propres hachures
  const TRAMES = ['', 'M0 0L12 12M-3 9L3 15M9 -3L15 3', 'M0 6H12', 'M3 3h2v2h-2zM9 9h2v2h-2z', 'M0 0L12 12M12 0L0 12', 'M6 0V12'];
  const trames = function (svg, n) {
    const id = 'trame' + ++suite + '-', defs = MEP.svg('defs', {}, svg);
    for (let i = 0; i < n; i++) {
      const p = MEP.svg('pattern', { id: id + i, width: 12, height: 12, patternUnits: 'userSpaceOnUse' }, defs);
      MEP.svg('rect', { width: 12, height: 12, 'class': 'part' + i % 6 }, p);
      if (TRAMES[i % 6]) MEP.svg('path', { 'class': 'trame', d: TRAMES[i % 6] }, p);
    }
    return function (i) { return 'url(#' + id + i + ')'; };
  };
  const geometrie = function (d) {
    const total = d.total || 100, tour = d.demi ? 180 : 360, cy = d.demi ? 170 : 156;
    return { total: total, cy: cy, haute: Math.max(d.demi ? 210 : 312, 60 + 40 * d.parts.length), angle: function (v) { return (d.demi ? 180 : -90) + v * tour / total; },
      valeur: function (p) { const a = MEP.direction([CX, cy], p) - (d.demi ? 180 : -90); return ((a % 360) + 360) % 360 * total / tour; } };
  };
  const portion = function (g, de, a) {
    const p = function (v) { return MEP.polaire(CX, g.cy, R, g.angle(v)).map(function (c) { return c.toFixed(2); }).join(' '); }, ecart = g.angle(a) - g.angle(de);
    if (ecart > 359.9) return 'M' + (CX - R) + ' ' + g.cy + 'a' + R + ' ' + R + ' 0 1 1 0 .01Z';
    return 'M' + CX + ' ' + g.cy + 'L' + p(de) + 'A' + R + ' ' + R + ' 0 ' + (ecart > 180 ? 1 : 0) + ' 1 ' + p(a) + 'Z';
  };
  const legende = function (svg, d, trame) {
    return d.parts.map(function (p, i) {
      const y = 40 + 40 * i;
      MEP.svg('rect', { x: 370, y: y - 13, width: 34, height: 26, fill: trame(i), 'class': 'contour' }, svg);
      return MEP.texteSvg(svg, 416, y, p[1], 'legende a-gauche');
    });
  };
  MEP.dessinerSecteurs = function (zone, d) {
    const g = geometrie(d), svg = MEP.svg('svg', { viewBox: '0 0 ' + LARGE + ' ' + g.haute, role: 'img', 'aria-label': d.demi ? 'Diagramme semi-circulaire' : 'Diagramme circulaire' }, zone), trame = trames(svg, d.parts.length);
    const lieux = {};
    let de = 0;
    d.parts.forEach(function (p, i) {
      MEP.svg('path', { 'class': 'contour', d: portion(g, de, de + p[2]), fill: trame(i) }, svg);
      const l = lieux[p[0]] = MEP.polaire(CX, g.cy, R * .64, g.angle(de + p[2] / 2));
      if (d.valeurs || d.inconnue) {
        const t = p[0] === d.inconnue ? '?' : String(p[2]).replace('.', ',') + (d.unite ? ' ' + d.unite : '');
        MEP.svg('rect', { 'class': 'cartouche', x: l[0] - 27, y: l[1] - 14, width: 54, height: 28, rx: 6 }, svg);
        MEP.texteSvg(svg, l[0], l[1], t);
      }
      de += p[2];
    });
    legende(svg, d, trame);
    return { svg: svg, centre: function (nom) { return lieux[nom]; } };
  };

  MEP.saisies.secteurs = function (options, question, changer) {
    const d = typeof options.diagramme === 'function' ? options.diagramme(question) : options.diagramme, pas = options.pas || 5, n = d.parts.length, g = geometrie(d);
    const s = MEP.surface('graphique', 'secteurs', LARGE, g.haute, 'Diagramme à construire. Flèches gauche et droite : déplacer le trait choisi.'), trame = trames(s.svg, n);
    const noms = d.parts.map(function (p) { return p[0]; }), pas0 = Math.max(1, Math.round(g.total / n / pas)) * pas;
    let bornes = noms.map(function (x, i) { return i ? Math.min(g.total - (n - i) * pas, i * pas0) : 0; }).concat(g.total), touche = false, choisi = 1; // bornes[k] : fin de la part k − 1
    const parts = noms.map(function (nom, i) { return MEP.svg('path', { 'class': 'contour', fill: trame(i), 'data-champ': nom }, s.svg); });
    if (d.demi) MEP.svg('path', { 'class': 'trait', d: 'M' + (CX - R) + ' ' + g.cy + 'h' + 2 * R }, s.svg);
    const textes = legende(s.svg, d, trame);
    const lire = function () { const r = {}; noms.forEach(function (nom, i) { r[nom] = touche ? String(bornes[i + 1] - bornes[i]) : ''; }); return r; };
    const poignees = [];
    const montrer = function () {
      const r = lire();
      noms.forEach(function (nom, i) {
        parts[i].setAttribute('d', portion(g, bornes[i], bornes[i + 1]));
        parts[i].setAttribute('data-valeur', r[nom]);
        if (options.mesures !== false) textes[i].textContent = d.parts[i][1] + ' : ' + (bornes[i + 1] - bornes[i]) + (d.unite ? ' ' + d.unite : '');
      });
      poignees.forEach(function (p, i) {
        p.setAttribute('transform', 'translate(' + MEP.polaire(CX, g.cy, R, g.angle(bornes[i + 1])).join(' ') + ')');
        p.classList.toggle('choisi', choisi === i + 1);
      });
    };
    const regler = function (k, v) { // entre les deux traits voisins : une part garde au moins un pas
      if (s.bloquee) return;
      const w = Math.max(bornes[k - 1] + pas, Math.min(bornes[k + 1] - pas, Math.round(v / pas) * pas));
      choisi = k;
      touche = true;
      bornes[k] = w;
      parts.forEach(function (p) { p.classList.remove('faute'); });
      montrer();
      changer();
    };
    for (let k = 1; k < n; k++) {
      const p = MEP.svg('g', { 'class': 'poignee-part' }, s.svg), prise = MEP.svg('circle', { 'class': 'prise', r: 24 }, p);
      MEP.svg('circle', { 'class': 'rond', r: 13 }, p);
      MEP.texteSvg(p, 0, 0, k);
      s.taille(function (e) { prise.setAttribute('r', Math.max(22, 23 / e)); });
      poignees.push(p);
      s.glisser(p, function () {
        choisi = k;
        montrer();
        return function (q) {
          let v = g.valeur(q);
          if (d.demi && v > g.total) v = v > 1.5 * g.total ? 0 : g.total; // le doigt est passé sous le diamètre
          if (Math.abs(v - bornes[k]) > g.total / 2) return; // passage par le haut du disque : le trait n'en fait pas le tour
          if (Math.round(v / pas) * pas !== bornes[k]) regler(k, v);
        };
      }, function () { s.svg.append(p); montrer(); }); // au-dessus des autres, une fois le geste fini
    }
    const dire = MEP.html('p', { 'class': 'mode' }, 'Fais glisser les ronds numérotés pour régler chaque part.');
    s.noeud.insertBefore(dire, s.bas);
    s.bouton('−', 'Trait choisi : reculer', function () { regler(choisi, bornes[choisi] - pas); });
    s.bouton('+', 'Trait choisi : avancer', function () { regler(choisi, bornes[choisi] + pas); });
    s.noeud.position = function (v) { const p = MEP.polaire(CX, g.cy, R, g.angle(v)); return s.ecran(p[0], p[1]); };
    s.noeud.bornes = function () { return bornes.slice(); };
    montrer();
    return {
      elements: { graphique: s.noeud }, ou: 'consigne',
      lire: lire,
      clavier: function (e) {
        if (s.bloquee || !/^Arrow(Left|Right)$/.test(e.key)) return false;
        regler(choisi, bornes[choisi] + (e.key === 'ArrowLeft' ? -pas : pas));
        return true;
      },
      marquer: function (fautes) { noms.forEach(function (nom, i) { parts[i].classList.toggle('faute', fautes.indexOf(nom) >= 0); }); },
      corriger: function (bonnes) {
        const avant = lire();
        let somme = 0;
        bornes = [0].concat(noms.map(function (nom) { return somme += Number(bonnes[nom]); }));
        touche = true;
        choisi = null;
        montrer();
        noms.forEach(function (nom, i) {
          parts[i].classList.remove('faute');
          parts[i].classList.add(avant[nom] === bonnes[nom] ? 'bon' : 'corrige');
          if (avant[nom] && avant[nom] !== bonnes[nom]) textes[i].textContent += ' (toi : ' + avant[nom] + ')';
        });
        poignees.forEach(function (p) { p.setAttribute('visibility', 'hidden'); });
        dire.textContent = 'Voici le diagramme juste.';
      },
      bloquer: s.bloquer
    };
  };
  MEP.saisies.secteurs.manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
