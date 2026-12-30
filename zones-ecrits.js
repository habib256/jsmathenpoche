/*
 * zones-ecrits.js — toucher dans une expression, barrer des facteurs, barrer dans une liste, désigner dans un tableau
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chargé par zones.js. Documentation : guide-composants/zones.md.
//   { type: 'zones:expression', texte: '3x+2(x−1)', toucher: 'termes' | 'facteurs' | 'signes' | 'nombres', nombre }   -> { zones: '0 2' }, rangs de gauche à droite
//   { type: 'zones:barrer', produit: '(4×15)/(9×8)', restes, note: false }                                          -> { zones: 'n0 d1' }
//   { type: 'zones:liste', valeurs, colonnes, classe }     jamais noté          { type: 'zones:tableau', lignes, toucher: 'colonnes' | 'lignes' | 'cases' }   -> { zones: 'c2' }
//   MEP.elementsExpression(texte, toucher)   MEP.facteursABarrer(produit)   MEP.analyserBarres(r, produit)   MEP.produitBarre(produit, paires, { restes })
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};

  /* ---------- Découper une expression ---------- */

  const estSigne = function (j) { return j && j.t === 'op' && j.v !== '/'; };
  // Un signe est une opération s'il suit un nombre, une lettre, une parenthèse fermée ou un exposant écrit ; sinon c'est le signe d'un nombre.
  const operation = function (l, i) { const a = l[i - 1]; return estSigne(l[i]) && !!a && (/^(nombre|lettre|nom|ferme|texte)$/.test(a.t) || a.t === 'expo' && !!a.v); };
  const jetonsDe = function (texte) {
    const lu = MEP.lireFormule(texte);
    if (lu.code) throw new Error('Expression mal écrite : ' + texte + ' (' + lu.code + ')');
    let p = 0;
    return MEP.jetonsFormule(texte).map(function (j) {
      if (j.t === 'ferme') p--;
      const k = Object.assign({ prof: p }, j);
      if (j.t === 'ouvre') p++;
      return k;
    });
  };
  // Rang du jeton qui suit le facteur commencé en i : fraction, puissance, racine et parenthèse d'un seul tenant.
  const apresFacteur = function (l, i) {
    const atome = function (k) {
      if (l[k].t === 'racine' || l[k].t === 'fonction') return atome(k + 1);
      if (l[k].t !== 'ouvre') return k + 1;
      const p = l[k].prof;
      do k++; while (l[k].prof !== p || l[k].t !== 'ferme');
      return k + 1;
    };
    const signe = function (k) { return l[k] && l[k].t === 'op' && l[k].v === '−' ? k + 1 : k; };
    const puissance = function (k) {
      k = atome(k);
      while (l[k] && l[k].t === 'expo') k = l[k].v ? k + 1 : atome(signe(k + 1));
      return k;
    };
    i = puissance(i);
    while (l[i] && l[i].t === 'op' && l[i].v === '/') i = puissance(signe(i + 1));
    return i;
  };
  // [{ id: '0', texte, a, z }] : a et z, premier et dernier caractère (exclu).
  MEP.elementsExpression = function (texte, toucher) {
    const l = jetonsDe(texte), r = [], fin = function (i) { return l[i - 1].i + l[i - 1].n; };
    const noter = function (a, z) { r.push({ id: String(r.length), texte: texte.slice(a, z).trim(), a: a, z: z }); };
    if (toucher === 'nombres') l.forEach(function (j) { if (j.t === 'nombre') noter(j.i, j.i + j.n); });
    else if (toucher === 'signes') l.forEach(function (j, i) { if (operation(l, i)) noter(j.i, j.i + j.n); });
    else if (toucher === 'termes' || toucher === 'facteurs') {
      const bornes = [0]; // chaque terme commence à son signe ; un signe = sépare
      l.forEach(function (j, i) { if (!j.prof && (operation(l, i) && /[+−]/.test(j.v) || j.t === 'rel')) bornes.push(i); });
      bornes.forEach(function (a, k) {
        const z = k + 1 < bornes.length ? bornes[k + 1] : l.length;
        if (l[a].t === 'rel') a++;
        if (a >= z) return;
        if (toucher === 'termes') { noter(l[a].i, fin(z)); return; }
        while (a < z) {
          if (estSigne(l[a])) { a++; continue; }
          const suite = apresFacteur(l, a);
          noter(l[a].i, fin(suite));
          a = suite;
        }
      });
    } else throw new Error('zones:expression, toucher : ' + toucher);
    return r;
  };

  // Nombres et lettres d'un produit de fractions : n0 n1… au numérateur, d0 d1… au dénominateur, de gauche à droite sur tout le produit.
  MEP.facteursABarrer = function (produit) {
    const jetons = jetonsDe(produit).filter(function (j) { return j.t === 'nombre' || j.t === 'lettre'; }), r = [], rangs = { n: 0, d: 0 };
    const visiter = function (n, niveau) {
      if (n.t === 'nombre' || n.t === 'lettre') { const j = jetons[r.length]; r.push({ id: niveau + rangs[niveau]++, texte: j.v, niveau: niveau, a: j.i, z: j.i + j.n }); }
      else if (n.t === 'fraction') { visiter(n.num, niveau); visiter(n.den, niveau === 'n' ? 'd' : 'n'); }
      else if (n.t === 'produit') n.l.forEach(function (e) { if (e.s === '÷') throw new Error('zones:barrer : pas de division dans ' + produit); visiter(e.n, niveau); });
      else if (n.t === 'paren' || n.t === 'oppose') visiter(n.n, niveau);
      else throw new Error('zones:barrer : produit de fractions attendu, sans somme ni puissance : ' + produit);
    };
    visiter(MEP.lireFormule(produit).arbre, 'n');
    return r;
  };
  const pgcd = function (a, b) { while (b) { const c = a % b; a = b; b = c; } return a; };
  // Avant de juger une simplification. code : '' (un nombre en haut, un en bas), vide, un_seul, trop, meme_niveau.
  // haut, bas : les deux facteurs ; commun : leur plus grand diviseur commun (entiers), 1 si rien ne se simplifie.
  MEP.analyserBarres = function (r, produit) {
    const pris = String((r && typeof r === 'object' ? r.zones : r) || '').split(' ').filter(function (m) { return m; }), tous = MEP.facteursABarrer(produit);
    const l = tous.filter(function (f) { return pris.indexOf(f.id) >= 0; }), haut = l.filter(function (f) { return f.niveau === 'n'; })[0], bas = l.filter(function (f) { return f.niveau === 'd'; })[0];
    const code = !l.length ? 'vide' : l.length === 1 ? 'un_seul' : l.length > 2 ? 'trop' : haut && bas ? '' : 'meme_niveau';
    const entier = function (f) { return /^\d+$/.test(f.texte); };
    return { code: code, choisis: l, haut: haut || null, bas: bas || null,
      commun: code ? 1 : entier(haut) && entier(bas) ? pgcd(Number(haut.texte), Number(bas.texte)) : haut.texte === bas.texte ? haut.texte : 1 };
  };

  /* ---------- Boutons dans une formule ---------- */

  // Écrit la formule en remplaçant chaque élément par le nœud que rend faire(élément). La ligne peut se couper devant un signe du premier niveau.
  const ecrire = function (texte, elements, faire) {
    const ligne = MEP.html('span', { 'class': 'zone-formule' }), l = jetonsDe(texte), coupes = [];
    const serrer = function () { // une grande parenthèse entoure la fraction, pas la place gardée pour les restes
      [].forEach.call(ligne.querySelectorAll('.entre'), function (e) {
        if (e.querySelector('.au-dessus')) e.classList.add('sans-haut');
        if (e.querySelector('.au-dessous')) e.classList.add('sans-bas');
      });
    };
    l.forEach(function (j, i) { if (!j.prof && (operation(l, i) || j.t === 'rel')) coupes.push(j.i, j.i + j.n); });
    elements.forEach(function (e) { coupes.push(e.a, e.z); });
    // Bornes utiles : celles qui ne tombent ni dans un élément, ni dans une parenthèse, une fraction, un exposant ou une racine.
    const libre = function (x) {
      if (elements.some(function (e) { return x > e.a && x < e.z; })) return false;
      let k = 0;
      while (k < l.length) {
        if (l[k].i >= x) return true;
        const f = l[k].t === 'op' && l[k].v !== '/' || l[k].t === 'rel' ? k + 1 : apresFacteur(l, k), z = l[f - 1].i + l[f - 1].n;
        if (x < z) return false;
        k = f;
      }
      return true;
    };
    const bornes = coupes.concat(0, texte.length).filter(libre).sort(function (a, b) { return a - b; }).filter(function (x, i, t) { return !i || x !== t[i - 1]; });
    for (let i = 1; i < bornes.length; i++) {
      const a = bornes[i - 1], z = bornes[i], dans = elements.filter(function (e) { return e.a >= a && e.z <= z; });
      if (dans.length === 1 && dans[0].a === a && dans[0].z === z) { ligne.append(faire(dans[0])); continue; }
      let t = '', fait = a;
      dans.forEach(function (e) { t += texte.slice(fait, e.a) + '{z' + e.id + '}'; fait = e.z; });
      t += texte.slice(fait, z);
      if (t.trim()) ligne.append(MEP.formule(t, function (nom) { return faire(dans.filter(function (e) { return 'z' + e.id === nom; })[0]); }));
    }
    serrer();
    return ligne;
  };

  // Boutons à choisir ou à barrer. elements : [{ id, dit }] ; o : { barrer, unique, nom, type }
  const creerMots = function (noeud, elements, o, changer) {
    const h = MEP.html, etats = {}, boutons = {};
    let bloque = false;
    const valeur = function () { return elements.filter(function (e) { return etats[e.id]; }).map(function (e) { return e.id; }).join(' '); };
    const montrer = function () {
      elements.forEach(function (e) {
        const b = boutons[e.id];
        if (!b) return;
        b.setAttribute('aria-pressed', etats[e.id] ? 'true' : 'false');
        b.classList[etats[e.id] ? 'add' : 'remove'](o.barrer ? 'barre-ici' : 'choisi');
      });
      noeud.setAttribute('data-valeur', valeur());
      if (o.suivre) o.suivre(etats);
    };
    noeud.classList.add('zones-ecrits');
    noeud.setAttribute('data-champ', o.nom);
    noeud.setAttribute('data-manipuler', o.type);
    noeud.setAttribute('role', 'group');
    noeud.addEventListener('keydown', function (e) { // les flèches passent d'un élément à l'autre ; Espace garde son effet de bouton
      const l = elements.map(function (x) { return boutons[x.id]; }), i = l.indexOf(document.activeElement);
      if (i < 0 || bloque) return;
      if (e.key === ' ') e.stopPropagation();
      if (!/^Arrow/.test(e.key)) return;
      l[(i + (/Left|Up/.test(e.key) ? l.length - 1 : 1)) % l.length].focus();
      e.preventDefault(); e.stopPropagation();
    });
    noeud.addEventListener('keyup', function (e) { if (e.key === ' ') e.stopPropagation(); });
    const m = {
      bouton: function (e, contenu) {
        const b = boutons[e.id] = h('button', { type: 'button', 'class': 'touche zone-mot', 'data-zone': e.id, 'aria-pressed': 'false', clic: function () {
          if (bloque) return;
          if (o.unique && !etats[e.id]) elements.forEach(function (x) { etats[x.id] = false; });
          etats[e.id] = !etats[e.id];
          montrer();
          changer();
        } }, contenu);
        b.setAttribute('aria-label', e.dit);
        return b;
      },
      montrer: montrer, valeur: valeur, etats: etats,
      vider: function () { elements.forEach(function (e) { etats[e.id] = false; }); montrer(); },
      composant: function (elementsRendus) {
        return {
          elements: elementsRendus, ou: 'consigne',
          lire: function () { const r = {}; if (o.note !== false) r[o.nom] = valeur(); return r; },
          clavier: function (e) {
            if (bloque || !/^Arrow/.test(e.key) || noeud.contains(document.activeElement) || document.querySelector('.champ.actif')) return false;
            boutons[elements[0].id].focus();
            return true;
          },
          marquer: function (fautes) { if (fautes.indexOf(o.nom) >= 0) elements.forEach(function (e) { if (etats[e.id]) boutons[e.id].classList.add('faute'); }); },
          remplir: function (v) { if (!(o.nom in v)) return; const l = v[o.nom].split(' '); elements.forEach(function (e) { etats[e.id] = l.indexOf(e.id) >= 0; }); montrer(); },
          corriger: function (bonnes) {
            if (!(o.nom in bonnes)) return;
            const l = bonnes[o.nom].split(' ');
            elements.forEach(function (e) {
              const b = boutons[e.id], bon = l.indexOf(e.id) >= 0;
              b.classList.remove('faute');
              if (bon) b.classList.add(etats[e.id] ? 'bon' : 'corrige'); else if (etats[e.id]) b.classList.add('refuse');
              if (bon || etats[e.id]) b.append(h('span', { 'class': 'zone-verdict' }, bon ? '✓' : '✗'));
              etats[e.id] = bon;
            });
            montrer();
          },
          bloquer: function () { bloque = true; noeud.classList.add('bloquee'); elements.forEach(function (e) { boutons[e.id].setAttribute('tabindex', '-1'); }); }
        };
      }
    };
    return m;
  };
  const un = function (nom, noeud) { const r = {}; r[nom] = noeud; return r; };
  const dire = function (texte) { return MEP.direFormule(texte); };

  MEP.saisies['zones:expression'] = function (options, q, changer) {
    const texte = typeof options.texte === 'function' ? options.texte(q) : options.texte, nom = options.nom || 'zones';
    const elements = MEP.elementsExpression(texte, options.toucher), noeud = MEP.html('span', {});
    const l = jetonsDe(texte);
    const morceau = function (a, z) { return dire(texte.slice(l[a].i, l[z - 1].i + l[z - 1].n)); };
    elements.forEach(function (e) { // un signe se dit avec les facteurs qui l'entourent : « signe plus, après 3, avant 4 »
      if (options.toucher !== 'signes') { e.dit = dire(e.texte); return; }
      const i = l.map(function (j) { return j.i; }).indexOf(e.a), suite = estSigne(l[i + 1]) ? i + 2 : i + 1;
      let k = 0;
      while (k < i - 1 && (l[k].prof !== l[i].prof || !/^(nombre|lettre|nom|ouvre|racine|fonction)$/.test(l[k].t) || apresFacteur(l, k) !== i)) k++;
      e.dit = 'signe ' + dire(e.texte) + ', après ' + (l[k].t === 'ferme' ? 'une parenthèse' : morceau(k, i)) + ', avant ' + morceau(i + 1, apresFacteur(l, suite));
    });
    const m = creerMots(noeud, elements, { nom: nom, type: options.type, unique: options.nombre === undefined || options.nombre === 1 }, changer);
    noeud.classList.add('zone-' + options.toucher);
    noeud.setAttribute('aria-label', 'Expression : ' + dire(texte));
    if (options.avant) noeud.append(MEP.formule(options.avant));
    noeud.append(ecrire(texte, elements, function (e) { return m.bouton(e, options.toucher === 'signes' ? e.texte : MEP.formule(e.texte)); }));
    m.montrer();
    return m.composant(un(nom, noeud));
  };

  MEP.saisies['zones:barrer'] = function (options, q, changer) {
    const produit = typeof options.produit === 'function' ? options.produit(q) : options.produit, nom = options.nom || 'zones', noeud = MEP.html('span', {});
    const elements = MEP.facteursABarrer(produit), restes = {}, places = {};
    elements.forEach(function (e) { e.dit = e.texte + (e.niveau === 'n' ? ', au numérateur' : ', au dénominateur'); });
    let champs = null, composant = null;
    if (options.restes) { // petite case facultative, à côté du nombre barré, pour écrire ce qu'il en reste
      const relais = function () { changer(); };
      relais.prendre = function () { if (changer.prendre) changer.prendre(composant); };
      elements.forEach(function (e) { restes['reste_' + e.id] = { max: 3, facultatif: true, etiquette: 'Ce qui reste de ' + e.dit + ' (facultatif)' }; });
      champs = MEP.saisies.champs({ type: 'champs', touches: options.touches || '1234567890'.split(''), champs: restes }, q, relais);
    }
    const m = creerMots(noeud, elements, { nom: nom, type: options.type, barrer: true, note: options.note, suivre: function (etats) {
      Object.keys(places).forEach(function (id) {
        places[id].classList[etats[id] ? 'remove' : 'add']('cache');
        if (!etats[id]) champs.ecrire('reste_' + id, '');
      });
    } }, changer);
    noeud.classList.add('zone-barrer');
    noeud.setAttribute('aria-label', 'Produit : ' + dire(produit));
    if (options.avant) noeud.append(MEP.formule(options.avant));
    noeud.append(ecrire(produit, elements, function (e) {
      const b = m.bouton(e, [MEP.formule(e.texte), rature(1)]);
      if (!champs) return b;
      places[e.id] = MEP.html('span', { 'class': 'zone-reste cache' }, champs.elements['reste_' + e.id]);
      return MEP.html('span', { 'class': 'zone-etage ' + (e.niveau === 'n' ? 'au-dessus' : 'au-dessous') }, e.niveau === 'n' ? [places[e.id], b] : [b, places[e.id]]);
    }));
    m.montrer();
    composant = m.composant(un(nom, noeud));
    if (champs) {
      const bloquer = composant.bloquer, clavier = composant.clavier;
      composant.bloc = champs.bloc;
      composant.clavier = function (e) { return champs.clavier(e) || clavier(e); };
      composant.bloquer = function () { bloquer(); champs.bloquer(); };
      composant.lacher = champs.lacher;
      composant.activer = function () { return false; }; // la main va d'abord au champ de la réponse
      champs.lacher();
    }
    return composant;
  };

  // Un trait, deux traits ou une croix : chaque paire simplifiée a sa façon d'être barrée.
  const RATURES = ['', 'M4 34L36 6', 'M2 32L32 4M8 36L38 8', 'M4 34L36 6M4 6L36 34'];
  function rature(genre) {
    const s = MEP.svg('svg', { 'class': 'zone-rature', viewBox: '0 0 40 40', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    MEP.svg('path', { d: RATURES[genre] }, s);
    return s;
  }
  // Pour une aide ou une correction : le produit, avec ses facteurs simplifiés deux à deux. paires : [['n0', 'd1'], …] ; restes : { n0: '4', d1: '3' }.
  MEP.produitBarre = function (produit, paires, options) {
    const o = options || {}, elements = MEP.facteursABarrer(produit), restes = o.restes || {};
    const rang = function (id) { for (let i = 0; i < paires.length; i++) if (paires[i].indexOf(id) >= 0) return i % 3 + 1; return 0; };
    const e = ecrire(produit, elements, function (f) {
      const r = rang(f.id), vu = MEP.html('span', { 'class': 'zone-facteur' + (r ? ' zone-p' + r : '') }, r ? [MEP.formule(f.texte), rature(r)] : [MEP.formule(f.texte)]);
      if (!(f.id in restes)) return vu;
      const petit = MEP.html('span', { 'class': 'zone-petit' }, restes[f.id]);
      return MEP.html('span', { 'class': 'zone-etage ' + (f.niveau === 'n' ? 'au-dessus' : 'au-dessous') }, f.niveau === 'n' ? [petit, vu] : [vu, petit]);
    });
    e.classList.add('zone-fini');
    e.setAttribute('role', 'img');
    e.setAttribute('aria-label', dire(produit) + (paires.length ? ' ; barrés : ' + paires.map(function (p) { return p.map(function (id) { return elements.filter(function (f) { return f.id === id; })[0].texte; }).join(' avec '); }).join(', ') : ''));
    return e;
  };

  /* ---------- Liste à barrer, tableau ---------- */

  MEP.saisies['zones:liste'] = function (options, q, changer) {
    const h = MEP.html, valeurs = typeof options.valeurs === 'function' ? options.valeurs(q) : options.valeurs, nom = options.nom || 'liste', noeud = h('div', {});
    const elements = valeurs.map(function (v, i) { return { id: String(i), dit: String(v) }; });
    const m = creerMots(noeud, elements, { nom: nom, type: options.type, barrer: true, note: false }, function () {});
    const grille = h('div', { 'class': 'zone-grille' }, valeurs.map(function (v, i) { return m.bouton(elements[i], [String(v), rature(1)]); }));
    if (options.colonnes) grille.setAttribute('style', 'grid-template-columns: repeat(' + options.colonnes + ', minmax(44px, auto))');
    const retablir = h('button', { type: 'button', 'class': 'touche mot', clic: function () { m.vider(); } }, 'Tout rétablir');
    noeud.classList.add('zone-liste');
    noeud.setAttribute('aria-label', options.etiquette || 'Liste de données : touche une valeur pour la barrer');
    noeud.append(grille, retablir);
    m.montrer();
    const c = m.composant(un(nom, noeud));
    c.corriger = function () { // chaque classe a sa lettre et sa couleur
      if (!options.classe) return;
      [].forEach.call(grille.children, function (b, i) {
        const k = options.classe(valeurs[i], q);
        if (k === null || k === undefined || k === false) return;
        const no = typeof k === 'number' ? k : 0;
        b.classList.add('zone-classe', 'zone-c' + (no % 4 + 1));
        b.append(h('span', { 'class': 'zone-verdict' }, String.fromCharCode(65 + no)));
      });
    };
    const bloquer = c.bloquer;
    c.bloquer = function () { bloquer(); retablir.hidden = true; };
    return c;
  };

  MEP.saisies['zones:tableau'] = function (options, q, changer) {
    const h = MEP.html, lignes = typeof options.lignes === 'function' ? options.lignes(q) : options.lignes, nom = options.nom || 'zones', noeud = h('div', {}), elements = [], cellules = [];
    const t = options.toucher || 'colonnes', ids = function (i, j) { return t === 'colonnes' ? i ? '' : 'c' + j : t === 'lignes' ? j ? '' : 'l' + i : 'l' + i + 'c' + j; };
    const permis = function (i, j) { const id = ids(i, j); return id && (options.seulement ? options.seulement.indexOf(id) >= 0 : t === 'colonnes' ? j > 0 : t === 'lignes' ? i > 0 : i > 0 && j > 0) ? id : ''; };
    lignes.forEach(function (l, i) { l.forEach(function (v, j) { const id = permis(i, j); if (id) elements.push({ id: id, dit: String(v) }); }); });
    const m = creerMots(noeud, elements, { nom: nom, type: options.type, unique: options.nombre === undefined || options.nombre === 1, suivre: function (etats) {
      cellules.forEach(function (c) { c[1].classList[etats[c[0]] ? 'add' : 'remove']('zone-prise'); });
    } }, changer);
    noeud.append(h('table', { 'class': 'donnees' }, h('tbody', {}, lignes.map(function (l, i) {
      return h('tr', {}, l.map(function (v, j) {
        const id = permis(i, j), e = elements.filter(function (x) { return x.id === id; })[0], c = h(!i || !j ? 'th' : 'td', {}, e ? m.bouton(e, String(v)) : String(v));
        cellules.push([t === 'colonnes' ? 'c' + j : t === 'lignes' ? 'l' + i : id, c]);
        return c;
      }));
    }))));
    noeud.classList.add('zone-tableau');
    noeud.setAttribute('aria-label', options.etiquette || 'Tableau : touche ce qui est demandé');
    m.montrer();
    return m.composant(un(nom, noeud));
  };

  ['zones:expression', 'zones:barrer', 'zones:liste', 'zones:tableau'].forEach(function (t) { MEP.saisies[t].gestes = true; });

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
