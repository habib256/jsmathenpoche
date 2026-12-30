/*
 * equations-ecran.js — équation pas à pas, solutions, axe des solutions, balance (calculs : equations.js)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Mode d'emploi : guide-composants/equations-et-transformations.md.
//   Dessins : MEP.dessinerBalance(svg, o)   MEP.dessinerAxe(svg, o)   MEP.axe(intervalles, o)   MEP.expliquerPas(relation)   MEP.expliquerSysteme(equations, o)
//   Saisies : equations:pas   equations:solutions   equations:pesee   equations:balance   equations:axe
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('equations-ecran', { requiert: ['equations'] });
  MEP.saisies = MEP.saisies || {};
  const h = function (b, a, c) { return MEP.html(b, a, c); }, f = function (t, o) { return MEP.formule(t, null, o); };
  const val = function (v, q) { return typeof v === 'function' ? v(q) : v; };
  const crayon = function () { return function (t, p, j) { return MEP.montrerFormule(t, p, j); }; };
  const signalerPour = function (changer, moi) { // un composant bâti sur un autre : le pavé est pris au nom du premier
    const s = function () { changer(); };
    s.prendre = function () { if (changer.prendre && moi()) changer.prendre(moi()); };
    return s;
  };

  /* ---------- Équation pas à pas ---------- */

  const ligneVue = function (l, classe, marque) {
    return h('div', { 'class': 'eq-ligne ' + (classe || '') }, [h('span', { 'class': 'eq-gauche' }, f(l.g)), h('span', { 'class': 'eq-signe' }, l.s), h('span', { 'class': 'eq-droite' }, f(l.d)), h('span', { 'class': 'eq-marque' }, marque || '')]);
  };
  const indication = function (l) {
    return l.op ? h('p', { 'class': 'eq-note' }, ['↓ ' + MEP.direOperation(l.op, '').trim() + ' ', f(l.n), l.op === '+' || l.op === '−' ? ' aux deux membres' : ' les deux membres']) : l.op === '' ? h('p', { 'class': 'eq-note' }, '↓ on réduit chaque membre') : null;
  };
  // Résolution type, pour explication et aide.
  MEP.expliquerPas = function (relation) {
    const r = MEP.lireRelation(relation), n = h('div', { 'class': 'eq-pas eq-lecture' }, ligneVue(r));
    MEP.pasDe(relation).forEach(function (p) { n.append(indication({ op: p.operation, n: p.nombre })); n.append(ligneVue(p)); });
    return n;
  };
  const MESSAGES = { vide: 'Écris d’abord le nombre de l’opération !', ecriture: 'Ce nombre est mal écrit !', zero: 'On ne multiplie pas et on ne divise pas par 0 !', lettre: 'On multiplie ou on divise seulement par un nombre !' };

  MEP.saisies['equations:pas'] = function (options, q, changer) {
    const nom = options.nom || 'pas', depart = val(options.equation, q), R = MEP.lireRelation(depart), inegalite = R.s !== '=';
    if (R.code) throw new Error('Équation illisible : ' + depart);
    const x = R.pg.lettres().concat(R.pd.lettres())[0] || 'x', operations = val(options.operations, q) || ['+', '−', '×', '÷'], N = nom + '-nombre', G = nom + '-gauche', D = nom + '-droite';
    let lignes = [], op = null, signe = inegalite ? '' : '=', bloque = false, gelee = false, refus = 0, composant = null;
    const champs = {};
    if (operations.length) champs[N] = { max: 8, etiquette: 'Nombre de l’opération' };
    champs[G] = { max: options.max || 16, etiquette: 'Membre de gauche' };
    champs[D] = { max: options.max || 16, etiquette: 'Membre de droite' };
    const dedans = MEP.saisies.expressions({ type: 'expressions', lettres: [x], avec: options.avec || ['/', ','], champs: champs }, q, (function () { const s = signalerPour(function () { dire.textContent = ''; noeud.classList.remove('faute'); rafraichir(); changer(); }, function () { return composant; }); return s; })());
    const historique = h('div', { 'class': 'eq-historique' }), prevue = h('div', { 'class': 'eq-prevue', 'aria-live': 'polite' }), dire = h('p', { 'class': 'eq-dire', role: 'status' });
    const bouton = function (texte, etiquette, clic, classe) {
      const b = h('button', { type: 'button', 'class': 'touche ' + (classe || ''), clic: function () { if (!bloque) clic(); } }, texte);
      if (etiquette) b.setAttribute('aria-label', etiquette);
      return b;
    };
    const NOMS = { '+': 'Ajouter aux deux membres', '−': 'Soustraire aux deux membres', '×': 'Multiplier les deux membres', '÷': 'Diviser les deux membres' };
    const boutons = operations.map(function (o) { const b = bouton(o, NOMS[o], function () { op = op === o ? null : o; dire.textContent = ''; rafraichir(); }, 'eq-op'); b.setAttribute('data-op', o); b.setAttribute('aria-pressed', 'false'); return b; });
    const ordre = ['', '<', '>', '≤', '≥'];
    const sens = inegalite ? bouton('…', '', function () { signe = ordre[ordre.indexOf(signe) + 1] || '<'; rafraichir(); noeud.classList.remove('faute'); changer(); }, 'eq-sens') : h('span', { 'class': 'eq-signe' }, '=');
    const lu = function () { const r = dedans.lire(); return { n: r[N] || '', g: r[G], d: r[D], s: signe }; };
    const derniere = function () { const l = lignes[lignes.length - 1] || R; return l.g + l.s + l.d; };
    const texte = function (l) { return l.g + ' ' + l.s + ' ' + l.d; };
    const valeur = function () { // une ligne complète, pas encore ajoutée, compte aussi
      const b = lu();
      return lignes.map(texte).concat(!gelee && b.g && b.d && b.s ? texte(b) : []).join(' ; ');
    };
    const vider = function () { const v = {}; Object.keys(champs).forEach(function (n) { v[n] = ''; }); dedans.remplir(v); op = null; signe = inegalite ? '' : '='; };
    const refuser = function (t) { dire.textContent = t; };
    const ajouter = function () {
      const b = lu(), o = op && b.n ? MEP.operer(derniere(), op, b.n) : null;
      if (!b.g || !b.d) return refuser('Écris les deux membres de la nouvelle ligne !');
      if (!b.s) return refuser('Choisis le sens de l’inégalité : touche les trois points !');
      const r = MEP.lireRelation(texte(b));
      if (r.code) return refuser('Cette ligne est mal écrite !');
      if (o && o.code) return refuser(MESSAGES[o.code]);
      if (options.controle === true || options.controle > refus) { // vrai : sans limite ; nombre : autant de lignes refusées, puis plus de contrôle
        const avant = MEP.lireRelation(derniere()), but = o ? o.reduits : { g: avant.pg.texte(), d: avant.pd.texte(), s: avant.s };
        const g = r.pg.egale(MEP.polynome(but.g)), d = r.pd.egale(MEP.polynome(but.d));
        const seule = o ? null : MEP.verifierPas(texte(b), derniere(), { fin: false }).code; // sans opération choisie, toute ligne équivalente convient
        const t = seule ? { juste: '', sens: 'Regarde bien le sens de l’inégalité !' }[seule] === undefined ? 'Cette ligne n’a pas les mêmes solutions que la précédente !' : { juste: '', sens: 'Regarde bien le sens de l’inégalité !' }[seule] : !g && !d ? 'Les deux membres sont faux !' : !g ? 'Le membre de gauche est faux !' : !d ? 'Le membre de droite est faux !' : r.s !== but.s ? 'Regarde bien le sens de l’inégalité !' : '';
        if (t) { refus++; return refuser(t); }
      }
      lignes.push({ op: o ? op : null, n: b.n, g: b.g, s: b.s, d: b.d });
      vider();
      dire.textContent = '';
      rafraichir();
      if (dedans.activer) dedans.activer();
      changer();
    };
    const effacer = function (tout) { if (tout) lignes = []; else lignes.pop(); vider(); dire.textContent = ''; rafraichir(); changer(); };
    const annuler = bouton('Annuler la ligne', 'Annuler la dernière ligne', function () { effacer(false); }), recommencer = bouton('Recommencer', 'Effacer toutes les lignes', function () { effacer(true); });
    const travail = h('div', { 'class': 'eq-travail' }, [
      operations.length ? h('div', { 'class': 'eq-operation' }, [h('span', {}, 'Opération sur les deux membres : ')].concat(boutons, dedans.elements[N])) : '',
      prevue,
      h('div', { 'class': 'eq-saisie' }, [h('span', { 'class': 'eq-gauche' }, dedans.elements[G]), sens, h('span', { 'class': 'eq-droite' }, dedans.elements[D])]),
      h('div', { 'class': 'eq-actions' }, [bouton('Ajouter la ligne', '', ajouter, 'eq-ajouter'), annuler, recommencer]), dire]);
    const noeud = h('div', { 'class': 'eq-pas', 'data-champ': nom, 'data-manipuler': options.type, role: 'group', 'aria-label': 'Résolution pas à pas' }, [historique, travail]);
    function rafraichir(marques) {
      if (!historique) return;
      MEP.vider(historique);
      historique.append(ligneVue(R, 'eq-depart'));
      lignes.forEach(function (l, i) { const t = indication(l); if (t) historique.append(t); historique.append(ligneVue(l, marques && marques[i] ? 'faute' : '', marques && marques[i] ? '✗' : '')); });
      boutons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-op') === op)); });
      MEP.vider(prevue);
      if (op) {
        const n = lu().n, r = n ? MEP.operer(derniere(), op, n) : null;
        if (r && !r.code) prevue.append(ligneVue({ g: r.g, s: inegalite ? '…' : '=', d: r.d }), h('p', { 'class': 'eq-note' }, inegalite ? 'Réduis chaque membre et choisis le sens de l’inégalité.' : 'Réduis chaque membre.'));
        else prevue.append(h('p', { 'class': 'eq-note' }, r && r.code !== 'vide' ? MESSAGES[r.code] : 'Écris le nombre : ' + MEP.direOperation(op, '…')));
      }
      if (inegalite) { sens.textContent = signe || '…'; sens.setAttribute('aria-label', signe ? 'Sens de l’inégalité : ' + { '<': 'inférieur à', '>': 'supérieur à', '≤': 'inférieur ou égal à', '≥': 'supérieur ou égal à' }[signe] : 'Choisir le sens de l’inégalité'); }
      annuler.disabled = recommencer.disabled = !lignes.length;
      noeud.setAttribute('data-valeur', valeur());
    }
    rafraichir();
    const elements = {};
    elements[nom] = noeud;
    composant = {
      elements: elements, ou: 'consigne', bloc: dedans.bloc,
      lire: function () { const r = {}; r[nom] = valeur(); return r; },
      clavier: function (e) { return dedans.clavier(e); },
      marquer: function (fautes) {
        const m = {};
        fautes.forEach(function (n) { if (n.indexOf(nom + ':') === 0) m[n.slice(nom.length + 1)] = true; else if (n === nom) noeud.classList.add('faute'); });
        rafraichir(m);
        if (m[lignes.length]) [G, D].forEach(function (c) { dedans.marquer([c]); });
      },
      corriger: function (bonnes) {
        if (!(nom in bonnes)) return;
        const donnee = valeur(), juste = donnee && MEP.verifierPas(donnee, depart, options).code === 'juste', l = MEP.lignesDePas(donnee), v = donnee ? MEP.verifierPas(donnee, depart, options) : null;
        travail.hidden = true;
        noeud.classList.add('corrigee');
        noeud.classList.remove('faute');
        MEP.vider(historique);
        if (juste) { historique.append(ligneVue(R, 'eq-depart')); l.forEach(function (t) { historique.append(ligneVue(MEP.lireRelation(t), 'bon')); }); noeud.classList.add('bon'); }
        else {
          if (l.length) historique.append(h('div', { 'class': 'eq-ancienne' }, [h('p', { 'class': 'eq-note' }, 'Ta résolution :')].concat(l.map(function (t, i) { const r = MEP.lireRelation(t); return r.code ? h('p', { 'class': 'eq-note' }, [h('s', {}, t), ' ✗']) : ligneVue(r, i === v.ligne ? 'faute' : '', i === v.ligne ? (v.code === 'inacheve' ? '…' : '✗') : ''); }))));
          historique.append(h('p', { 'class': 'eq-note' }, 'Correction :'));
          if (bonnes[nom] === MEP.solutionPas(depart)) historique.append(MEP.expliquerPas(depart));
          else { historique.append(ligneVue(R, 'eq-depart')); MEP.lignesDePas(bonnes[nom]).forEach(function (t) { historique.append(ligneVue(MEP.lireRelation(t))); }); }
        }
        noeud.setAttribute('data-valeur', bonnes[nom]);
      },
      bloquer: function () { // la ligne écrite mais pas ajoutée reste visible dans l'historique
        const b = lu();
        if (!gelee && b.g && b.d && b.s) { lignes.push({ op: op && b.n && !MEP.operer(derniere(), op, b.n).code ? op : null, n: b.n, g: b.g, s: b.s, d: b.d }); gelee = true; if (!noeud.classList.contains('corrigee')) rafraichir(); }
        bloque = true; dedans.bloquer(); travail.hidden = true;
      },
      activer: dedans.activer, lacher: dedans.lacher
    };
    return composant;
  };
  MEP.saisies['equations:pas'].gestes = true;
  MEP.fautesPas = function (r, relation, options) { const v = MEP.verifierPas(r, relation, options); return v.ligne >= 0 && v.code !== 'juste' ? [((options || {}).nom || 'pas') + ':' + v.ligne] : []; };

  /* ---------- Solutions d'une équation ---------- */

  // Un composant fait de champs : le pavé est posé à la place habituelle.
  const emboiter = function (noeud, definition, q, changer, garnir) {
    let moi = null;
    const dedans = MEP.creerSaisie(definition, q, signalerPour(changer, function () { return moi; }));
    garnir(dedans.champ);
    const zones = { consigne: noeud, reponse: h('div', {}) };
    dedans.installer(zones);
    moi = { ou: 'consigne', bloc: zones.reponse, lire: dedans.lire, clavier: dedans.clavier, marquer: dedans.marquer, corriger: dedans.corriger, bloquer: dedans.bloquer, activer: dedans.activer, lacher: dedans.lacher, remplir: dedans.remplir };
    return moi;
  };
  const MOTS = ['aucune solution', 'une solution', 'deux solutions', 'trois solutions'];
  MEP.saisies['equations:solutions'] = function (options, q, changer) {
    const max = val(options.max, q) || 2, x = val(options.lettre, q) || 'x', champs = {}, valeurs = {}, choix = [];
    const phrase = function (n) { let t = ''; for (let i = 1; i <= n; i++) t += (i > 1 ? ' ou ' : '') + '{x' + i + '}'; return t; };
    const contenu = function (n) { return function (champ) { return phrase(n).split(/\{x(\d)\}/).map(function (t, i) { return i % 2 ? h('span', { 'class': 'eq-solution' }, [f(x), ' = ', champ('s' + t)]) : t; }).filter(function (t) { return t !== ''; }); }; };
    const direct = options.choisir === false;
    if (!direct) {
      if (options.aucune !== false) choix.push(['0', MOTS[0]]);
      for (let i = 1; i <= max; i++) choix.push([String(i), MOTS[i]]);
      if (options.toutes) choix.push(['toutes', 'tous les nombres']);
      choix.forEach(function (c) { valeurs[c[0]] = Number(c[0]) ? contenu(Number(c[0])) : function () { return []; }; });
      champs.nombre = { choix: choix, boutons: true, etiquette: 'Nombre de solutions' };
    }
    for (let i = 1; i <= max; i++) champs['s' + i] = { max: options.taille || 8, etiquette: max > 1 ? 'Solution ' + i : 'Solution' };
    const noeud = h('div', { 'class': 'eq-solutions' });
    const c = emboiter(noeud, { type: 'champs', touches: options.touches || function () { return MEP.touchesReel(',−/'); }, curseur: true, montrer: crayon(), champs: champs, selon: direct ? [] : { champ: 'nombre', valeurs: valeurs } }, q, changer, function (champ) {
      if (direct) contenu(max)(champ).forEach(function (t) { noeud.append(t); });
      else noeud.append(h('div', {}, champ('nombre')), h('div', { 'class': 'eq-valeurs' }, champ('zone:selon')));
    });
    c.elements = { };
    c.elements[options.nom || 'solutions'] = noeud;
    return c;
  };

  /* ---------- Balance ---------- */

  const FORMES = { x: 'disque', y: 'triangle' }; // les autres lettres : losange ; les nombres : carré
  const comptes = function (texte) { // { x: 2, y: 1, '': 5 }
    const p = MEP.polynome(texte), r = {};
    if (!p) throw new Error('Plateau illisible : ' + texte);
    p.lettres().forEach(function (l) { r[l] = Number(p.terme(l).num) / Number(p.terme(l).den); });
    r[''] = p.terme('');
    return r;
  };
  const piece = function (g, x, y, lettre, texte) { // posée sur y, centrée en x
    const e = MEP.svg('g', { 'class': 'bal-piece bal-' + (lettre ? FORMES[lettre] || 'losange' : 'carre') }, g), n = function (d) { MEP.svg('path', { d: d }, e); };
    if (!lettre) { const l = Math.max(17, 7 + 6.5 * texte.length); n('M' + (x - l) + ' ' + (y - 34) + 'h' + 2 * l + 'v34h' + -2 * l + 'z'); }
    else if (FORMES[lettre] === 'disque') MEP.svg('circle', { cx: x, cy: y - 18, r: 18 }, e);
    else if (FORMES[lettre] === 'triangle') n('M' + (x - 21) + ' ' + y + 'L' + x + ' ' + (y - 38) + 'L' + (x + 21) + ' ' + y + 'z');
    else n('M' + (x - 21) + ' ' + (y - 19) + 'L' + x + ' ' + (y - 38) + 'L' + (x + 21) + ' ' + (y - 19) + 'L' + x + ' ' + y + 'z');
    MEP.svg('text', { x: x, y: y - (FORMES[lettre] === 'triangle' ? 12 : 17), dy: '.35em' }, e, texte);
  };
  const charger = function (g, cx, y, texte) { // les poids d'un plateau, rangés par cinq
    const c = comptes(texte), l = [];
    Object.keys(c).filter(Boolean).forEach(function (x) { if (c[x] > 0 && c[x] <= 6 && c[x] % 1 === 0) for (let i = 0; i < c[x]; i++) l.push([x, x]); else if (c[x]) l.push([x, MEP.polynome(texte).terme(x).num === BigInt(1) ? x : MEP.ecrireQuotient(MEP.polynome(texte).terme(x)) + x]); });
    if (!c[''].egale(0)) l.push(['', MEP.ecrireQuotient(c[''])]);
    l.forEach(function (p, i) { const r = Math.floor(i / 5), n = Math.min(5, l.length - 5 * r); piece(g, cx + ((i % 5) - (n - 1) / 2) * 44, y - 38 * r, p[0], p[1]); });
  };
  const ETATS = { bloque: 'Balance bloquée', gauche: 'La balance penche à gauche.', droite: 'La balance penche à droite.', equilibre: 'La balance est en équilibre.' };
  // svg de 720 × 300. o : gauche, droite (textes : '2x+1'), etat : bloque gauche droite equilibre, etiquettes (true), texte (true : l'état est écrit)
  // -> { pencher(etat), charger(gauche, droite) }
  MEP.dessinerBalance = function (svg, o) {
    const g = MEP.svg('g', { 'class': 'balance' }, svg);
    MEP.svg('path', { 'class': 'bal-pied', d: 'M352 60h16l6 206h46v12H300v-12h46z' }, g);
    const fleau = MEP.svg('g', { 'class': 'bal-fleau' }, g);
    MEP.svg('path', { d: 'M130 56L360 50L590 56V64L360 70L130 64z' }, fleau);
    MEP.svg('path', { 'class': 'bal-aiguille', d: 'M354 60L360 14L366 60z' }, fleau);
    MEP.svg('path', { 'class': 'bal-repere', d: 'M360 4v10M330 12l4 8M390 12l-4 8' }, g);
    MEP.svg('circle', { 'class': 'bal-axe', cx: 360, cy: 60, r: 7 }, g);
    const cales = MEP.svg('path', { 'class': 'bal-cale', d: 'M300 266l10 -190h12l10 190zM420 266l-10 -190h-12l-10 190z' }, g), etat = MEP.svg('text', { 'class': 'bal-etat', x: 360, y: 296 }, g);
    const plateaux = [130, 590].map(function (x) {
      const p = MEP.svg('g', { 'class': 'bal-plateau' }, g);
      MEP.svg('path', { 'class': 'bal-fil', d: 'M' + x + ' 60L' + (x - 112) + ' 206M' + x + ' 60L' + (x + 112) + ' 206' }, p);
      MEP.svg('path', { 'class': 'bal-coupe', d: 'M' + (x - 122) + ' 206h244q-18 18 -60 18h-124q-42 0 -60 -18z' }, p);
      return { x: x, g: p, poids: MEP.svg('g', {}, p), nom: MEP.svg('g', {}, p) };
    });
    const b = {
      charger: function (gauche, droite) {
        [gauche, droite].forEach(function (t, i) {
          const p = plateaux[i];
          MEP.vider(p.poids); MEP.vider(p.nom);
          charger(p.poids, p.x, 205, t);
          if (o.etiquettes !== false) p.nom.append(MEP.formuleSvg(t, { x: p.x, y: 248, taille: 24, ancre: 'milieu' }));
        });
        g.setAttribute('aria-label', 'Plateau de gauche : ' + gauche + '. Plateau de droite : ' + droite + '.');
      },
      pencher: function (e) {
        const a = e === 'gauche' ? -6 : e === 'droite' ? 6 : 0;
        fleau.style.transform = 'rotate(' + a + 'deg)';
        plateaux.forEach(function (p, i) { p.g.style.transform = 'translate(0, ' + (i ? 1 : -1) * a * 4 + 'px)'; });
        cales.setAttribute('visibility', e === 'bloque' ? 'visible' : 'hidden');
        etat.textContent = o.texte === false ? '' : ETATS[e];
      }
    };
    g.setAttribute('role', 'img');
    b.charger(o.gauche, o.droite);
    b.pencher(o.etat || 'bloque');
    return b;
  };
  const feuilleBalance = function () { return MEP.svg('svg', { viewBox: '0 0 720 304', 'class': 'eq-balance' }); };

  // 2x+1 et { x: '3' } -> '2×3+1'
  MEP.substituer = function (texte, valeurs) {
    return MEP.jetonsFormule(texte).map(function (j, i, l) {
      if (j.t !== 'lettre' || !(j.v in valeurs)) return j.t === 'expo' ? texte.substr(j.i, j.n) : texte.substr(j.i, j.n);
      const a = l[i - 1], v = valeurs[j.v];
      return (a && /^(nombre|lettre|ferme)$/.test(a.t) ? '×' : '') + (/^−|\//.test(v) ? '(' + v + ')' : v);
    }).join('');
  };
  MEP.saisies['equations:pesee'] = function (options, q, changer) {
    const nom = options.nom || 'x', x = val(options.lettre, q) || 'x', gauche = val(options.gauche, q), droite = val(options.droite, q), svg = feuilleBalance(), b = MEP.dessinerBalance(svg, { gauche: gauche, droite: droite });
    const calculs = h('div', { 'class': 'eq-calculs', role: 'status' }), champs = {}, noeud = h('div', { 'class': 'eq-pesee' }, svg);
    champs[nom] = { max: options.taille || 5, etiquette: 'Valeur de ' + x };
    const c = emboiter(noeud, { type: 'champs', touches: options.touches || function () { return MEP.touchesReel(','); }, champs: champs }, q, function () { b.pencher('bloque'); MEP.vider(calculs); changer(); }, function (champ) {
      noeud.append(h('div', { 'class': 'eq-essai' }, [h('span', {}, [f(x), ' = ', champ(nom)]), h('button', { type: 'button', 'class': 'touche eq-peser', clic: peser }, 'Pesée')]), calculs);
    });
    function peser() {
      const v = c.lire()[nom], r = v ? MEP.lireNombre(v) : null, valeurs = {};
      MEP.vider(calculs);
      if (!r || !r.valeur) { calculs.append(h('p', {}, v ? 'Ce nombre est mal écrit !' : 'Écris un nombre avant de peser !')); return; }
      valeurs[x] = v;
      [['À gauche', gauche], ['À droite', droite]].forEach(function (l) { calculs.append(h('p', {}, [l[0] + ' : ', f(MEP.substituer(l[1], valeurs) + ' = ' + MEP.reel(MEP.substituer(l[1], valeurs)).texte())])); });
      b.pencher(MEP.etatBalance(gauche, droite, valeurs));
    }
    c.elements = {};
    c.elements[options.place || 'balance'] = noeud;
    const corriger = c.corriger, bloquer = c.bloquer;
    c.corriger = function (r) { corriger(r); peser(); };
    c.bloquer = function () { bloquer(); noeud.classList.add('bloquee'); };
    return c;
  };

  MEP.saisies['equations:balance'] = function (options, q, changer) {
    const nom = options.nom || 'balance', masses = val(options.masses, q) || ['x', '1'], valeurs = val(options.valeurs, q), cotes = options.plateaux ? [options.plateaux] : ['gauche', 'droite'];
    const debut = { gauche: val(options.gauche, q) || '0', droite: val(options.droite, q) || '0' };
    let ici = Object.assign({}, debut), touche = false, bloque = false, etat = 'bloque';
    const svg = feuilleBalance(), b = MEP.dessinerBalance(svg, { gauche: ici.gauche, droite: ici.droite, etiquettes: options.etiquettes }), noeud = h('div', { 'class': 'eq-masses', 'data-champ': nom, 'data-manipuler': options.type }, svg);
    const signaler = changer;
    changer = function () { noeud.classList.remove('faute'); signaler(); };
    const changerMasse = function (cote, m, sens) {
      const suite = Object.assign({}, ici), l = cote === 'deux' ? ['gauche', 'droite'] : [cote];
      l.forEach(function (c) { const p = MEP.polynome(ici[c]); suite[c] = (sens > 0 ? p.plus(m) : p.moins(m)).texte(); });
      let refus = ''; // une touche sans effet dit pourquoi
      l.forEach(function (c) { const p = MEP.polynome(suite[c]); p.lettres().concat('').forEach(function (x) { const t = p.terme(x); if (t.compare(0) < 0) refus = 'Il n’y a pas ' + ACCORD(m).replace('une', 'de') + ' à retirer' + (l.length > 1 ? ' des deux côtés' : '') + '.'; else if (x && t.compare(6) > 0) refus = 'Pas plus de 6 masses ' + x + ' par plateau.'; }); });
      note.textContent = refus;
      note.hidden = !refus;
      if (refus) return;
      ici = suite;
      touche = true;
      etat = 'bloque';
      montrer();
      changer();
    };
    const note = h('p', { 'class': 'eq-note eq-refus', role: 'status', hidden: '' });
    const ACCORD = function (m) { return /\d/.test(m) ? 'une masse de ' + m : 'une masse ' + m; };
    const rangee = function (cote, m) {
      const b2 = function (s) {
        const b3 = h('button', { type: 'button', 'class': 'touche', 'data-cote': cote, 'data-masse': m, 'data-sens': s, 'aria-label': (s > 0 ? 'Ajouter ' : 'Retirer ') + ACCORD(m) + (cote === 'deux' ? ' des deux côtés' : ' à ' + cote), clic: function () { if (!bloque) changerMasse(cote, m, s); } }, s > 0 ? '+' : '−');
        return b3;
      };
      const p = MEP.svg('svg', { viewBox: '-26 -40 52 42', width: 52, height: 42, 'aria-hidden': 'true' });
      piece(p, 0, 0, /\d/.test(m) ? '' : m, m);
      return h('div', { 'class': 'eq-rangee' }, options.ajouter === false ? [b2(-1), p] : [b2(-1), p, b2(1)]);
    };
    const commandes = h('div', { 'class': 'eq-commandes' }, options.ensemble ? h('div', { 'class': 'eq-cote' }, [h('p', {}, 'Des deux côtés')].concat(masses.map(function (m) { return rangee('deux', m); })))
      : cotes.map(function (c) { return h('div', { 'class': 'eq-cote' }, [h('p', {}, 'Plateau de ' + c)].concat(masses.map(function (m) { return rangee(c, m); }))); }));
    const actions = h('div', { 'class': 'eq-actions' }, [valeurs ? h('button', { type: 'button', 'class': 'touche eq-peser', clic: function () { if (bloque) return; etat = MEP.etatBalance(ici.gauche, ici.droite, valeurs); montrer(); } }, 'Vérifier l’équilibre') : '',
      h('button', { type: 'button', 'class': 'touche', clic: function () { if (bloque) return; ici = Object.assign({}, debut); touche = false; etat = 'bloque'; note.hidden = true; montrer(); changer(); } }, 'Recommencer')]);
    noeud.append(commandes, note, actions);
    const valeur = function () { return touche ? ici.gauche + '|' + ici.droite : ''; };
    function montrer() { b.charger(ici.gauche, ici.droite); b.pencher(options.etat && etat === 'bloque' ? options.etat : etat); noeud.setAttribute('data-valeur', valeur()); }
    montrer();
    const elements = {};
    elements[nom] = noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = valeur(); return r; },
      clavier: function () { return false; },
      marquer: function (l) { if (l.indexOf(nom) >= 0) noeud.classList.add('faute'); },
      corriger: function (bonnes) {
        if (!(nom in bonnes)) return;
        const donnee = valeur(), r = MEP.lireBalance(bonnes[nom]), juste = MEP.comparerBalance(donnee, bonnes[nom]) === 'juste';
        noeud.classList.remove('faute');
        if (donnee && !juste) noeud.append(h('p', { 'class': 'eq-note' }, ['Ta réponse : ', h('s', {}, [f(ici.gauche), ' | ', f(ici.droite)])]));
        ici = { gauche: r.gauche, droite: r.droite };
        touche = true;
        if (valeurs) etat = MEP.etatBalance(r.gauche, r.droite, valeurs);
        montrer();
        noeud.setAttribute('data-valeur', bonnes[nom]);
      },
      bloquer: function () { bloque = true; commandes.hidden = actions.hidden = note.hidden = true; }
    };
  };
  MEP.saisies['equations:balance'].gestes = true;

  /* ---------- Axe des solutions ---------- */

  const approche = function (t) { // pour dessiner seulement
    const r = MEP.reel(t.replace(/-/g, '−').replace(/\./g, ','));
    return Number(MEP.saisi(r.arrondi(4)).replace('−', '-').replace(',', '.'));
  };
  const versMachine = function (t) { return t.replace(/−/g, '-').replace(/,/g, '.'); }, versEleve = function (t) { return t.replace(/-/g, '−').replace(/\./g, ','); };
  // Place des bornes : o.min et o.max donnent un axe gradué ; sans eux, les bornes (dans l'ordre) sont réparties régulièrement.
  const echelle = function (o) {
    const a = o.x0 + 34, b = o.x1 - 46, bornes = (o.bornes || []).map(versMachine);
    if (o.min !== undefined) return function (t) { return a + (approche(t) - o.min) * (b - a) / (o.max - o.min); };
    return function (t) { return a + (bornes.indexOf(versMachine(t)) + 1) * (b - a) / (bornes.length + 1); };
  };
  const crochet = function (g, x, y, sens, haut, classe) { const l = sens === '[' ? 11 : -11; return MEP.svg('path', { 'class': 'axe-crochet ' + (classe || ''), d: 'M' + (x + l) + ' ' + (y - haut) + 'H' + x + 'V' + (y + haut) + 'H' + (x + l) }, g); };
  const bande = function (g, X, o, intervalles, y, haut, classe) { // partie coloriée, hachurée, et ses crochets
    const l = MEP.lireIntervalles(intervalles).liste;
    l.forEach(function (i) {
      const a = i.a.infini ? o.x0 : X(i.a.texte), b = i.b.infini ? o.x1 - 14 : X(i.b.texte);
      let d = '';
      for (let x = a + 6; x < b - 4; x += 12) d += 'M' + x.toFixed(1) + ' ' + (y + 7) + 'l' + Math.min(8, b - x - 1).toFixed(1) + ' -14';
      MEP.svg('path', { 'class': 'axe-partie ' + classe, d: 'M' + a + ' ' + y + 'H' + b }, g);
      MEP.svg('path', { 'class': 'axe-hachures ' + classe, d: d || 'M' + a + ' ' + y }, g);
      if (!i.a.infini) crochet(g, a, y, i.ouvertA ? ']' : '[', haut, classe);
      if (!i.b.infini && !(l.length && a === b)) crochet(g, b, y, i.ouvertB ? '[' : ']', haut, classe);
    });
  };
  // o : x0, x1, y (30, 690, 80), min, max, pas, etiquettes ('toutes' ou tous les n pas), bornes (textes à écrire sous l'axe), intervalles,
  //     bandes : [{ intervalles, nom }] une partie coloriée par inéquation, au-dessus de l'axe -> { X(texte), y }
  MEP.dessinerAxe = function (svg, options) {
    const o = Object.assign({ x0: 30, x1: 690, y: 80, pas: 1 }, options), y = o.y, g = MEP.svg('g', { 'class': 'axe-svg' }, svg), X = echelle(o);
    MEP.svg('path', { 'class': 'axe-ligne', d: 'M' + o.x0 + ' ' + y + 'H' + (o.x1 - 6) + 'M' + (o.x1 - 16) + ' ' + (y - 7) + 'L' + (o.x1 - 4) + ' ' + y + 'L' + (o.x1 - 16) + ' ' + (y + 7) }, g);
    const saut = o.etiquettes || 1, bornes = (o.bornes || []).map(versMachine);
    if (o.min !== undefined) for (let k = 0; o.min + k * o.pas <= o.max + 1e-9; k++) {
      const v = o.min + k * o.pas, t = String(Math.round(v * 1000) / 1000), x = X(t);
      MEP.svg('path', { 'class': 'axe-tiret', d: 'M' + x + ' ' + (y - 7) + 'v14' }, g);
      if (k % saut === 0 && !bornes.some(function (b) { return Math.abs(X(b) - x) < 26 && b !== t; }) && (o.graduer !== false)) MEP.svg('text', { 'class': 'axe-nombre', x: x, y: y + 46 }, g, versEleve(t));
    }
    bornes.forEach(function (b) {
      if (o.min === undefined || o.graduer === false || !Number.isInteger((approche(b) - o.min) / o.pas / saut)) {
        MEP.svg('path', { 'class': 'axe-tiret', d: 'M' + X(b) + ' ' + (y - 7) + 'v14' }, g);
        if (o.nombres !== false) g.append(MEP.formuleSvg(versEleve(b), { x: X(b), y: y + (/\//.test(b) ? 60 : 52), taille: 22, ancre: 'milieu', gras: true }));
      }
    });
    if (o.intervalles) bande(g, X, o, o.intervalles, y, o.haut || 22, 'axe-c1');
    (o.bandes || []).forEach(function (b, i) {
      const yb = y - 36 * (i + 1);
      bande(g, X, o, b.intervalles, yb, 12, 'axe-c' + (i + 1));
      if (b.nom) g.append(MEP.formuleSvg(b.nom, { x: o.x0 - 8, y: yb + 6, taille: 20, ancre: 'fin' }));
    });
    return { X: X, y: y, groupe: g };
  };
  // Dessin seul, pour un choix : MEP.axe(']-∞;2[', { bornes: ['2'] })
  MEP.axe = function (intervalles, options) {
    const o = Object.assign({ x0: 10, x1: 310, y: 34, nombres: true }, options), n = (o.bandes || []).length, l = MEP.lireIntervalles(intervalles || '∅').liste;
    // Les noms des bandes sont écrits à gauche de l'axe : il commence après le plus long, sauf si x0 est donné.
    if (n && !(options && options.x0 !== undefined)) o.x0 = Math.max(10, Math.min(150, Math.ceil(Math.max.apply(null, o.bandes.map(function (b) { return b.nom ? MEP.formuleSvg(b.nom, { taille: 20 }).largeur : 0; }))) + 14));
    if (!o.bornes) o.bornes = l.reduce(function (t, i) { return t.concat(i.a.infini ? [] : i.a.texte, i.b.infini || i.a.texte === i.b.texte ? [] : i.b.texte); }, []);
    o.y += 36 * n;
    const dire = function (l) { return !l.length ? 'aucune partie coloriée' : 'partie coloriée : ' + l.map(function (i) { return (i.a.infini ? 'à gauche de ' : 'de ' + versEleve(i.a.texte) + (i.ouvertA ? ' exclu' : ' compris') + ' ') + (i.b.infini ? 'vers la droite' : (i.a.infini ? '' : 'à ') + versEleve(i.b.texte) + (i.ouvertB ? ' exclu' : ' compris')); }).join(', puis '); };
    const dit = (o.bandes || []).map(function (b, i) { return (b.nom ? MEP.direFormule(b.nom) : 'ligne ' + (i + 1)) + ', ' + dire(MEP.lireIntervalles(b.intervalles || '∅').liste); }).concat(n && !l.length ? [] : dire(l)).join(' ; ');
    const svg = MEP.svg('svg', { viewBox: '0 0 320 ' + (o.y + (o.bornes.some(function (b) { return /\//.test(b); }) ? 82 : 62)), 'class': 'eq-axe', role: 'img', 'aria-label': 'Axe, ' + dit });
    MEP.dessinerAxe(svg, Object.assign({}, o, { intervalles: l.length ? intervalles : '' }));
    return svg;
  };

  MEP.saisies['equations:axe'] = function (options, q, changer) {
    const nom = options.nom || 'axe', fixes = val(options.bornes, q), min = val(options.min, q), max = val(options.max, q), pas = options.pas || 1, nombre = fixes ? fixes.length : val(options.nombre, q) || 2;
    const Y = 92, L = 720, s = MEP.surface(nom, options.type, L, 172, 'Axe des solutions'), svg = s.svg, base = { x0: 16, x1: 704, y: Y, min: min, max: max, pas: pas, bornes: fixes, etiquettes: options.etiquettes };
    if (!fixes && min === undefined) throw new Error('equations:axe : donne bornes, ou min et max');
    const signaler = changer;
    changer = function () { s.noeud.classList.remove('faute'); signaler(); };
    s.noeud.classList.add('eq-axe-saisie');
    const dessus = MEP.svg('g', {}, null), X = MEP.dessinerAxe(svg, base).X;
    svg.append(dessus);
    let bornes = [], parties = [false], active = 0, aucune = false, touche = false; // bornes : { v, c } ; parties : une de plus que de bornes
    const depart = function () { bornes = (fixes || []).map(function (b) { return { v: versMachine(b), c: '' }; }); parties = bornes.map(function () { return false; }).concat(false); active = 0; aucune = touche = false; };
    depart();
    const valeur = function () {
      if (aucune) return '∅';
      if (!touche) return '';
      const l = [];
      for (let i = 0; i < parties.length; i++) if (parties[i]) {
        let j = i;
        while (parties[j + 1]) j++;
        const a = bornes[i - 1], b = bornes[j];
        l.push((a ? a.c || '?' : ']') + (a ? a.v : '-∞') + ';' + (b ? b.v : '+∞') + (b ? b.c || '?' : '['));
        i = j;
      }
      return l.length ? l.join(' ∪ ') : '?';
    };
    const nombreDit = function (t) { return versEleve(t); };
    const montrer = function (foyer) {
      MEP.vider(dessus);
      const xs = [16].concat(bornes.map(function (b) { return X(b.v); }), 690);
      parties.forEach(function (p, i) {
        const a = xs[i], b = xs[i + 1], g = MEP.svg('g', { 'class': 'axe-zone' + (p ? ' choisi' : ''), tabindex: s.bloquee ? -1 : 0, role: 'button', 'aria-pressed': String(p), 'data-partie': i,
          'aria-label': 'Partie de l’axe ' + (bornes[i - 1] ? 'à droite de ' + nombreDit(bornes[i - 1].v) : 'la plus à gauche') + (bornes[i] ? ', à gauche de ' + nombreDit(bornes[i].v) : '') }, dessus);
        MEP.svg('rect', { 'class': 'axe-fond', x: a, y: Y - 60, width: Math.max(1, b - a), height: 92 }, g);
        if (p) { let d = ''; for (let x = a + 6; x < b - 4; x += 12) d += 'M' + x + ' ' + (Y + 7) + 'l' + Math.min(8, b - x - 1) + ' -14'; MEP.svg('path', { 'class': 'axe-partie axe-c1', d: 'M' + a + ' ' + Y + 'H' + b }, g); MEP.svg('path', { 'class': 'axe-hachures axe-c1', d: d }, g); }
        g.addEventListener('keydown', function (e) { if (e.key === ' ' && !s.bloquee) { e.preventDefault(); e.stopPropagation(); colorier(i); montrer('[data-partie="' + i + '"]'); } });
      });
      bornes.forEach(function (b, i) {
        const x = X(b.v), g = MEP.svg('g', { 'class': 'axe-borne prise' + (i === active && !fixes && !s.bloquee ? ' actif' : ''), tabindex: s.bloquee ? -1 : 0, role: 'button', 'data-borne': i, 'aria-label': 'Crochet en ' + nombreDit(b.v) + ' : ' + (b.c ? b.c === '[' ? 'tourné vers la droite' : 'tourné vers la gauche' : 'à choisir') }, dessus);
        MEP.svg('rect', { 'class': 'axe-main', x: x - 27, y: Y - 32, width: 54, height: 64, rx: 8 }, g);
        if (b.c) crochet(g, x, Y, b.c, 24, 'axe-c1'); else { MEP.svg('circle', { 'class': 'axe-vide', cx: x, cy: Y, r: 17 }, g); MEP.svg('text', { 'class': 'axe-question', x: x, y: Y, dy: '.35em' }, g, '?'); }
        g.addEventListener('keydown', function (e) { if (e.key === ' ' && !s.bloquee) { e.preventDefault(); e.stopPropagation(); active = i; tourner(i); montrer('[data-borne="' + i + '"]'); } });
      });
      if (aucune) MEP.svg('text', { 'class': 'axe-aucune', x: 360, y: Y - 52 }, dessus, 'Aucune solution');
      if (boutonAucune) boutonAucune.setAttribute('aria-pressed', String(aucune));
      s.noeud.setAttribute('data-valeur', valeur());
      if (foyer) { const e = dessus.querySelector(foyer); if (e) e.focus(); }
    };
    const colorier = function (i) { parties[i] = !parties[i]; touche = true; aucune = false; montrer(); changer(); };
    const tourner = function (i) { bornes[i].c = bornes[i].c === '[' ? ']' : '['; touche = true; aucune = false; montrer(); changer(); };
    const libre = function (v, sauf) { return !bornes.some(function (b, i) { return i !== sauf && Number(b.v) === v; }); };
    const ranger = function () { const a = bornes[active]; bornes.sort(function (b, c) { return Number(b.v) - Number(c.v); }); active = bornes.indexOf(a); };
    const poser = function (v) { // une borne de plus : la partie qu'elle coupe garde sa couleur des deux côtés
      if (v < min || v > max || !libre(v, -1) || bornes.length >= nombre) return false;
      const i = bornes.filter(function (b) { return Number(b.v) < v; }).length;
      bornes.splice(i, 0, { v: String(v), c: '' });
      parties.splice(i, 0, parties[i]);
      active = i; touche = true; aucune = false;
      montrer(); changer();
      return true;
    };
    const deplacer = function (i, v) { if (v < min || v > max || !libre(v, i) || Number(bornes[i].v) === v) return; active = i; bornes[i].v = String(v); ranger(); touche = true; montrer(); changer(); };
    const enlever = function () { if (!bornes[active]) return; parties.splice(active, 2, parties[active] || parties[active + 1]); bornes.splice(active, 1); active = Math.max(0, active - 1); touche = bornes.length > 0 || parties.some(Boolean); montrer(); changer(); };
    const graduation = function (x) { return Math.round((min + Math.round((x - X(String(min))) / (X(String(max)) - X(String(min))) * (max - min) / pas) * pas) * 1000) / 1000; };
    const proche = function (x, loin) { let r = -1, d = loin; bornes.forEach(function (b, i) { const e = Math.abs(X(b.v) - x); if (e < d) { d = e; r = i; } }); return r; };
    let debut = null, tenue = -1;
    s.glisser(svg, function (p) {
      debut = p;
      tenue = fixes || p[1] < Y - 34 ? -1 : proche(p[0], 28);
      return function (r) { if (tenue >= 0) { deplacer(tenue, graduation(r[0])); tenue = active; } };
    }, function (p, appui, annule) {
      if (!appui || annule) return;
      const i = proche(debut[0], 28), bas = debut[1] > Y + 32;
      if (bas && !fixes) { const v = graduation(debut[0]); if (!libre(v, -1)) { active = proche(debut[0], 60); montrer(); } else if (!poser(v) && bornes.length) deplacer(proche(debut[0], 1e4), v); }
      else if (i >= 0 && debut[1] >= Y - 34) { active = i; tourner(i); } // plus haut : la partie, même étroite
      else colorier(bornes.filter(function (b) { return X(b.v) < debut[0]; }).length);
    });
    if (!fixes) {
      s.bouton('Ajouter une borne', '', function () { for (let k = 0; k <= (max - min) / pas; k++) { const m = Math.round((max - min) / pas / 2), e = m + (k % 2 ? 1 : -1) * Math.ceil(k / 2); if (libre(min + e * pas, -1)) { poser(min + e * pas); break; } } });
      s.bouton('◄', 'Déplacer la borne à gauche', function () { if (bornes[active]) deplacer(active, Number(bornes[active].v) - pas); });
      s.bouton('►', 'Déplacer la borne à droite', function () { if (bornes[active]) deplacer(active, Number(bornes[active].v) + pas); });
      s.bouton('Enlever la borne', '', enlever);
    }
    const boutonAucune = options.aucune ? s.bouton('Aucune solution', '', function () { const a = !aucune; depart(); aucune = a; touche = a; montrer(); changer(); }) : null;
    s.bouton('Tout effacer', '', function () { depart(); montrer(); changer(); });
    s.noeud.insertBefore(h('p', { 'class': 'eq-note eq-consigne' }, options.mode || (fixes ? 'Touche un crochet pour le tourner. Touche l’axe pour colorier une partie.' : 'Touche un nombre pour y poser une borne, un crochet pour le tourner, l’axe pour colorier une partie.')), s.bas);
    s.noeud.position = function (v) { return s.ecran(X(String(v)), Y + 48); };       // sous l'axe : pour poser une borne
    s.noeud.prise = function (genre, i) { const xs = [16].concat(bornes.map(function (b) { return X(b.v); }), 690); return genre === 'borne' ? s.ecran(xs[i + 1], Y) : s.ecran((xs[i] + xs[i + 1]) / 2, Y - 45); };
    montrer();
    const elements = {};
    elements[nom] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = valeur(); return r; },
      clavier: function () { return false; },
      marquer: function (l) { if (l.indexOf(nom) >= 0) s.noeud.classList.add('faute'); },
      corriger: function (bonnes) {
        if (!(nom in bonnes)) return;
        const donnee = valeur(), juste = donnee && donnee.indexOf('?') < 0 && MEP.comparerIntervalles(donnee, bonnes[nom]) === 'juste';
        s.noeud.classList.remove('faute');
        MEP.vider(dessus);
        s.noeud.classList.add('corrige');
        if (bonnes[nom] === '∅') MEP.svg('text', { 'class': 'axe-aucune', x: 360, y: Y - 52 }, dessus, 'Aucune solution');
        else MEP.dessinerAxe(dessus, Object.assign({}, base, { intervalles: bonnes[nom], graduer: false, nombres: false, bornes: fixes }));
        if (!juste && donnee && donnee.indexOf('?') < 0) s.noeud.append(h('p', { 'class': 'eq-note' }, ['Ta réponse : ', h('s', {}, MEP.montrerIntervalles(donnee))]));
        s.noeud.setAttribute('data-valeur', bonnes[nom]);
      },
      bloquer: function () { s.bloquer(); [].forEach.call(dessus.querySelectorAll('[tabindex]'), function (e) { e.setAttribute('tabindex', '-1'); }); }
    };
  };
  MEP.saisies['equations:axe'].gestes = true;

  /* ---------- Correction d'un système ---------- */

  MEP.expliquerSysteme = function (equations, options) {
    const n = h('div', { 'class': 'eq-systeme' });
    MEP.resolutionSysteme(equations, options).forEach(function (p) {
      n.append(h('p', {}, p.texte), ' ');
      if (p.systeme) n.append(h('div', { 'class': 'eq-bloc' }, MEP.systeme(p.systeme)), ' ');
      (p.lignes || []).forEach(function (l) { n.append(h('div', { 'class': 'eq-bloc' }, f(l)), ' '); });
    });
    return n;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
