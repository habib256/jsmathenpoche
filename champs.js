/*
 * champs.js — champs à compléter et pavé de touches
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Le pavé est dans la page : le clavier virtuel de la tablette ne s'ouvre pas.
// saisie : { type: 'champs', touches, champs, ... } ; sans « champs », un seul champ nommé « reponse ».
//   touches   liste de touches, ou fonction(question) ; ' ' s'affiche « espace »
//   champs    { nom: options } ou fonction(question) ; options d'un champ (valeurs par défaut prises dans saisie) :
//     max         nombre de touches                montrer(texte)  nœud à la place du texte
//     initial     texte déjà écrit                  etiquette       nom lu par un lecteur d'écran
//     classe      classe CSS ('chiffre', 'retenue') facultatif      pour une retenue : jamais corrigé en rouge
//     virgule     true : la case d'un chiffre peut aussi porter la virgule (« 5, »), voir operations-posees.js
//     choix       [[valeur, libellé], ...] : une liste déroulante au lieu d'un champ
//   ordre     noms, dans l'ordre où l'on passe d'un champ au suivant quand il est plein (avance: true)
//   curseur   true : flèches pour insérer un caractère au milieu
//   accepte   expression régulière des caractères du clavier physique (sinon : les touches)
//   majuscules true : le clavier physique est converti
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const BLANC = String.fromCharCode(160), ESPACE_FINE = String.fromCharCode(8239);
  MEP.saisies = MEP.saisies || {};

  const chiffres = '1234567890'.split('');
  MEP.TOUCHES = { entier: chiffres, espaces: chiffres.concat(' '), decimal: chiffres.concat(','), decimalEspaces: chiffres.concat(',', ' ') };

  // Le clavier physique (pavé numérique, clavier anglais) vers les signes de la page.
  const VERS = { '*': '×', '.': ',', '/': '÷', '-': '−' };

  MEP.saisies.champs = MEP.saisies.pave = function (options, question, changer) {
    const h = MEP.html, vider = MEP.vider;
    const touches = typeof options.touches === 'function' ? options.touches(question) : options.touches || chiffres;
    const definitions = (typeof options.champs === 'function' ? options.champs(question) : options.champs) || { reponse: {} };
    const elements = {}, champs = {};
    let actif = null, bloque = false, dernier = null; // dernier : case que l'on vient de remplir et de quitter

    const rafraichir = function (c) {
      vider(c.noeud);
      const curseur = function () { return h('span', { 'class': 'curseur', 'aria-hidden': 'true' }); };
      const texte = c.jetons.join('');
      if (c.montrer) c.noeud.append(c.montrer(texte));
      else {
        c.jetons.forEach(function (j, i) {
          if (i === c.place) c.noeud.append(curseur());
          c.noeud.append(h('span', { 'class': 'jeton' }, j === ' ' ? BLANC : j));
        });
        if (c.place === c.jetons.length) c.noeud.append(curseur());
      }
      c.noeud.setAttribute('aria-label', (c.etiquette || 'Ta réponse') + ' : ' + (texte || 'vide'));
      c.noeud.setAttribute('data-valeur', texte);
    };
    const activer = function (c) {
      if (bloque || !c) return;
      if (actif) actif.noeud.classList.remove('actif');
      dernier = null;
      actif = c;
      c.noeud.classList.add('actif');
    };
    const voisin = function (sens) {
      const ordre = options.ordre || Object.keys(champs), i = ordre.indexOf(actif.nom);
      return i < 0 ? null : champs[ordre[i + sens]];
    };
    const avancer = function () {
      const c = actif;
      if (!options.avance || c.jetons.length < c.max) return;
      activer(voisin(1));
      dernier = c;
    };
    const modifie = function () { actif.noeud.classList.remove('faute'); rafraichir(actif); changer(); };
    // La virgule va avec le chiffre que l'on vient d'écrire, ou avec celui de la case touchée ; un second appui l'enlève.
    const virgule = function (c) {
      const i = c.jetons.indexOf(',');
      if (i >= 0) c.jetons.splice(i, 1); else if (c.jetons.length) c.jetons.push(',');
      c.place = c.jetons.length;
      c.noeud.classList.remove('faute');
      rafraichir(c);
      changer();
    };
    const ajouter = function (t) {
      if (bloque || !actif) return;
      if (t === ',' && (dernier || actif).virgule) { virgule(dernier || actif); return; }
      if (actif.virgule && actif.jetons.length) { // le chiffre change, la virgule reste
        actif.jetons = [t].concat(actif.jetons.indexOf(',') >= 0 ? ',' : []);
        actif.place = actif.jetons.length;
        modifie();
        avancer();
        return;
      }
      if (actif.max === 1) actif.jetons = []; // une case d'un chiffre se remplace
      if (actif.jetons.length >= actif.max && actif.max !== 1) return;
      if (actif.max === 1) actif.place = 0;
      actif.jetons.splice(actif.place, 0, t);
      actif.place++;
      modifie();
      avancer();
    };
    const enlever = function () {
      if (bloque || !actif) return;
      if (options.avance && !actif.jetons.length) activer(voisin(-1)); // case vide : on efface la précédente
      if (actif.place) { actif.place--; actif.jetons.splice(actif.place, 1); }
      modifie();
    };
    const toutEffacer = function () { if (!bloque && actif) { actif.jetons = []; actif.place = 0; modifie(); } };
    const decaler = function (d) { actif.place = Math.max(0, Math.min(actif.jetons.length, actif.place + d)); rafraichir(actif); };

    Object.keys(definitions).forEach(function (nom) {
      const d = definitions[nom];
      if (d.choix) { // liste déroulante
        const liste = h('select', { 'class': 'champ-liste', 'data-champ': nom, 'aria-label': d.etiquette || 'Ta réponse' },
          [h('option', { value: '' }, d.invite || 'Choisis…')].concat(d.choix.map(function (c) { return h('option', { value: c[0] }, c[1]); })));
        liste.addEventListener('change', function () { liste.classList.remove('faute'); });
        elements[nom] = h('span', { 'class': 'enveloppe' }, liste);
        champs[nom] = { nom: nom, liste: liste, libelle: function (v) { return d.choix.filter(function (c) { return c[0] === v; })[0][1]; } };
        return;
      }
      const c = { nom: nom, jetons: (d.initial || '').split(''), max: d.max || options.max || 12, montrer: d.montrer || options.montrer,
        etiquette: d.etiquette || options.etiquette, facultatif: d.facultatif, virgule: d.virgule };
      c.place = c.jetons.length;
      c.noeud = h('span', { 'class': 'champ ' + (d.classe || options.classe || ''), role: 'textbox', 'aria-readonly': 'true', tabindex: 0, 'data-champ': nom });
      c.noeud.addEventListener('focus', function () { activer(c); });
      c.noeud.addEventListener('click', function (e) {
        activer(c);
        if (!options.curseur || bloque) return;
        const rangs = [].slice.call(c.noeud.querySelectorAll('.jeton')); // le curseur va à l'intervalle touché
        c.place = rangs.filter(function (j) { const r = j.getBoundingClientRect(); return e.clientX > r.left + r.width / 2; }).length;
        rafraichir(c);
      });
      champs[nom] = c;
      elements[nom] = h('span', { 'class': 'enveloppe' + (d.classe === 'long' ? ' enveloppe-longue' : '') }, c.noeud);
      rafraichir(c);
    });
    const saisis = Object.keys(champs).filter(function (n) { return !champs[n].liste; });
    if (saisis.length) activer(champs[(options.ordre || saisis)[0]]);

    const touche = function (texte, classe, etiquette, clic) {
      const b = h('button', { type: 'button', 'class': 'touche ' + classe, clic: clic }, texte);
      if (etiquette) b.setAttribute('aria-label', etiquette);
      return b;
    };
    const lignes = touches.map(function (t) {
      return touche(t === ' ' ? 'espace' : t, t.length > 1 || t === ' ' ? 'mot' : '', '', function () { ajouter(t); });
    });
    if (options.curseur) lignes.push(touche('◄', '', 'Curseur à gauche', function () { decaler(-1); }), touche('►', '', 'Curseur à droite', function () { decaler(1); }));
    lignes.push(touche('Effacer', 'large', '', enlever), touche('Tout effacer', 'large', '', toutEffacer));
    const pave = saisis.length ? h('div', { 'class': 'pave', role: 'group', 'aria-label': 'Touches de réponse' }, lignes) : null;

    return {
      elements: elements, ou: 'consigne', bloc: pave,
      lire: function () {
        const r = {};
        Object.keys(champs).forEach(function (n) { r[n] = champs[n].liste ? champs[n].liste.value : champs[n].jetons.join(''); });
        return r;
      },
      clavier: function (e) {
        if (!actif || bloque) return false;
        if (e.key === 'Backspace') { enlever(); return true; }
        if (options.curseur && /^Arrow(Left|Right)$/.test(e.key)) { decaler(e.key === 'ArrowLeft' ? -1 : 1); return true; }
        if (e.key.length !== 1) return false;
        let c = options.majuscules ? e.key.toUpperCase() : e.key;
        if (touches.indexOf(c) < 0 && touches.indexOf(VERS[c]) >= 0) c = VERS[c];
        const permis = options.accepte ? options.accepte.test(c) : touches.indexOf(c) >= 0 || touches.some(function (t) { return t.length > 1 && t.indexOf(c) >= 0; });
        if (permis) ajouter(c);
        return permis || c === ' ';
      },
      ecrire: function (nom, texte) { const c = champs[nom]; c.jetons = texte.split(''); c.place = c.jetons.length; rafraichir(c); }, // sans changer de case active
      marquer: function (fautes) { fautes.forEach(function (n) { const c = champs[n]; if (c) (c.liste || c.noeud).classList.add('faute'); }); },
      corriger: function (bonnes) { // la réponse de l'élève reste lisible, barrée, à côté de la bonne
        Object.keys(champs).forEach(function (n) {
          const c = champs[n];
          if (!(n in bonnes)) return;
          const donnee = c.liste ? c.liste.value : c.jetons.join(''), juste = donnee === bonnes[n];
          if (c.liste) c.liste.value = bonnes[n];
          else { c.jetons = bonnes[n].split(''); c.place = -1; rafraichir(c); }
          const e = c.liste || c.noeud;
          e.classList.remove('faute');
          e.classList.add(juste ? 'bon' : 'corrige');
          if (!juste && donnee && !c.facultatif) elements[n].append(h('s', { 'class': 'ancienne', title: 'Ta réponse' }, c.liste ? c.libelle(donnee) : c.montrer ? c.montrer(donnee) : donnee.replace(/ /g, ESPACE_FINE)));
        });
      },
      bloquer: function () {
        bloque = true;
        if (actif) actif.noeud.classList.remove('actif');
        Object.keys(champs).forEach(function (n) { if (champs[n].liste) champs[n].liste.disabled = true; else champs[n].noeud.removeAttribute('tabindex'); });
        if (pave) pave.hidden = true;
      }
    };
  };

  // Place un champ sur une figure SVG : x, y dans le repère du viewBox.
  MEP.surFigure = function (svg, element, x, y) {
    let cadre = svg.parentNode;
    if (!cadre.classList.contains('cadre')) {
      cadre = MEP.html('div', { 'class': 'cadre' });
      svg.parentNode.insertBefore(cadre, svg);
      cadre.append(svg);
      const placer = function () {
        const m = svg.getScreenCTM(), b = cadre.getBoundingClientRect();
        if (m) [].forEach.call(cadre.querySelectorAll('.sur-figure'), function (e) {
          e.style.left = (m.a * e.getAttribute('data-x') + m.e - b.left) + 'px';
          e.style.top = (m.d * e.getAttribute('data-y') + m.f - b.top) + 'px';
        });
      };
      cadre.placer = placer;
      window.addEventListener('resize', placer);
      if (window.ResizeObserver) new ResizeObserver(placer).observe(cadre);
    }
    const e = MEP.html('div', { 'class': 'sur-figure', 'data-x': x, 'data-y': y }, element);
    cadre.append(e);
    setTimeout(cadre.placer, 0);
    return e;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
