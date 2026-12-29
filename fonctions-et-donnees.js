/*
 * fonctions-et-donnees.js — tableaux de signes et de variations, tableau à colonnes ajoutables
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples à copier : guide-composants/fonctions-et-donnees.md.
// Histogramme, bâtons, arbre et schéma d'opérateurs : fonctions-et-donnees-dessins.js, chargé avec ce fichier.
//   { type: 'fonctions-et-donnees:signes', colonnes: 3 | 'libre' }       -> { x0: '−2', s0: '+' … } (et nb, si 'libre')
//   { type: 'fonctions-et-donnees:variations', colonnes: 2 | 'libre' }   -> { x0: '−2', v0: 'monte', i0: '5' … }
//   { type: 'fonctions-et-donnees:colonnes', lignes, min, max }          -> { colonnes: '0|10|4 ; 10|20|7' }
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const TROU = '…', PAS = 54, CHIFFRES = '1234567890'.split('');
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('fonctions-et-donnees', { requiert: ['nombres', 'champs', 'surface', 'formules', 'fonctions-et-donnees-dessins'], styles: ['fonctions-et-donnees'] });
  const valeur = function (v, q) { return typeof v === 'function' ? v(q) : v; };

  /* ---------- Comparaisons (sans affichage) ---------- */

  // '−2,5', '3/4', '(−3)/4', '−(3/4)', '25 %' -> fraction exacte ; null si ce n'est pas un nombre bien écrit.
  const exact = MEP.nombreDonne = function (texte) {
    const t = String(texte).replace(/\s/g, '').replace(/−/g, '-');
    let i = 0;
    const terme = function (signe) { // un nombre, ou une parenthèse ; signe : un signe est permis devant
      const m = /^([+-]?)(\d+(?:,\d+)?|\()/.exec(t.slice(i));
      if (!m || m[1] && !signe) return null;
      i += m[0].length;
      let v = m[2] === '(' ? quotient() : MEP.quotient(MEP.nb(m[2]), 1);
      if (m[2] === '(' && t[i++] !== ')') v = null;
      return v && (m[1] === '-' ? v.fois(-1) : v);
    };
    const quotient = function () {
      const haut = terme(true);
      if (!haut || t[i] !== '/') return haut;
      i++;
      const bas = terme(true);
      return bas && !bas.egale(0) ? haut.divise(bas) : null;
    };
    const v = quotient();
    if (v && t[i] === '%' && i + 1 === t.length) return v.fois(MEP.quotient(1, 100));
    return v && i === t.length ? v : null;
  };
  const net = function (t) { return String(t).replace(/\s/g, '').replace(/-/g, '−').replace(/^\+/, ''); };
  const memeNombre = function (a, b, tolerance) { // textes ; tolerance : texte, ou rien (égalité exacte)
    const p = exact(a), q = exact(b);
    if (!p || !q) return net(a) === net(b);
    if (!tolerance) return p.egale(q);
    const e = p.moins(q), t = exact(String(tolerance).replace('.', ','));
    return e.compare(t) <= 0 && e.fois(-1).compare(t) <= 0;
  };

  // Tableau de signes ou de variations. attendu : l'objet de solution(q). options.tolerance : '0,1', ou { i0: '0,5' } par case.
  // -> { code, fautes } ; codes : juste vide incomplet ecriture colonnes signe sens abscisses images, et faux (des erreurs de plusieurs sortes).
  const SORTES = { s: 'signe', v: 'sens', x: 'abscisses', i: 'images' };
  MEP.comparerTableau = function (r, attendu, options) {
    const tol = (options || {}).tolerance, libre = 'nb' in attendu;
    const vues = Object.keys(r).filter(function (n) { return /^[svxi]\d+$/.test(n) && (!libre || Number(n.slice(1)) < Number(r.nb) + (/^[xi]/.test(n) ? 1 : 0)); });
    if (libre && !r.nb) return { code: 'vide', fautes: ['nb'] };
    // Une case attendue qui manque dans la réponse est une case vide.
    Object.keys(attendu).forEach(function (n) { if (!libre && /^[svxi]\d+$/.test(n) && vues.indexOf(n) < 0) vues.push(n); });
    const vides = vues.filter(function (n) { return !r[n]; });
    if (vides.length) return { code: vides.length === vues.length && !libre ? 'vide' : 'incomplet', fautes: vides };
    const illisibles = vues.filter(function (n) { return /^[xi]/.test(n) && !/^[+−-]?∞$/.test(r[n]) && (attendu[n] === undefined || attendu[n] === '' || exact(attendu[n])) && !exact(r[n]); });
    if (illisibles.length) return { code: 'ecriture', fautes: illisibles };
    if (libre && r.nb !== attendu.nb) return { code: 'colonnes', fautes: ['nb'] };
    const fautes = vues.filter(function (n) { return /^[sv]/.test(n) ? r[n] !== attendu[n] : !memeNombre(r[n], attendu[n], tol && typeof tol === 'object' ? tol[n] : tol); });
    const sortes = fautes.map(function (n) { return SORTES[n[0]]; }).filter(function (c, i, l) { return l.indexOf(c) === i; });
    return { code: !sortes.length ? 'juste' : sortes.length > 1 ? 'faux' : sortes[0], fautes: fautes };
  };
  // Tableau proposé à corriger : vrai si l'élève n'a rien changé.
  MEP.tableauIntact = function (r, initial) { return Object.keys(initial).every(function (n) { return r[n] === initial[n]; }); };

  // Colonnes ajoutées par l'élève. attendues : [['0', '10', '4'], …] ; options.bornes : combien de cases, en tête, sont des bornes (2) ; options.nom ; options.cles.
  // -> { code, ecart, fautes } ; codes : juste vide (pas de colonne) incomplet zeros manque trop (ecart : combien de colonnes) ordre bornes effectifs
  MEP.comparerColonnes = function (reponse, attendues, options) {
    const o = options || {}, nb = o.bornes === undefined ? 2 : o.bornes, nom = o.nom || 'colonnes', cles = o.cles || ['a', 'b', 'n'];
    const l = reponse ? reponse.split(' ; ').map(function (c) { return c.split('|'); }) : [], rendre = function (code, test) {
      const fautes = [];
      if (test) l.forEach(function (c, i) { c.forEach(function (t, j) { if (test(t, i, j)) fautes.push(nom + '_' + (i + 1) + '_' + cles[j]); }); });
      return { code: code, ecart: Math.abs(l.length - attendues.length), fautes: fautes };
    };
    const trou = function (t) { return !t || t === TROU; }, superflu = function (t) { return /^−?0\d/.test(t) || /,\d*0$/.test(t); };
    if (!l.length) return rendre('vide');
    if (l.some(function (c) { return c.some(trou); })) return rendre('incomplet', trou);
    if (l.some(function (c) { return c.some(superflu); })) return rendre('zeros', superflu);
    if (l.length !== attendues.length) return rendre(l.length < attendues.length ? 'manque' : 'trop');
    const faux = function (t, i, j) { return !memeNombre(t, attendues[i][j]); };
    const f = rendre('faux', faux), cle = function (c) { return c.map(net).join('|'); };
    if (!f.fautes.length) return rendre('juste');
    if (l.map(cle).sort().join(';') === attendues.map(cle).sort().join(';')) f.code = 'ordre';
    else f.code = l.some(function (c, i) { return c.some(function (t, j) { return j < nb && faux(t, i, j); }); }) ? 'bornes' : 'effectifs';
    return f;
  };

  /* ---------- Contenu d'une case, commun aux dessins du paquet ---------- */

  // Texte ('−2', '3/4', '{champ}', '{n}/{d}'), nœud, ou rien.
  MEP.contenuDonne = function (t, champ) {
    if (t === null || t === undefined || t === '') return [];
    if (typeof t !== 'string' && typeof t !== 'number') return [].concat(t);
    // Une unité après un nombre (« 15 cm ») n'est pas un produit de lettres : entre guillemets dans une formule.
    const brut = String(t).replace(/(^|[^\wà-ÿ])-(?=[\d{a-z(])/g, '$1−'), unite = /(\d|\}) ((?:[mcdhk]?m[²³]?|dam|[mcdk]?g|[mcdh]?[lL]|h|min|s|t|°C)(?![\wà-ÿ²³/]))/g;
    const nu = brut.replace(unite, '$1').replace(/\{[\w:]+\}/g, '');
    // « Montant (en €) », « km/h », « départ », « 1er » : des mots, pas une formule.
    const mots = (nu.match(/[a-zà-öø-ÿœ]{3,}/gi) || []).some(function (m) { return !/^a?(cos|sin|tan)$|^(vec|ang)$/.test(m); }) || /[€%°]|\b[ck]?m\/[hs]\b|(^|[^\wà-ÿ])(au|de|du|en|un|et|ou|la|le|1er)(?![\wà-ÿ])/.test(nu);
    if (!mots && /[/√^²³]|[a-z]/.test(nu)) return [MEP.formule(brut.replace(unite, '$1" $2"'), champ)];
    return MEP.remplir(brut, champ);
  };

  /* ---------- Dessin des tableaux ---------- */

  const MOTS = { monte: 'monte', descend: 'descend', constante: 'reste constante', '+': 'plus', '−': 'moins' };
  // Hauteur de chaque image, d'après les flèches : 0 en bas. Une flèche pas encore choisie ne change pas de hauteur.
  const rangs = MEP.rangsVariations = function (sens) {
    const l = [0];
    sens.forEach(function (s) { l.push(l[l.length - 1] + (s === 'monte' ? 1 : s === 'descend' ? -1 : 0)); });
    const bas = Math.min.apply(null, l);
    return l.map(function (r) { return r - bas; });
  };
  const flecheSvg = function (sens, y0, y1, haut) {
    const s = MEP.svg('svg', { viewBox: '0 0 64 ' + haut, width: 64, height: haut, preserveAspectRatio: 'none', 'class': 'fleche-variation' + (sens ? '' : ' a-choisir'), 'aria-hidden': 'true' });
    const a = Math.atan2(y1 - y0, 52), bout = function (d) { return (58 - 13 * Math.cos(a + d)).toFixed(1) + ' ' + (y1 - 13 * Math.sin(a + d)).toFixed(1); };
    MEP.svg('path', { d: 'M6 ' + y0 + 'L58 ' + y1 + (sens ? 'M' + bout(.5) + 'L58 ' + y1 + 'L' + bout(-.5) : '') }, s);
    if (!sens) MEP.svg('text', { x: 32, y: y0 - 10 }, s, '?');
    return s;
  };
  // t : { variable, x: [contenus], lignes: [{ nom, bornes: [contenus], signes: [contenus] } ou { nom, images: [contenus], fleches: [nœuds], sens: () => [...] }] }
  function dessiner(t) {
    const h = MEP.html, n = t.x.length - 1, reprises = [];
    const nom = function (texte) { return h('th', { scope: 'row' }, typeof texte === 'string' ? h('span', { 'class': 'nom-fonction' }, texte) : texte); };
    const ligne = function (premiere, bornes, milieux, classe) { // une case par borne, une par intervalle
      const l = [premiere];
      for (let i = 0; i <= n; i++) {
        const b = bornes[i], double = b && b.length === 1 && b[0] === '||';
        l.push(h('td', { 'class': 'borne' + (double ? ' interdite' : b && b.length && i && i < n ? ' interieure-t' : '') }, double ? h('span', { 'class': 'lu' }, 'valeur interdite') : b || []));
        if (i < n) l.push(h('td', { 'class': 'intervalle' }, milieux ? milieux[i] : []));
      }
      return h('tr', { 'class': classe }, l);
    };
    const rangees = [ligne(nom(t.variable || 'x'), t.x, null, 'ligne-x')];
    t.lignes.forEach(function (l) {
      if (!l.images) { rangees.push(ligne(nom(l.nom), l.bornes, l.signes, 'ligne-signes')); return; }
      const espaces = l.images.map(function () { return h('div', {}); });
      rangees.push(ligne(nom(l.nom), l.images.map(function (c, i) { return c.length === 1 && c[0] === '||' ? c : [espaces[i], h('div', { 'class': 'image' }, c)]; }), l.fleches, 'ligne-variations'));
      reprises.push(function () { // les images montent et descendent avec les flèches
        const sens = l.sens(), r = rangs(sens), haut = Math.max.apply(null, r), niveaux = Math.max(1, haut), depart = haut ? 0 : PAS / 2;
        const y = function (i) { return depart + (haut - r[i]) * PAS; };
        espaces.forEach(function (e, i) { e.setAttribute('style', 'height:' + y(i) + 'px'); });
        l.fleches.forEach(function (f, i) {
          MEP.vider(f);
          f.append(flecheSvg(sens[i], y(i) + PAS / 2, y(i + 1) + PAS / 2, (niveaux + 1) * PAS));
          const e = 'Flèche ' + (i + 1) + ' : ' + (MOTS[sens[i]] || 'à choisir');
          f.setAttribute('aria-label', e);
          if (!f.fixe) f.setAttribute('title', e);
        });
      });
    });
    const noeud = h('div', { 'class': 'tableau-fonction' + (n > 3 ? ' tableau-serre' : '') }, h('table', {}, rangees)), ajuster = function () { reprises.forEach(function (f) { f(); }); };
    ajuster();
    return { noeud: noeud, ajuster: ajuster };
  }
  const bornesDe = function (l, n) { // ['0', '0'] : bornes intérieures ; ou toutes, extrémités comprises
    const b = l || [];
    return b.length === n + 1 ? b : [''].concat(b, '');
  };
  const controler = function (ok, texte) { if (!ok) throw new Error(texte); };

  MEP.tableauSignes = function (t, champ) {
    const n = t.x.length - 1, c = function (v) { return v === '||' ? [v] : MEP.contenuDonne(v, champ); };
    return dessiner({ variable: t.variable, x: t.x.map(c), lignes: t.lignes.map(function (l) {
      controler(l.signes.length === n && (!l.bornes || l.bornes.length === n - 1 || l.bornes.length === n + 1), 'tableauSignes : ' + n + ' signes et ' + (n - 1) + ' bornes intérieures attendus');
      return { nom: l.nom, bornes: bornesDe(l.bornes || t.x.slice(1, -1).map(function () { return '0'; }), n).map(c), signes: l.signes.map(c) };
    }) }).noeud;
  };
  MEP.tableauVariations = function (t, champ) {
    const n = t.x.length - 1, c = function (v) { return v === '||' ? [v] : MEP.contenuDonne(v, champ); };
    controler(t.sens.length === n && (!t.images || t.images.length === n + 1), 'tableauVariations : ' + n + ' flèches et ' + (n + 1) + ' images attendues');
    t.sens.forEach(function (s) { controler(s === '' || /^(monte|descend|constante)$/.test(s), 'tableauVariations : sens inconnu, ' + s); });
    const l = { nom: t.nom || 'f(x)', images: (t.images || t.x.map(function () { return ''; })).map(c), sens: function () { return t.sens; },
      fleches: t.sens.map(function () { const f = MEP.html('div', { 'class': 'fleche-fixe', role: 'img' }); f.fixe = true; return f; }) };
    return dessiner({ variable: t.variable, x: t.x.map(c), lignes: [l] }).noeud;
  };

  /* ---------- Tableaux à remplir ---------- */

  // Bouton qui passe d'un état au suivant ; touches du clavier : + et −, ou flèches haut, bas et droite.
  function reglage(nom, etats, touches, etiquette, depart, changer) {
    const h = MEP.html, signe = etats[0] === '+';
    const r = { nom: nom, valeur: depart || '', bloque: false };
    r.bouton = h('button', { type: 'button', 'class': 'touche ' + (signe ? 'signe-a-choisir' : 'fleche-a-choisir'), 'data-champ': nom, clic: function () { r.poser(etats[(etats.indexOf(r.valeur) + 1) % etats.length]); } });
    r.noeud = h('span', { 'class': 'enveloppe' }, r.bouton);
    r.montrer = function () {
      r.bouton.setAttribute('data-valeur', r.valeur);
      if (!signe) return; // la flèche est dessinée par le tableau
      MEP.vider(r.bouton);
      r.bouton.append(r.valeur || '?');
      r.bouton.setAttribute('aria-label', etiquette + ' : ' + (MOTS[r.valeur] || 'à choisir'));
    };
    r.poser = function (v) { if (r.bloque) return; r.valeur = v; r.bouton.classList.remove('faute'); r.montrer(); changer(); };
    r.clavier = function (e) {
      const i = touches.indexOf(e.key);
      if (e.key === ' ') r.bouton.click(); else if (i >= 0 && etats[i]) r.poser(etats[i]); else return false;
      return true;
    };
    r.corriger = function (bonne) {
      const avant = r.valeur;
      r.valeur = bonne;
      r.montrer();
      r.bouton.classList.remove('faute');
      r.bouton.classList.add(avant === bonne ? 'bon' : 'corrige');
      if (avant && avant !== bonne) r.noeud.append(h('s', { 'class': 'ancienne', title: 'Ta réponse' }, MOTS[avant] || avant));
    };
    r.montrer();
    return r;
  }

  function tableauARemplir(genre) {
    const signes = genre === 'signes', M = signes ? 's' : 'v';
    return function (options, q, changer) {
      const h = MEP.html, nom = options.nom || genre, demande = valeur(options.colonnes, q), libre = demande === 'libre';
      const max = libre ? options.max || (signes ? 4 : 3) : Number(demande), initial = valeur(options.initial, q) || {};
      const donnes = { x: valeur(options.x, q) || [], i: valeur(options.images, q) || [] };
      donnes[M] = valeur(signes ? options.signes : options.sens, q) || [];
      const donne = function (k, i) { const v = donnes[k][i]; return v !== undefined && v !== null; };
      const etats = signes ? ['+', '−'] : options.constante === false ? ['monte', 'descend'] : ['monte', 'descend', 'constante'];
      const touches = signes ? ['+', '-'] : ['ArrowUp', 'ArrowDown', 'ArrowRight'];
      const champs = {}, reglages = {}, h2 = signes ? ['x'] : ['x', 'i'];
      let n = libre ? 0 : max, pret = false, trace = null, bloque = false;

      h2.forEach(function (k) {
        for (let i = 0; i <= max; i++) if (!donne(k, i)) champs[k + i] = { classe: 'case-fonction', max: options.taille || 6, initial: initial[k + i], etiquette: (k === 'x' ? 'Ligne ' + (options.variable || 'x') + ', valeur ' : 'Image ') + (i + 1) };
      });
      const noms = Object.keys(champs), zones = { consigne: h('div', {}), reponse: h('div', {}) };
      const signaler = function () { if (pret) changer(); };
      signaler.prendre = function () { if (pret && changer.prendre) changer.prendre(composant); };
      const dedans = noms.length ? MEP.creerSaisie({ type: 'champs', touches: options.touches || CHIFFRES.concat(',', '−'), champs: champs }, q, signaler) : null;
      const cases = {};
      noms.forEach(function (c) { cases[c] = dedans.champ(c); });
      for (let i = 0; i < max; i++) if (!donne(M, i)) {
        const r = reglages[M + i] = reglage(M + i, etats, touches, 'Signe ' + (i + 1), initial[M + i], function () { if (trace) trace.ajuster(); signaler(); });
        cases[M + i] = r.noeud;
      }
      const place = h('div', {}), reserve = h('div', { hidden: '' });
      const noeud = h('div', { 'class': 'tableau-a-remplir', 'data-manipuler': options.type });
      const contenu = function (k, i) { return donne(k, i) ? donnes[k][i] === '||' ? ['||'] : MEP.contenuDonne(donnes[k][i]) : [cases[k + i]]; };
      const dessinerTout = function () { // les cases gardent leur contenu quand le nombre de colonnes change
        const suite = function (f, m) { const l = []; for (let i = 0; i < m; i++) l.push(f(i)); return l; };
        Object.keys(cases).forEach(function (c) { reserve.append(cases[c]); });
        MEP.vider(place);
        trace = null;
        if (!n) return;
        const l = { nom: options.fonction || 'f(x)' };
        if (signes) {
          const b = valeur(options.bornes, q);
          l.bornes = bornesDe(b || suite(function () { return '0'; }, n - 1), n).map(function (v) { return v === '||' ? [v] : MEP.contenuDonne(v); });
          l.signes = suite(function (i) { return contenu('s', i); }, n);
        } else {
          l.images = suite(function (i) { return contenu('i', i); }, n + 1);
          l.sens = function () { return suite(function (i) { return donne('v', i) ? donnes.v[i] : reglages['v' + i].valeur; }, n); };
          l.fleches = suite(function (i) { // le dessin va dans le bouton, ou dans une case fixe
            if (!donne('v', i)) return reglages['v' + i].bouton;
            const f = h('div', { 'class': 'fleche-fixe', role: 'img' });
            f.fixe = true;
            return f;
          }, n);
        }
        trace = dessiner({ variable: options.variable, x: suite(function (i) { return contenu('x', i); }, n + 1), lignes: [l] });
        if (!signes) for (let i = 0; i < n; i++) if (reglages['v' + i]) { const r = reglages['v' + i], td = r.bouton.parentNode; r.noeud.append(r.bouton); td.append(r.noeud); }
        place.append(trace.noeud);
      };
      const visible = function (c) { return Number(c.slice(1)) < n + (/^[xi]/.test(c) ? 1 : 0); };

      let choix = null;
      const boutons = [];
      if (libre) {
        const question = options.question || (signes ? 'Nombre de signes :' : 'Nombre de flèches :');
        for (let i = 1; i <= max; i++) boutons.push(h('button', { type: 'button', 'class': 'touche', 'aria-pressed': 'false', clic: function () { if (!bloque) regler(i); } }, String(i)));
        choix = h('div', { 'class': 'nombre-colonnes', 'data-champ': 'nb', 'data-valeur': '', role: 'group', 'aria-label': question }, [h('span', {}, question)].concat(boutons));
        noeud.append(choix);
      }
      const montrerNombre = function () { if (choix) { choix.setAttribute('data-valeur', n ? String(n) : ''); boutons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i + 1 === n)); }); } };
      function regler(m, correction) {
        n = m;
        if (choix) choix.classList.remove('faute');
        montrerNombre();
        dessinerTout();
        if (!correction) Object.keys(reglages).forEach(function (c) { if (!visible(c) && reglages[c].valeur) { reglages[c].valeur = ''; reglages[c].montrer(); } });
        if (dedans && libre) dedans.montrer(noms, noms.filter(visible), correction);
        if (pret && !correction) changer();
      }
      noeud.append(place, reserve);
      if (dedans) dedans.installer(zones);
      regler(n);
      pret = true;

      const e = {};
      e[nom] = noeud;
      const composant = {
        elements: e, ou: 'consigne', bloc: dedans ? zones.reponse : null,
        lire: function () {
          const r = {}, lu = dedans ? dedans.lire() : {};
          if (libre) r.nb = n ? String(n) : '';
          noms.forEach(function (c) { r[c] = visible(c) ? lu[c] : ''; });
          Object.keys(reglages).forEach(function (c) { r[c] = visible(c) ? reglages[c].valeur : ''; });
          return r;
        },
        clavier: function (ev) {
          const c = ev.target && ev.target.getAttribute && ev.target.getAttribute('data-champ');
          if (!bloque && reglages[c] && reglages[c].bouton === ev.target && reglages[c].clavier(ev)) return true;
          if (ev.key === ' ' && boutons.indexOf(ev.target) >= 0) { ev.target.click(); return true; }
          return dedans ? dedans.clavier(ev) : false;
        },
        marquer: function (fautes) {
          fautes.forEach(function (c) { if (reglages[c]) reglages[c].bouton.classList.add('faute'); });
          if (choix && fautes.indexOf('nb') >= 0) choix.classList.add('faute');
          if (dedans) dedans.marquer(fautes);
        },
        corriger: function (bonnes) {
          const avant = n;
          if (libre) {
            regler(Number(bonnes.nb), true);
            choix.classList.add(String(avant) === bonnes.nb ? 'bon' : 'corrige');
            if (avant && String(avant) !== bonnes.nb) choix.append(h('s', { 'class': 'ancienne', title: 'Ta réponse' }, String(avant)));
          }
          Object.keys(reglages).forEach(function (c) { if (c in bonnes) reglages[c].corriger(bonnes[c]); });
          if (dedans) dedans.corriger(bonnes);
          if (trace) trace.ajuster();
        },
        remplir: function (v) {
          if (libre && 'nb' in v) regler(Number(v.nb) || 0, true);
          Object.keys(reglages).forEach(function (c) { if (c in v) { reglages[c].valeur = v[c]; reglages[c].montrer(); } });
          if (dedans) dedans.remplir(v);
          if (trace) trace.ajuster();
        },
        bloquer: function () {
          bloque = true;
          Object.keys(reglages).forEach(function (c) { reglages[c].bloque = true; reglages[c].bouton.setAttribute('tabindex', '-1'); });
          boutons.forEach(function (b) { b.disabled = true; });
          noeud.classList.add('bloque');
          if (dedans) dedans.bloquer();
        }
      };
      if (dedans) { composant.lacher = dedans.lacher; composant.activer = dedans.activer; }
      return composant;
    };
  }
  MEP.saisies['fonctions-et-donnees:signes'] = tableauARemplir('signes');
  MEP.saisies['fonctions-et-donnees:variations'] = tableauARemplir('variations');

  /* ---------- Tableau dont l'élève ajoute les colonnes ---------- */

  // lignes : [['Montant x (en €)', '{a} ≤ x < {b}'], ['Effectif', '{n}']] ; une réponse range les cases dans l'ordre de lecture : 'a|b|n'.
  const clesDe = MEP.clesColonnes = function (lignes) {
    return lignes.reduce(function (l, x) { return l.concat((x[1].match(/\{\w+\}/g) || []).map(function (c) { return c.slice(1, -1); })); }, []);
  };
  MEP.saisies['fonctions-et-donnees:colonnes'] = function (options, q, changer) {
    const h = MEP.html, nom = options.nom || 'colonnes', min = options.min || 0, max = valeur(options.max, q) || 5, lignes = valeur(options.lignes, q), cles = clesDe(lignes);
    const cle = function (i, k) { return nom + '_' + (i + 1) + '_' + k; }, champs = {};
    let n = min, pret = false, bloque = false;
    for (let i = 0; i < max; i++) cles.forEach(function (k, j) { champs[cle(i, k)] = { classe: 'case-colonne', max: options.taille || 3, etiquette: 'Colonne ' + (i + 1) + ', case ' + (j + 1) }; });
    const tous = Object.keys(champs), zones = { consigne: h('div', {}), reponse: h('div', {}) }, colonnes = [];
    const lireValeur = function () {
      const lu = dedans.lire(), l = [];
      for (let i = 0; i < n; i++) l.push(cles.map(function (k) { return lu[cle(i, k)] || TROU; }).join('|'));
      return l.join(' ; ');
    };
    const signaler = function () { if (pret) { noeud.setAttribute('data-valeur', lireValeur()); changer(); } };
    signaler.prendre = function () { if (pret && changer.prendre) changer.prendre(composant); };
    const dedans = MEP.creerSaisie({ type: 'champs', touches: options.touches || CHIFFRES, champs: champs }, q, signaler);
    const rangees = lignes.map(function (l) { return h('tr', {}, h('th', { scope: 'row' }, MEP.contenuDonne(l[0]))); });
    for (let i = 0; i < max; i++) colonnes.push(lignes.map(function (l, j) {
      const td = h('td', {}, h('div', { 'class': 'case-classe' }, MEP.remplir(l[1], function (k) { return dedans.champ(cle(i, k)); }).map(function (t) { return typeof t === 'string' ? h('span', {}, t.trim()) : t; })));
      rangees[j].append(td);
      return td;
    }));
    const bouton = function (texte, classe, d) { return h('button', { type: 'button', 'class': 'touche ' + classe, clic: function () { if (bloque) return; montrer(Math.max(min, Math.min(max, n + d))); if (d > 0) dedans.activer(); signaler(); } }, texte); };
    const plus = bouton('Ajouter une colonne', 'ajouter', 1), moins = bouton('Supprimer la dernière colonne', 'enlever', -1);
    const commandes = h('div', { 'class': 'commandes' }, [plus, moins]);
    const noeud = h('div', { 'class': 'tableau-colonnes', 'data-champ': nom, 'data-manipuler': options.type, 'data-valeur': '', role: 'group', 'aria-label': 'Tableau à construire' },
      [commandes, h('div', { 'class': 'tableau-fonction' }, h('table', {}, rangees))]);
    const montrer = function (m, correction) {
      n = m;
      colonnes.forEach(function (c, i) { c.forEach(function (td) { td.hidden = i >= n; }); });
      dedans.montrer(tous, tous.slice(0, n * cles.length), correction);
      plus.disabled = n >= max;
      moins.disabled = n <= min;
      noeud.classList.remove('faute');
    };
    dedans.installer(zones);
    montrer(n);
    noeud.setAttribute('data-valeur', lireValeur());
    pret = true;
    const e = {};
    e[nom] = noeud;
    const composant = {
      elements: e, ou: 'consigne', bloc: zones.reponse,
      lire: function () { const r = {}; r[nom] = lireValeur(); return r; },
      clavier: function (ev) { if (ev.key === ' ' && (ev.target === plus || ev.target === moins)) { ev.target.click(); return true; } return n ? dedans.clavier(ev) : false; },
      marquer: function (fautes) { if (fautes.indexOf(nom) >= 0) noeud.classList.add('faute'); dedans.marquer(fautes); },
      corriger: function (bonnes) {
        const l = bonnes[nom].split(' ; ').map(function (c) { return c.split('|'); }), v = {}, avant = n;
        tous.forEach(function (c) { v[c] = ''; });
        l.forEach(function (c, i) { c.forEach(function (t, j) { v[cle(i, cles[j])] = t; }); });
        montrer(l.length, true);
        dedans.corriger(v);
        if (avant !== n) noeud.append(h('p', { 'class': 'mode' }, 'Ton tableau avait ' + (avant || 'zéro') + ' colonne' + (avant > 1 ? 's' : '') + '.'));
        noeud.setAttribute('data-valeur', bonnes[nom]);
      },
      bloquer: function () { bloque = true; commandes.hidden = true; dedans.bloquer(); },
      lacher: dedans.lacher, activer: function () { return n ? dedans.activer() : false; }
    };
    return composant;
  };

  ['signes', 'variations', 'colonnes'].forEach(function (g) { MEP.saisies['fonctions-et-donnees:' + g].gestes = true; });

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
