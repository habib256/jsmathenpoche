/*
 * demonstration.js — démonstration en blocs, livre de propriétés, organigramme, vérification d’un texte à compléter
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation : guide-composants/demonstration.md. Quotients égaux, calcul ligne par ligne, priorités, rédactions : demonstration-calculs.js.
//   MEP.redaction([[titre, contenu], …], champ, options)          MEP.fautesRedaction(r, solution, options) -> { code, fautes, nombre, vides, detail }
//   MEP.organigramme({ boites, liens }, champ)                    MEP.direFautes(n) -> « Deux erreurs ! »
//   MEP.livre(zone, ids, options)   MEP.dictionnaire(zone, mots, options)      { type: 'demonstration:propriete', … } { type: 'demonstration:dictionnaire', … }
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('demonstration', { requiert: ['champs', 'choix', 'etiquettes', 'deroulement', 'nombres', 'syntaxe', 'formules', 'expressions', 'nombres-reels', 'demonstration-proprietes', 'demonstration-calculs'], styles: ['demonstration'] });
  const valeurDe = function (v, q) { return typeof v === 'function' ? v(q) : v; };

  /* ---------- Juger un texte à compléter ---------- */

  const permuter = function (l) { return l.length < 2 ? [l] : l.reduce(function (s, x, i) { return s.concat(permuter(l.filter(function (y, k) { return k !== i; })).map(function (p) { return [x].concat(p); })); }, []); };
  // Toutes les façons de ranger la solution dans des places échangeables. Un groupe : ['s1', 's2'] ou [['p1', 's1'], ['p2', 's2']] (places qui se déplacent ensemble).
  const rangements = function (solution, groupes) {
    return groupes.reduce(function (liste, g) {
      const blocs = g.map(function (x) { return [].concat(x); }), ordres = permuter(blocs.map(function (x, i) { return i; }));
      if (liste.length * ordres.length > 5000) throw new Error('fautesRedaction : trop de places échangeables');
      if (blocs.some(function (x) { return x.length !== blocs[0].length; })) throw new Error('fautesRedaction : des groupes échangeables doivent avoir autant de places');
      return liste.reduce(function (s, sol) {
        return s.concat(ordres.map(function (o) {
          const t = Object.assign({}, sol);
          blocs.forEach(function (b, i) { b.forEach(function (n, k) { t[n] = sol[blocs[o[i]][k]]; }); });
          return t;
        }));
      }, []);
    }, [solution]);
  };
  const comparer = function (n, v, attendu, o, r) { // -> code
    const f = (o.comparer || {})[n];
    if (f) { const c = f(v, attendu, r); return c === true ? 'juste' : c || 'faux'; }
    if (v === attendu) return 'juste';
    if ((o.noms || {})[n]) return MEP.comparerNoms(v, attendu, o.noms[n]).code;
    if ((o.expressions || {})[n]) { const e = o.expressions[n], opt = typeof e === 'string' ? { forme: e } : {}; return (/=/.test(attendu) ? MEP.comparerEgalites(v, attendu, opt) : MEP.comparerExpressions(v, attendu, opt)).code; }
    if ((o.nombres || {})[n]) return MEP.comparerReels(v, attendu, typeof o.nombres[n] === 'object' ? o.nombres[n] : undefined);
    const autres = [].concat((o.variantes || {})[n] || []);
    if (autres.indexOf(v) >= 0) return 'juste';
    return MEP.comparerMot && /[a-zéèêàâçîïôùû]{2}/.test(attendu) ? MEP.comparerMot(v, [attendu].concat(autres)) : 'faux';
  };
  // solution : { place: valeur }, ou une liste de solutions complètes (phrases qui dépendent l'une de l'autre) ; '' : la place doit rester vide.
  // options :
  //   echangeables  [['s1', 's2'], …] places dont les réponses s'échangent ; des groupes : [[['p1', 's1'], ['p2', 's2']]]
  //   branches      [['a', 'b'], ['c', 'd']] : deux branches d'un organigramme, échangeables en bloc
  //   noms { s1: 'segment' }   expressions { e: 'reduite' }   nombres { l: true ou options de comparerReels }   variantes { m: ['médianes'] }   comparer { x: (valeur, attendu, r) => code ou booléen }
  //   facultatifs   places que l'on peut laisser vides
  // Codes : juste vide incomplet faux ; ecriture (nombre ou expression mal écrits : remarque). detail : { place: code } des places fausses ; nombre : combien ; solution : le rangement le plus proche de la réponse.
  MEP.fautesRedaction = function (r, solution, options) {
    const o = options || {}, solutions = [].concat(solution), groupes = (o.branches ? [o.branches] : []).concat(o.echangeables || []), facultatifs = o.facultatifs || [];
    const noms = Object.keys(solutions[0]), rempli = function (n) { return !!r && !!r[n] && r[n].length > 0; };
    if (!noms.some(rempli)) return { code: 'vide', fautes: [], nombre: 0, vides: noms.filter(function (n) { return solutions[0][n] !== ''; }), detail: {}, solution: solutions[0] };
    let mieux = null;
    solutions.forEach(function (s) {
      rangements(s, groupes).forEach(function (t) {
        const d = { fautes: [], vides: [], detail: {}, solution: t };
        noms.forEach(function (n) {
          if (!rempli(n)) { if (t[n] !== '' && facultatifs.indexOf(n) < 0) d.vides.push(n); return; }
          const c = t[n] === '' ? 'faux' : comparer(n, r[n], t[n], o, r);
          if (c !== 'juste') { d.fautes.push(n); d.detail[n] = c; }
        });
        d.nombre = d.fautes.length;
        if (!mieux || d.nombre + d.vides.length < mieux.nombre + mieux.vides.length) mieux = d;
      });
    });
    const mal = mieux.fautes.filter(function (n) { return /^(ecriture|parenthese|signes|zeros)$/.test(mieux.detail[n]) && !(o.noms || {})[n]; });
    mieux.code = mieux.vides.length ? 'incomplet' : mal.length ? 'ecriture' : mieux.nombre ? 'faux' : 'juste';
    if (mieux.code === 'ecriture') mieux.fautes = mal; // un nombre ou une expression illisible (3+, 2,50) : à réécrire avant de juger le reste
    if (mieux.vides.length) { mieux.fautes = []; mieux.nombre = 0; mieux.detail = {}; } // une réponse incomplète ne dit rien des places remplies
    return mieux;
  };
  const NOMBRES = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'];
  MEP.direFautes = function (n) { return (NOMBRES[n] || String(n)) + (n > 1 ? ' erreurs !' : ' erreur !'); };

  /* ---------- Blocs « On sait que », « Propriété », « Donc » ---------- */

  const remplirBloc = function (contenu, champ) { // texte avec {place}, nœud, liste (une ligne par liste intérieure) ou fonction(champ)
    const c = typeof contenu === 'function' ? contenu(champ) : contenu;
    if (typeof c === 'string') return MEP.remplir(c, champ);
    if (!Array.isArray(c)) return [c];
    if (!c.some(Array.isArray)) return c.reduce(function (l, x) { return l.concat(typeof x === 'string' ? MEP.remplir(x, champ) : x); }, []);
    return c.map(function (x) { return MEP.html('div', { 'class': 'ligne-bloc' }, remplirBloc(x, champ)); });
  };
  // blocs : [[titre, contenu], …] ou { etape: 'Étape 2' } ; contenu : texte où {place} est un champ, liste de textes et de nœuds, ou liste de lignes [[…], […]].
  // options : fleches (false : sans flèche entre les blocs), etroit (true : titre au-dessus du contenu)
  MEP.redaction = function (blocs, champ, options) {
    const h = MEP.html, o = options || {}, noeud = h('div', { 'class': 'redaction' + (o.etroit ? ' etroite' : '') });
    let avant = false;
    blocs.forEach(function (b) {
      if (b.etape) { noeud.append(h('p', { 'class': 'etape-redaction' }, b.etape)); avant = false; return; }
      const titre = Array.isArray(b) ? b[0] : b.titre, contenu = Array.isArray(b) ? b[1] : b.contenu;
      if (avant && o.fleches !== false) noeud.append(h('div', { 'class': 'fleche-bloc', 'aria-hidden': 'true' }));
      noeud.append(h('div', { 'class': 'bloc-redaction' }, [h('div', { 'class': 'titre-bloc' }, titre), h('div', { 'class': 'contenu-bloc' }, remplirBloc(contenu, champ))]));
      avant = true;
    });
    return noeud;
  };

  /* ---------- Organigramme ---------- */

  const NS = 'http://www.w3.org/2000/svg';
  // boites : { id: { rang, colonne, largeur, contenu, titre, genre } } : rang 1 en haut ; colonne et largeur en colonnes de la grille ; genre : donnee, propriete, conclusion.
  // liens : [['a', 'b'], …] flèches de a vers b (b plus bas, ou à côté). contenu : comme un bloc de MEP.redaction.
  MEP.organigramme = function (schema, champ) {
    const h = MEP.html, ids = Object.keys(schema.boites), noeuds = {}, colonnes = Math.max.apply(null, ids.map(function (i) { const b = schema.boites[i]; return (b.colonne || 1) + (b.largeur || 1) - 1; }));
    const svg = document.createElementNS(NS, 'svg'), grille = h('div', { 'class': 'grille-organigramme' }), noeud = h('div', { 'class': 'organigramme' }, grille);
    const GENRES = { donnee: 'Donnée', propriete: 'Propriété', conclusion: 'Conclusion' };
    svg.setAttribute('class', 'liens-organigramme');
    svg.setAttribute('aria-hidden', 'true');
    grille.style.gridTemplateColumns = 'repeat(' + colonnes + ', minmax(0, 1fr))';
    grille.append(svg);
    schema.liens.forEach(function (l) { if (!schema.boites[l[0]] || !schema.boites[l[1]]) throw new Error('Organigramme : lien vers une case absente (' + l.join(' → ') + ')'); });
    ids.slice().sort(function (a, b) { const x = schema.boites[a], y = schema.boites[b]; return x.rang - y.rang || (x.colonne || 1) - (y.colonne || 1); }).forEach(function (i) {
      const b = schema.boites[i], titre = b.titre === undefined ? GENRES[b.genre] : b.titre;
      noeuds[i] = h('div', { 'class': 'boite-organigramme ' + (b.genre || ''), role: 'group' }, (titre ? [h('div', { 'class': 'titre-boite' }, titre)] : []).concat(h('div', {}, remplirBloc(b.contenu, champ))));
      if (schema.liens.some(function (l) { return l[0] === i; })) noeuds[i].setAttribute('aria-label', (titre || 'Case') + ', suivie d’une flèche');
      noeuds[i].style.gridRow = String(b.rang);
      noeuds[i].style.gridColumn = (b.colonne || 1) + ' / span ' + (b.largeur || 1);
      grille.append(noeuds[i]);
    });
    const tracer = function () {
      const c = grille.getBoundingClientRect();
      if (!c.width) return;
      MEP.vider(svg);
      svg.setAttribute('viewBox', '0 0 ' + c.width + ' ' + c.height);
      const boite = function (i) { const r = noeuds[i].getBoundingClientRect(); return { g: r.left - c.left, d: r.right - c.left, h: r.top - c.top, b: r.bottom - c.top, x: (r.left + r.right) / 2 - c.left, y: (r.top + r.bottom) / 2 - c.top }; };
      schema.liens.forEach(function (l) {
        const a = boite(l[0]), b = boite(l[1]), entrees = schema.liens.filter(function (m) { return m[1] === l[1]; }), rang = entrees.indexOf(l);
        let p, q;
        if (b.h >= a.b) { // vers le bas : les flèches qui arrivent dans une même case s'y répartissent
          const large = b.d - b.g, x = entrees.length > 1 ? b.g + large * (rang + 1) / (entrees.length + 1) : b.x;
          p = [Math.max(a.g + 12, Math.min(a.d - 12, Math.abs(a.x - x) < 24 ? x : a.x)), a.b]; q = [x, b.h];
        } else { const droite = b.g > a.x; p = [droite ? a.d : a.g, a.y]; q = [droite ? b.g : b.d, b.y]; }
        const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], base = [q[0] - 12 * u[0], q[1] - 12 * u[1]];
        const chemin = document.createElementNS(NS, 'path');
        chemin.setAttribute('d', 'M' + p.join(' ') + 'L' + base.join(' ') + 'M' + (base[0] - 7 * u[1]) + ' ' + (base[1] + 7 * u[0]) + 'L' + q.join(' ') + 'L' + (base[0] + 7 * u[1]) + ' ' + (base[1] - 7 * u[0]) + 'Z');
        svg.appendChild(chemin);
      });
    };
    if (typeof window !== 'undefined' && window.requestAnimationFrame) {
      window.requestAnimationFrame(tracer);
      if (window.ResizeObserver) { const vue = new ResizeObserver(function () { window.requestAnimationFrame(tracer); }); vue.observe(grille); ids.forEach(function (i) { vue.observe(noeuds[i]); }); }
      else window.addEventListener('resize', tracer);
    }
    return noeud;
  };

  /* ---------- Livre de propriétés et dictionnaire ---------- */

  // « Si … , alors … . »
  MEP.direPropriete = function (id) {
    const p = MEP.proprietes[id];
    if (!p) throw new Error('Propriété inconnue : ' + id);
    return p.enonce || 'Si ' + p.hypothese + ', alors ' + p.conclusion + '.';
  };
  const parFamille = function (ids) { return ids.map(function (id) { const texte = MEP.direPropriete(id); return { id: id, famille: MEP.proprietes[id].famille, texte: texte }; }); };
  const parLettre = function (mots) {
    const nue = function (m) { return m.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase(); };
    return mots.map(function (m) { return Object.assign({ id: m.mot }, m, { famille: nue(m.mot)[0] }); }).sort(function (a, b) { return nue(a.mot) < nue(b.mot) ? -1 : 1; });
  };
  const familles = function (entrees) { return entrees.reduce(function (l, e) { return l.indexOf(e.famille) < 0 ? l.concat(e.famille) : l; }, []); };
  // Ouvrage à consulter : une page par famille (ou par lettre) ; choisir(id), s'il est donné, fait de chaque entrée un bouton.
  const ouvrage = function (entrees, options) {
    const h = MEP.html, noms = familles(entrees), page = h('div', { 'class': 'page-ouvrage' }), lettres = !!options.lettres;
    const onglets = noms.map(function (f) { return h('button', { type: 'button', 'class': 'touche onglet-ouvrage', 'data-famille': f, 'aria-pressed': 'false', clic: function () { ouvrir(f); } }, f); });
    const corps = function (e) { return e.mot ? [h('b', {}, e.mot)].concat([].concat(e.definition || []).map(function (d) { return h('span', { 'class': 'definition' }, ' : ' + d); })) : [e.texte]; };
    const ouvrir = function (f) {
      onglets.forEach(function (b, i) { b.setAttribute('aria-pressed', String(noms[i] === f)); });
      MEP.vider(page);
      entrees.filter(function (e) { return e.famille === f; }).forEach(function (e) {
        page.append(options.choisir ? h('button', { type: 'button', 'class': 'touche entree-ouvrage', 'data-entree': e.id, clic: function () { options.choisir(e.id); } }, corps(e)) : h('p', { 'class': 'entree-ouvrage' }, corps(e)));
      });
    };
    ouvrir(options.famille || noms[0]);
    return h('div', { 'class': 'ouvrage' + (lettres ? ' dictionnaire' : '') }, [h('p', { 'class': 'titre-ouvrage' }, options.titre)].concat(noms.length > 1 ? h('div', { 'class': 'onglets-ouvrage', role: 'group', 'aria-label': lettres ? 'Lettres' : 'Chapitres du livre' }, onglets) : [], page));
  };
  // À consulter seulement. options : titre, ferme (true : replié au départ)
  const poserOuvrage = function (zone, noeud, titre, ferme) {
    if (!ferme) { zone.append(noeud); return noeud; }
    const d = MEP.html('details', { 'class': 'ouvrage-replie' }, [MEP.html('summary', {}, titre), noeud]);
    zone.append(d);
    return d;
  };
  MEP.livre = function (zone, ids, options) {
    const o = options || {}, t = o.titre || 'Livre de propriétés';
    return poserOuvrage(zone, ouvrage(parFamille(ids), { titre: o.ferme ? '' : t, choisir: o.choisir }), t, o.ferme);
  };
  // mots : [{ mot: 'médiane', definition: 'droite qui…' ou [ … ] }]
  MEP.dictionnaire = function (zone, mots, options) {
    const o = options || {}, t = o.titre || 'Dictionnaire';
    return poserOuvrage(zone, ouvrage(parLettre(mots), { titre: o.ferme ? '' : t, choisir: o.choisir, lettres: true }), t, o.ferme);
  };

  // Saisies : { type: 'demonstration:propriete', proprietes: [ids], nom: 'p' }              -> { p: 'para-diagonales' }
  //           { type: 'demonstration:dictionnaire', mots: [{ mot, definition }], nom: 'm' } -> { m: 'médiane' } (ou l'id donné au mot)
  // champs: { p1: { etiquette }, p2: {} } : plusieurs places servies par le même livre. Toucher une place ouvre le livre sous la question.
  const saisieOuvrage = function (dictionnaire) {
    return function (options, q, changer) {
      const h = MEP.html, champs = valeurDe(options.champs, q) || (function () { const c = {}; c[options.nom || 'reponse'] = {}; return c; })(), noms = Object.keys(champs);
      const entrees = dictionnaire ? parLettre(valeurDe(options.mots, q)) : parFamille(valeurDe(options.proprietes, q)), valeurs = {}, elements = {};
      const invite = options.invite || (dictionnaire ? 'Choisis un mot du dictionnaire' : 'Choisis une propriété du livre');
      const dire = function (id) { const e = entrees.filter(function (x) { return x.id === id; })[0]; return e ? e.mot || e.texte : id; };
      let actif = null, bloque = false;
      const bloc = h('div', { 'class': 'bloc-ouvrage' });
      const montrer = function (n) {
        MEP.vider(elements[n]);
        elements[n].append(MEP.typographie(valeurs[n] ? dire(valeurs[n]) : bloque ? '…' : invite));
        elements[n].classList.toggle('vide-ouvrage', !valeurs[n]);
        elements[n].setAttribute('data-valeur', valeurs[n]);
        elements[n].setAttribute('aria-label', (champs[n].etiquette || (dictionnaire ? 'Mot' : 'Propriété')) + ' : ' + (valeurs[n] ? dire(valeurs[n]) : 'à choisir'));
      };
      const activer = function (n) {
        if (bloque) return;
        if (changer.prendre) changer.prendre(composant);
        if (actif) elements[actif].classList.remove('actif');
        actif = n;
        elements[n].classList.add('actif');
        bloc.hidden = false;
      };
      const choisir = function (id) {
        if (bloque || !actif) return;
        valeurs[actif] = id;
        elements[actif].classList.remove('faute');
        montrer(actif);
        const suite = noms.filter(function (n) { return !valeurs[n]; })[0];
        if (suite) activer(suite);
        changer();
      };
      noms.forEach(function (n) {
        valeurs[n] = '';
        elements[n] = h('button', { type: 'button', 'class': 'touche champ-ouvrage', 'data-champ': n, 'data-manipuler': options.type, clic: function () { activer(n); } });
        montrer(n);
      });
      bloc.append(ouvrage(entrees, { titre: options.titre || (dictionnaire ? 'Dictionnaire' : 'Livre de propriétés'), choisir: choisir, lettres: dictionnaire }));
      const composant = {
        elements: elements, ou: 'consigne', bloc: bloc,
        lire: function () { return Object.assign({}, valeurs); },
        clavier: function () { return false; },
        marquer: function (fautes) { fautes.forEach(function (n) { if (elements[n]) elements[n].classList.add('faute'); }); },
        corriger: function (bonnes) {
          bloque = true;
          noms.forEach(function (n) {
            if (!(n in bonnes)) return;
            const avant = valeurs[n], juste = avant === bonnes[n];
            valeurs[n] = bonnes[n];
            montrer(n);
            elements[n].classList.remove('faute');
            elements[n].classList.add(juste ? 'bon' : 'corrige');
            if (!juste && avant) elements[n].append(h('s', { 'class': 'ancienne', title: 'Ta réponse' }, dire(avant)));
          });
        },
        bloquer: function () { bloque = true; bloc.hidden = true; noms.forEach(function (n) { elements[n].classList.remove('actif'); elements[n].disabled = true; if (!valeurs[n]) montrer(n); }); },
        lacher: function () { if (actif) elements[actif].classList.remove('actif'); actif = null; bloc.hidden = true; },
        activer: function () { if (bloque) return false; activer(noms.filter(function (n) { return !valeurs[n]; })[0] || noms[0]); return true; },
        montrer: function (l, montres, correction) { l.forEach(function (n) { if (n in valeurs && montres.indexOf(n) < 0 && !correction) { valeurs[n] = ''; montrer(n); } }); }
      };
      if (noms.length) { actif = noms[0]; elements[actif].classList.add('actif'); }
      return composant;
    };
  };
  MEP.saisies['demonstration:propriete'] = saisieOuvrage(false);
  MEP.saisies['demonstration:dictionnaire'] = saisieOuvrage(true);
  MEP.saisies['demonstration:propriete'].gestes = MEP.saisies['demonstration:dictionnaire'].gestes = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
