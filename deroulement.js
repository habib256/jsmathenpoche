/*
 * deroulement.js — nombre de forme au choix, listes de champs, mots, durées et heures
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples à copier : guide-composants/deroulement.md. Les temps d'une question et les champs qui dépendent d'un choix sont dans moteur.js.
//   { type: 'deroulement:forme', nom, formes, depart, champs }                nombre dont l'élève choisit la forme    -> { r: '−3/5' }
//   { type: 'deroulement:liste', nom, min, max, depart, separateur, lignes }  champs que l'élève ajoute ou enlève     -> { f: '2 ; 3 ; 7' }
//   { type: 'deroulement:mot', nom }                                          mot, avec un pavé de lettres accentuées -> { m: 'médiane' }
//   { type: 'deroulement:duree', nom, unites, formes }                        durée ou heure                          -> { d: '2 h 05 min' }
// Une case laissée vide à côté d'une case remplie se lit « … » : '3/…', '2 h … min' ; tout est vide : ''.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const TROU = '…';
  MEP.saisies = MEP.saisies || {};
  MEP.declarer('deroulement', { requiert: ['champs', 'choix'], styles: ['deroulement'] });

  const CHIFFRES = '1234567890'.split('');
  const valeur = function (v, q) { return typeof v === 'function' ? v(q) : v; };

  // Composant bâti sur des champs ordinaires : un seul nœud à placer, une seule valeur lue.
  // fabriquer(noeud, signaler) renvoie { dedans, bloc, valeur(), vider(), corriger(bonne), montrer(texte), bloquer() }
  function envelopper(options, nom, changer, fabriquer) {
    const h = MEP.html, noeud = h('span', { 'class': 'compose', 'data-champ': nom, 'data-manipuler': options.type, 'data-valeur': '', role: 'group', 'aria-label': options.etiquette || 'Ta réponse' });
    let c = null;
    const relire = function () { noeud.setAttribute('data-valeur', c.valeur()); };
    const signaler = function () { if (!c) return; noeud.classList.remove('faute'); relire(); changer(); };
    signaler.prendre = function () { if (c && changer.prendre) changer.prendre(composant); };
    const composant = {
      elements: {}, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = c.valeur(); return r; },
      clavier: function (e) { return c.dedans.clavier(e); },
      marquer: function (fautes) { if (fautes.indexOf(nom) >= 0) noeud.classList.add('faute'); },
      corriger: function (bonnes) {
        if (!(nom in bonnes)) return;
        const donnee = c.valeur(), bonne = bonnes[nom], juste = donnee === bonne || !!(donnee && options.egal && options.egal(donnee, bonne));
        noeud.classList.remove('faute');
        noeud.classList.add(juste ? 'bon' : 'corrige');
        if (!juste) c.corriger(bonne);
        noeud.setAttribute('data-valeur', bonne);
        if (!juste && donnee) noeud.append(h('s', { 'class': 'ancienne', title: 'Ta réponse' }, c.montrer ? c.montrer(donnee) : donnee));
      },
      bloquer: function () { c.dedans.bloquer(); if (c.bloquer) c.bloquer(); },
      lacher: function () { c.dedans.lacher(); },
      activer: function () { return c.dedans.activer(); },
      montrer: function (noms, montres, correction) {
        if (noms.indexOf(nom) < 0) return;
        const cache = montres.indexOf(nom) < 0;
        if (cache && !correction) { c.vider(); relire(); }
        if (cache) c.dedans.lacher(); else if (!correction && !c.valeur()) c.dedans.activer();
      }
    };
    composant.elements[nom] = noeud;
    c = fabriquer(noeud, signaler);
    composant.bloc = c.bloc;
    relire();
    return composant;
  }
  // Des boutons pour la forme, puis les cases de la forme choisie. valeurs : { identifiant: champ => nœuds }
  function monter(noeud, options, choix, valeurs, champs, touches, q, signaler) {
    const h = MEP.html, noms = Object.keys(valeurs), seule = noms.length === 1;
    const textes = []; // avant, unite : cachés tant que la forme n'est pas choisie
    const habiller = function () { const vu = seule || !!dedans.lire()[choix]; textes.forEach(function (t) { t.hidden = !vu; }); };
    const relayer = function () { habiller(); signaler(); };
    relayer.prendre = signaler.prendre;
    const dedans = MEP.creerSaisie({ type: 'champs', touches: touches, champs: champs, selon: seule ? [] : { champ: choix, valeurs: valeurs } }, q, relayer);
    const texte = function (t) { const e = h('span', { 'class': 'unite-forme' }, valeur(t, q)); textes.push(e); return e; };
    const place = h('span', { 'class': 'place-forme' });
    if (seule) valeurs[noms[0]](dedans.champ).forEach(function (t) { place.append(t); });
    else {
      noeud.classList.add('avec-formes');
      noeud.append(h('span', { 'class': 'invite-formes' }, options.invite || 'Choisis la forme de ta réponse :'), dedans.champ(choix));
      place.append(dedans.champ('zone:selon'));
    }
    // avant, unite : texte ou nœud collé aux cases, sous les boutons (« Aire = », « cm² »).
    if (options.avant) noeud.append(texte(options.avant), ' ');
    noeud.append(place);
    if (options.unite) noeud.append(' ', texte(options.unite));
    const zones = { consigne: place, reponse: h('div', {}) };
    dedans.installer(zones);
    const vides = function () { const v = {}; Object.keys(champs).forEach(function (n) { v[n] = ''; }); return v; };
    const remplir = function (v) { dedans.remplir(v); habiller(); };
    const debut = function () { const v = vides(); if (!seule && options.depart !== undefined) v[choix] = String(options.depart); remplir(v); if (seule || v[choix]) dedans.activer(); };
    debut();
    return { dedans: dedans, place: place, bloc: zones.reponse, vides: vides, debut: debut, seule: seule, remplir: remplir,
      remplacer: function (contenu) { textes.forEach(function (t) { t.hidden = false; }); MEP.vider(place); place.append(h('strong', { 'class': 'bonne-forme' }, contenu)); } };
  }

  /* ---------- Nombre dont l'élève choisit la forme ---------- */

  const DECIMAL = CHIFFRES.concat(',', '−'), ENTIER = CHIFFRES.concat('−'), POSITIF = CHIFFRES;
  const NOMBRE = '(−?[\\d ]+(?:,[\\d ]+)?)', PARFOIS = '\\(?' + NOMBRE + '\\)?', PLUS = '([\\d ]+)', RELATIF = '(−?[\\d ]+)';
  const motif = function (t) { return new RegExp('^' + t + '$'); };
  const entoure = function (x) { return /^−|[+−×÷/]/.test(x) ? '(' + x + ')' : x; };
  const haut = function (x) { return /.[+−×÷/]/.test(x) ? '(' + x + ')' : x; }; // un calcul au numérateur (touches de l'exercice) : « 3−1 » sur 5 se lit (3−1)/5
  const signes = function () { return { choix: [['+', '+'], ['−', '−']], invite: '±', etiquette: 'Signe' }; };
  const un = function (touches, max, etiquette, passe) { return { touches: touches, max: max, etiquette: etiquette, passe: passe, nombre: touches === DECIMAL || touches === ENTIER }; };
  const facultatif = function (d) { d.vide = true; return d; };
  // champs : options de champs.js (vide: true, la case peut rester vide) ; dessin(champ) ; texte(v) : écriture en ligne de syntaxe.js ;
  // motif : range une écriture en ligne dans les cases, dans l'ordre de champs (ou lire(texte), qui renvoie la liste).
  const FORMES = MEP.FORMES = {
    entier: { titre: 'Nombre entier', champs: { n: un(ENTIER, 9, 'Nombre entier') }, dessin: function (c) { return [c('n')]; }, texte: function (v) { return v.n; }, motif: motif(RELATIF) },
    decimal: { titre: 'Nombre décimal', champs: { n: un(DECIMAL, 10, 'Nombre décimal') }, dessin: function (c) { return [c('n')]; }, texte: function (v) { return v.n; }, motif: motif(NOMBRE) },
    fraction: { titre: 'Fraction', champs: { num: un(ENTIER, 7, 'Numérateur', { '/': 'den' }), den: un(ENTIER, 7, 'Dénominateur') },
      dessin: function (c) { return [MEP.fraction(c('num'), c('den'))]; }, texte: function (v) { return haut(v.num) + '/' + entoure(v.den); }, motif: motif(RELATIF + '/\\(?' + RELATIF + '\\)?') },
    'signe-fraction': { titre: 'Signe devant la fraction', champs: { s: signes(), num: un(POSITIF, 7, 'Numérateur', { '/': 'den' }), den: un(POSITIF, 7, 'Dénominateur') },
      dessin: function (c) { return [c('s'), MEP.fraction(c('num'), c('den'))]; }, texte: function (v) { return v.s === '+' ? v.num + '/' + v.den : v.s + '(' + v.num + '/' + v.den + ')'; },
      lire: function (t) { const m = /^(−?)\(?([\d ]+)\/([\d ]+)\)?$/.exec(t); return m && [m[1] || '+', m[2], m[3]]; } },
    pourcentage: { titre: 'Pourcentage', champs: { n: un(CHIFFRES.concat(','), 6, 'Pourcentage') }, dessin: function (c) { return [c('n'), ' %']; }, texte: function (v) { return v.n + '/100'; }, motif: motif('([\\d,]+)/100') },
    puissance: { titre: 'Puissance', champs: { base: un(DECIMAL.concat('(', ')', '/'), 9, 'Nombre', { '^': 'exp' }), exp: un(ENTIER, 4, 'Exposant') },
      dessin: function (c) { return [c('base'), MEP.html('sup', { 'class': 'place-exposant' }, c('exp'))]; }, texte: function (v) { return v.base + '^(' + v.exp + ')'; }, motif: motif('(.+)\\^\\((.+)\\)') },
    radical: { titre: 'Avec une racine carrée', champs: { a: facultatif(un(ENTIER, 5, 'Nombre devant la racine, facultatif')), b: un(POSITIF, 5, 'Nombre sous la racine') },
      dessin: function (c) { return [c('a'), sousRacine(c('b'))]; }, texte: function (v) { return v.a + '√' + v.b; }, motif: motif('(−?[\\d ]*)√\\(?' + PLUS + '\\)?') },
    'somme-radical': { titre: 'Somme avec une racine carrée', champs: { a: un(ENTIER, 5, 'Premier terme'), s: signes(), b: facultatif(un(POSITIF, 5, 'Nombre devant la racine, facultatif')), c: un(POSITIF, 5, 'Nombre sous la racine') },
      dessin: function (c) { return [c('a'), ' ', c('s'), ' ', c('b'), sousRacine(c('c'))]; }, texte: function (v) { return v.a + v.s + v.b + '√' + v.c; }, motif: motif(RELATIF + '([+−])([\\d ]*)√\\(?' + PLUS + '\\)?') },
    pi: { titre: 'Nombre × π', champs: { k: un(DECIMAL, 8, 'Nombre devant π') }, dessin: function (c) { return [c('k'), ' π']; }, texte: function (v) { return v.k + 'π'; }, motif: motif(NOMBRE + 'π') },
    'pi-fraction': { titre: 'Fraction avec π', champs: { num: facultatif(un(ENTIER, 7, 'Nombre devant π, au numérateur, facultatif', { '/': 'den' })), den: un(POSITIF, 7, 'Dénominateur') },
      dessin: function (c) { return [MEP.fraction([c('num'), ' π'], c('den'))]; }, texte: function (v) { return '(' + v.num + 'π)/' + v.den; }, motif: motif('\\(?(−?[\\d ]*)π\\)?/' + PLUS) },
    produit: { titre: 'Produit', champs: { a: un(DECIMAL, 8, 'Premier facteur', { '*': 'b' }), b: un(DECIMAL, 8, 'Second facteur') },
      dessin: function (c) { return [c('a'), ' × ', c('b')]; }, texte: function (v) { return entoure(v.a) + '×' + entoure(v.b); }, motif: motif(PARFOIS + '×' + PARFOIS) },
    quotient: { titre: 'Quotient', champs: { num: un(DECIMAL, 8, 'Dividende', { '/': 'den' }), den: un(DECIMAL, 8, 'Diviseur') },
      dessin: function (c) { return [MEP.fraction(c('num'), c('den'))]; }, texte: function (v) { return haut(v.num) + '/' + entoure(v.den); }, motif: motif(NOMBRE + '/' + PARFOIS) },
    'produit-fractions': { titre: 'Produit de deux fractions', champs: { a: un(ENTIER, 6, 'Premier numérateur', { '/': 'b' }), b: un(ENTIER, 6, 'Premier dénominateur'), c: un(ENTIER, 6, 'Second numérateur', { '/': 'd' }), d: un(ENTIER, 6, 'Second dénominateur') },
      dessin: function (c) { return [MEP.fraction(c('a'), c('b')), ' × ', MEP.fraction(c('c'), c('d'))]; }, texte: function (v) { return haut(v.a) + '/' + entoure(v.b) + '×' + entoure(v.c) + '/' + entoure(v.d); },
      motif: motif(NOMBRE + '/' + PARFOIS + '×' + PARFOIS + '/' + PARFOIS) }
  };
  function sousRacine(noeud) {
    const s = MEP.html('span', { 'class': 'sous-racine' }, noeud);
    s.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 20 60" preserveAspectRatio="none" aria-hidden="true"><path d="M1 36 6 32 12 57 19 2"/></svg>');
    return s;
  }
  const definirForme = function (f) { return typeof f === 'string' ? Object.assign({ id: f }, FORMES[f]) : Object.assign({}, FORMES[f.id], f); };

  // Cases d'une forme -> écriture en ligne, avec « … » pour une case vide obligatoire ; '' si rien n'est écrit.
  MEP.ecrireForme = function (forme, v) {
    const f = definirForme(forme), noms = Object.keys(f.champs), plein = {};
    if (!noms.some(function (n) { return v[n]; })) return '';
    noms.forEach(function (n) { plein[n] = v[n] || (f.champs[n].vide ? '' : TROU); });
    return f.texte(plein);
  };
  // L'inverse : { forme, valeurs }, ou null si aucune des formes ne convient à ce texte.
  MEP.rangerForme = function (texte, formes) {
    let trouve = null;
    formes.map(definirForme).forEach(function (f) {
      const noms = Object.keys(f.champs), l = trouve || !texte ? null : f.lire ? f.lire(texte) : (f.motif.exec(texte) || []).slice(1), v = {};
      if (!l || l.length !== noms.length) return;
      noms.forEach(function (n, i) { v[n] = l[i] || ''; });
      trouve = { forme: f.id, valeurs: v };
    });
    return trouve;
  };
  // Vrai si une case obligatoire est restée vide (forme, durée ou liste).
  MEP.incomplet = function (texte) { return typeof texte === 'string' && texte.indexOf(TROU) >= 0; };

  // Écriture décimale d'une fraction, sans calcul à virgule : '−3/5' -> '−0,6' ; null si le nombre n'est pas décimal.
  MEP.fractionEnDecimal = function (fraction) {
    const m = /^(−?)\(?(−?)(\d+)\/\(?(−?)(\d+)\)?$/.exec(String(fraction).replace(/\s/g, ''));
    if (!m || !Number(m[5])) return null;
    const d = Number(m[5]), negatif = (m[1] + m[2] + m[4]).length % 2 === 1;
    let reste = Number(m[3]) % d, suite = '';
    const entier = (Number(m[3]) - reste) / d;
    while (reste && suite.length < 30) { reste *= 10; const c = Math.floor(reste / d); suite += c; reste -= c * d; }
    return reste ? null : (negatif && Number(m[3]) ? '−' : '') + entier + (suite ? ',' + suite : '');
  };

  MEP.saisies['deroulement:forme'] = function (options, q, changer) {
    const nom = options.nom || 'reponse', formes = (valeur(options.formes, q) || ['decimal', 'fraction']).map(definirForme), CHOIX = nom + '_forme';
    const cle = function (f, n) { return nom + '_' + f.id.replace(/\W/g, '_') + '_' + n; };
    return envelopper(options, nom, changer, function (noeud, signaler) {
      const champs = {}, valeurs = {};
      if (formes.length > 1) champs[CHOIX] = { boutons: true, etiquette: 'Forme de la réponse', choix: formes.map(function (f) { return [f.id, f.titre]; }) };
      formes.forEach(function (f) {
        Object.keys(f.champs).forEach(function (n) {
          const d = champs[cle(f, n)] = Object.assign({ classe: 'nombre' }, f.champs[n], (options.champs || {})[n]);
          if (options.touches && !d.choix) { d.touches = valeur(options.touches, q); d.nombre = false; }
          if (d.passe) d.passe = Object.keys(d.passe).reduce(function (o, k) { o[k] = cle(f, d.passe[k]); return o; }, {});
        });
        valeurs[f.id] = function (champ) { return f.dessin(function (n) { return champ(cle(f, n)); }); };
      });
      const m = monter(noeud, options, CHOIX, valeurs, champs, undefined, q, signaler);
      const courante = function () { const id = m.seule ? formes[0].id : m.dedans.lire()[CHOIX]; return formes.filter(function (f) { return f.id === id; })[0]; };
      const montrer = function (t) { return MEP.formule && !MEP.incomplet(t) ? MEP.formule(t) : t; };
      return {
        dedans: m.dedans, bloc: m.bloc, vider: m.debut, montrer: montrer,
        valeur: function () {
          const f = courante(), lu = m.dedans.lire(), v = {};
          if (!f) return '';
          Object.keys(f.champs).forEach(function (n) { v[n] = lu[cle(f, n)]; });
          return MEP.ecrireForme(f, v);
        },
        corriger: function (bonne) {
          const r = MEP.rangerForme(bonne, formes), choisie = courante(), v = m.vides();
          if (!r) { m.remplacer(montrer(bonne)); return; }
          const f = formes.filter(function (f) { return f.id === r.forme; })[0], d = MEP.fractionEnDecimal(bonne);
          if (!m.seule) v[CHOIX] = f.id;
          Object.keys(f.champs).forEach(function (n) { v[cle(f, n)] = r.valeurs[n]; });
          m.remplir(v);
          // L'élève avait choisi l'écriture décimale : on lui dit ce qu'elle vaut, ou qu'elle n'existe pas.
          if (choisie && /decimal|entier/.test(choisie.id) && /fraction$/.test(f.id) && !/pi/.test(f.id)) m.place.append(MEP.html('span', { 'class': 'autre-forme' }, d ? ' = ' + d : ' (ce n’est pas un nombre décimal)'));
        }
      };
    });
  };

  /* ---------- Champs que l'élève ajoute ou enlève ---------- */

  // '2 ; 3 ; 7' -> ['2', '3', '7'] ; '3|5 ; 9|2' -> [['3', '5'], ['9', '2']] ; '' -> [] ; une case vide donne ''.
  MEP.elementsListe = function (texte) {
    if (!texte) return [];
    return texte.split(';').map(function (e) {
      const l = e.split('|').map(function (x) { return x.trim() === TROU ? '' : x.trim(); });
      return l.length > 1 ? l : l[0];
    });
  };
  // Compare des écritures, pas des valeurs (pour des nombres quelconques : MEP.comparerListe de nombres-reels).
  // options : ordre (true : l'ordre compte), commute (true : 3|5 et 5|3 sont la même ligne)
  // Codes : juste vide incomplet zeros double manque trop faux ; 'double' seulement si les éléments attendus sont tous différents.
  MEP.comparerLignes = function (reponse, attendues, options) {
    const o = options || {}, l = MEP.elementsListe(reponse), cases = l.reduce(function (t, e) { return t.concat(e); }, []);
    if (!cases.some(Boolean)) return 'vide';
    if (!cases.every(Boolean)) return 'incomplet';
    if (cases.some(function (t) { return /^−?0\d/.test(t) || /,\d*0$/.test(t); })) return 'zeros';
    const cle = function (e) { const c = [].concat(e).map(function (x) { return String(x).replace(/\s/g, ''); }); return (o.commute ? c.sort() : c).join('|'); };
    const lues = l.map(cle), but = attendues.map(cle), repete = function (t) { return t.some(function (x, i) { return t.indexOf(x) !== i; }); };
    if (repete(lues) && !repete(but)) return 'double';
    if (lues.length !== but.length) return lues.length < but.length ? 'manque' : 'trop';
    const ranger = function (t) { return (o.ordre ? t : t.slice().sort()).join(';'); };
    return ranger(lues) === ranger(but) ? 'juste' : 'faux';
  };

  MEP.saisies['deroulement:liste'] = function (options, q, changer) {
    const h = MEP.html, nom = options.nom || 'reponse', max = valeur(options.max, q) || 10, min = Math.max(1, valeur(options.min, q) || 1);
    const lignes = valeur(options.lignes, q), noms = !lignes ? [''] : Array.isArray(lignes) ? lignes : Object.keys(lignes);
    const separateur = options.separateur === undefined ? ';' : options.separateur, entre = options.entre || '×';
    const cle = function (i, k) { return nom + '_' + (i + 1) + (k ? '_' + k : ''); };
    return envelopper(options, nom, changer, function (noeud, signaler) {
      const champs = {}, rangees = [], debut = Math.max(min, valeur(options.depart, q) || min);
      let n = debut;
      for (let i = 0; i < max; i++) noms.forEach(function (k, j) {
        const propre = lignes && !Array.isArray(lignes) ? lignes[k] : {};
        champs[cle(i, k)] = Object.assign({ classe: 'nombre', max: options.taille || 6 }, propre, { etiquette: (lignes ? 'Ligne ' : 'Case ') + (i + 1) + (lignes ? ', ' + (propre.etiquette || 'case ' + (j + 1)) : '') });
      });
      const dedans = MEP.creerSaisie({ type: 'champs', touches: options.touches, champs: champs }, q, signaler), tous = Object.keys(champs);
      const liste = h('span', { 'class': lignes ? 'liste-lignes' : 'liste-champs' });
      for (let i = 0; i < max; i++) {
        const r = h('span', { 'class': 'element-liste' });
        if (i && !lignes) r.append(h('span', { 'class': 'separateur' }, separateur));
        if (options.modele) MEP.remplir(valeur(options.modele, q), function (k) { return dedans.champ(cle(i, k)); }).forEach(function (t) { r.append(t); });
        else noms.forEach(function (k, j) { if (j) r.append(' ' + entre + ' '); r.append(dedans.champ(cle(i, k))); });
        rangees.push(r);
        liste.append(r);
      }
      const montrer = function (correction) {
        rangees.forEach(function (r, i) { r.hidden = i >= n; });
        dedans.montrer(tous, tous.slice(0, n * noms.length), correction);
        plus.disabled = n >= max;
        moins.disabled = n <= min;
      };
      const bouton = function (texte, classe, d) { return h('button', { type: 'button', 'class': 'touche commande ' + classe, clic: function (e) { if (e.detail) e.currentTarget.blur(); /* au doigt : Entrée valide ensuite, sans rappuyer sur ce bouton */ n = Math.max(min, Math.min(max, n + d)); montrer(); if (d > 0) dedans.activer(); signaler(); } }, texte); };
      const plus = bouton(options.ajouter || (lignes ? 'Ajouter une ligne' : 'Ajouter une case'), 'ajouter', 1);
      const moins = bouton(options.enlever || (lignes ? 'Enlever la dernière ligne' : 'Enlever la dernière case'), 'enlever', -1);
      const commandes = h('span', { 'class': 'commandes-liste' }, [plus, moins]), zones = { consigne: liste, reponse: h('div', {}) };
      const vides = function () { const v = {}; tous.forEach(function (c) { v[c] = ''; }); return v; };
      noeud.classList.add('liste-reglable');
      noeud.append(liste, commandes);
      dedans.installer(zones);
      montrer();
      return {
        dedans: dedans, bloc: zones.reponse,
        valeur: function () {
          const lu = dedans.lire(), l = [];
          for (let i = 0; i < n; i++) l.push(noms.map(function (k) { return lu[cle(i, k)] || TROU; }).join('|'));
          return /[^|…]/.test(l.join('')) ? l.join(' ; ') : '';
        },
        vider: function () { n = debut; dedans.remplir(vides()); montrer(); },
        corriger: function (bonne) {
          const l = MEP.elementsListe(bonne), v = vides();
          n = Math.min(max, l.length);
          l.slice(0, max).forEach(function (e, i) { [].concat(e).forEach(function (x, j) { v[cle(i, noms[j])] = x; }); });
          montrer(true);
          dedans.remplir(v);
        },
        bloquer: function () { commandes.hidden = true; },
        montrer: function (t) { return MEP.elementsListe(t).map(function (e) { return [].concat(e).map(function (x) { return x || TROU; }).join(' ' + entre + ' '); }).join(' ' + (lignes ? ';' : separateur) + ' '); }
      };
    });
  };

  /* ---------- Mot à taper ---------- */

  const net = function (t) { return String(t).normalize('NFC').toLowerCase().replace(/'/g, '’').replace(/œ/g, 'oe').replace(/\s+/g, ' ').trim(); };
  const sansAccents = function (t) { return net(t).normalize('NFD').replace(/[\u{300}-\u{36f}]/gu, ''); };
  // Majuscules et espaces en trop ne comptent pas. 'accent' : c'est le bon mot, un accent manque ou est de trop.
  MEP.comparerMot = function (reponse, attendus) {
    const r = net(reponse || ''), l = [].concat(attendus);
    if (!r) return 'vide';
    if (l.some(function (a) { return net(a) === r; })) return 'juste';
    return l.some(function (a) { return sansAccents(a) === sansAccents(r); }) ? 'accent' : 'faux';
  };
  MEP.saisies['deroulement:mot'] = function (options, q, changer) {
    const mot = { classe: 'mot-libre', max: options.max || 20, etiquette: options.etiquette || 'Mot à écrire' }, donnes = valeur(options.champs, q), champs = {};
    if (!donnes) champs[options.nom || 'reponse'] = mot;
    else Object.keys(donnes).forEach(function (n) { champs[n] = donnes[n].choix ? donnes[n] : Object.assign({}, mot, donnes[n]); });
    return MEP.saisies.champs({ champs: champs, touches: options.touches || MEP.TOUCHES.lettres, curseur: options.curseur, minuscules: !options.touches, pave: 'pave-lettres', ordre: options.ordre }, q, changer);
  };

  /* ---------- Durée ou heure ---------- */

  const SECONDES = { j: 86400, h: 3600, min: 60, s: 1 }, UNITES = ['j', 'h', 'min', 's'], NOMS_UNITES = { j: 'jours', h: 'heures', min: 'minutes', s: 'secondes' };
  // '2 h 05 min' -> { code, valeurs: { h: '2', min: '05' } } ; codes : '' vide incomplet ecriture
  MEP.lireDuree = function (texte) {
    const valeurs = {};
    let reste = String(texte || '').replace(/\s+/g, ' ').trim(), rang = -1, code = reste ? '' : 'vide';
    while (reste) {
      const m = /^([\d,]+|…) ?(min|j|h|s)(?: |$)/.exec(reste), r = m ? UNITES.indexOf(m[2]) : -1;
      if (!m || r <= rang) return { code: 'ecriture', valeurs: valeurs };
      if (m[1] === TROU) code = code || 'incomplet';
      else if (!/^\d+(,\d+)?$/.test(m[1]) || /^0\d\d/.test(m[1])) code = 'ecriture';
      valeurs[m[2]] = m[1];
      rang = r;
      reste = reste.slice(m[0].length);
    }
    return { code: code, valeurs: valeurs };
  };
  // Nombre entier de secondes -> texte : ecrireDuree(7500) = '2 h 05 min'. unites : à écrire toutes, même nulles (['h', 'min']).
  MEP.ecrireDuree = function (secondes, unites) {
    const l = [];
    let reste = secondes;
    (unites || ['h', 'min', 's']).forEach(function (u) {
      const n = Math.floor(reste / SECONDES[u]);
      reste -= n * SECONDES[u];
      if (unites || n) l.push((l.length && u !== 'h' && n < 10 ? '0' : '') + n + ' ' + u);
    });
    return l.join(' ') || '0 s';
  };
  // attendue : nombre entier de secondes. options : { heure: true } pour une heure de la journée (24 h vaut 0 h).
  // Codes : juste vide incomplet ecriture soixante (bonne durée, mais 60 minutes ou plus à côté des heures) faux
  MEP.comparerDuree = function (reponse, attendue, options) {
    const lu = MEP.lireDuree(reponse), v = lu.valeurs, noms = Object.keys(v);
    if (lu.code) return lu.code;
    // Comparaison exacte, même avec des nombres à virgule (2,5 h) : tout est ramené à des entiers.
    const rang = noms.reduce(function (m, u) { return Math.max(m, (v[u].split(',')[1] || '').length); }, 0), dix = Math.pow(10, rang), jour = 86400 * dix;
    let total = noms.reduce(function (s, u) { const p = v[u].split(','); return s + Number(p[0] + ((p[1] || '') + '000000000000').slice(0, rang)) * SECONDES[u]; }, 0), but = attendue * dix;
    if ((options || {}).heure) { if (total > jour) return 'faux'; total %= jour; but %= jour; }
    if (total !== but) return 'faux';
    const deborde = function (u, limite) { return UNITES.slice(0, UNITES.indexOf(u)).some(function (g) { return g in v; }) && u in v && Number(v[u].split(',')[0]) >= limite; };
    return deborde('min', 60) || deborde('s', 60) || deborde('h', 24) ? 'soixante' : 'juste';
  };
  MEP.saisies['deroulement:duree'] = function (options, q, changer) {
    const nom = options.nom || 'reponse', CHOIX = nom + '_forme';
    const formes = (valeur(options.formes, q) || [valeur(options.unites, q) || ['h', 'min']]).map(function (f) { return [].concat(f); });
    const id = function (f) { return f.join('_'); }, cle = function (f, u) { return nom + '_' + id(f) + '_' + u; };
    return envelopper(options, nom, changer, function (noeud, signaler) {
      const champs = {}, valeurs = {};
      if (formes.length > 1) champs[CHOIX] = { boutons: true, etiquette: 'Forme de la réponse', choix: formes.map(function (f) { return [id(f), f.map(function (u) { return '… ' + u; }).join(' ')]; }) };
      formes.forEach(function (f) {
        f.forEach(function (u) { champs[cle(f, u)] = Object.assign({ classe: 'nombre', max: f.length > 1 && u !== f[0] ? 2 : 5, etiquette: 'Nombre de ' + NOMS_UNITES[u] }, (options.champs || {})[u]); });
        valeurs[id(f)] = function (champ) { return f.map(function (u) { return MEP.html('span', { 'class': 'avec-unite' }, [champ(cle(f, u)), ' ' + u + ' ']); }); };
      });
      const m = monter(noeud, options, CHOIX, valeurs, champs, valeur(options.touches, q) || CHIFFRES, q, signaler);
      const courante = function () { const x = m.seule ? id(formes[0]) : m.dedans.lire()[CHOIX]; return formes.filter(function (f) { return id(f) === x; })[0]; };
      return {
        dedans: m.dedans, bloc: m.bloc, vider: m.debut,
        valeur: function () {
          const f = courante(), lu = m.dedans.lire();
          if (!f || !f.some(function (u) { return lu[cle(f, u)]; })) return '';
          return f.map(function (u) { return (lu[cle(f, u)] || TROU) + ' ' + u; }).join(' ');
        },
        corriger: function (bonne) {
          const d = MEP.lireDuree(bonne).valeurs, v = m.vides(), dites = Object.keys(d);
          const f = formes.filter(function (f) { return id(f) === dites.join('_'); })[0] || formes.filter(function (f) { return dites.every(function (u) { return f.indexOf(u) >= 0; }); })[0];
          if (!f) { m.remplacer(bonne); return; }
          if (!m.seule) v[CHOIX] = id(f);
          f.forEach(function (u) { v[cle(f, u)] = d[u] || '0'; });
          m.remplir(v);
        }
      };
    });
  };

  // Gestes des tests fournis par le paquet (tests/paquets/deroulement.gestes.mjs) ; un mot se tape comme un champ ordinaire.
  ['forme', 'liste', 'duree'].forEach(function (n) { MEP.saisies['deroulement:' + n].gestes = true; });

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
