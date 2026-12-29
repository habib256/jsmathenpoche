/*
 * demonstration-calculs.js — quotients égaux, calcul ligne par ligne, priorités opératoires, rédactions de Pythagore, Thalès et cosinus
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chargé par demonstration.js. Documentation : guide-composants/demonstration.md.
//   MEP.rapports(n, champ, options)   MEP.champsRapports(n, options)   MEP.verifierRapports(r, options) -> { code, fautes, quotients }
//   { type: 'demonstration:lignes', nom, depart, min, max }           MEP.verifierLignes(r, depart, options) -> { code, ligne, fautes, codes }
//   { type: 'demonstration:priorites', calcul }                       MEP.priorites(calcul)  MEP.verifierPriorites(r, calcul)  MEP.tempsPriorites(calcul, options)
//   MEP.modelePythagore   MEP.modeleTrigo   MEP.modeleThales (donnees, options) -> { dessin, saisie, solution, analyser, explication, temps }
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const TROU = '…', MAL_ECRIT = /^(ecriture|parenthese|signes)$/;
  const net = function (t) { return String(t === undefined || t === null ? '' : t).replace(/['′]/g, '’').replace(/\s/g, ''); };
  const valeurDe = function (v, q) { return typeof v === 'function' ? v(q) : v; };
  const points = function (nom) { return net(nom).match(/[A-Z]’*/g) || []; };
  const cle = function (nom) { return points(nom).sort().join('-'); };
  const estNom = function (t) { return /^(?:[A-Z]’*)+$/.test(t); };
  const cleDe = function (t) { return estNom(net(t)) ? cle(t) : net(t); }; // AB = BA ; « a » ou « a−c » : l'écriture

  /* ---------- Quotients égaux ---------- */

  const suite = function (n) { return Array.from({ length: n }, function (x, i) { return i + 1; }); };
  const RANGS = ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième'];
  // options : prefixe ('' -> n1 d1 n2 …), fixes ({ n1: 'AM' } imprimés), debut ('cos(35°)' ou nœud : = quotient)
  MEP.rapports = function (n, champ, options) {
    const o = options || {}, h = MEP.html, p = o.prefixe || '', fixes = o.fixes || {}, l = [];
    const un = function (nom) { return nom in fixes ? h('span', { 'class': 'impose' }, fixes[nom]) : champ(p + nom); };
    if (o.debut) l.push(h('span', { 'class': 'membre' }, o.debut));
    suite(n).forEach(function (i) {
      if (l.length) l.push(h('span', { 'class': 'egal' }, '='));
      l.push(MEP.fraction(un('n' + i), un('d' + i)));
    });
    return h('span', { 'class': 'rapports' }, l);
  };
  MEP.champsRapports = function (n, options) { // les définitions des champs, pour saisie.champs
    const o = options || {}, r = {};
    suite(n).forEach(function (i) {
      [['n', 'Numérateur'], ['d', 'Dénominateur']].forEach(function (x) {
        if (o.fixes && x[0] + i in o.fixes) return;
        r[(o.prefixe || '') + x[0] + i] = Object.assign({ classe: 'longueur', etiquette: x[1] + ' du ' + (RANGS[i - 1] || i + 'e') + ' quotient', max: 6 }, o.champ);
      });
    });
    return r;
  };
  // Tous les choix d'une paire différente pour chaque quotient : renvoie le meilleur (le plus de quotients placés).
  const associer = function (permis) {
    let mieux = null;
    const chercher = function (i, pris, faits) {
      if (mieux && mieux.faits === permis.length) return;
      if (i === permis.length) { if (!mieux || faits > mieux.faits) mieux = { pris: pris.slice(), faits: faits }; return; }
      permis[i].forEach(function (p) { if (pris.indexOf(p) < 0) { pris.push(p); chercher(i + 1, pris, faits + 1); pris.pop(); } });
      pris.push(-1); chercher(i + 1, pris, faits); pris.pop();
    };
    chercher(0, [], 0);
    return mieux;
  };
  const bienEcrit = function (t) { return MEP.lireFormule(t).code; };
  const memeNombre = function (a, b) { return MEP.comparerExpressions(net(a), net(b)).code === 'juste'; };
  // options : petit, grand ('AMN', 'ABC' : les sommets se correspondent) ou rapports ([['AM', 'AB'], …]) ; valeurs ({ AM: '3' }) ; fixes ; prefixe ;
  //   remplacer (true : une longueur connue s'écrit avec sa valeur) ; sens ('direct', 'inverse') ; moyens (true, deux quotients : AM/AN = AB/AC accepté)
  MEP.verifierRapports = function (r, options) {
    const o = options, p = o.prefixe || '', fixes = o.fixes || {}, tout = {};
    const paires = o.rapports || (function () {
      const a = points(o.petit), b = points(o.grand);
      if (a.length !== b.length || a.length < 3) throw new Error('verifierRapports : « petit » et « grand » doivent avoir autant de sommets');
      return a.reduce(function (l, x, i) { return l.concat(a.slice(i + 1).map(function (y, j) { return [x + y, b[i] + b[i + 1 + j]]; })); }, []);
    })();
    Object.keys(r || {}).forEach(function (c) { if (c.indexOf(p) === 0 && /^[nd]\d+$/.test(c.slice(p.length))) tout[c.slice(p.length)] = net(r[c]); });
    const libres = Object.keys(tout).filter(function (c) { return !(c in fixes); });
    Object.keys(fixes).forEach(function (c) { tout[c] = net(fixes[c]); });
    const n = Math.max.apply(null, Object.keys(tout).map(function (c) { return Number(c.slice(1)); })), rangs = suite(n);
    const rendre = function (code, cases, plus) { return Object.assign({ code: code, fautes: cases.filter(function (c) { return !(c in fixes); }).map(function (c) { return p + c; }), quotients: [] }, plus); };
    const vides = libres.filter(function (c) { return !tout[c]; });
    if (!libres.length || vides.length === libres.length) return rendre('vide', []);
    if (vides.length) return rendre('incomplet', [], { vides: vides.map(function (c) { return p + c; }) });

    const longueurs = {}, valeurs = {}, lettres = {};
    paires.forEach(function (x) { x.forEach(function (l) { longueurs[cleDe(l)] = l; points(l).forEach(function (s) { lettres[s] = true; }); }); });
    Object.keys(o.valeurs || {}).forEach(function (l) { valeurs[cleDe(l)] = String(o.valeurs[l]); });
    const lues = {}, mal = [], inconnues = [], aRemplacer = [];
    libres.concat(Object.keys(fixes)).forEach(function (c) {
      const t = tout[c];
      if (/^[A-Z’]+$/.test(t)) { // un nom
        const s = points(t);
        if (!estNom(t) || s.length !== 2 || s[0] === s[1] || s.some(function (x) { return !lettres[x]; })) inconnues.push(c);
        lues[c] = [cle(t)];
        if (cle(t) in valeurs) aRemplacer.push(c);
      } else {
        if (bienEcrit(t)) { mal.push(c); lues[c] = []; return; }
        lues[c] = Object.keys(longueurs).filter(function (l) { return l in valeurs && memeNombre(t, valeurs[l]) || !estNom(net(longueurs[l])) && memeNombre(t, longueurs[l]); });
      }
    });
    if (mal.length) return rendre('ecriture', mal);
    if (inconnues.length) return rendre('lettres', inconnues);
    const cases = function (l) { return l.reduce(function (s, i) { return s.concat('n' + i, 'd' + i); }, []); };
    const dans = function (c, l) { return lues[c].indexOf(cleDe(l)) >= 0; };
    const permis = [0, 1].map(function (inverse) { // pour chaque sens, les paires possibles de chaque quotient
      return rangs.map(function (i) { return paires.map(function (x, k) { return k; }).filter(function (k) { return dans('n' + i, paires[k][inverse]) && dans('d' + i, paires[k][1 - inverse]); }); });
    });
    const choix = permis.map(associer), juste = function () { return o.remplacer && aRemplacer.length ? rendre('remplacer', aRemplacer) : rendre('juste', [], { sens: choix[0].faits === n ? 'direct' : 'inverse' }); };
    const interdit = o.sens === 'direct' ? 1 : o.sens === 'inverse' ? 0 : -1;
    for (let s = 0; s < 2; s++) if (choix[s].faits === n && s !== interdit) return juste();
    if (interdit >= 0 && choix[interdit].faits === n) return rendre('renverse', cases(rangs), { quotients: rangs });
    if (o.moyens && n === 2) {
      const bon = paires.some(function (a, i) { return paires.some(function (b, j) {
        return i !== j && [['n1', 'd1', 'n2', 'd2'], ['n2', 'd2', 'n1', 'd1'], ['d1', 'n1', 'd2', 'n2'], ['d2', 'n2', 'd1', 'n1']].some(function (c) { return dans(c[0], a[0]) && dans(c[1], b[0]) && dans(c[2], a[1]) && dans(c[3], b[1]); });
      }); });
      if (bon) return o.remplacer && aRemplacer.length ? rendre('remplacer', aRemplacer) : rendre('juste', [], { sens: 'moyens' });
    }
    // Chaque quotient est bon, mais ils ne sont pas tous dans le même sens.
    const melange = associer(rangs.map(function (i) { return permis[0][i - 1].concat(permis[1][i - 1].filter(function (k) { return permis[0][i - 1].indexOf(k) < 0; })); }));
    const direct = function (i) { return permis[0][i - 1].length > 0; };
    if (melange.faits === n) {
      const imposes = rangs.filter(function (i) { return 'n' + i in fixes || 'd' + i in fixes; }), oui = rangs.filter(direct);
      const sens = imposes.length ? direct(imposes[0]) : oui.length * 2 === n ? direct(1) : oui.length * 2 > n;
      const f = rangs.filter(function (i) { return direct(i) !== sens; });
      return rendre('renverse', cases(f), { quotients: f });
    }
    const k = choix[1].faits > choix[0].faits ? 1 : 0, f = rangs.filter(function (i) { return choix[k].pris[i - 1] < 0; });
    const isoles = f.filter(function (i) { return !permis[0][i - 1].length && !permis[1][i - 1].length; });
    return isoles.length ? rendre('faux', cases(isoles), { quotients: isoles }) : rendre('double', cases(f), { quotients: f });
  };

  /* ---------- Calcul ligne par ligne ---------- */

  // '3x+6−5 ; 3x+1' -> ['3x+6−5', '3x+1'] ; une ligne laissée vide entre deux autres se lit « … »
  MEP.lignesDe = function (r, nom) {
    const t = r && typeof r === 'object' ? r[nom || (Object.keys(r).length === 1 ? Object.keys(r)[0] : 'A')] : r;
    return t ? String(t).split(/\s*;\s*/) : [];
  };
  const comparerLigne = function (ligne, depart, o) { // égale (ou équivalente) au départ, et de la forme voulue
    return /[=<>≤≥]/.test(depart) ? MEP.comparerEgalites(ligne, depart, Object.assign({ mode: 'equivalente' }, o)).code : MEP.comparerExpressions(ligne, depart, o).code;
  };
  // options :
  //   fin      forme de la dernière ligne ('reduite', 'factorisee', 'calcul'…) ; finale : l'expression attendue, si elle doit être écrite sous cette forme (factorisation)
  //   etapes   lignes attendues dans l'ordre : [{ forme, attendue, facultative }] ; forme : celles de comparerExpressions
  //   min      nombre de lignes différentes exigé, sans compter le départ recopié (recopie: true : il compte)       nom : nom du champ (défaut : le seul de la réponse)       pieges, lettres, precis… : voir expressions.md
  // Codes : juste vide incomplet ; ecriture parenthese signes relation lettres ; faux (ligne non égale) ; trop_tot (résultat sans l'étape exigée) ;
  //   etape (ligne égale, mais pas celle attendue) ; ou le code de forme (non_reduite, non_developpee, non_factorisee…)
  MEP.verifierLignes = function (r, depart, options) {
    const o = options || {}, nom = o.nom || (r && typeof r === 'object' && Object.keys(r).length === 1 ? Object.keys(r)[0] : r && typeof r === 'object' ? 'A' : 'reponse'), lignes = MEP.lignesDe(r, nom);
    const communs = {}, codes = [];
    ['pieges', 'lettres', 'precis', 'relatifs', 'facteurs', 'parentheses'].forEach(function (k) { if (k in o) communs[k] = o[k]; });
    const rendre = function (code, ligne) {
      const f = codes.reduce(function (l, c, i) { return c === 'juste' ? l : l.concat(nom + '_' + (i + 1)); }, []);
      return { code: code, ligne: ligne || 0, fautes: ligne && f.indexOf(nom + '_' + ligne) < 0 ? f.concat(nom + '_' + ligne) : f, codes: codes.slice() };
    };
    const premiere = function () { const i = codes.findIndex(function (c) { return c !== 'juste'; }); return rendre(codes[i], i + 1); };
    if (!lignes.some(function (l) { return l && l !== TROU; })) return rendre('vide');
    const trou = lignes.findIndex(function (l) { return !l || l === TROU; });
    if (trou >= 0) return { code: 'incomplet', ligne: trou + 1, fautes: [], codes: [] };
    lignes.forEach(function (l) { codes.push(comparerLigne(l, depart, communs)); });
    const mal = codes.findIndex(function (c) { return MAL_ECRIT.test(c) || c === 'relation' || c === 'lettres'; });
    if (mal >= 0) return { code: codes[mal], ligne: mal + 1, fautes: [nom + '_' + (mal + 1)], codes: codes.slice() };
    if (codes.some(function (c) { return c !== 'juste'; })) return premiere();
    const n = lignes.length, but = o.finale || depart;
    const formeFinale = function (l) { return o.fin ? comparerLigne(l, but, Object.assign({}, communs, { forme: o.fin })) : 'juste'; };
    if (o.etapes) {
      let k = 0;
      for (let i = 0; i < n; i++) {
        let code = 'etape', j = k;
        for (; j < o.etapes.length; j++) {
          const e = o.etapes[j], c = comparerLigne(lignes[i], e.attendue || depart, Object.assign({}, communs, { forme: e.forme || 'libre' }));
          if (c === 'juste') { code = c; break; }
          if (code === 'etape' && c !== 'faux') code = c;
          if (!e.facultative) break;
        }
        if (code === 'juste') { k = j + 1; continue; }
        const exigees = o.etapes.slice(k).filter(function (e) { return !e.facultative; }).length;
        if (exigees && n - 1 - i >= exigees) continue; // une ligne intermédiaire en plus : il reste assez de lignes pour les étapes exigées
        const libre = o.etapes.slice(k).every(function (e) { return e.facultative; });
        if (i === n - 1 && o.fin && formeFinale(lignes[i]) === 'juste') { if (libre) { k = o.etapes.length; continue; } code = 'trop_tot'; }
        else if (libre && i < n - 1) continue; // lignes en plus, toutes égales au départ
        else if (libre && o.fin) code = formeFinale(lignes[i]);
        codes[i] = code;
        return rendre(code, i + 1);
      }
      if (o.etapes.slice(k).some(function (e) { return !e.facultative; })) return { code: 'incomplet', ligne: n + 1, fautes: [], codes: codes.slice() };
    }
    // Recopier le départ ou répéter une ligne n'est pas une étape de plus.
    const etapes = lignes.map(net).filter(function (l, i, s) { return s.indexOf(l) === i && (o.recopie || l !== net(depart)); }).length;
    if (Math.max(1, etapes) < (o.min || 1)) return { code: o.fin && formeFinale(lignes[n - 1]) === 'juste' ? 'trop_tot' : 'incomplet', ligne: n, fautes: [], codes: codes.slice() };
    const fin = formeFinale(lignes[n - 1]);
    if (fin !== 'juste') { codes[n - 1] = fin; return rendre(fin, n); }
    return rendre('juste');
  };

  // Saisie : { type: 'demonstration:lignes', nom, depart, min, max, membre, indications: ['Développe.', 'Réduis.'], lettres, avec, sans… (pavé d'expressions) }
  // membre : ce qui précède « = » (défaut : nom, si c'est une majuscule) ; '' pour une équation. depart: '' : ligne de départ non montrée.
  MEP.saisies['demonstration:lignes'] = function (options, q, changer) {
    const h = MEP.html, nom = options.nom || 'reponse', depart = valeurDe(options.depart, q) || '', min = valeurDe(options.min, q) || 1, max = Math.max(min, valeurDe(options.max, q) || 4);
    const equation = /[=<>≤≥]/.test(depart), membre = options.membre !== undefined ? valeurDe(options.membre, q) : equation || !/^[A-Z]$/.test(nom) ? '' : nom;
    const indications = valeurDe(options.indications, q) || [], noms = suite(max).map(function (i) { return nom + '_' + i; }), champs = {}, rangees = {};
    noms.forEach(function (n, i) { champs[n] = Object.assign({ classe: 'champ-ligne', etiquette: 'Ligne ' + (i + 1) }, options.champ); });
    const signaler = function () { noeud.classList.remove('faute'); relire(); changer(); };
    signaler.prendre = function () { if (changer.prendre) changer.prendre(composant); };
    let montrees = min, pret = false, bloque = false;
    const dedans = MEP.saisies.expressions(Object.assign({}, options, { max: options.longueur || 28, champs: champs, ordre: noms }), q, function () { if (pret) signaler(); });
    const egal = function (contenu, avecMembre) { return equation || !avecMembre && !membre ? [h('span', { 'class': 'membre' }, equation ? '' : '='), contenu] : [h('span', { 'class': 'membre' }, (membre ? membre + ' ' : '') + '='), contenu]; };
    const tableau = h('div', { 'class': 'suite-lignes' });
    if (depart && options.depart !== '') tableau.append(h('div', { 'class': 'rangee-ligne' }, membre || equation ? egal(h('span', { 'class': 'depart' }, MEP.formule(depart)), true) : h('span', { 'class': 'depart' }, MEP.formule(depart))));
    noms.forEach(function (n, i) {
      rangees[n] = h('div', { 'class': 'rangee-ligne' }, (indications[i] ? [h('span', { 'class': 'indication' }, indications[i])] : []).concat(egal(dedans.elements[n]), h('span', { 'class': 'etat-ligne', role: 'img' })));
      tableau.append(rangees[n]);
    });
    const plus = h('button', { type: 'button', 'class': 'touche ajouter', clic: function () { regler(montrees + 1); dedans.activer(); signaler(); } }, 'Ajouter une ligne');
    const moins = h('button', { type: 'button', 'class': 'touche enlever', clic: function () { regler(montrees - 1); signaler(); } }, 'Enlever la dernière ligne');
    const commandes = h('div', { 'class': 'commandes-lignes' }, [plus, moins]);
    const noeud = h('div', { 'class': 'lignes-calcul', 'data-champ': nom, 'data-manipuler': options.type, 'data-valeur': '', role: 'group', 'aria-label': options.etiquette || 'Calcul ligne par ligne' }, max > min ? [tableau, commandes] : [tableau]);
    const regler = function (n, correction) {
      montrees = Math.max(min, Math.min(max, n));
      dedans.montrer(noms, noms.slice(0, montrees), correction);
      noms.forEach(function (x, i) { rangees[x].hidden = i >= montrees; });
      plus.disabled = montrees === max;
      moins.disabled = montrees === min;
    };
    const valeur = function () {
      const lu = dedans.lire(), l = noms.slice(0, montrees).map(function (n) { return lu[n]; });
      while (l.length && !l[l.length - 1]) l.pop();
      return l.map(function (t) { return t || TROU; }).join(' ; ');
    };
    let precedentes = {};
    const relire = function () {
      const lu = dedans.lire();
      noms.forEach(function (n) { if (lu[n] !== precedentes[n]) etat(n, ''); });
      precedentes = lu;
      noeud.setAttribute('data-valeur', valeur());
    };
    const etat = function (n, signe) {
      const e = rangees[n].lastChild;
      e.textContent = signe;
      e.setAttribute('aria-label', signe === '✓' ? 'ligne juste' : signe === '✗' ? 'ligne fausse' : '');
    };
    const composant = {
      elements: {}, ou: 'consigne', bloc: dedans.bloc,
      lire: function () { const r = {}; r[nom] = valeur(); return r; },
      clavier: function (e) { return dedans.clavier(e); },
      marquer: function (fautes) { // fautes : 'A_2' (la ligne 2), ou 'A' (tout) ; les lignes non citées reçoivent un ✓
        const lu = dedans.lire(), f = fautes.filter(function (n) { return noms.indexOf(n) >= 0; });
        if (fautes.indexOf(nom) >= 0) noeud.classList.add('faute');
        if (!f.length) return;
        dedans.marquer(f);
        noms.slice(0, montrees).forEach(function (n) { if (lu[n]) etat(n, f.indexOf(n) >= 0 ? '✗' : '✓'); });
      },
      corriger: function (bonnes) { // les lignes de l'élève restent ; la rédaction attendue vient dessous
        if (!(nom in bonnes)) return;
        const juste = valeur() === bonnes[nom];
        noeud.classList.remove('faute');
        noeud.classList.add(juste ? 'bon' : 'corrige');
        noeud.setAttribute('data-valeur', bonnes[nom]);
        if (juste) return;
        noeud.append(h('div', { 'class': 'redaction-attendue' }, [h('p', {}, 'Une rédaction juste :')].concat(MEP.lignesDe(bonnes[nom]).map(function (l) { return h('div', { 'class': 'rangee-ligne' }, egal(h('span', { 'class': 'depart' }, MEP.formule(l)), true)); }))));
      },
      bloquer: function () { bloque = true; dedans.bloquer(); commandes.hidden = true; const lu = dedans.lire(); noms.forEach(function (n) { if (!lu[n]) rangees[n].hidden = true; }); },
      lacher: function () { dedans.lacher(); },
      activer: function () { return !bloque && dedans.activer(); },
      montrer: function (l, montres, correction) { if (l.indexOf(nom) < 0 || montres.indexOf(nom) >= 0) return; if (!correction) { regler(min); noms.forEach(function (n) { dedans.ecrire(n, ''); }); relire(); } dedans.lacher(); }
    };
    composant.elements[nom] = noeud;
    regler(min);
    dedans.activer();
    relire();
    pret = true;
    // Le champ actif d'un composant bâti sur champs.js demande la main au moteur : on la demande pour lui.
    noeud.addEventListener('click', signaler.prendre);
    noeud.addEventListener('focusin', signaler.prendre);
    return composant;
  };
  MEP.saisies['demonstration:lignes'].gestes = true;

  /* ---------- Priorités : toucher l'opération à faire ---------- */

  const atomique = function (n) { return 'v' in n; };
  // Arbre de travail : { v: quotient } | { g: 'somme' | 'produit', l: [nœuds], ops: [{ s, rang }] } | { par: '(' , n } | { moins: true, n }
  const batir = function (arbre) {
    let rang = 0;
    const refuser = function () { throw new Error('Priorités : seuls les nombres, + − × ÷, les parenthèses et les crochets sont permis'); };
    const conv = function (n) {
      if (n.t === 'nombre') return { v: MEP.quotient(n.v) };
      if (n.t === 'oppose') return oppose(conv(n.n));
      if (n.t === 'paren') return serrer({ par: n.v, n: conv(n.n) });
      if (n.t !== 'somme' && n.t !== 'produit') return refuser();
      const ops = [], l = [];
      n.l.forEach(function (x, i) {
        if (i) { if (!/^[+−×÷]$/.test(x.s)) refuser(); ops.push({ s: x.s, rang: rang++ }); }
        l.push(!i && x.s === '−' ? oppose(conv(x.n)) : conv(x.n));
      });
      return l.length === 1 ? l[0] : { g: n.t, l: l, ops: ops };
    };
    const racineArbre = conv(arbre);
    return { arbre: racineArbre, operations: rang };
  };
  const oppose = function (n) { return atomique(n) ? { v: MEP.quotient(0).moins(n.v) } : { moins: true, n: n }; };
  const serrer = function (n) { return atomique(n.n) ? n.n : n; };
  const permises = function (n, strict) { // rangs des opérations que l'on a le droit de faire maintenant
    if (atomique(n)) return [];
    if (n.n) return permises(n.n, strict);
    const l = n.l.reduce(function (s, x) { return s.concat(permises(x, strict)); }, []), directes = [];
    n.ops.forEach(function (o, i) {
      if (atomique(n.l[i]) && atomique(n.l[i + 1]) && (!i || n.ops[i - 1].s === '+' || n.ops[i - 1].s === '×')) directes.push({ i: i, rang: o.rang });
    });
    return l.concat(directes.filter(function (d) { return !strict || !d.i; }).map(function (d) { return d.rang; }));
  };
  const FAIRE = { '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'divise' };
  const effectuer = function (n, rang, trace) {
    if (atomique(n)) return n;
    if (n.moins) { const x = effectuer(n.n, rang, trace); return atomique(x) ? oppose(x) : { moins: true, n: x }; }
    if (n.par) return serrer({ par: n.par, n: effectuer(n.n, rang, trace) });
    const i = n.ops.findIndex(function (o) { return o.rang === rang; });
    if (i < 0) return { g: n.g, l: n.l.map(function (x) { return effectuer(x, rang, trace); }), ops: n.ops };
    const v = n.l[i].v[FAIRE[n.ops[i].s]](n.l[i + 1].v);
    trace.push({ a: n.l[i].v, s: n.ops[i].s, b: n.l[i + 1].v, v: v });
    const l = n.l.slice(0, i).concat({ v: v }, n.l.slice(i + 2)), ops = n.ops.filter(function (o, k) { return k !== i; });
    return l.length === 1 ? l[0] : { g: n.g, l: l, ops: ops };
  };
  const ecrireNombre = function (v) { const d = v.decimal(); return d ? d.texte(0, false) : String(v).replace('-', '−'); };
  const jetonsEtat = function (n, premier) {
    if (atomique(n)) { const t = ecrireNombre(n.v); return [{ t: 'nombre', v: t[0] === '−' && !premier ? '(' + t + ')' : t }]; }
    if (n.moins) return [{ t: 'nombre', v: '−' }].concat(jetonsEtat(n.n, false));
    if (n.par) return [{ t: 'par', v: n.par }].concat(jetonsEtat(n.n, true), { t: 'par', v: n.par === '[' ? ']' : ')' });
    return n.l.reduce(function (s, x, i) { return s.concat(i ? [{ t: 'op', v: n.ops[i - 1].s, rang: n.ops[i - 1].rang }] : [], jetonsEtat(x, premier && !i)); }, []);
  };
  // MEP.priorites(calcul, { strict }) -> { operations, ordre (une suite juste), valeur, suivre('2 1') }
  //   suivre(ordre) -> { code: '' | 'faux', etape, etats: [{ texte, jetons, permises }], calculs: [{ texte: '7−2', resultat: '5' }] } ; s'arrête à la première opération interdite
  //   strict : dans une suite de + et − (ou de × et ÷), seulement de gauche à droite
  MEP.priorites = function (calcul, options) {
    const lu = MEP.lireFormule(calcul);
    if (lu.code) throw new Error('Calcul mal écrit : ' + calcul);
    const b = batir(lu.arbre), strict = !!(options && options.strict);
    const etatDe = function (n) { const j = jetonsEtat(n, true); return { arbre: n, jetons: j, texte: j.map(function (x) { return x.v; }).join(''), permises: permises(n, strict).sort(function (x, y) { return x - y; }) }; };
    const suivre = function (ordre) {
      const l = String(ordre || '').split(' ').filter(Boolean).map(Number), etats = [etatDe(b.arbre)], calculs = [];
      for (let i = 0; i < l.length; i++) {
        const e = etats[etats.length - 1], trace = [];
        if (e.permises.indexOf(l[i]) < 0) return { code: 'faux', etape: i, etats: etats, calculs: calculs };
        etats.push(etatDe(effectuer(e.arbre, l[i], trace)));
        const c = trace[0], t = ecrireNombre(c.b);
        calculs.push({ texte: ecrireNombre(c.a) + c.s + (t[0] === '−' ? '(' + t + ')' : t), resultat: ecrireNombre(c.v) });
      }
      return { code: '', etape: l.length, etats: etats, calculs: calculs };
    };
    const ordre = [];
    let e = etatDe(b.arbre);
    while (e.permises.length) { ordre.push(e.permises[0]); e = etatDe(effectuer(e.arbre, e.permises[0], [])); }
    return { operations: b.operations, ordre: ordre.join(' '), valeur: e.texte, suivre: suivre };
  };
  // -> { code: juste vide incomplet faux, etape (rang de l'opération fausse, à partir de 0), permises, fautes }
  MEP.verifierPriorites = function (r, calcul, options) {
    const o = options || {}, nom = o.nom || 'ordre', ordre = r && typeof r === 'object' ? r[nom] : r, p = MEP.priorites(calcul, o);
    if (!ordre) return { code: 'vide', etape: 0, permises: p.suivre('').etats[0].permises, fautes: [] };
    const s = p.suivre(ordre), dernier = s.etats[s.etats.length - 1];
    return { code: s.code || (s.etape < p.operations ? 'incomplet' : 'juste'), etape: s.etape, permises: dernier.permises, fautes: s.code ? [nom] : [] };
  };

  // Saisie : { type: 'demonstration:priorites', nom: 'ordre', calcul, strict } -> { ordre: '2 1 0' }, rangs des signes de gauche à droite dans le calcul de départ.
  //   Une opération permise est faite et le calcul se réécrit ; une opération interdite reste entourée, et l'élève doit valider.
  //   une: true (+ faits: '2') : une seule opération à désigner, sans réécriture (question en plusieurs temps, voir MEP.tempsPriorites)
  MEP.saisies['demonstration:priorites'] = function (options, q, changer) {
    const h = MEP.html, nom = options.nom || 'ordre', calcul = valeurDe(options.calcul, q), faits = String(valeurDe(options.faits, q) || ''), une = !!options.une;
    const p = MEP.priorites(calcul, options), zone = h('div', { 'class': 'suite-priorites' });
    const noeud = h('div', { 'class': 'priorites', 'data-champ': nom, 'data-manipuler': options.type, 'data-valeur': '', role: 'group', 'aria-label': options.etiquette || 'Touche l’opération à faire en premier' }, zone);
    let faites = [], fausse = null, bloque = false; // fausse : opération désignée, interdite ou (une) choisie
    const valeur = function () { return faites.concat(fausse === null ? [] : fausse).join(' '); };
    const NOMS = { '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'divisé par' };
    const ligne = function (etat, faite, derniere) {
      return h('div', { 'class': 'ligne-priorites' }, etat.jetons.map(function (j, i) {
        if (j.t !== 'op') return h('span', {}, j.v);
        const nomLu = [etat.jetons[i - 1].v, NOMS[j.v], etat.jetons[i + 1].v].join(' ');
        if (!derniere || bloque) return h('span', { 'class': 'signe-calcul' + (j.rang === faite ? ' faite' : '') }, j.v);
        const b = h('button', { type: 'button', 'class': 'touche signe-calcul' + (j.rang === fausse ? ' choisi' : ''), 'data-rang': j.rang, 'aria-label': nomLu, 'aria-pressed': String(j.rang === fausse), clic: function () { toucher(j.rang); } }, j.v);
        if (!une && fausse !== null) b.disabled = true;
        return b;
      }));
    };
    const montrer = function (ordre) {
      MEP.vider(zone);
      const debut = faits.split(' ').filter(Boolean), tout = debut.concat(ordre), s = p.suivre(tout.join(' ')), l = une ? s.etats.slice(debut.length) : s.etats;
      l.forEach(function (e, i) { zone.append(ligne(e, Number(tout[i + (une ? debut.length : 0)]), i === l.length - 1)); });
      if (!une && fausse !== null) zone.append(h('p', { 'class': 'mode' }, 'Valide ton choix.'));
      noeud.setAttribute('data-valeur', valeur());
    };
    const toucher = function (rang) {
      if (bloque || !une && fausse !== null) return;
      noeud.classList.remove('faute');
      if (une) fausse = fausse === rang ? null : rang;
      else if (p.suivre(faites.join(' ')).etats.pop().permises.indexOf(rang) >= 0) faites.push(rang);
      else fausse = rang;
      const avant = document.activeElement, dedans = !!avant && noeud.contains(avant);
      montrer(faites);
      const suivant = dedans && (zone.querySelector('button.choisi:not([disabled])') || zone.querySelector('button:not([disabled])'));
      if (suivant) suivant.focus({ preventScroll: true }); // au clavier, la ligne réécrite garde la main
      changer();
    };
    const composant = {
      elements: {}, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = valeur(); return r; },
      clavier: function () { return false; },
      marquer: function (fautes) { // l'opération interdite est rendue : l'élève reprend à cette ligne
        if (fautes.indexOf(nom) < 0) return;
        if (!une) { fausse = null; montrer(faites); }
        noeud.classList.add('faute');
      },
      corriger: function (bonnes) {
        if (!(nom in bonnes)) return;
        const juste = valeur() === bonnes[nom];
        fausse = null; bloque = true;
        noeud.classList.remove('faute');
        noeud.classList.add(juste ? 'bon' : 'corrige');
        montrer(bonnes[nom].split(' ').filter(Boolean).map(Number));
        noeud.setAttribute('data-valeur', bonnes[nom]);
      },
      bloquer: function () { if (!bloque) { bloque = true; const v = valeur(); if (une && v) { fausse = null; montrer([Number(v)]); } else montrer(faites); noeud.setAttribute('data-valeur', v); } }
    };
    composant.elements[nom] = noeud;
    montrer(faites);
    return composant;
  };
  MEP.saisies['demonstration:priorites'].gestes = true;

  // Un temps par opération (deroulement) : toucher le signe, puis, avec resultats: true, écrire le résultat. En cas d'échec, la bonne opération est montrée et l'on continue.
  // options : resultats, strict, essais, touches. Codes : vide incomplet ecriture ; priorite (mauvaise opération) calcul (bonne opération, mauvais résultat).
  MEP.tempsPriorites = function (calcul, options) {
    const o = options || {}, p = MEP.priorites(calcul, o);
    const avant = function (reponses, k) { return (reponses || []).slice(0, k).map(function (r) { return typeof r === 'string' ? r : r.ordre; }).filter(Boolean).join(' '); };
    const etat = function (reponses, k) { return p.suivre(avant(reponses, k)).etats.pop(); };
    const suivi = function (r, reponses, k) { return p.suivre((avant(reponses, k) + ' ' + r.ordre).trim()); };
    return suite(p.operations).map(function (x, k) {
      const solution = function (q, reponses) {
        const r = { ordre: String(etat(reponses, k).permises[0]) };
        if (o.resultats) r.resultat = suivi(r, reponses, k).calculs[k].resultat;
        return r;
      };
      const temps = {
        titre: k ? 'Opération suivante' : 'Première opération',
        consigne: function (q, champ) { return [champ('ordre')].concat(o.resultats ? ['Résultat de cette opération : ', champ('resultat')] : []); },
        saisie: function (q, reponses) {
          const l = [{ type: 'demonstration:priorites', nom: 'ordre', calcul: calcul, une: true, faits: avant(reponses, k), strict: o.strict }];
          return o.resultats ? l.concat({ type: 'champs', touches: o.touches || '1234567890,−'.split(''), champs: { resultat: { max: 8, etiquette: 'Résultat de l’opération' } } }) : l;
        },
        verifier: function (q, r, reponses) {
          if (!r.ordre) return !o.resultats || !r.resultat ? 'vide' : 'incomplet';
          if (o.resultats && !r.resultat) return 'incomplet';
          const s = suivi(r, reponses, k);
          if (s.code) return 'priorite';
          if (!o.resultats) return 'juste';
          const c = MEP.comparerReels(r.resultat, s.calculs[k].resultat);
          return c === 'juste' || c === 'ecriture' || c === 'zeros' ? c === 'zeros' ? 'ecriture' : c : 'calcul';
        },
        fautes: function (q, r, reponses) { const s = suivi(r, reponses, k); return s.code ? ['ordre'] : ['resultat']; },
        solution: solution,
        exemples: function (q, reponses) {
          const e = etat(reponses, k), non = e.jetons.filter(function (j) { return j.t === 'op' && e.permises.indexOf(j.rang) < 0; })[0], s = solution(q, reponses), l = [];
          if (non) l.push([Object.assign({}, s, { ordre: String(non.rang) }), 'priorite']);
          if (o.resultats) l.push([Object.assign({}, s, { resultat: MEP.nb(MEP.quotient(s.resultat).plus(1).decimal()).texte(0, false) }), 'calcul']);
          return l;
        },
        explication: function (q, reponses) { const s = solution(q, reponses), c = suivi(s, reponses, k).calculs[k]; return [MEP.formule(c.texte + ' = ' + c.resultat)]; }
      };
      temps.autresJustes = function (q, reponses) {
        return etat(reponses, k).permises.slice(1).map(function (rang) { const r = { ordre: String(rang) }; if (o.resultats) r.resultat = suivi(r, reponses, k).calculs[k].resultat; return r; });
      };
      return temps;
    });
  };

  /* ---------- Rédactions toutes prêtes ---------- */

  // Une ligne : { id, titre, contenu: champ => [nœuds, textes], champs, solution, verifier(r) -> { code, fautes, vides, detail }, explication }
  const assembler = function (lignes, options) {
    const o = options || {}, choisies = o.lignes ? lignes.filter(function (l) { return o.lignes.indexOf(l.id) >= 0; }) : lignes, h = MEP.html;
    const dessiner = function (l, champ) { return h('div', { 'class': 'ligne-modele' }, [h('div', { 'class': 'titre-modele' }, l.titre), h('div', { 'class': 'contenu-modele' }, l.contenu(champ))]); };
    const reunir = function (liste, k) { return liste.reduce(function (r, l) { return Object.assign(r, l[k]); }, {}); };
    // Le pavé suit la case : des lettres pour un nom, des chiffres pour un résultat, des opérations pour un calcul.
    const chiffres = '1234567890,'.split(''), noms = o.touchesLettres || lignes.lettres, PAVES = { nombres: noms.concat(chiffres), calcul: chiffres, resultat: chiffres, pose: chiffres.concat('×', '÷', MEP.touchesExpression({ avec: ['/'] }).slice(-1), '(', ')') };
    lignes.forEach(function (l) { Object.keys(l.champs).forEach(function (n) { if (!l.champs[n].choix) l.champs[n] = Object.assign({ touches: PAVES[l.pave || l.id] || noms }, l.champs[n]); }); });
    const pave = function (champs) { return { type: 'expressions', max: 12, lettres: o.touchesLettres || lignes.lettres, avec: [',', '÷', '/', '’'].filter(function (t) { return t !== '’' || /’/.test((lignes.lettres || []).join('')); }), sans: ['²'], champs: champs }; };
    const analyser = function (liste, r) {
      const noms = Object.keys(reunir(liste, 'champs')), vides = noms.filter(function (n) { return !r[n]; });
      if (vides.length === noms.length) return { code: 'vide', fautes: [], nombre: 0, vides: vides, detail: {} };
      if (vides.length) return { code: 'incomplet', fautes: [], nombre: 0, vides: vides, detail: {} };
      const v = liste.filter(function (l) { return Object.keys(l.champs).length; }).map(function (l) { return Object.assign({ id: l.id }, l.verifier(r)); });
      const fautes = v.reduce(function (s, x) { return s.concat(x.fautes); }, []), detail = v.reduce(function (s, x) { return Object.assign(s, x.detail || {}); }, {});
      const mal = fautes.filter(function (n) { return MAL_ECRIT.test(detail[n] || '') || detail[n] === 'zeros'; });
      const premiere = v.filter(function (x) { return x.code !== 'juste'; })[0];
      return { code: mal.length ? 'ecriture' : premiere ? 'faux' : 'juste', fautes: mal.length ? mal : fautes, nombre: fautes.length, vides: [], detail: detail, ligne: premiere ? premiere.id : '', precis: premiere ? premiere.precis || premiere.code : 'juste' };
    };
    return {
      dessin: function (champ) { return h('div', { 'class': 'modele' }, choisies.map(function (l) { return dessiner(l, champ); })); },
      saisie: pave(reunir(choisies, 'champs')),
      solution: reunir(choisies, 'solution'),
      analyser: function (r) { return analyser(choisies, r); },
      explication: choisies.map(function (l) { return l.explication; }).filter(Boolean).join(' '),
      // Une ligne à la fois : à renvoyer par temps(q). commun : champs ajoutés à chaque temps (essais, messages…)
      temps: function (commun) {
        return choisies.map(function (l) {
          if (!Object.keys(l.champs).length) return Object.assign({ observer: true, titre: l.titre, consigne: function (q, champ) { return l.contenu(champ); } }, commun);
          return Object.assign({
            titre: l.titre, consigne: function (q, champ) { return [h('div', { 'class': 'contenu-modele' }, l.contenu(champ))]; }, saisie: pave(l.champs), solution: function () { return l.solution; },
            verifier: function (q, r) { return analyser([l], r).code; }, fautes: function (q, r) { return analyser([l], r).fautes; }, explication: l.explication || { triangle: 'On nomme le triangle, puis le sommet de son angle droit.', paralleles: 'Ce sont les deux droites parallèles de l’énoncé.', nombres: 'On écrit la valeur de chaque longueur connue ; les autres gardent leur nom.' }[l.id] || 'Compare avec ta ligne.',
            exemples: function () { // pour les tests : une place remplie avec une autre longueur ou un autre nombre de la rédaction
              const autres = lignes.reduce(function (s, x) { return s.concat(Object.keys(x.solution).map(function (n) { return x.solution[n]; })); }, []).concat(lignes.lettres), nom = Object.keys(l.champs)[0];
              const faux = autres.map(function (v) { const r = Object.assign({}, l.solution); r[nom] = v; return r; }).filter(function (r) { return !l.champs[nom].choix && String(r[nom]).split('').every(function (c) { return l.champs[nom].touches.indexOf(c) >= 0; }) && analyser([l], r).code === 'faux' && String(r[nom]).length <= (l.champs[nom].max || 6); });
              return faux.slice(0, 2).map(function (r) { return [r, 'faux']; });
            }
          }, commun);
        });
      }
    };
  };
  const long = function (etiquette, plus) { return Object.assign({ classe: 'longueur', etiquette: etiquette, max: 6 }, plus); };
  const texte = function (t) { return function (champ) { return MEP.remplir(t, champ); }; };
  const jugerAvec = function (solution, options) { return function (r) { return MEP.fautesRedaction(r, solution, options); }; };
  // Un nom de longueur, ou sa valeur quand elle est connue.
  const mesure = function (nom, valeurs) { return function (v) { return estNom(net(v)) ? MEP.comparerNoms(v, nom, 'longueur').code : nom in valeurs ? MEP.comparerExpressions(net(v), net(valeurs[nom])).code : 'faux'; }; };
  // Un nom dont la valeur est connue doit être remplacé.
  const remplacee = function (nom, valeurs) { const m = mesure(nom, valeurs); return function (v) { return nom in valeurs && estNom(net(v)) ? 'remplacer' : m(v); }; };
  const comparerCalcul = function (attendu) { // calcul posé, non effectué ; toute écriture de même valeur qui contient une opération convient
    return function (v) { const c = MEP.comparerExpressions(net(v), attendu, { forme: 'calcul' }).code; if (c === 'juste' || MAL_ECRIT.test(c) || MEP.comparerExpressions(net(v), attendu).code !== 'juste') return c; return MEP.analyserCalcul(net(v)).operations.length ? 'juste' : 'effectue'; };
  };
  const nommer = function (valeurs) { const r = {}; Object.keys(valeurs || {}).forEach(function (n) { r[cle(n)] = String(valeurs[n]); }); return r; };
  const cote = function (triangle, valeurs) { // accès aux côtés d'un triangle, dans l'ordre des lettres donné par l'exercice
    const p = points(triangle), v = nommer(valeurs), noms = {};
    if (p.length !== 3) throw new Error('Triangle mal nommé : ' + triangle);
    return { points: p, nom: function (a, b) { return a + b; }, valeurs: v, connus: function (l) { l.forEach(function (n) { if (cle(n) in v) noms[n] = v[cle(n)]; }); return noms; } };
  };
  const resultatFinal = function (nom, calcul, rang, unite, champ) { // « BC = » si la valeur est un décimal, « BC ≈ » sinon
    const exact = MEP.reel(calcul).exact(), d = exact && exact.decimal(), juste = d && d.decimales <= Math.max(rang, 0) ? d : null;
    const forme = juste ? { forme: 'libre' } : { forme: 'arrondie', rang: rang };
    return { signe: juste ? '=' : '≈', solution: (juste || MEP.arrondiReel(calcul, rang)).texte(0, false), comparer: function (v) { return MEP.comparerReels(v, calcul, forme); },
      precision: juste ? '' : ' (arrondi ' + ({ 0: 'à l’unité', 1: 'au dixième', 2: 'au centième', 3: 'au millième' }[rang] || 'au rang demandé') + ')', nom: nom, unite: unite, champ: champ };
  };
  const ligneResultat = function (f, unite, dit) {
    const s = {}, c = {}, k = {};
    s[f.champ] = f.solution; k[f.champ] = f.comparer; c[f.champ] = long('Résultat');
    return { id: 'resultat', titre: 'Résultat', contenu: function (champ) { return [f.nom, ' ' + f.signe + ' ', champ(f.champ), ' ' + unite + f.precision]; }, champs: c, solution: s, verifier: jugerAvec(s, { comparer: k }), explication: dit + ' ' + f.signe + ' ' + f.solution + '.' };
  };

  // donnees : { triangle: 'ABC', droit: 'A', cherche: 'BC', valeurs: { AB: '3', AC: '4' }, unite: 'cm', rang: 1 }
  // options : { lignes: ['triangle', 'lettres', 'nombres', 'calcul', 'resultat'], prefixe }
  MEP.modelePythagore = function (donnees, options) {
    const d = donnees, o = options || {}, p = o.prefixe || '', t = cote(d.triangle, d.valeurs), autres = t.points.filter(function (x) { return x !== d.droit; });
    if (autres.length !== 2) throw new Error('modelePythagore : l’angle droit n’est pas un sommet du triangle');
    const hyp = autres.join(''), a = d.droit + autres[0], b = d.droit + autres[1], cherche = [hyp, a, b].filter(function (n) { return cle(n) === cle(d.cherche); })[0];
    const connus = t.connus([hyp, a, b].filter(function (n) { return n !== cherche; })), rang = d.rang === undefined ? 1 : d.rang, unite = d.unite || 'cm';
    if (!cherche || Object.keys(connus).length !== 2) throw new Error('modelePythagore : il faut la longueur cherchée et les valeurs des deux autres');
    const surHyp = cherche === hyp, autre = cherche === a ? b : a, carre = function (n) { return MEP.nb(n).fois(MEP.nb(n)); };
    const c2 = surHyp ? carre(connus[a]).plus(carre(connus[b])) : carre(connus[hyp]).moins(carre(connus[autre]));
    if (c2.signe() <= 0) throw new Error('modelePythagore : l’hypoténuse doit être le plus grand côté');
    const N = function (n) { return p + n; }, champs = function (l, nom) { const r = {}; l.forEach(function (n) { r[N(n)] = long(nom); }); return r; }, objet = function (l) { const r = {}; l.forEach(function (x) { r[N(x[0])] = x[1]; }); return r; };
    const val = function (n) { return connus[n] || n; }, k2 = c2.texte(0, false), nombres = connus;
    const noms = objet([['h', 'longueur'], ['a', 'longueur'], ['b', 'longueur']]), lettres = objet([['h', hyp], ['a', a], ['b', b]]);
    const sTriangle = objet([['t', d.triangle], ['s', d.droit]]), sNombres = objet([['h2', val(hyp)], ['a2', val(a)], ['b2', val(b)]]);
    const juste = function (nom) { return remplacee(nom, nombres); };
    const lignes = [
      { id: 'triangle', titre: 'On sait que', contenu: texte('Le triangle {' + N('t') + '} est rectangle en {' + N('s') + '}.'), champs: objet([['t', long('Nom du triangle', { max: 3 })], ['s', long('Sommet de l’angle droit', { classe: 'chiffre', max: 1 })]]), solution: sTriangle, verifier: jugerAvec(sTriangle, { noms: objet([['t', 'triangle'], ['s', 'point']]) }) },
      { id: 'lettres', titre: 'D’après le théorème de Pythagore', contenu: function (champ) { return [MEP.formule('{' + N('h') + '}² = {' + N('a') + '}² + {' + N('b') + '}²', champ)]; }, champs: champs(['h', 'a', 'b'], 'Nom de longueur'), solution: lettres, verifier: jugerAvec(lettres, { noms: noms, echangeables: [[N('a'), N('b')]] }), explication: 'Le carré de l’hypoténuse ' + hyp + ' est égal à la somme des carrés des deux autres côtés.' },
      { id: 'nombres', titre: 'On remplace', contenu: function (champ) { return [MEP.formule('{' + N('h2') + '}² = {' + N('a2') + '}² + {' + N('b2') + '}²', champ)]; }, champs: champs(['h2', 'a2', 'b2'], 'Longueur ou nombre'), solution: sNombres,
        verifier: function (r) { // les deux côtés de l'angle droit s'échangent : chaque ordre est jugé avec ses propres comparaisons
          const l = [[a, b], [b, a]].map(function (x) { return MEP.fautesRedaction(r, objet([['h2', val(hyp)], ['a2', val(x[0])], ['b2', val(x[1])]]), { comparer: objet([['h2', juste(hyp)], ['a2', juste(x[0])], ['b2', juste(x[1])]]) }); });
          return l[1].nombre < l[0].nombre ? l[1] : l[0];
        } }
    ];
    if (surHyp) lignes.push({ id: 'calcul', titre: 'On calcule', contenu: function (champ) { return [MEP.formule(cherche + '² = '), champ(N('c'))]; }, champs: champs(['c'], 'Carré de la longueur'), solution: objet([['c', k2]]), verifier: jugerAvec(objet([['c', k2]]), { nombres: objet([['c', true]]) }), explication: 'Le carré de ' + cherche + ' vaut ' + carre(connus[a]).texte() + ' + ' + carre(connus[b]).texte() + ' = ' + c2.texte() + '.' });
    else {
      const s = objet([['m', connus[hyp]], ['n', connus[autre]], ['c', k2]]), v = function (n) { return function (x) { return MEP.comparerExpressions(net(x), net(connus[n])).code; }; };
      lignes.push({ id: 'calcul', titre: 'On calcule', contenu: function (champ) { return [h2(MEP.formule(cherche + '² = {' + N('m') + '}² − {' + N('n') + '}²', champ)), h2([MEP.formule(cherche + '² = '), champ(N('c'))])]; }, champs: champs(['m', 'n', 'c'], 'Nombre'), solution: s, verifier: jugerAvec(s, { comparer: objet([['m', v(hyp)], ['n', v(autre)]]), nombres: objet([['c', true]]) }), explication: 'Le carré de ' + cherche + ' vaut ' + carre(connus[hyp]).texte() + ' − ' + carre(connus[autre]).texte() + ' = ' + c2.texte() + '.' });
    }
    lignes.push(ligneResultat(resultatFinal(cherche, '√(' + k2 + ')', rang, unite, N('r')), unite, '√' + k2));
    lignes.lettres = t.points;
    return assembler(lignes, o);
  };
  const h2 = function (c) { return MEP.html('div', { 'class': 'sous-ligne' }, c); };

  // donnees : { triangle: 'ABC', droit: 'A', angle: 'B', fonction: 'cos', cherche: 'angle' | 'adjacent' | 'oppose' | 'hypotenuse', mesure: '35', valeurs: { BC: '24' }, unite, rang }
  // options.lignes parmi : triangle, lettres, nombres, calcul (liste de quatre calculs), resultat
  MEP.modeleTrigo = function (donnees, options) {
    const d = donnees, o = options || {}, p = o.prefixe || '', N = function (n) { return p + n; }, f = d.fonction || 'cos', t = cote(d.triangle, d.valeurs), tiers = t.points.filter(function (x) { return x !== d.droit && x !== d.angle; })[0];
    if (t.points.indexOf(d.droit) < 0 || t.points.indexOf(d.angle) < 0 || d.droit === d.angle) throw new Error('modeleTrigo : sommets mal choisis');
    const noms = { adjacent: d.angle + d.droit, oppose: d.droit + tiers, hypotenuse: d.angle + tiers }, HAUT = { cos: 'adjacent', sin: 'oppose', tan: 'oppose' }, BAS = { cos: 'hypotenuse', sin: 'hypotenuse', tan: 'adjacent' };
    const haut = noms[HAUT[f]], bas = noms[BAS[f]], angle = d.cherche === 'angle', connus = {}, unite = d.unite || 'cm';
    t.connus([haut, bas]); [haut, bas].forEach(function (n) { if (cle(n) in t.valeurs && n !== noms[d.cherche]) connus[n] = t.valeurs[cle(n)]; });
    if (!angle && [HAUT[f], BAS[f]].indexOf(d.cherche) < 0 || Object.keys(connus).length !== (angle ? 2 : 1) || !angle && !d.mesure) throw new Error('modeleTrigo : données insuffisantes');
    const nomAngle = d.droit + d.angle + tiers, val = function (n) { return connus[n] || n; }, objet = function (l) { const r = {}; l.forEach(function (x) { r[N(x[0])] = x[1]; }); return r; };
    const x = angle ? '' : connus[d.cherche === HAUT[f] ? bas : haut], fm = f + '(' + d.mesure + ')';
    const calcul = angle ? 'a' + f + '(' + connus[haut] + '/' + connus[bas] + ')' : d.cherche === HAUT[f] ? x + '×' + fm : x + '/' + fm;
    const formes = angle ? [f + '⁻¹(' + connus[haut] + ' ÷ ' + connus[bas] + ')', f + '(' + connus[haut] + ' ÷ ' + connus[bas] + ')', f + '⁻¹(' + connus[bas] + ' ÷ ' + connus[haut] + ')', connus[haut] + ' ÷ ' + connus[bas]]
      : [x + ' × ' + f + '(' + d.mesure + '°)', x + ' ÷ ' + f + '(' + d.mesure + '°)', f + '(' + d.mesure + '°) ÷ ' + x, x + ' × ' + d.mesure];
    const bonne = angle ? 0 : d.cherche === HAUT[f] ? 0 : 1, ordre = d.ordre || [0, 1, 2, 3]; // ordre : tiré par l'exercice
    const sLettres = objet([['g', nomAngle], ['n', haut], ['d', bas]]), sNombres = objet((angle ? [] : [['g2', d.mesure]]).concat([['n2', val(haut)], ['d2', val(bas)]]));
    const sTriangle = objet([['t', d.triangle], ['s', d.droit]]);
    const quotient = function (nom) { return function (champ) { const g = nom === '' ? champ(N('g')) : angle ? MEP.chapeau(nomAngle) : champ(N('g2')); return [f + ' ( ', g, angle || !nom ? ' ) = ' : ' ° ) = ', MEP.fraction(champ(N('n' + nom)), champ(N('d' + nom)))]; }; };
    const cible = angle ? nomAngle : noms[d.cherche], fin = resultatFinal(angle ? MEP.chapeau(cible) : cible, calcul, d.rang === undefined ? angle ? 0 : 1 : d.rang, unite, N('r'));
    const lignes = [
      { id: 'triangle', titre: 'On sait que', contenu: texte('Le triangle {' + N('t') + '} est rectangle en {' + N('s') + '}.'), champs: objet([['t', long('Nom du triangle', { max: 3 })], ['s', long('Sommet de l’angle droit', { classe: 'chiffre', max: 1 })]]), solution: sTriangle, verifier: jugerAvec(sTriangle, { noms: objet([['t', 'triangle'], ['s', 'point']]) }) },
      { id: 'lettres', titre: 'Donc', contenu: quotient(''), champs: objet([['g', long('Nom de l’angle', { max: 3 })], ['n', long('Numérateur')], ['d', long('Dénominateur')]]), solution: sLettres, verifier: jugerAvec(sLettres, { noms: objet([['n', 'longueur'], ['d', 'longueur']]), comparer: objet([['g', function (v) { return net(v) === d.angle ? 'juste' : MEP.comparerNoms(v, nomAngle, 'angle').code; }]]) }),
        explication: { cos: 'Le cosinus d’un angle aigu est le quotient du côté adjacent par l’hypoténuse.', sin: 'Le sinus d’un angle aigu est le quotient du côté opposé par l’hypoténuse.', tan: 'La tangente d’un angle aigu est le quotient du côté opposé par le côté adjacent.' }[f] },
      { id: 'nombres', titre: 'On remplace', contenu: quotient('2'), champs: objet((angle ? [] : [['g2', long('Mesure de l’angle')]]).concat([['n2', long('Numérateur')], ['d2', long('Dénominateur')]])), solution: sNombres, verifier: jugerAvec(sNombres, { comparer: objet([['n2', remplacee(haut, connus)], ['d2', remplacee(bas, connus)], ['g2', function (v) { return estNom(net(v)) ? 'remplacer' : MEP.comparerExpressions(net(v), net(d.mesure)).code; }]]) }) },
      { id: 'calcul', titre: 'On calcule', contenu: function (champ) { return [angle ? MEP.chapeau(cible) : cible, ' = ', champ(N('k'))]; }, champs: objet([['k', { etiquette: 'Calcul à faire', choix: ordre.map(function (i) { return ['c' + i, formes[i]]; }) }]]), solution: objet([['k', 'c' + bonne]]), verifier: jugerAvec(objet([['k', 'c' + bonne]])), explication: 'Le calcul à faire est ' + formes[bonne] + '.' },
      ligneResultat(fin, angle ? '°' : unite, formes[bonne])
    ];
    lignes.lettres = t.points;
    return assembler(lignes, o);
  };

  // donnees : { petit: 'AMN', grand: 'ABC', valeurs: { AM: '3', AB: '4,5', … }, cherche: ['MN'], unite, rang } : A commun, (MN) // (BC)
  // options.lignes parmi : paralleles, rapports, nombres, calcul, resultat
  MEP.modeleThales = function (donnees, options) {
    const d = donnees, o = options || {}, p = o.prefixe || '', N = function (n) { return p + n; }, a = points(d.petit), b = points(d.grand), cherches = [].concat(d.cherche), unite = d.unite || 'cm', rang = d.rang === undefined ? 1 : d.rang;
    if (a.length !== 3 || b.length !== 3 || a[0] !== b[0]) throw new Error('modeleThales : « petit » et « grand » doivent commencer par le sommet commun');
    const paires = [[a[0] + a[1], b[0] + b[1]], [a[0] + a[2], b[0] + b[2]], [a[1] + a[2], b[1] + b[2]]], valeurs = nommer(d.valeurs), connu = function (l) { return valeurs[cle(l)]; };
    cherches.forEach(function (l) { delete valeurs[cle(l)]; });
    const nommees = {}; Object.keys(d.valeurs).forEach(function (l) { if (cle(l) in valeurs) nommees[l] = d.valeurs[l]; });
    const complete = paires.filter(function (x) { return connu(x[0]) && connu(x[1]); })[0];
    if (!complete) throw new Error('modeleThales : il faut un quotient dont les deux longueurs sont connues');
    const resultats = cherches.map(function (l) {
      const x = paires.filter(function (y) { return cle(y[0]) === cle(l) || cle(y[1]) === cle(l); })[0], haut = x && cle(x[0]) === cle(l), autre = x && connu(x[haut ? 1 : 0]);
      if (!autre) throw new Error('modeleThales : ' + l + ' ne se calcule pas avec ces données');
      const num = haut ? connu(complete[0]) : connu(complete[1]), den = haut ? connu(complete[1]) : connu(complete[0]);
      return { nom: l, calcul: '(' + autre + '×' + num + ')/' + den, dit: autre + ' × ' + num + ' ÷ ' + den };
    });
    const objet = function (l) { const r = {}; l.forEach(function (x) { r[N(x[0])] = x[1]; }); return r; }, enLettres = {}, enNombres = {};
    paires.forEach(function (x, i) { enLettres[p + 'n' + (i + 1)] = x[0]; enLettres[p + 'd' + (i + 1)] = x[1]; enNombres[p + 'v' + 'n' + (i + 1)] = connu(x[0]) || x[0]; enNombres[p + 'v' + 'd' + (i + 1)] = connu(x[1]) || x[1]; });
    const quotients = function (prefixe, plus) { return function (r) { const v = MEP.verifierRapports(r, Object.assign({ petit: d.petit, grand: d.grand, prefixe: prefixe }, plus)); return { code: v.code, precis: v.code, fautes: v.fautes, detail: v.fautes.reduce(function (s, n) { s[n] = v.code; return s; }, {}) }; }; };
    const sPar = objet([['p1', a[1] + a[2]], ['p2', b[1] + b[2]]]), kCalcul = {}, sCalcul = {}, cCalcul = {}, kRes = {}, sRes = {}, cRes = {}, finals = [];
    resultats.forEach(function (x, i) {
      const c = N('k' + (i + 1)), r = N('r' + (i + 1)), f = resultatFinal(x.nom, x.calcul, rang, unite, r);
      finals.push(f);
      sCalcul[c] = x.calcul; kCalcul[c] = comparerCalcul(x.calcul); cCalcul[c] = { classe: 'calcul-libre', etiquette: 'Calcul de ' + x.nom, max: 16 };
      sRes[r] = f.solution; kRes[r] = f.comparer; cRes[r] = long('Valeur de ' + x.nom);
    });
    const lignes = [
      { id: 'paralleles', titre: 'On sait que', contenu: texte('Les droites ({' + N('p1') + '}) et ({' + N('p2') + '}) sont parallèles.'), champs: objet([['p1', long('Nom de la première droite', { max: 2 })], ['p2', long('Nom de la deuxième droite', { max: 2 })]]), solution: sPar, verifier: jugerAvec(sPar, { noms: objet([['p1', 'droite'], ['p2', 'droite']]), echangeables: [[N('p1'), N('p2')]] }) },
      { id: 'rapports', titre: 'D’après le théorème de Thalès', contenu: function (champ) { return [MEP.rapports(3, champ, { prefixe: p })]; }, champs: MEP.champsRapports(3, { prefixe: p }), solution: enLettres, verifier: quotients(p), explication: 'Les côtés des triangles ' + d.petit + ' et ' + d.grand + ' se correspondent deux à deux.' },
      { id: 'nombres', titre: 'On remplace', contenu: function (champ) { return [MEP.rapports(3, champ, { prefixe: p + 'v' })]; }, champs: MEP.champsRapports(3, { prefixe: p + 'v' }), solution: enNombres, verifier: quotients(p + 'v', { valeurs: nommees, remplacer: true }) },
      { id: 'calcul', pave: 'pose', titre: 'On calcule', contenu: function (champ) { return resultats.map(function (x, i) { return h2([x.nom + ' = ', champ(N('k' + (i + 1)))]); }); }, champs: cCalcul, solution: sCalcul, verifier: jugerAvec(sCalcul, { comparer: kCalcul }), explication: 'On utilise le quotient dont on connaît les deux longueurs : ' + resultats.map(function (x) { return x.nom + ' = ' + x.dit; }).join(' ; ') + '.' },
      { id: 'resultat', titre: 'Résultat', contenu: function (champ) { return finals.map(function (f) { return h2([f.nom + ' ' + f.signe + ' ', champ(f.champ), ' ' + unite + f.precision]); }); }, champs: cRes, solution: sRes, verifier: jugerAvec(sRes, { comparer: kRes }), explication: finals.map(function (f, i) { return f.nom + ' = ' + resultats[i].dit + (f.signe === '=' ? ' = ' : ' ≈ ') + f.solution + ' ' + unite + '.'; }).join(' ') }
    ];
    lignes.lettres = a.concat(b).filter(function (x, i, l) { return l.indexOf(x) === i; }).sort();
    return assembler(lignes, o);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
