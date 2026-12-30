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
//   touches   liste de touches, ou fonction(question) ; ' ' s'affiche « espace » ; une touche peut s'écrire [jeton, libellé, nom lu] : ['^(', 'xⁿ', 'exposant']
//   champs    { nom: options } ou fonction(question) ; options d'un champ (valeurs par défaut prises dans saisie) :
//     max         nombre de touches                montrer(texte, place, jetons)  nœud à la place du texte ; jetons : ce que chaque touche a écrit ; place : rang du curseur parmi eux (-1 : aucun)
//     initial     texte déjà écrit                  etiquette       nom lu par un lecteur d'écran
//     classe      classe CSS ('chiffre', 'retenue') facultatif      pour une retenue : jamais corrigé en rouge
//     virgule     true : la case d'un chiffre peut aussi porter la virgule (« 5, »), voir operations-posees.js
//     choix       [[valeur, libellé], ...] : une liste déroulante au lieu d'un champ
//     touches, accepte   propres à ce champ : le pavé change quand on y entre        passe   { '/': 'den' } : cette touche du clavier mène à un autre champ
//     choix, libellé fonction : [valeur, lu => texte], refait à chaque frappe avec les autres champs du composant
//     nombre      true : « − » ne s'écrit qu'au début
//     boutons     true, avec choix : des boutons au lieu de la liste déroulante      invite   premier choix de la liste (« Choisis… »)
//   selon     champs qui apparaissent d'après un choix : voir creerSaisie (moteur.js) et guide-composants/deroulement.md
//   ordre     noms, dans l'ordre où l'on passe d'un champ au suivant quand il est plein (avance: true)
//   curseur   true : flèches pour insérer un caractère au milieu
//   accepte   expression régulière des caractères du clavier physique (sinon : les touches)
//   majuscules, minuscules  true : le clavier physique est converti
//   pave      classe CSS ajoutée au pavé
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const BLANC = String.fromCharCode(160), ESPACE_FINE = String.fromCharCode(8239);
  MEP.saisies = MEP.saisies || {};

  const chiffres = '1234567890'.split('');
  MEP.TOUCHES = { entier: chiffres, espaces: chiffres.concat(' '), decimal: chiffres.concat(','), decimalEspaces: chiffres.concat(',', ' '),
    relatif: chiffres.concat(',', '−'), entierRelatif: chiffres.concat('−'), lettres: 'abcdefghijklmnopqrstuvwxyzéèêàâçîïôùû'.split('').concat('-', '’', ' ') };

  // Le clavier physique (pavé numérique, clavier anglais) vers les signes de la page.
  const VERS = { '*': '×', '.': ',', '/': '÷', '-': '−', "'": '’' };
  let numero = 0;

  MEP.saisies.champs = MEP.saisies.pave = function (options, question, changer) {
    const h = MEP.html, vider = MEP.vider;
    const boutons = typeof options.touches === 'function' ? options.touches(question) : options.touches || chiffres;
    const touchesDe = function (c) { return c && c.touches || boutons; };
    const definitions = (typeof options.champs === 'function' ? options.champs(question) : options.champs) || { reponse: {} };
    const elements = {}, champs = {}, libelles = [];
    // Libellé fait avec ce que l'élève a écrit : [valeur, lu => '12 × sin(' + lu.angle + '°)'], refait à chaque frappe.
    const libeller = function (noeud, texte) {
      if (typeof texte !== 'function') noeud.append(typeof texte === 'string' ? MEP.typographie(texte) : texte);
      else libelles.push(function (lu) { vider(noeud); const t = texte(lu); noeud.append(typeof t === 'string' ? MEP.typographie(t) : t); });
      return noeud;
    };
    const relibeller = function () { if (libelles.length) { const lu = composant.lire(); libelles.forEach(function (f) { f(lu); }); } };
    let actif = null, bloque = false, dernier = null; // dernier : case que l'on vient de remplir et de quitter

    const rafraichir = function (c) {
      vider(c.noeud);
      const curseur = function () { return h('span', { 'class': 'curseur', 'aria-hidden': 'true' }); };
      const texte = c.jetons.join('');
      if (c.montrer) c.noeud.append(c.montrer(texte, c.place, c.jetons));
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
      if (bloque || !c || c.cache) return;
      if (changer.prendre) changer.prendre(composant);
      if (actif) actif.noeud.classList.remove('actif');
      dernier = null;
      actif = c;
      c.noeud.classList.add('actif');
      garnir();
    };
    const voisin = function (sens) {
      const ordre = options.ordre || Object.keys(champs), i = ordre.indexOf(actif.nom);
      if (i < 0) return null;
      let v = champs[ordre[i + sens]];
      for (let k = i + sens; v && v.cache; k += sens) v = champs[ordre[k]];
      return v;
    };
    const avancer = function () {
      const c = actif;
      if (!options.avance || c.jetons.length < c.max) return;
      activer(voisin(1));
      dernier = c;
    };
    const modifie = function () { actif.noeud.classList.remove('faute'); rafraichir(actif); relibeller(); changer(); };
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
      if (actif.nombre && t === '−' && actif.place) return; // le signe d'un nombre se met devant : « 3−1 » n'est pas un nombre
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
      if (d.choix && d.boutons) { // mêmes lectures qu'une liste, avec des boutons
        if (MEP.styler) MEP.styler(['deroulement']);
        const groupe = 'boutons-' + (++numero), entrees = d.choix.map(function (c) { return h('input', { type: 'radio', name: groupe, value: c[0] }); });
        const noeud = h('span', { 'class': 'choix en-ligne', role: 'radiogroup', 'data-champ': nom, 'aria-label': d.etiquette || 'Ta réponse' },
          d.choix.map(function (c, i) { return h('label', {}, [entrees[i], libeller(h('span', {}), c[1])]); }));
        const liste = { boutons: true, noeud: noeud, classList: noeud.classList };
        Object.defineProperty(liste, 'value', {
          get: function () { return entrees.filter(function (e) { return e.checked; }).map(function (e) { return e.value; })[0] || ''; },
          set: function (v) { entrees.forEach(function (e) { e.checked = e.value === v; }); }
        });
        Object.defineProperty(liste, 'disabled', { set: function (v) { entrees.forEach(function (e) { e.disabled = v; }); } });
        noeud.addEventListener('change', function () { noeud.classList.remove('faute'); relibeller(); changer(); });
        elements[nom] = h('span', { 'class': 'enveloppe enveloppe-boutons' }, noeud);
        champs[nom] = { nom: nom, liste: liste, entrees: entrees };
        return;
      }
      if (d.choix) { // liste déroulante
        const liste = h('select', { 'class': 'champ-liste', 'data-champ': nom, 'aria-label': d.etiquette || 'Ta réponse' },
          [h('option', { value: '' }, d.invite || 'Choisis…')].concat(d.choix.map(function (c) { return libeller(h('option', { value: c[0] }), c[1]); })));
        liste.addEventListener('change', function () { liste.classList.remove('faute'); relibeller(); changer(); });
        elements[nom] = h('span', { 'class': 'enveloppe' }, liste);
        champs[nom] = { nom: nom, liste: liste, libelle: function (v, lu) { const t = d.choix.filter(function (c) { return c[0] === v; })[0][1]; return typeof t === 'function' ? t(lu) : t; } };
        return;
      }
      const c = { nom: nom, jetons: (d.initial || '').split(''), max: d.max || options.max || 12, montrer: d.montrer || options.montrer,
        etiquette: d.etiquette || options.etiquette, facultatif: d.facultatif, virgule: d.virgule,
        touches: typeof d.touches === 'function' ? d.touches(question) : d.touches, accepte: d.accepte, passe: d.passe, nombre: d.nombre };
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
      elements[nom] = h('span', { 'class': 'enveloppe' + ((d.classe || options.classe) === 'long' ? ' enveloppe-longue' : '') }, c.noeud);
      rafraichir(c);
    });
    const saisis = Object.keys(champs).filter(function (n) { return !champs[n].liste; });

    const touche = function (texte, classe, etiquette, clic) {
      const b = h('button', { type: 'button', 'class': 'touche ' + classe, clic: clic }, texte);
      if (etiquette) b.setAttribute('aria-label', etiquette);
      return b;
    };
    const garnir = function () { // les touches du champ actif
      const t = touchesDe(actif);
      if (!pave) return;
      pave.hidden = bloque || !actif;
      if (garni === t) return;
      garni = t;
      vider(pave);
      lignesDe(t).forEach(function (l) { pave.append(l); });
    };
    const lignesDe = function (liste) {
    const lignes = liste.map(function (t) {
      if (Array.isArray(t)) { // [jeton, libellé (texte ou nœud), nom lu]
        const b = touche(t[1], 'mot', t[2], function () { ajouter(t[0]); });
        b.setAttribute('data-touche', t[0]);
        return b;
      }
      return touche(t === ' ' ? 'espace' : t, t === ' ' ? 'mot espace' : t.length > 1 ? 'mot' : '', '', function () { ajouter(t); });
    });
    if (options.curseur) lignes.push(touche('◄', '', 'Curseur à gauche', function () { decaler(-1); }), touche('►', '', 'Curseur à droite', function () { decaler(1); }));
    lignes.push(touche('Effacer', 'large', '', enlever), touche('Tout effacer', 'large', '', toutEffacer));
    return lignes;
    };
    let garni = null;
    const pave = saisis.length ? h('div', { 'class': 'pave' + (options.pave ? ' ' + options.pave : ''), role: 'group', 'aria-label': 'Touches de réponse' }) : null;
    const composant = {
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
        if (actif.passe && champs[actif.passe[e.key]] && !champs[actif.passe[e.key]].cache) { activer(champs[actif.passe[e.key]]); return true; }
        const touches = touchesDe(actif).map(function (t) { return Array.isArray(t) ? t[0] : t; }), accepte = actif.accepte || options.accepte;
        let c = options.majuscules ? e.key.toUpperCase() : options.minuscules ? e.key.toLowerCase() : e.key;
        if (touches.indexOf(c) < 0 && touches.indexOf(VERS[c]) >= 0) c = VERS[c];
        const permis = accepte ? accepte.test(c) : touches.indexOf(c) >= 0 || touches.some(function (t) { return t.length > 1 && t.indexOf(c) >= 0; });
        if (permis) ajouter(c);
        return permis || c === ' ';
      },
      ecrire: function (nom, texte) { const c = champs[nom]; c.jetons = texte.split(''); c.place = c.jetons.length; rafraichir(c); }, // sans changer de case active
      marquer: function (fautes) { fautes.forEach(function (n) { const c = champs[n]; if (c) (c.liste || c.noeud).classList.add('faute'); }); },
      corriger: function (bonnes) { // la réponse de l'élève reste lisible, barrée, à côté de la bonne
        const lu = composant.lire(); // les libellés de sa réponse, avant de les refaire
        Object.keys(champs).forEach(function (n) {
          const c = champs[n];
          if (!(n in bonnes)) return;
          const donnee = c.liste ? c.liste.value : c.jetons.join(''), juste = donnee === bonnes[n];
          if (c.entrees) { corrigerBoutons(c, donnee, bonnes[n]); return; }
          if (c.liste) c.liste.value = bonnes[n];
          else { c.jetons = bonnes[n].split(''); c.place = -1; rafraichir(c); }
          const e = c.liste || c.noeud;
          e.classList.remove('faute');
          e.classList.add(juste ? 'bon' : 'corrige');
          if (!juste && donnee && !c.facultatif) elements[n].append(h('s', { 'class': 'ancienne', title: 'Ta réponse' }, c.liste ? c.libelle(donnee, lu) : c.montrer ? c.montrer(donnee) : donnee.replace(/ /g, ESPACE_FINE)));
        });
        relibeller();
      },
      bloquer: function () {
        bloque = true;
        if (actif) actif.noeud.classList.remove('actif');
        Object.keys(champs).forEach(function (n) { if (champs[n].liste) champs[n].liste.disabled = true; else champs[n].noeud.removeAttribute('tabindex'); });
        if (pave) pave.hidden = true;
      },
      remplir: function (valeurs) {
        Object.keys(champs).forEach(function (n) {
          const c = champs[n];
          if (!(n in valeurs)) return;
          if (c.liste) c.liste.value = valeurs[n]; else { c.jetons = valeurs[n].split(''); c.place = c.jetons.length; rafraichir(c); }
        });
        relibeller();
      },
      // Champs qui dépendent d'un choix : seuls « montres », parmi « noms », restent à l'écran ; les autres sont vidés (sauf à la correction).
      montrer: function (noms, montres, correction) {
        noms.forEach(function (n) {
          const c = champs[n];
          if (!c) return;
          c.cache = montres.indexOf(n) < 0;
          if (!c.cache || correction) return;
          if (c.liste) c.liste.value = ''; else if (c.jetons.length) { c.jetons = []; c.place = 0; c.noeud.classList.remove('faute'); rafraichir(c); }
        });
        if (actif && !actif.cache) return;
        if (correction || !composant.activer()) composant.lacher();
      },
      activer: function () { // premier champ vide, sinon premier champ montré ; faux s'il n'y en a pas
        const vus = (options.ordre || saisis).map(function (n) { return champs[n]; }).filter(function (c) { return c && !c.liste && !c.cache; });
        const c = vus.filter(function (c) { return !c.jetons.length; })[0] || vus[0];
        if (c) activer(c);
        return !!c;
      },
      lacher: function () {
        if (actif) actif.noeud.classList.remove('actif');
        actif = dernier = null;
        if (pave) pave.hidden = true;
      }
    };
    const corrigerBoutons = function (c, donnee, bonne) {
      c.liste.noeud.classList.remove('faute');
      c.entrees.forEach(function (e) {
        const bon = e.value === bonne;
        if (bon || e.value === donnee) { e.parentNode.classList.add(bon ? 'corrige' : 'refuse'); e.parentNode.append(h('strong', {}, bon ? '✓' : '✗')); }
        e.checked = bon;
      });
    };
    relibeller();
    if (saisis.length) activer(champs[(options.ordre || saisis)[0]]);
    return composant;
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
