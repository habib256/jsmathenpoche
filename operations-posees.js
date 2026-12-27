/*
 * operations-posees.js — opérations posées complètes : retenues, trous, virgule, division étape par étape
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Complète operation.js. Chaque fonction renvoie une opération :
//   const op = MEP.soustractionPosee('503', '47', { retenues: true });
//   saisie : q => q.op.saisie ; consigne : (q, champ) => q.op.dessin(champ) ; solution : q => q.op.solution
//   MEP.analyserOperation(op, reponse) -> { code, fautes }
//     code : 'juste' ; à ranger dans « remarques » : 'vide', 'incomplet', 'ecriture', 'virgules' (plusieurs) ;
//            dans « messages » : 'virgule' (mal placée), 'virgule_absente', 'retenues' (oubliées), 'envers', 'faux'
// Une case dont la valeur est un zéro inutile accepte 0 ou rien. Les retenues sont facultatives, jamais comptées fausses.
// virgule: 'saisie' : l'élève écrit la virgule avec le chiffre des unités (« 5, ») ; sinon elle est imprimée.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};

  const RIEN = { texte: '' };
  // Une cellule : { texte } ou { champ }, avec, au besoin, avant (petite case de retenue) et virgule (imprimée).
  const dessiner = function (lignes) {
    return function (champ) {
      const h = MEP.html;
      return h('table', { 'class': 'operation posee', role: 'presentation' }, lignes.map(function (l) {
        return h('tr', { 'class': l.classe || '' }, l.cellules.map(function (c) {
          const contenu = c.interieur ? [c.interieur(champ)] : [];
          if (c.avant) contenu.push(champ(c.avant));
          (c.petites || []).forEach(function (n) { contenu.push(champ(n)); });
          if (!c.interieur) contenu.push(c.champ ? champ(c.champ) : h('span', { 'class': 'pose' }, c.texte));
          return h('td', { 'class': 'imprime' + (c.virgule ? ' virgule' : '') + (c.classe ? ' ' + c.classe : ''), colspan: c.large || 1, rowspan: c.haut || 1 }, contenu);
        }));
      }));
    };
  };
  const nouvelle = function (resultat) {
    return { champs: {}, ordre: [], solution: {}, zeros: [], pieges: {}, groupes: [], resultat: resultat };
  };
  // options : zero (case qui accepte 0 ou rien), virgule (la case peut la porter), attendue (elle doit la porter)
  const caseChiffre = function (op, nom, chiffre, etiquette, options) {
    const o = options || {};
    op.champs[nom] = { max: 1, classe: 'chiffre', etiquette: etiquette };
    if (o.virgule) op.champs[nom].virgule = true;
    op.solution[nom] = chiffre + (o.attendue ? ',' : '');
    if (o.zero) op.zeros.push(nom);
    return { champ: nom };
  };
  const caseRetenue = function (op, nom, chiffre, etiquette) {
    op.champs[nom] = { max: 1, classe: 'chiffre retenue', facultatif: true, etiquette: etiquette };
    op.solution[nom] = chiffre ? String(chiffre) : '';
    return nom;
  };
  const finir = function (op, lignes) {
    op.dessin = dessiner(lignes);
    op.saisie = { type: 'champs', touches: '1234567890'.split('').concat(op.groupes.length ? ',' : []), champs: op.champs, ordre: op.ordre, avance: true };
    return op;
  };
  const colonne = function (rang) { return ', colonne ' + (rang + 1) + ' en partant de la droite'; };

  /* ---------- Addition et soustraction ---------- */

  // options : retenues ; virgule ('saisie') ; trous { 0: rangs du 1er terme, 1: rangs du 2e, resultat: rangs } où
  // rangs est 'tout' ou une liste (0 : colonne de droite). Sans trous, c'est le résultat qui est à compléter.
  const additive = function (termes, signe, options) {
    const o = options || {}, t = termes.map(MEP.nb), moins = signe === '−';
    const resultat = t.slice(1).reduce(function (s, x) { return moins ? s.moins(x) : s.plus(x); }, t[0]);
    if (resultat.signe() < 0) throw new Error('Le premier terme doit être le plus grand');
    const tous = t.concat(resultat), entiers = function (x) { return Math.max(1, x.entier.toString().length - x.decimales); };
    const ent = Math.max.apply(null, tous.map(entiers)), dec = Math.max.apply(null, tous.map(function (x) { return x.decimales; })), n = ent + dec;
    const trous = o.trous || { resultat: 'tout' }, op = nouvelle(resultat), lignes = [], chiffre = function (x, rang) { return x.chiffre(rang - dec); };
    const retenue = [0]; // retenue[k] : celle que reçoit la colonne k
    const oublis = op.pieges.retenues = {}, envers = moins ? op.pieges.envers = {} : {};
    for (let k = 0; k < n; k++) {
      const reste = t.slice(1).reduce(function (s, x) { return s + chiffre(x, k); }, 0), haut = chiffre(t[0], k);
      retenue[k + 1] = moins ? (haut < reste + retenue[k] ? 1 : 0) : Math.floor((haut + reste + retenue[k]) / 10);
      oublis['chiffre' + k] = String(moins ? ((haut - reste) % 10 + 10) % 10 : (haut + reste) % 10);
      if (moins) envers['chiffre' + k] = String(Math.abs(haut - reste));
    }
    if (o.retenues && !moins) {
      const l = [RIEN];
      for (let k = n - 1; k >= 0; k--) l.push(k ? { champ: caseRetenue(op, 'retenue' + k, retenue[k], 'Retenue' + colonne(k)) } : RIEN);
      lignes.push({ cellules: l });
    }
    tous.forEach(function (x, i) {
      const final = i === t.length, percees = trous[final ? 'resultat' : i] || [], cellules = [{ texte: i && !final ? signe : '' }], groupe = [];
      let attendue = null;
      for (let k = n - 1; k >= 0; k--) {
        const dedans = k - dec < entiers(x) && dec - k <= x.decimales, perce = percees === 'tout' ? final || dedans : percees.indexOf(k) >= 0;
        const nom = final ? 'chiffre' + k : 't' + i + '_' + k, unites = dec > 0 && k === dec && (final || x.decimales > 0);
        let c;
        if (perce) {
          const saisie = o.virgule === 'saisie' && dec > 0;
          c = caseChiffre(op, nom, dedans ? String(chiffre(x, k)) : '', (final ? 'Résultat' : 'Nombre ' + (i + 1)) + colonne(k), { zero: !dedans, virgule: saisie, attendue: saisie && unites && x.decimales > 0 });
          if (saisie) { groupe.push(nom); if (unites) attendue = nom; }
          if (unites && !saisie) c.virgule = true;
        } else c = { texte: dedans ? String(chiffre(x, k)) : '', virgule: unites && dedans };
        if (o.retenues && moins && !final) {
          if (i === 0 && k < n - 1) c.avant = caseRetenue(op, 'haut' + k, retenue[k + 1], 'Retenue du haut' + colonne(k));
          if (i === 1 && k > 0) c.avant = caseRetenue(op, 'bas' + k, retenue[k], 'Retenue du bas' + colonne(k));
        }
        cellules.push(c);
      }
      if (attendue) op.groupes.push({ noms: groupe, attendue: attendue, facultative: !x.decimales }); // 4 ou 4,0
      else groupe.forEach(function (nom) { delete op.champs[nom].virgule; }); // la virgule de cette ligne est déjà imprimée
      lignes.push({ cellules: cellules, classe: final ? 'trait' : '' });
    });
    for (let k = 0; k < n; k++) t.map(function (x, i) { return 't' + i + '_' + k; }).concat('chiffre' + k).forEach(function (nom) { if (op.champs[nom]) op.ordre.push(nom); });
    return finir(op, lignes);
  };
  MEP.additionPosee = function (termes, options) { return additive(termes, '+', options); };
  MEP.soustractionPosee = function (a, b, options) { return additive([a, b], '−', options); };

  /* ---------- Multiplication ---------- */

  // options : retenues (petites cases au bout de chaque ligne) ; virgule ('saisie'). Une ligne par chiffre non nul
  // du multiplicateur ; les cases du décalage et celles de gauche acceptent 0 ou rien.
  MEP.multiplicationPosee = function (a, b, options) {
    const o = options || {}, x = MEP.nb(a), y = MEP.nb(b), dec = x.decimales + y.decimales, op = nouvelle(x.fois(y)), lignes = [];
    const X = x.entier.toString(), Y = y.entier.toString(), affiche = function (z) { return z.texte(0, false).split(','); };
    const total = (x.entier * y.entier).toString().padStart(dec + 1, '0');
    const n = Math.max(total.length, X.length + Y.length, affiche(x).join('').length, affiche(y).join('').length);
    const pleins = Y.split('').reverse().map(function (c, i) { return { chiffre: Number(c), rang: i }; }).filter(function (l) { return l.chiffre; });
    const plusieurs = pleins.length > 1 || pleins.length === 1 && pleins[0].rang > 0;
    const oublis = op.pieges.retenues = {};
    [x, y].forEach(function (z, i) {
      const t = affiche(z), c = t.join('').padStart(n, ' ').split('').map(function (v, j) { return { texte: v.trim(), virgule: t.length > 1 && j === n - 1 - t[1].length }; });
      lignes.push({ cellules: [{ texte: i ? '×' : '' }].concat(c) });
    });
    const ligne = function (prefixe, texte, largeur, decalage, libelle, signe, final) {
      const cellules = [{ texte: signe }], noms = [];
      for (let k = n - 1; k >= 0; k--) {
        if (k >= largeur) { cellules.push(RIEN); continue; }
        const nom = prefixe + k, dedans = k < texte.length, saisie = final && dec > 0 && o.virgule === 'saisie';
        const c = caseChiffre(op, nom, dedans ? texte[texte.length - 1 - k] : '', libelle + colonne(k), { zero: !dedans || k < decalage, virgule: saisie, attendue: saisie && k === dec });
        if (final && dec > 0 && k === dec && !saisie) c.virgule = true;
        if (saisie) noms.push(nom);
        cellules.push(c);
      }
      if (noms.length) op.groupes.push({ noms: noms, attendue: prefixe + dec });
      for (let k = 0; k < largeur; k++) op.ordre.push(prefixe + k);
      return cellules;
    };
    const petites = function (l) { // retenues de la ligne, de gauche à droite
      const noms = [];
      let r = 0;
      for (let k = 0; k < X.length; k++) {
        const produit = Number(X[X.length - 1 - k]) * l.chiffre;
        oublis[(plusieurs ? 'partiel' + l.rang + '_' + (k + l.rang) : 'chiffre' + k)] = String(produit % 10);
        r = Math.floor((produit + r) / 10);
        if (o.retenues && k < X.length - 1) noms.unshift(caseRetenue(op, 'retenue' + l.rang + '_' + (k + 1), r, 'Retenue pour la colonne ' + (k + 2)));
      }
      return noms.length ? { petites: noms, texte: '', classe: 'retenues' } : null;
    };
    if (plusieurs) {
      const sommes = [];
      pleins.forEach(function (l, i) {
        const t = (x.entier * BigInt(l.chiffre)).toString() + '0'.repeat(l.rang), r = petites(l);
        t.split('').reverse().forEach(function (c, k) { sommes[k] = (sommes[k] || 0) + Number(c); });
        const c = ligne('partiel' + l.rang + '_', t, Math.min(n, X.length + 1 + l.rang), l.rang, 'Produit par ' + l.chiffre, i ? '+' : '', false);
        lignes.push({ cellules: r ? c.concat(r) : c, classe: i ? '' : 'trait' });
      });
      sommes.forEach(function (s, k) { oublis['chiffre' + k] = String(s % 10); });
      lignes.push({ cellules: ligne('chiffre', total, n, 0, 'Résultat', '', true), classe: 'trait' });
    } else {
      const r = pleins.length ? petites(pleins[0]) : null, c = ligne('chiffre', total, n, 0, 'Résultat', '', true);
      lignes.push({ cellules: r ? c.concat(r) : c, classe: 'trait' });
    }
    return finir(op, lignes);
  };

  /* ---------- Division en potence, étape par étape ---------- */

  // options : assistee (l'élève écrit aussi les produits à soustraire) ; decimales (chiffres après la virgule du
  // quotient ; par défaut, ceux du dividende) ; virgule ('saisie'). Le diviseur est entier.
  // op.resultat : quotient, op.reste : reste. Cases : q0, q1… ; p0_0… (produits) ; r0_0… (restes, chiffre abaissé compris).
  MEP.divisionPosee = function (a, b, options) {
    const o = options || {}, x = MEP.nb(a), y = MEP.nb(b), dec = Math.max(x.decimales, o.decimales || 0);
    if (y.decimales || y.signe() <= 0) throw new Error('Le diviseur doit être entier et non nul');
    const ecrit = x.texte(dec, false).split(','), D = ecrit.join(''), ent = ecrit[0].length, B = y.entier, large = B.toString().length;
    const colonnes = D.length, lignes = [], etapes = [];
    let debut = 1;
    while (debut < ent && BigInt(D.slice(0, debut)) < B) debut++;
    let reste = BigInt(D.slice(0, debut));
    for (let i = debut - 1; i < colonnes; i++) {
      const q = reste / B, produit = q * B, apres = reste - produit;
      etapes.push({ colonne: i, chiffre: q.toString(), produit: produit.toString(), reste: apres.toString() });
      if (i + 1 < colonnes) reste = apres * BigInt(10) + BigInt(D[i + 1]);
      else reste = apres;
    }
    const op = nouvelle(MEP.decimal(BigInt(etapes.map(function (e) { return e.chiffre; }).join('')), dec));
    op.reste = MEP.decimal(reste, dec);
    const saisie = o.virgule === 'saisie' && dec > 0;
    // Écrit un nombre dans des cases, unités à la colonne « fin ».
    const nombre = function (prefixe, texte, fin, largeur, libelle) {
      const l = [];
      for (let k = largeur - 1; k >= 0; k--) l.push(caseChiffre(op, prefixe + k, k < texte.length ? texte[texte.length - 1 - k] : '', libelle + colonne(k), { zero: k >= texte.length }));
      return { debut: fin - largeur + 1, cellules: l };
    };
    const ranger = function (bloc, signe, filet) { // filet : dernière colonne sous le trait de soustraction ; // colonne 0 du tableau : place du signe
      const l = [];
      for (let c = -1; c < colonnes; c++) {
        const k = c - bloc.debut;
        l.push(k >= 0 && k < bloc.cellules.length ? Object.assign({ classe: c <= filet ? 'soustrait' : '' }, bloc.cellules[k]) : { texte: k === -1 ? signe : '' });
      }
      return l;
    };
    const quotient = etapes.map(function (e, j) {
      const unites = dec > 0 && e.colonne === ent - 1, c = caseChiffre(op, 'q' + j, e.chiffre, 'Quotient, chiffre ' + (j + 1), { virgule: saisie, attendue: saisie && unites });
      if (unites && !saisie) c.virgule = true;
      return c;
    });
    if (saisie) op.groupes.push({ noms: etapes.map(function (e, j) { return 'q' + j; }), attendue: 'q' + (ent - debut) });
    etapes.forEach(function (e, j) {
      op.ordre.push('q' + j);
      if (o.assistee) {
        const w = Math.min(large + 1, e.colonne + 1);
        lignes.push({ cellules: ranger(nombre('p' + j + '_', e.produit, e.colonne, w, 'Produit ' + (j + 1)), '−', -2) });
        for (let k = 0; k < w; k++) op.ordre.push('p' + j + '_' + k);
      }
      const suite = j + 1 < etapes.length, fin = e.colonne + (suite ? 1 : 0), w = Math.min(large + (suite ? 1 : 0), fin + 1);
      const texte = suite ? (BigInt(e.reste) * BigInt(10) + BigInt(D[fin])).toString() : e.reste;
      lignes.push({ cellules: ranger(nombre('r' + j + '_', texte, fin, w, 'Reste ' + (j + 1)), '', o.assistee ? e.colonne : -2) });
      for (let k = suite ? 1 : 0; k < w; k++) op.ordre.push('r' + j + '_' + k);
      if (suite) op.ordre.push('r' + j + '_0');
    });
    const dividende = [RIEN].concat(D.split('').map(function (c, i) {
      return { texte: c, virgule: dec > 0 && x.decimales > 0 && i === ent - 1, classe: i >= ent + x.decimales ? 'ajoute' : '' }; // zéros ajoutés pour continuer
    }));
    dividende.push({ texte: y.texte(0, false), classe: 'diviseur' });
    lignes[0].cellules.push({ classe: 'quotient', haut: lignes.length, interieur: function (champ) {
      return MEP.html('div', { 'class': 'chiffres-quotient' }, quotient.map(function (c) { return MEP.html('span', { 'class': c.virgule ? 'virgule' : '' }, champ(c.champ)); }));
    } });
    return finir(op, [{ cellules: dividende }].concat(lignes));
  };

  /* ---------- Vérification ---------- */

  MEP.analyserOperation = function (op, reponse) {
    const noms = Object.keys(op.solution).filter(function (n) { return !op.champs[n].facultatif; });
    const lu = function (n) { return reponse[n] || ''; }, chiffre = function (t) { return t.replace(/,/g, ''); }, facile = function (n) { return op.zeros.indexOf(n) >= 0; };
    if (noms.every(function (n) { return !lu(n); })) return { code: 'vide', fautes: [] };
    const vides = noms.filter(function (n) { return !chiffre(lu(n)) && !facile(n); });
    if (vides.length) return { code: 'incomplet', fautes: vides };
    const illisibles = noms.filter(function (n) { return !/^(\d,?)?$/.test(lu(n)); });
    if (illisibles.length) return { code: 'ecriture', fautes: illisibles };
    const portees = op.groupes.map(function (g) { return g.noms.filter(function (n) { return lu(n).indexOf(',') >= 0; }); });
    const trop = portees.filter(function (p) { return p.length > 1; });
    if (trop.length) return { code: 'virgules', fautes: trop[0] };
    const faux = noms.filter(function (n) { const a = chiffre(lu(n)), b = chiffre(op.solution[n]); return facile(n) ? (a || '0') !== (b || '0') : a !== b; });
    if (faux.length) {
      const piege = Object.keys(op.pieges).filter(function (p) { return faux.every(function (n) { return op.pieges[p][n] === chiffre(lu(n)); }); })[0];
      return { code: piege || 'faux', fautes: faux };
    }
    const absentes = op.groupes.filter(function (g, i) { return !portees[i].length && !g.facultative; });
    if (absentes.length) return { code: 'virgule_absente', fautes: absentes.map(function (g) { return g.attendue; }) };
    const places = op.groupes.map(function (g, i) { return !portees[i].length || portees[i][0] === g.attendue ? null : portees[i][0]; }).filter(Boolean);
    return places.length ? { code: 'virgule', fautes: places } : { code: 'juste', fautes: [] };
  };

  /* ---------- Placer la virgule dans un nombre ---------- */

  // saisie : { type: 'virgule', nom: 'virgule', chiffres: '01254' ou fonction(question) }
  // Réponse : nombre de chiffres après la virgule ('0' : à la fin, donc inutile).
  MEP.saisies.virgule = function (options, question, changer) {
    const h = MEP.html, nom = options.nom || 'reponse', t = typeof options.chiffres === 'function' ? options.chiffres(question) : options.chiffres, n = t.length;
    let place = '', bloque = false;
    const signes = t.split('').map(function (c, i) { return h('span', { 'data-apres': n - 1 - i }, c); });
    const boutons = signes.map(function (s, i) {
      const apres = n - 1 - i;
      return h('button', { type: 'button', 'class': 'touche', 'data-apres': apres, 'aria-pressed': 'false', clic: function () { poser(place === String(apres) ? '' : String(apres)); },
        'aria-label': apres ? 'Virgule entre ' + t[i] + ' et ' + t[i + 1] : 'Virgule après le dernier chiffre' }, '▲');
    });
    const noeud = h('div', { 'class': 'place-virgule', 'data-champ': nom, 'data-manipuler': 'virgule' }, [h('div', { 'class': 'chiffres' }, signes), h('div', { 'class': 'intervalles' }, boutons)]);
    const montrer = function () {
      signes.concat(boutons).forEach(function (e) { e.classList.toggle('choisi', e.getAttribute('data-apres') === place); });
      boutons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-apres') === place)); });
      noeud.setAttribute('data-valeur', place);
    };
    const poser = function (v) { if (bloque) return; place = v; noeud.classList.remove('faute'); montrer(); changer(); };
    const elements = {};
    elements[nom] = noeud;
    montrer();
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = place; return r; },
      clavier: function () { return false; },
      marquer: function (fautes) { if (fautes.indexOf(nom) >= 0) noeud.classList.add('faute'); },
      corriger: function (bonnes) {
        const avant = place;
        place = bonnes[nom];
        montrer();
        noeud.classList.remove('faute');
        noeud.classList.add(avant === place ? 'bon' : 'corrige');
        if (avant && avant !== place) boutons[n - 1 - Number(avant)].classList.add('refuse');
      },
      bloquer: function () { bloque = true; }
    };
  };
  MEP.saisies.virgule.manipulable = true;

  /* ---------- Poser les nombres l'un sous l'autre ---------- */

  // saisie : { type: 'alignement', nombres: { a: '12,5', b: '3,75' }, colonnes: 8, signe: '+' }
  // Réponse : { haut: 'a:4', bas: 'b:4' } : nombre et colonne (0 à gauche) de son chiffre des unités.
  // Trois nombres : lignes haut, milieu, bas ; au-delà : haut, milieu1, milieu2…, bas.
  const COTE = 52;
  MEP.saisies.alignement = function (options, question, changer) {
    const valeur = function (v) { return typeof v === 'function' ? v(question) : v; };
    const nombres = valeur(options.nombres), noms = Object.keys(nombres), n = options.colonnes || 8, L = (n + 1) * COTE + 20;
    const N = noms.length, LIGNES = noms.map(function (id, i) { return !i ? 'haut' : i === N - 1 ? 'bas' : 'milieu' + (N > 3 ? i : ''); });
    const X0 = COTE + 10, reserve = COTE * N + 26, H = reserve + N * (COTE + 4);
    const s = MEP.surface('alignement', 'alignement', L, H, 'Opération à poser'), pose = {}, bandes = {}, unites = {}, longueur = {};
    let choisi = null;
    LIGNES.forEach(function (l, i) {
      pose[l] = null;
      for (let c = 0; c < n; c++) MEP.svg('rect', { 'class': 'case', x: X0 + c * COTE, y: 10 + i * COTE, width: COTE, height: COTE }, s.svg);
      const g = MEP.svg('g', { 'data-champ': l }, s.svg);
      pose[l + '-g'] = g;
    });
    MEP.texteSvg(s.svg, COTE / 2 + 6, 10 + COTE * (N - .5), valeur(options.signe) || '+', 'lettre');
    MEP.svg('path', { 'class': 'trait', d: 'M8 ' + (12 + N * COTE) + 'H' + (X0 + n * COTE) }, s.svg);
    const placeDe = function (id) { return LIGNES.filter(function (l) { return pose[l] && pose[l].id === id; })[0]; };
    const origine = function (id) { // coin de la bande : au rang 0 de la réserve, ou dans la grille
      const l = placeDe(id);
      return l ? [X0 + (pose[l].colonne - unites[id]) * COTE, 10 + LIGNES.indexOf(l) * COTE] : [X0, reserve + noms.indexOf(id) * (COTE + 4)];
    };
    const montrer = function () {
      noms.forEach(function (id) { bandes[id].setAttribute('transform', 'translate(' + origine(id).join(' ') + ')'); bandes[id].classList.toggle('choisi', choisi === id); });
      LIGNES.forEach(function (l) { pose[l + '-g'].setAttribute('data-valeur', pose[l] ? pose[l].id + ':' + pose[l].colonne : ''); });
    };
    const borner = function (id, colonne) { return Math.max(unites[id], Math.min(n - longueur[id] + unites[id], colonne)); };
    const mettre = function (id, ligne, colonne) {
      const ancienne = placeDe(id);
      if (ancienne) pose[ancienne] = null;
      if (ligne) { // la bande déjà là change de ligne, ou retourne à la réserve
        if (pose[ligne] && ancienne) pose[ancienne] = pose[ligne];
        pose[ligne] = { id: id, colonne: borner(id, colonne) };
      }
      s.noeud.classList.remove('faute');
      montrer();
      changer();
    };
    const dessous = function (p) { // [ligne, colonne], ou null
      const l = Math.floor((p[1] - 10) / COTE), c = Math.floor((p[0] - X0) / COTE);
      return l >= 0 && l < N && p[0] > 0 && p[0] < L ? [LIGNES[l], Math.max(0, Math.min(n - 1, c))] : null;
    };
    const fond = MEP.svg('rect', { 'class': 'toucher', width: L, height: H }, s.svg);
    s.glisser(fond, function () {}, function (p, appui, annule) {
      const d = dessous(p);
      if (appui && !annule && d && choisi) mettre(choisi, d[0], d[1]);
    });
    noms.forEach(function (id) {
      const t = nombres[id].split(','), chiffres = t.join('');
      unites[id] = t[0].length - 1;
      longueur[id] = chiffres.length;
      const g = bandes[id] = MEP.svg('g', { 'class': 'bande', 'data-bande': id }, s.svg);
      MEP.svg('rect', { x: 2, y: 2, width: chiffres.length * COTE - 4, height: COTE - 4, rx: 6 }, g);
      chiffres.split('').forEach(function (c, i) { MEP.texteSvg(g, (i + .5) * COTE, COTE / 2, c, 'lettre'); });
      if (t.length > 1) MEP.texteSvg(g, t[0].length * COTE, COTE / 2 + 6, ',', 'lettre');
      let depart;
      s.glisser(g, function (p) {
        const o = origine(id);
        depart = [p[0] - o[0], p[1] - o[1]];
        return function (q) { g.setAttribute('transform', 'translate(' + (q[0] - depart[0]) + ' ' + (q[1] - depart[1]) + ')'); };
      }, function (p, appui, annule) {
        s.svg.append(g); // au-dessus, une fois le geste fini
        if (annule) { montrer(); return; }
        if (appui) {
          const l = placeDe(id);
          if (choisi && choisi !== id && l) { const c = dessous(p); mettre(choisi, l, c ? c[1] : pose[l].colonne); return; }
          choisi = choisi === id ? null : id;
          montrer();
          return;
        }
        // Centre du chiffre des unités, là où la bande est lâchée.
        const d = dessous([p[0] - depart[0] + (unites[id] + .5) * COTE, p[1] - depart[1] + COTE / 2]);
        choisi = id;
        mettre(id, d && d[0], d && d[1]);
      });
    });
    [['◄', -1, 'Décaler vers la gauche'], ['►', 1, 'Décaler vers la droite']].forEach(function (b) {
      s.bouton(b[0], b[2], function () { const l = choisi && placeDe(choisi); if (l) mettre(choisi, l, pose[l].colonne + b[1]); });
    });
    s.noeud.position = function (ligne, colonne) { return s.ecran(X0 + (colonne + .5) * COTE, 10 + (LIGNES.indexOf(ligne) + .5) * COTE); };
    s.noeud.prise = function (id) { const o = origine(id); return s.ecran(o[0] + (unites[id] + .5) * COTE, o[1] + COTE / 2); };
    montrer();
    return {
      elements: { alignement: s.noeud }, ou: 'consigne',
      lire: function () { const r = {}; LIGNES.forEach(function (l) { r[l] = pose[l] ? pose[l].id + ':' + pose[l].colonne : ''; }); return r; },
      clavier: function () { return false; },
      marquer: function (fautes) { if (LIGNES.some(function (l) { return fautes.indexOf(l) >= 0; })) s.noeud.classList.add('faute'); },
      corriger: function (bonnes) {
        LIGNES.forEach(function (l) { const v = bonnes[l].split(':'); pose[l] = { id: v[0], colonne: Number(v[1]) }; });
        choisi = null;
        montrer();
        s.noeud.classList.remove('faute');
        s.noeud.classList.add('corrige');
      },
      bloquer: s.bloquer
    };
  };
  MEP.saisies.alignement.manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
