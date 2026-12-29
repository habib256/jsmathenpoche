/*
 * fonctions-et-donnees-dessins.js — histogramme, bâtons, arbre de probabilités, schéma d’opérateurs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples à copier : guide-composants/fonctions-et-donnees.md. Chargé par fonctions-et-donnees.js.
//   MEP.histogramme({ classes: [[0, 10, 4], [10, 20, 7]], unite })     MEP.batons({ valeurs: [['1', 4], ['2', -3]] })
//   { type: 'fonctions-et-donnees:histogramme', classes: [[0, 10], [10, 20]], max } -> { h0: '4', h1: '7' }
//   MEP.arbreProbabilites({ branches: [{ p: '1/3', nom: '{n1}', branches: […] }] }, champ)
//   MEP.schemaOperateurs(['x', '× 3', '{a}', '+ 5', '{b}'], champ, { retour: true })
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const valeur = function (v, q) { return typeof v === 'function' ? v(q) : v; };

  /* ---------- Axes communs ---------- */

  const L = 640, H = 400, X0 = 64, X1 = 616, Y0 = 322, HAUT = 256;
  const arrondi = function (v) { return Number(v.toFixed(9)); }; // 0,1 + 0,2 s'écrit 0,3
  // d : { min, max, pas, graduation, titreX, titreY } ; n colonnes de même largeur
  function axes(svg, d, n, valeurs) {
    const pas = d.pas || 1, graduation = d.graduation || pas, petit = Math.min.apply(null, valeurs.concat(0)), bas = d.min === undefined ? arrondi(Math.floor(arrondi(petit / graduation)) * graduation) : d.min;
    const max = d.max || Math.max(graduation, arrondi(Math.ceil(arrondi(Math.max.apply(null, valeurs.concat(0)) / graduation)) * graduation));
    if (valeurs.some(function (v) { return v < bas || v > max; }) || bas > 0) throw new Error('graphique : une valeur sort de l’axe, de ' + bas + ' à ' + max);
    const y = function (v) { return Y0 - (v - bas) * HAUT / (max - bas); }, large = (X1 - X0) / n;
    let fins = '', forts = '';
    if (HAUT * pas / (max - bas) >= 7) for (let i = 0; arrondi(bas + i * pas) <= max; i++) fins += 'M' + X0 + ' ' + y(bas + i * pas) + 'H' + X1;
    MEP.svg('path', { 'class': 'carreaux', d: fins }, svg);
    for (let i = Math.ceil(arrondi(bas / graduation)), v; (v = arrondi(i * graduation)) <= max; i++) {
      forts += 'M' + (X0 - 6) + ' ' + y(v) + 'H' + X1;
      MEP.texteSvg(svg, X0 - 10, y(v), String(v).replace('-', '−').replace('.', ','), 'legende a-droite');
    }
    MEP.svg('path', { 'class': 'carreaux fort', d: forts }, svg);
    const titreX = d.unite ? (d.titreX ? d.titreX + ' (' + d.unite + ')' : d.unite) : d.titreX;
    if (d.titreY) MEP.texteSvg(svg, 8, 18, d.titreY, 'legende a-gauche');
    if (titreX) MEP.texteSvg(svg, L - 8, H - 14, titreX, 'legende a-droite');
    return { y: y, x: function (i) { return X0 + i * large; }, large: large, bas: bas, max: max,
      ligne: function () { MEP.svg('path', { 'class': 'trait', d: 'M' + X0 + ' ' + Y0 + 'V' + (Y0 - HAUT - 26) + 'm-5 8l5 -8l5 8M' + X0 + ' ' + y(0) + 'H' + (L - 6) + 'm-8 -5l8 5l-8 5' }, svg); },
      sous: function (x, t, i, serre) { MEP.texteSvg(svg, x, Y0 + (serre && i % 2 ? 41 : 20), t, 'legende' + (serre ? ' petite' : '')); }, // libellés serrés : un sur deux plus bas
      serre: function (l) { return l.some(function (t) { return String(t).length * 9.5 > large; }); },
      valeur: function (py) { return Math.max(bas, Math.min(max, arrondi(Math.round((bas + (Y0 - py) * (max - bas) / HAUT) / pas) * pas))); } };
  }
  const nombre = function (v) { return String(v).replace('-', '−').replace('.', ','); };
  function sousClasses(a, d) { // bornes sous les limites, ou un libellé sous chaque barre
    const c = d.classes, l = d.etiquettes || d.intervalles && c.map(function (x) { return '[' + nombre(x[0]) + ' ; ' + nombre(x[1]) + '['; });
    const textes = l || c.concat([[c[c.length - 1][1]]]).map(function (x) { return nombre(x[0]); }), serre = a.serre(textes);
    textes.forEach(function (t, i) { a.sous(a.x(l ? i + .5 : i), t, i, serre); });
  }
  function verifierClasses(d) { // la hauteur ne représente l'effectif que si les classes ont la même amplitude
    const c = d.classes;
    c.forEach(function (x, i) {
      if (Math.abs(x[1] - x[0] - c[0][1] + c[0][0]) > 1e-9) throw new Error('histogramme : classes d’amplitudes différentes');
      if (i && Math.abs(x[0] - c[i - 1][1]) > 1e-9) throw new Error('histogramme : classes non jointives');
    });
  }
  const rect = function (parent, a, i, v, classe) {
    const y = Math.min(a.y(0), a.y(v));
    return MEP.svg('rect', { 'class': classe, x: a.x(i), y: y, width: a.large, height: Math.abs(a.y(v) - a.y(0)) }, parent);
  };
  const image = function (nom) { return MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, role: 'img', 'aria-label': nom, 'class': 'graphique-donnees' }); };

  // d : { classes: [[de, à, effectif], …], unite, titreX, titreY, max, pas, graduation, etiquettes, intervalles, valeurs: true (effectifs écrits) }
  MEP.histogramme = function (d) {
    verifierClasses(d);
    const svg = image('Histogramme'), v = d.classes.map(function (c) { return c[2] || 0; }), a = axes(svg, d, v.length, v);
    v.forEach(function (n, i) { if (n) rect(svg, a, i, n, 'barre-pleine'); if (n && d.valeurs) MEP.texteSvg(svg, a.x(i + .5), a.y(n) - 12, nombre(n), 'lettre'); });
    a.ligne();
    sousClasses(a, d);
    return svg;
  };
  // d : { valeurs: [['1', 4], …], genre: 'batons' (défaut) ou 'points' (reliés), min (négatif), max, pas, graduation, titreX, titreY, unite }
  MEP.batons = function (d) {
    const points = d.genre === 'points', svg = image(points ? 'Courbe de points reliés' : 'Diagramme en bâtons'), v = d.valeurs.map(function (c) { return c[1]; }), a = axes(svg, d, v.length, v);
    if (points) MEP.svg('path', { 'class': 'ligne-donnees', d: v.map(function (n, i) { return (i ? 'L' : 'M') + a.x(i + .5) + ' ' + a.y(n); }).join('') }, svg);
    v.forEach(function (n, i) {
      if (points) MEP.svg('circle', { 'class': 'point-donnees', cx: a.x(i + .5), cy: a.y(n), r: 5 }, svg);
      else if (n) MEP.svg('path', { 'class': 'baton', d: 'M' + a.x(i + .5) + ' ' + a.y(0) + 'V' + a.y(n) }, svg);
    });
    a.ligne();
    const serre = a.serre(d.valeurs.map(function (c) { return c[0]; }));
    d.valeurs.forEach(function (c, i) { a.sous(a.x(i + .5), c[0], i, serre); });
    return svg;
  };

  /* ---------- Histogramme à construire ---------- */

  MEP.saisies['fonctions-et-donnees:histogramme'] = function (options, q, changer) {
    const d = Object.assign({}, options, { classes: valeur(options.classes, q), max: valeur(options.max, q) }), pas = d.pas || 1, n = d.classes.length;
    verifierClasses(d);
    const nom = options.nom || 'histogramme', s = MEP.surface(nom, options.type, L, H, 'Histogramme à construire. Flèches gauche et droite : choisir une barre ; haut et bas : changer sa hauteur.');
    const a = axes(s.svg, d, n, [d.max]), hauteurs = [], groupes = [];
    let choisi = 0;
    const dire = MEP.html('p', { 'class': 'mode' }, 'Fais glisser le haut de chaque barre.');
    const montrer = function () {
      groupes.forEach(function (g, i) {
        const v = Number(hauteurs[i] || 0);
        g.r.setAttribute('y', a.y(v));
        g.r.setAttribute('height', a.y(0) - a.y(v));
        g.poignee.setAttribute('transform', 'translate(' + a.x(i + .5) + ' ' + a.y(v) + ')');
        g.setAttribute('data-valeur', hauteurs[i]);
        g.classList.toggle('choisi', i === choisi);
      });
    };
    const regler = function (i, v) {
      if (s.bloquee) return;
      choisi = i;
      hauteurs[i] = String(Math.max(0, Math.min(d.max, arrondi(v))));
      groupes[i].classList.remove('faute');
      montrer();
      changer();
    };
    d.classes.forEach(function (c, i) {
      hauteurs[i] = '';
      const g = groupes[i] = MEP.svg('g', { 'class': 'barre-a-tirer', 'data-champ': 'h' + i }, s.svg);
      MEP.svg('rect', { 'class': 'toucher', x: a.x(i), y: 0, width: a.large, height: H }, g);
      g.r = MEP.svg('rect', { 'class': 'barre-pleine', x: a.x(i), width: a.large }, g);
    });
    a.ligne();
    sousClasses(a, d);
    groupes.forEach(function (g, i) { // les poignées passent devant toutes les barres
      g.poignee = MEP.svg('g', { 'class': 'poignee-barre' }, g);
      MEP.svg('path', { 'class': 'niveau', d: 'M' + (3 - a.large / 2) + ' 0h' + (a.large - 6) }, g.poignee);
      MEP.svg('circle', { 'class': 'rond', r: 13 }, g.poignee);
      MEP.svg('path', { 'class': 'fleche', d: 'M-5 -3L0 -8L5 -3M-5 3L0 8L5 3' }, g.poignee);
      const prise = MEP.svg('circle', { 'class': 'prise', r: 24 }, g.poignee);
      s.taille(function (k) { prise.setAttribute('r', Math.max(22, 23 / k)); });
      s.glisser(g, function (p) {
        const depart = a.y(Number(hauteurs[i] || 0)) - p[1];
        choisi = i;
        montrer();
        return function (r) { const v = a.valeur(r[1] + depart); if (String(v) !== hauteurs[i]) regler(i, v); };
      }, function (p, appui, annule) { if (appui && !annule && p[1] < Y0 && Math.abs(p[1] - a.y(Number(hauteurs[i] || 0))) > 16) regler(i, a.valeur(p[1])); else montrer(); });
    });
    s.noeud.insertBefore(dire, s.bas);
    s.bouton('−', 'Barre choisie : plus basse', function () { regler(choisi, Number(hauteurs[choisi] || 0) - pas); });
    s.bouton('+', 'Barre choisie : plus haute', function () { regler(choisi, Number(hauteurs[choisi] || 0) + pas); });
    s.noeud.position = function (i, v) { return s.ecran(a.x(i + .5), a.y(v)); };
    montrer();
    const e = {};
    e[nom] = s.noeud;
    return {
      elements: e, ou: 'consigne',
      lire: function () { const r = {}; hauteurs.forEach(function (v, i) { r['h' + i] = v; }); return r; },
      clavier: function (ev) {
        const sens = { ArrowUp: 1, ArrowDown: -1 }[ev.key], cote = { ArrowLeft: -1, ArrowRight: 1 }[ev.key];
        if (s.bloquee || !sens && !cote) return false;
        if (sens) regler(choisi, Number(hauteurs[choisi] || 0) + sens * pas); else { choisi = (choisi + cote + n) % n; montrer(); }
        return true;
      },
      marquer: function (fautes) { groupes.forEach(function (g, i) { g.classList.toggle('faute', fautes.indexOf('h' + i) >= 0); }); },
      corriger: function (bonnes) {
        const avant = hauteurs.slice();
        choisi = null;
        groupes.forEach(function (g, i) {
          const b = bonnes['h' + i];
          g.classList.remove('faute');
          g.classList.add(avant[i] === b ? 'bon' : 'corrige');
          hauteurs[i] = b;
          if (avant[i] && avant[i] !== b) rect(s.svg, a, i, Number(avant[i]), 'barre-refuse');
          MEP.texteSvg(s.svg, a.x(i + .5), a.y(Number(b)) - 14, nombre(b), 'lettre halo-blanc');
        });
        dire.textContent = 'Les barres ont la bonne hauteur' + (avant.some(function (v, i) { return v && v !== bonnes['h' + i]; }) ? ' ; en pointillés : ta réponse.' : '.');
        montrer();
      },
      bloquer: s.bloquer
    };
  };
  MEP.saisies['fonctions-et-donnees:histogramme'].gestes = true;

  /* ---------- Arbre de probabilités ---------- */

  const branches = function (n) { return n.branches || []; };
  // arbre : { nom, branches: [{ p, nom, branches }] } ; p et nom : texte, ou '{champ}'. options.titres : au-dessus de chaque niveau.
  MEP.arbreProbabilites = function (arbre, champ, options) {
    const o = options || {}, poses = [];
    const fond = function (n) { return branches(n).length ? 1 + Math.max.apply(null, branches(n).map(fond)) : 0; };
    const avecP = function (n) { return branches(n).some(function (b) { return b.p !== undefined || avecP(b); }); };
    const p = avecP(arbre), COL = p ? 190 : 140, LIGNE = p ? 78 : 64, haut = o.titres ? 40 : 6, niveaux = fond(arbre), gauche = arbre.nom ? 40 : 14;
    let feuilles = 0;
    (function placer(n, k) {
      const e = branches(n).map(function (b) { return placer(b, k + 1); });
      const y = e.length ? (e[0].y + e[e.length - 1].y) / 2 : haut + (feuilles++ + .5) * LIGNE;
      const place = { n: n, x: gauche + k * COL, y: y, enfants: e, racine: !k };
      poses.push(place);
      return place;
    })(arbre, 0);
    const W = gauche + niveaux * COL + 44, HT = haut + feuilles * LIGNE + 6;
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + W + ' ' + HT, role: 'group', 'aria-label': 'Arbre de probabilités', style: 'min-width:' + Math.round(W * .86) + 'px;max-width:' + Math.round(W * 1.35) + 'px' });
    const noeud = MEP.html('div', { 'class': 'arbre-probabilites' }, svg);
    const ecrire = function (t, x, y, estP) {
      if (t === undefined || t === '') return;
      if (/\{/.test(t)) {
        const c = MEP.html('span', { 'class': 'case-arbre' + (estP ? ' sur-branche' : '') }, MEP.contenuDonne(t, champ));
        if (svg.parentNode) MEP.surFigure(svg, c, x, y); else noeud.append(c); // sans navigateur : pas de mise en place
      } else if (estP) svg.append(MEP.formuleSvg(String(t), { x: x, y: y + 7, taille: 20, ancre: 'milieu', fond: true }));
      else MEP.texteSvg(svg, x, y, t, 'lettre');
    };
    (o.titres || []).forEach(function (t, i) { MEP.texteSvg(svg, gauche + (i + 1) * COL, 16, t); });
    poses.forEach(function (d) {
      const x = d.x + (d.racine && !d.n.nom ? 0 : 26);
      d.enfants.forEach(function (f) { MEP.svg('path', { 'class': 'trait', d: 'M' + x + ' ' + d.y + 'L' + (f.x - 28) + ' ' + f.y }, svg); });
    });
    poses.forEach(function (d) {
      const x = d.x + (d.racine && !d.n.nom ? 0 : 26);
      ecrire(d.n.nom, d.x, d.y);
      d.enfants.forEach(function (f) { const k = .64; ecrire(f.n.p, x + (f.x - 28 - x) * k, d.y + (f.y - d.y) * k, true); });
    });
    return noeud;
  };

  // Toutes les dispositions des branches se valent. modele : l'arbre dessiné, avec ses {champs} ; attendu : le même, rempli.
  // -> { code, fautes } ; codes : juste vide incomplet double (deux branches sœurs portent la même issue) probabilites (issues justes) faux
  MEP.comparerArbre = function (modele, r, attendu) {
    const noms = [], lire = function (t) { return t === undefined ? undefined : String(t).replace(/\{(\w+)\}/g, function (m, n) { return r[n]; }); };
    const champsDe = function (t) { return (String(t === undefined ? '' : t).match(/\{\w+\}/g) || []).map(function (c) { return c.slice(1, -1); }); };
    (function lister(n) { noms.push.apply(noms, champsDe(n.nom).concat(champsDe(n.p))); branches(n).forEach(lister); })(modele);
    const vides = noms.filter(function (n) { return !r[n]; });
    if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: vides };
    const pareil = function (a, b) {
      if (b === undefined) return true;
      const x = MEP.nombreDonne(a), y = MEP.nombreDonne(b);
      return x && y ? x.egale(y) : a === b;
    };
    const ordres = function (l) { return l.length < 2 ? [l] : l.reduce(function (t, x, i) { return t.concat(ordres(l.slice(0, i).concat(l.slice(i + 1))).map(function (s) { return [x].concat(s); })); }, []); };
    const comparer = function (m, a) { // les fautes de la meilleure disposition
      let issues = pareil(lire(m.nom), a.nom) ? [] : champsDe(m.nom).concat(champsDe(m.nom).length ? [] : ['']), probas = pareil(lire(m.p), a.p) ? [] : champsDe(m.p), mieux = null;
      if (branches(m).length !== branches(a).length) throw new Error('comparerArbre : les deux arbres n’ont pas la même forme');
      ordres(branches(a)).forEach(function (l) {
        const f = l.map(function (b, i) { return comparer(branches(m)[i], b); }), t = { issues: [], probas: [] };
        f.forEach(function (x) { t.issues = t.issues.concat(x.issues); t.probas = t.probas.concat(x.probas); });
        if (!mieux || t.issues.length < mieux.issues.length || t.issues.length === mieux.issues.length && t.probas.length < mieux.probas.length) mieux = t;
      });
      if (mieux) { issues = issues.concat(mieux.issues); probas = probas.concat(mieux.probas); }
      return { issues: issues, probas: probas };
    };
    const c = comparer(modele, attendu), fautes = c.issues.concat(c.probas).filter(Boolean);
    const double = (function repete(m, a) { // sauf si l'arbre attendu répète lui-même une issue
      const l = branches(m).map(function (b) { return lire(b.nom); }), but = branches(a).map(function (b) { return b.nom; }), rep = function (t) { return t.some(function (x, i) { return x !== undefined && t.indexOf(x) !== i; }); };
      return rep(l) && !rep(but) || branches(m).some(function (b, i) { return repete(b, branches(a)[i]); });
    })(modele, attendu);
    return { code: !c.issues.length && !c.probas.length ? 'juste' : double ? 'double' : c.issues.length ? 'faux' : 'probabilites', fautes: fautes };
  };

  /* ---------- Schéma d'opérateurs, programme de calcul ---------- */

  const INVERSE = { '+': '−', '−': '+', '×': '÷', '÷': '×' };
  // '× 3' -> '÷ 3' ; '?' si l'opération est à trouver
  MEP.operationInverse = function (op) {
    const t = String(op).replace(/^\s*-/, '−').trim();
    return /\{/.test(t) || !INVERSE[t[0]] ? '?' : INVERSE[t[0]] + t.slice(1);
  };
  const flecheOperateur = function (sens, debout) { // 'aller' ou 'retour'
    const s = MEP.svg('svg', { viewBox: debout ? '0 0 16 60' : '0 0 80 16', preserveAspectRatio: 'none', 'class': 'fleche-operateur', 'aria-hidden': 'true' }), aller = sens === 'aller';
    MEP.svg('path', { d: debout ? (aller ? 'M8 2V57M2 48L8 57L14 48' : 'M8 58V3M2 12L8 3L14 12') : aller ? 'M2 8H77M68 2L77 8L68 14' : 'M78 8H3M12 2L3 8L12 14' }, s);
    return s;
  };
  // etapes : nombre, opération, nombre, opération, nombre… ; options : retour (true : opérations inverses ; ou leur liste, dans l'ordre de etapes), debout (de haut en bas), titre
  MEP.schemaOperateurs = function (etapes, champ, options) {
    const h = MEP.html, o = options || {}, morceaux = [];
    if (etapes.length % 2 === 0) throw new Error('schemaOperateurs : nombre, opération, nombre…');
    const operation = function (t, sens) { return h('span', { 'class': 'operateur ' + sens }, MEP.contenuDonne(t, champ)); };
    etapes.forEach(function (e, i) {
      if (i % 2 === 0) { morceaux.push(h('span', { 'class': 'nombre-schema' }, MEP.contenuDonne(e, champ))); return; }
      const k = (i - 1) / 2, inverse = o.retour === true ? MEP.operationInverse(e) : (o.retour || [])[k];
      const l = [h('span', { 'class': 'aller-schema' }, [operation(e, 'aller'), flecheOperateur('aller', o.debout)])];
      if (o.retour) l.push(h('span', { 'class': 'retour-schema' }, [flecheOperateur('retour', o.debout), operation(inverse, 'retour')]));
      morceaux.push(h('span', { 'class': 'lien-schema' }, l));
    });
    return h('div', { 'class': 'schema-operateurs' + (o.debout ? ' debout' : ''), role: 'group', 'aria-label': o.titre || 'Schéma de calcul' }, (o.titre ? [h('p', { 'class': 'titre-schema' }, o.titre)] : []).concat(h('div', { 'class': 'chaine-schema' }, morceaux)));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
