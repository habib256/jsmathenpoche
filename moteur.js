/*
 * moteur.js — déroulement commun des exercices (contrat décrit dans GUIDE.md)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const NAVIGATEUR = typeof document !== 'undefined' && !!document.defaultView;
  const BLANC = String.fromCharCode(160);

  // Composant de réponse -> fichier à charger. MEP.saisies reçoit les fabriques.
  const FICHIERS = { pave: 'champs', champs: 'champs', choix: 'choix', cases: 'choix', etiquettes: 'etiquettes',
    virgule: 'operations-posees', alignement: 'operations-posees', droite: 'droite-graduee', quadrillage: 'quadrillage', barres: 'graphiques', secteurs: 'graphiques', dominos: 'dominos', pieces: 'pieces' };
  const OUTILS = MEP.FICHIERS_OUTILS = { calculatrice: 'calculatrice', tableau: 'tableau', 'tableau-decimaux': 'tableau-unites', 'conversion-longueurs': 'tableau-unites',
    'conversion-masses': 'tableau-unites', 'conversion-capacites': 'tableau-unites', 'conversion-aires': 'tableau-unites', 'conversion-volumes': 'tableau-unites' };
  const REQUIS = { calculatrice: ['nombres'], tableau: ['champs'], 'tableau-unites': ['champs'], operation: ['champs'], rapporteur: ['figures'], instruments: ['rapporteur'],
    surface: ['figures'], 'operations-posees': ['nombres', 'operation', 'surface'], 'droite-graduee': ['surface'], quadrillage: ['surface'], graphiques: ['surface'], dominos: ['surface'], pieces: ['quadrillage'], tableaux: ['champs', 'figures'] };
  MEP.saisies = MEP.saisies || {};
  MEP.outils = MEP.outils || {};

  /* ---------- Tirage aléatoire ---------- */

  const MOTS_EVITES = ['PD', 'CON', 'CUL', 'NUL', 'ZOB', 'PUTE', 'BITE', 'VIOL', 'ANUS', 'NAZI', 'SIDA'];

  // Avec une graine (?graine=12 dans l'adresse), la partie est reproductible.
  MEP.creerAlea = function (graine) {
    let etat = graine >>> 0;
    const suivant = graine === undefined ? Math.random : function () {
      etat = (etat + 0x6D2B79F5) >>> 0;
      let t = etat;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const entier = function (min, max) { return min + Math.floor(suivant() * (max - min + 1)); };
    const parmi = function (n, liste) { // n éléments différents, dans un ordre au hasard
      const reste = liste.slice(), pris = [];
      while (pris.length < n && reste.length) pris.push(reste.splice(entier(0, reste.length - 1), 1)[0]);
      return pris;
    };
    return {
      entier: entier, // bornes comprises
      signe: function () { return entier(0, 1) ? 1 : -1; },
      un: function (liste) { return liste[entier(0, liste.length - 1)]; },
      parmi: parmi,
      melange: function (liste) { return parmi(liste.length, liste); },
      // n majuscules différentes. Une figure peut prendre pour nom n'importe quel ordre de ses lettres :
      // on garde, sur 40 tirages, le premier qui ne permet aucun mot gênant, sinon celui qui en permet le moins.
      lettres: function (n) {
        let meilleur = null, moins = Infinity;
        for (let i = 0; i < 40 && moins; i++) {
          const l = parmi(n, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));
          const mots = MOTS_EVITES.filter(function (m) { return m.split('').every(function (c) { return l.indexOf(c) >= 0; }); }).length;
          if (mots < moins) { moins = mots; meilleur = l; }
        }
        return meilleur;
      }
    };
  };

  /* ---------- Règles de la partie (sans affichage, testées avec Node) ---------- */

  const appel = function (v, a, b, c) { return typeof v === 'function' ? v(a, b, c) : v; };

  // exo.tirer(numero, alea, contexte) renvoie la question ;
  // exo.verifier(question, reponse) renvoie 'vide', 'juste', le code d'une remarque
  // (exo.remarques : l'essai n'est pas compté) ou celui d'une erreur (exo.messages).
  MEP.creerPartie = function (exo, alea, parametres) {
    const p = { total: appel(exo.questions, parametres) || 10, numero: 0, score: 0, premieresErreurs: 0, terminee: false,
      parametres: parametres || null, precedentes: [], meilleur: null, cumul: 0 };
    p.points = exo.points ? exo.total : p.total; // note maximale
    if (exo.preparer) p.serie = exo.preparer(alea, p.parametres);
    p.suivante = function () {
      if (p.numero === p.total) { p.terminee = true; return null; }
      if (p.question) p.precedentes.push(p.question);
      p.numero++;
      p.erreurs = 0;
      p.close = false;
      p.question = exo.tirer(p.numero, alea, p);
      return p.question;
    };
    // options : horsDelai (temps écoulé), dixiemes (temps mis, en dixièmes de seconde)
    p.valider = function (reponse, options) {
      if (p.close) return null;
      const o = options || {}, code = exo.verifier(p.question, reponse), remarques = exo.remarques || {};
      const remarque = code === 'vide' || code in remarques;
      if (remarque && !o.horsDelai) {
        return { type: 'remarque', code: code, texte: appel(remarques[code], p.question, reponse) || 'Il faut donner une réponse !' };
      }
      let retour;
      if (code === 'juste') {
        p.score += exo.points ? exo.total : 1;
        p.close = true;
        if (o.dixiemes !== undefined) {
          p.meilleur = p.meilleur === null ? o.dixiemes : Math.min(p.meilleur, o.dixiemes);
          p.cumul += o.dixiemes;
        }
        retour = { type: 'juste', texte: p.erreurs ? 'Bien ! Tu as corrigé ton erreur !' : 'Bravo !' };
      } else {
        p.erreurs++;
        if (p.erreurs === 1) p.premieresErreurs++;
        p.close = p.erreurs >= (exo.essais || 1) || !!o.horsDelai;
        if (p.close && exo.points) p.score += exo.points(p.question, reponse);
        const cause = o.horsDelai ? 'Trop tard !' : appel((exo.messages || {})[code], p.question, reponse) || 'Faux !';
        retour = p.close
          ? { type: 'faux', texte: cause + ' Regarde bien la correction.' }
          : { type: 'essai', texte: cause + ' Encore un essai ! Utilise l’aide !' };
      }
      retour.code = code;
      MEP.sortieScore({
        exercice: exo.id, question: p.numero, total: p.points, score: p.score,
        premieresErreurs: p.premieresErreurs, questionClose: p.close,
        termine: p.close && p.numero === p.total
      });
      return retour;
    };
    return p;
  };

  // SEUL point de sortie du score : l'équivalent de commphp() dans l'original.
  // Simple événement local : rien n'est envoyé ni enregistré.
  MEP.sortieScore = function (etat) {
    if (!NAVIGATEUR) return;
    document.dispatchEvent(new CustomEvent('mathenpoche:score', { detail: etat }));
  };

  // Sens des appréciations d'origine (sur 5 et sur 10), étendu à toute note maximale.
  MEP.appreciation = function (score, total) {
    const t = total || 10, fautes = t - score, sur10 = score * 10 / t;
    const recommence = 'Je te conseille de recommencer cet exercice.', relis = 'Relis l’aide, puis recommence cet exercice.';
    if (!fautes) return ['Félicitations ! Aucune faute !', 'Tu peux choisir un autre exercice.'];
    if (!score) return ['Aucune réponse juste cette fois-ci.', 'Relis l’aide, puis recommence cet exercice : tu peux progresser.'];
    if (fautes === 1 && t > 3) return [(t > 5 ? 'Très bon' : 'Bon') + ' travail ! Une étourderie sans doute !', 'Tu peux choisir un autre exercice.'];
    if (sur10 >= 8 || t === 5 && score === 3) return [(t === 5 ? 'Correct !' : 'Satisfaisant !') + (fautes === 2 ? ' Deux fautes tout de même !' : ' Quelques fautes tout de même !'),
      'Tu peux recommencer cet exercice afin d’améliorer ton score.'];
    if (sur10 >= 7) return ['Correct ! Tu peux obtenir un bien meilleur score !', recommence];
    if (sur10 >= 5) return ['Moyen ! Il reste trop de fautes.', recommence];
    if (score === 1) return ['Très insuffisant ! Une seule réponse correcte.', relis];
    return ['Insuffisant ! ' + (t === 5 ? 'Tu peux obtenir un bien meilleur score !' : 'Il y a beaucoup de fautes.'), relis];
  };

  /* ---------- Outils d'affichage ---------- */

  // Espace insécable devant ! ? : ; » et après « pour ne pas couper la ligne à cet endroit.
  const typographie = MEP.typographie = function (t) { return t.replace(/ ([!?:;»])/g, BLANC + '$1').replace(/« /g, '«' + BLANC); };

  MEP.html = function (balise, attributs, contenu) {
    const e = document.createElement(balise);
    Object.keys(attributs || {}).forEach(function (n) {
      if (n === 'clic') e.addEventListener('click', attributs[n]);
      else e.setAttribute(n, attributs[n]);
    });
    [].concat(contenu === undefined ? [] : contenu).forEach(function (c) { e.append(typeof c === 'string' ? typographie(c) : c); });
    return e;
  };
  const h = MEP.html;
  const vider = MEP.vider = function (e) { while (e.firstChild) e.removeChild(e.firstChild); };

  // Nom d'un angle surmonté de son chapeau.
  MEP.chapeau = function (nom) {
    const s = h('span', { 'class': 'chapeau', role: 'img', 'aria-label': 'angle ' + nom.split('').join(' ') }, nom || BLANC);
    s.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 18 50 3 98 18"/></svg>');
    return s;
  };

  // Fraction affichée ; haut et bas : textes, ou champs à compléter.
  MEP.fraction = function (haut, bas) {
    return h('span', { 'class': 'fraction' }, [h('span', { 'class': 'num' }, haut), h('span', { 'class': 'den' }, bas)]);
  };

  /* ---------- Chargement ---------- */

  const charges = {};
  MEP.charger = function (fichier) { // une seule fois par fichier
    if (!charges[fichier]) charges[fichier] = new Promise(function (ok, ko) {
      const s = document.createElement('script');
      s.onload = ok;
      s.onerror = function () { ko(new Error(fichier)); };
      s.src = fichier;
      document.head.append(s);
    });
    return charges[fichier];
  };

  // Les fichiers dont l'exercice a besoin, dépendances d'abord.
  MEP.modulesDe = function (exo) {
    const noms = [];
    const ajouter = function (n) { (REQUIS[n] || []).forEach(ajouter); if (noms.indexOf(n) < 0) noms.push(n); };
    (exo.modules || []).forEach(ajouter);
    if (typeof exo.saisie !== 'function') [].concat(exo.saisie || []).forEach(function (s) { ajouter(FICHIERS[s.type]); });
    (exo.outils || []).forEach(function (o) { ajouter(OUTILS[o]); });
    if (exo.duree) ajouter('chrono');
    if (exo.parametres) ajouter('parametres');
    return noms;
  };

  // Page unique : exercice.html?id=6G4s1ex4
  MEP.ouvrirPage = function (dossier) {
    const m = /[?&]id=([^&]*)/.exec(location.search), id = m ? m[1] : '';
    const refuser = function (texte) {
      document.body.append(h('main', { 'class': 'liste' }, [h('h1', {}, 'Mathenpoche'), h('p', { role: 'alert' }, texte), h('a', { href: 'index.html', 'class': 'lien' }, 'Choisir un exercice')]));
    };
    if (!/^[3-6][A-Z]\d{1,2}s\d{1,2}ex\d{1,2}$/.test(id)) { refuser('Cette adresse ne désigne pas un exercice.'); return; }
    MEP.charger((dossier || 'exercices/') + id[0] + 'eme/' + id + '.js').catch(function () { refuser('L’exercice ' + id + ' n’est pas encore réécrit.'); });
  };

  /* ---------- Déroulement à l'écran ---------- */

  // Réunit les composants de réponse d'une question ; chacun range ses valeurs sous un nom.
  function creerSaisie(definitions, q, changer) {
    const composants = [].concat(definitions || []).map(function (d) {
      if (!MEP.saisies[d.type]) throw new Error('Composant de réponse non chargé : ' + d.type + ' (à citer dans « modules »)');
      return MEP.saisies[d.type](d, q, changer);
    });
    const elements = {}, places = {};
    composants.forEach(function (c) { Object.keys(c.elements).forEach(function (n) { elements[n] = { noeud: c.elements[n], ou: c.ou }; }); });
    const noms = Object.keys(elements), seul = noms.length === 1 && noms[0] === 'reponse';
    const chacun = function (f) { composants.forEach(f); };
    return {
      champ: function (nom) {
        if (!elements[nom]) throw new Error('Champ inconnu : ' + nom);
        places[nom] = true;
        return elements[nom].noeud;
      },
      installer: function (zone) { // ce que l'exercice n'a pas placé lui-même
        noms.forEach(function (n) { if (!places[n]) zone[elements[n].ou].append(' ', elements[n].noeud); });
        chacun(function (c) { if (c.bloc) zone.reponse.append(c.bloc); });
      },
      lire: function () {
        const r = {};
        chacun(function (c) { const v = c.lire(); Object.keys(v).forEach(function (n) { r[n] = v[n]; }); });
        return seul ? r.reponse : r;
      },
      clavier: function (e) { return composants.some(function (c) { return c.clavier(e); }); },
      corriger: function (bonne) { chacun(function (c) { c.corriger(seul ? { reponse: bonne } : bonne); }); },
      marquer: function (fautes) { chacun(function (c) { if (c.marquer) c.marquer(fautes); }); },
      bloquer: function () { chacun(function (c) { c.bloquer(); }); }
    };
  }
  MEP.creerSaisie = creerSaisie;

  // Texte où {nom} est remplacé par le champ de ce nom.
  function remplir(texte, champ) {
    return texte.split(/\{(\w+)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }).filter(function (t) { return t !== ''; });
  }

  MEP.lancer = function (exo) {
    Promise.all((exo.styles || []).map(function (s) {
      return new Promise(function (ok) {
        const l = h('link', { rel: 'stylesheet', href: s + '.css' });
        l.onload = l.onerror = ok;
        document.head.append(l);
      });
    }).concat(MEP.modulesDe(exo).reduce(function (avant, m) { // l'un après l'autre : un module peut en utiliser un autre
      return avant.then(function () { return MEP.charger(m + '.js'); });
    }, Promise.resolve()))).then(function () { demarrer(exo); });
  };

  function demarrer(exo) {
    const m = /[?&]graine=(\d+)/.exec(location.search);
    const alea = MEP.creerAlea(m ? Number(m[1]) : undefined);
    const bouton = function (texte, classe, clic) { return h('button', { type: 'button', 'class': classe, clic: clic }, texte); };
    let partie, saisie, figure, chrono, parametres, outil, retour, dernierCode;

    const numero = h('span', { 'class': 'numero' });
    const score = h('span', { 'class': 'score' });
    const zone = {
      figure: h('section', { 'class': 'figure', 'aria-label': 'Figure' }),
      consigne: h('div', { 'class': 'consigne' }),
      reponse: h('div', { 'class': 'reponse' })
    };
    const zoneChrono = h('div', { 'class': 'chrono' });
    const zoneOutil = h('section', { 'class': 'figure outil', hidden: '' });
    const barre = h('div', { 'class': 'barre-outils' });
    const message = h('p', { 'class': 'message', role: 'status' });
    const valider = bouton('Valider', 'principal', function () { soumettre(); });
    const suite = bouton('Suite', 'principal', avancer);
    const recommencer = bouton('Recommencer', 'principal', commencer);
    const regler = bouton('Changer de niveau', 'secondaire', choisirParametres);
    const aide = bouton('Aide', 'secondaire', function () { ouvrirVoile('Aide', exo.aide, aide); });
    const panneau = h('section', { 'class': 'panneau', 'aria-label': 'Question' },
      [barre, zoneChrono, zone.consigne, zone.reponse, message, h('div', { 'class': 'actions' }, [aide, valider, suite, regler, recommencer])]);
    const principal = h('main', {}, [zone.figure, zoneOutil, panneau]);
    const fermer = bouton('Fermer', 'principal', fermerVoile);
    const boite = h('div', { 'class': 'boite', role: 'dialog', 'aria-modal': 'true' });
    const voile = h('div', { 'class': 'voile', hidden: '' }, boite);
    document.title = exo.titre + ' — Mathenpoche';
    document.body.append(h('header', {}, [
      h('a', { href: 'index.html#' + exo.id, 'class': 'retour' }, 'Exercices'), h('h1', {}, exo.titre), numero, score
    ]), principal, voile);

    if (exo.regles) {
      const b = bouton('Consignes', 'secondaire', function () { ouvrirVoile('Consignes', exo.regles, b); });
      barre.append(b);
    }
    (exo.outils || []).forEach(function (nom) {
      const o = MEP.outils[nom];
      const b = bouton(o.titre, 'secondaire', function () { basculerOutil(o, b); });
      b.setAttribute('aria-pressed', 'false');
      barre.append(b);
    });

    function ouvrirVoile(titre, remplirBoite, bouton) {
      vider(boite);
      boite.setAttribute('aria-label', titre);
      boite.append(h('h2', {}, titre));
      remplirBoite(boite, { question: partie && partie.question, code: dernierCode });
      boite.append(fermer);
      retour = bouton;
      voile.hidden = false;
      voile.scrollTop = 0;
      if (chrono) chrono.pause(true);
      fermer.focus();
    }
    function fermerVoile() { voile.hidden = true; if (chrono) chrono.pause(false); retour.focus(); }
    function basculerOutil(o, b) { // un seul outil ouvert à la fois
      const memeOutil = outil && outil.nom === o;
      fermerOutil();
      if (memeOutil) return;
      const croix = bouton('Fermer', 'secondaire fermer', fermerOutil);
      zoneOutil.append(h('h2', {}, o.titre), croix);
      outil = { nom: o, bouton: b, clavier: o.creer(zoneOutil, exo, partie.question) || function () { return false; }, actif: true };
      zoneOutil.hidden = false;
      b.setAttribute('aria-pressed', 'true');
      disposer();
    }
    function fermerOutil() {
      if (!outil) return;
      outil.bouton.setAttribute('aria-pressed', 'false');
      vider(zoneOutil);
      zoneOutil.hidden = true;
      outil = null;
      disposer();
    }
    function disposer() { principal.className = !zone.figure.hidden || !zoneOutil.hidden ? 'avec-figure' : exo.large ? 'tres-large' : ''; }
    function dire(type, texte) {
      message.className = 'message ' + type;
      vider(message);
      [].concat(texte).forEach(function (t) { message.append(typeof t === 'string' ? typographie(t) : t); });
    }
    // Une remarque (« Il faut donner une réponse ! ») s'efface dès que l'élève agit.
    function changer() { if (message.classList.contains('remarque')) dire('', ''); }
    function afficherScore() {
      score.textContent = partie.score + ' sur ' + (exo.points ? partie.points : partie.close ? partie.numero : partie.numero - 1);
      if (exo.points) score.hidden = !partie.close; // une seule validation : le score n'a de sens qu'à la fin
    }
    function choisirParametres() {
      nettoyer();
      [aide, valider, suite, recommencer, regler, barre].forEach(function (b) { b.hidden = true; });
      numero.textContent = 'Réglages';
      score.hidden = true;
      MEP.choisirParametres(exo, zone.consigne, function (p) { parametres = p; score.hidden = false; commencer(); });
    }
    function commencer() {
      partie = MEP.creerPartie(exo, alea, parametres);
      avancer();
    }
    function nettoyer() {
      if (chrono) chrono.arreter();
      chrono = saisie = null;
      figure = {};
      dernierCode = undefined;
      fermerOutil();
      [zone.figure, zone.consigne, zone.reponse, zoneChrono].forEach(vider);
      dire('', '');
      zone.figure.hidden = true;
      disposer();
    }
    function avancer() {
      const q = partie.suivante();
      nettoyer();
      zone.figure.hidden = !exo.figure || !q;
      disposer();
      valider.hidden = barre.hidden = !q;
      suite.hidden = true;
      recommencer.hidden = !!q;
      regler.hidden = !!q || !exo.parametres;
      aide.hidden = !!q; // comme dans l'original, l'aide se montre après une erreur
      if (!q) { conclure(); return; }
      numero.textContent = partie.total > 1 ? 'Question ' + partie.numero + ' sur ' + partie.total : '';
      afficherScore();
      saisie = creerSaisie(appel(exo.saisie, q), q, changer);
      const c = exo.consigne(q, saisie.champ);
      [].concat(typeof c === 'string' ? remplir(c, saisie.champ) : c).forEach(function (t) { zone.consigne.append(typeof t === 'string' ? typographie(t) : t); });
      figure = (exo.figure && exo.figure(q, zone.figure, saisie.champ)) || {};
      disposer(); // une question sans figure peut cacher la zone : zone.hidden = true
      saisie.installer(zone);
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      window.scrollTo(0, 0);
      if (exo.duree) chrono = MEP.creerChrono(zoneChrono, appel(exo.duree, q, partie.parametres), function () { soumettre(true); });
    }
    function soumettre(horsDelai) {
      if (partie.close || partie.terminee || !saisie) return;
      const lu = saisie.lire(), reponse = figure.lire ? figure.lire(lu) : lu;
      const r = partie.valider(reponse, chrono ? { horsDelai: horsDelai === true, dixiemes: chrono.dixiemes() } : undefined);
      if (!r) return;
      const q = partie.question;
      let texte = [r.texte];
      if (r.type === 'faux') {
        saisie.corriger(exo.solution(q));
        if (figure.corriger) figure.corriger();
        texte = texte.concat(' ', exo.explication(q)); // texte, ou liste de textes et de nœuds
      } else if (r.type === 'essai' && exo.fautes) saisie.marquer(exo.fautes(q, reponse));
      dire(r.type, texte);
      if (r.type === 'remarque') return;
      dernierCode = r.code;
      if (r.type !== 'juste') aide.hidden = false;
      if (!partie.close) return;
      if (chrono) chrono.arreter();
      if (!voile.hidden) fermerVoile();
      saisie.bloquer();
      if (figure.bloquer) figure.bloquer();
      afficherScore();
      valider.hidden = true;
      suite.textContent = partie.numero === partie.total ? 'Voir mon score' : 'Suite';
      suite.hidden = false;
      suite.focus();
    }
    function conclure() {
      const a = MEP.appreciation(partie.score, partie.points);
      const secondes = function (d) { return Math.floor(d / 10) + ',' + d % 10 + ' s'; };
      numero.textContent = 'Exercice terminé';
      score.hidden = false;
      zone.consigne.append(h('h2', {}, 'Mon appréciation'), h('p', { 'class': 'bilan' }, 'Score : ' + partie.score + ' sur ' + partie.points),
        h('p', {}, a[0]), h('p', {}, a[1]));
      if (exo.essais > 1) zone.consigne.append(h('p', {}, 'Nombre de premières erreurs : ' + partie.premieresErreurs));
      if (partie.meilleur !== null) zone.consigne.append(h('p', {}, 'Meilleur temps : ' + secondes(partie.meilleur) + '. Temps cumulé des réponses justes : ' + secondes(partie.cumul) + '.'));
      recommencer.focus();
    }
    zoneOutil.addEventListener('pointerdown', function () { if (outil) outil.actif = true; });
    panneau.addEventListener('pointerdown', function () { if (outil) outil.actif = false; });
    zone.figure.addEventListener('pointerdown', function () { if (outil) outil.actif = false; changer(); });
    zone.reponse.addEventListener('change', changer);
    zone.consigne.addEventListener('change', changer);
    // Une touche déjà traitée ici ne doit pas, en remontant, actionner le bouton que le doigt vient de quitter.
    let traitee = null;
    document.addEventListener('keyup', function (e) { if (e.key === traitee) { e.preventDefault(); traitee = null; } });
    document.addEventListener('keydown', function (e) {
      traitee = null;
      if (e.ctrlKey && !e.altKey || e.metaKey) return;
      if (!voile.hidden) {
        if (e.key === 'Escape') fermerVoile();
        if (e.key === 'Tab') { e.preventDefault(); fermer.focus(); }
        return;
      }
      const t = e.target;
      if (outil && outil.actif && t.tagName !== 'A' && (t.tagName !== 'BUTTON' || t.classList.contains('touche')) && outil.clavier(e)) { e.preventDefault(); traitee = e.key; return; }
      if (e.key === 'Enter') {
        // Entrée valide, sauf sur un lien ou un bouton d'action, qui gardent leur effet.
        if (t.tagName === 'A' || t.tagName === 'SELECT' || t.tagName === 'BUTTON' && !t.classList.contains('touche')) return;
        e.preventDefault();
        if (!e.repeat) soumettre();
      } else if (saisie && !partie.close && t.tagName !== 'SELECT' && saisie.clavier(e)) { e.preventDefault(); traitee = e.key; }
    });
    // ?niveau=… dans l'adresse saute l'écran de réglage (voir parametres.js).
    if (exo.parametres && !(parametres = MEP.parametresAdresse(exo))) choisirParametres();
    else if (exo.presentation) presenter();
    else commencer();

    // Écran de départ : pour un exercice chronométré, le temps ne part pas avant « Commencer ».
    function presenter() {
      nettoyer();
      [aide, valider, suite, recommencer, regler, barre, score].forEach(function (b) { b.hidden = true; });
      exo.presentation(zone.consigne);
      const b = bouton('Commencer', 'principal', function () { score.hidden = false; commencer(); });
      zone.consigne.append(h('div', { 'class': 'actions' }, b));
    }
  }

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
