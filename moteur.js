/*
 * moteur.js — déroulement commun des exercices
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const NB_QUESTIONS = 10;
  const BLANC = String.fromCharCode(160);

  /* ---------- Tirage aléatoire ---------- */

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
    return {
      entier: entier, // bornes comprises
      signe: function () { return entier(0, 1) ? 1 : -1; },
      lettres: function (n) { // n majuscules différentes
        const reste = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        const prises = [];
        while (prises.length < n) prises.push(reste.splice(entier(0, reste.length - 1), 1)[0]);
        return prises;
      }
    };
  };

  /* ---------- Règles de la partie (sans affichage, testées avec Node) ---------- */

  // exo.tirer(numero, alea) renvoie la question ;
  // exo.verifier(question, reponse) renvoie 'vide', 'juste' ou le code d'une erreur.
  MEP.creerPartie = function (exo, alea) {
    const p = { total: NB_QUESTIONS, numero: 0, score: 0, premieresErreurs: 0, terminee: false };
    p.suivante = function () {
      if (p.numero === p.total) { p.terminee = true; return null; }
      p.numero++;
      p.erreurs = 0;
      p.close = false;
      p.question = exo.tirer(p.numero, alea);
      return p.question;
    };
    p.valider = function (reponse) {
      if (p.close) return null;
      const code = exo.verifier(p.question, reponse);
      if (code === 'vide') return { type: 'vide', texte: 'Il faut donner une réponse !' };
      let retour;
      if (code === 'juste') {
        p.score++;
        p.close = true;
        retour = { type: 'juste', texte: p.erreurs ? 'Bien ! Tu as corrigé ton erreur !' : 'Bravo !' };
      } else {
        p.erreurs++;
        if (p.erreurs === 1) p.premieresErreurs++;
        p.close = p.erreurs >= exo.essais;
        const cause = (exo.messages && exo.messages[code]) || 'Faux !';
        retour = p.close
          ? { type: 'faux', texte: cause + ' Regarde bien la correction.' }
          : { type: 'essai', texte: cause + ' Encore un essai ! Utilise l’aide !' };
      }
      retour.code = code;
      MEP.sortieScore({
        exercice: exo.id, question: p.numero, total: p.total, score: p.score,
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
    if (typeof document === 'undefined') return;
    document.dispatchEvent(new CustomEvent('mathenpoche:score', { detail: etat }));
  };

  MEP.appreciation = function (score) {
    const recommence = 'Je te conseille de recommencer cet exercice.';
    if (score === 10) return ['Félicitations ! Aucune faute !', 'Tu peux choisir un autre exercice.'];
    if (score === 9) return ['Très bon travail ! Une étourderie sans doute !', 'Tu peux choisir un autre exercice.'];
    if (score === 8) return ['Satisfaisant ! Deux fautes tout de même !', 'Tu peux recommencer cet exercice afin d’améliorer ton score.'];
    if (score === 7) return ['Correct ! Tu peux obtenir un bien meilleur score !', recommence];
    if (score > 4) return ['Moyen ! Il reste trop de fautes.', recommence];
    if (score > 1) return ['Insuffisant ! Il y a beaucoup de fautes.', 'Relis l’aide, puis recommence cet exercice.'];
    if (score === 1) return ['Très insuffisant ! Une seule réponse correcte.', 'Relis l’aide, puis recommence cet exercice.'];
    return ['Aucune réponse juste cette fois-ci.', 'Relis l’aide, puis recommence cet exercice : tu peux progresser.'];
  };

  /* ---------- Outils d'affichage ---------- */

  // Espace insécable devant ! ? : ; et » pour ne pas couper la ligne à cet endroit.
  const typographie = function (t) { return t.replace(/ ([!?:;»])/g, BLANC + '$1'); };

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
  const vider = function (e) { while (e.firstChild) e.removeChild(e.firstChild); };

  // Nom d'un angle surmonté de son chapeau.
  MEP.chapeau = function (nom) {
    const s = h('span', { 'class': 'chapeau', role: 'img', 'aria-label': 'angle ' + nom.split('').join(' ') }, nom || BLANC);
    s.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 18 50 3 98 18"/></svg>');
    return s;
  };

  /* ---------- Les deux façons de répondre ---------- */

  // Pavé de touches dans la page : le clavier virtuel de la tablette ne s'ouvre pas.
  // options : touches(question), accepte (expression régulière d'un caractère),
  //           majuscules, max, montrer(texte) -> nœud ou texte
  function creerPave(options, question, zone) {
    let valeur = '';
    const champ = h('output', { 'class': 'champ', 'aria-live': 'polite', 'aria-label': 'Ta réponse' });
    const rafraichir = function () {
      vider(champ);
      champ.append(options.montrer ? options.montrer(valeur) : valeur || BLANC);
    };
    const ajouter = function (c) { if (valeur.length < options.max) { valeur += c; rafraichir(); } };
    const enlever = function () { valeur = valeur.slice(0, -1); rafraichir(); };
    const pave = h('div', { 'class': 'pave', role: 'group', 'aria-label': 'Touches de réponse' },
      options.touches(question).map(function (t) {
        return h('button', { type: 'button', 'class': 'touche', clic: function () { ajouter(t); } }, t);
      }).concat([
        h('button', { type: 'button', 'class': 'touche large', clic: enlever }, 'Effacer'),
        h('button', { type: 'button', 'class': 'touche large', clic: function () { valeur = ''; rafraichir(); } }, 'Tout effacer')
      ]));
    zone.consigne.append(' ', champ);
    zone.reponse.append(pave);
    rafraichir();
    return {
      lire: function () { return valeur; },
      clavier: function (e) {
        const c = options.majuscules ? e.key.toUpperCase() : e.key;
        if (e.key === 'Backspace') enlever();
        else if (c.length === 1 && options.accepte.test(c)) ajouter(c);
        else return false;
        return true;
      },
      corriger: function (bonne) {
        valeur = bonne;
        rafraichir();
        champ.classList.add('corrige');
      },
      bloquer: function () { pave.hidden = true; }
    };
  }

  // Choix unique. options : choix = [[valeur, libellé], ...]
  function creerChoix(options, question, zone) {
    const entrees = {};
    const groupe = h('div', { 'class': 'choix', role: 'radiogroup', 'aria-label': 'Ta réponse' },
      options.choix.map(function (c) {
        entrees[c[0]] = h('input', { type: 'radio', name: 'choix', value: c[0] });
        return h('label', {}, [entrees[c[0]], h('span', {}, c[1])]);
      }));
    zone.reponse.append(groupe);
    const cles = Object.keys(entrees);
    return {
      lire: function () { return cles.filter(function (c) { return entrees[c].checked; })[0] || ''; },
      clavier: function () { return false; },
      corriger: function (bonne) {
        entrees[bonne].parentNode.classList.add('corrige');
        entrees[bonne].parentNode.append(h('strong', {}, '✓ bonne réponse'));
      },
      bloquer: function () { cles.forEach(function (c) { entrees[c].disabled = true; }); }
    };
  }

  /* ---------- Déroulement à l'écran ---------- */

  // Un exercice fournit : id, titre, essais, messages, tirer, verifier, solution(question),
  // explication(question), consigne(question), saisie {type: 'pave' | 'choix', ...},
  // aide(zone) et, s'il y a une figure, figure(question, zone) qui peut renvoyer
  // { lire(texte) -> réponse complète, corriger(), bloquer() }.
  MEP.lancer = function (exo) {
    const m = /[?&]graine=(\d+)/.exec(location.search);
    const alea = MEP.creerAlea(m ? Number(m[1]) : undefined);
    const bouton = function (texte, classe, clic) { return h('button', { type: 'button', 'class': classe, clic: clic }, texte); };
    let partie, saisie, figure;

    const numero = h('span', { 'class': 'numero' });
    const score = h('span', { 'class': 'score' });
    const zone = {
      figure: h('section', { 'class': 'figure', 'aria-label': 'Figure' }),
      consigne: h('div', { 'class': 'consigne' }),
      reponse: h('div', { 'class': 'reponse' })
    };
    const message = h('p', { 'class': 'message', role: 'status' });
    const valider = bouton('Valider', 'principal', soumettre);
    const suite = bouton('Suite', 'principal', avancer);
    const recommencer = bouton('Recommencer', 'principal', commencer);
    const aide = bouton('Aide', 'secondaire', ouvrirAide);
    const panneau = h('section', { 'class': 'panneau', 'aria-label': 'Question' },
      [zone.consigne, zone.reponse, message, h('div', { 'class': 'actions' }, [aide, valider, suite, recommencer])]);
    const principal = h('main', {}, [zone.figure, panneau]);
    const fermer = bouton('Fermer l’aide', 'principal', fermerAide);
    const boite = h('div', { 'class': 'boite', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Aide' }, h('h2', {}, 'Aide'));
    const voile = h('div', { 'class': 'voile', hidden: '' }, boite);
    exo.aide(boite);
    boite.append(fermer);
    document.title = exo.titre + ' — Mathenpoche';
    document.body.append(h('header', {}, [
      h('a', { href: 'index.html', 'class': 'retour' }, 'Exercices'), h('h1', {}, exo.titre), numero, score
    ]), principal, voile);

    function ouvrirAide() { voile.hidden = false; fermer.focus(); }
    function fermerAide() { voile.hidden = true; aide.focus(); }
    function dire(type, texte) { message.className = 'message ' + type; vider(message); [].concat(texte).forEach(function (t) { message.append(typeof t === 'string' ? typographie(t) : t); }); }
    function afficherScore() { score.textContent = partie.score + ' sur ' + (partie.close ? partie.numero : partie.numero - 1); }
    function commencer() {
      partie = MEP.creerPartie(exo, alea);
      avancer();
    }
    function avancer() {
      const q = partie.suivante();
      [zone.figure, zone.consigne, zone.reponse].forEach(vider);
      dire('', '');
      saisie = figure = null;
      principal.className = exo.figure && q ? 'avec-figure' : '';
      zone.figure.hidden = !exo.figure || !q;
      valider.hidden = !q;
      suite.hidden = true;
      recommencer.hidden = !!q;
      aide.hidden = !!q; // comme dans l'original, l'aide se montre après une erreur
      if (!q) { conclure(); return; }
      numero.textContent = 'Question ' + partie.numero + ' sur ' + partie.total;
      afficherScore();
      zone.consigne.append(typographie(exo.consigne(q)));
      saisie = (exo.saisie.type === 'choix' ? creerChoix : creerPave)(exo.saisie, q, zone);
      figure = (exo.figure && exo.figure(q, zone.figure)) || {};
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      window.scrollTo(0, 0);
    }
    function soumettre() {
      const texte = saisie.lire();
      const retour = partie.valider(figure.lire ? figure.lire(texte) : texte);
      if (!retour) return;
      let texteMessage = [retour.texte];
      if (retour.type === 'faux') {
        saisie.corriger(exo.solution(partie.question));
        if (figure.corriger) figure.corriger();
        texteMessage = texteMessage.concat(' ', exo.explication(partie.question)); // texte, ou liste de textes et de nœuds
      }
      dire(retour.type, texteMessage);
      if (retour.type === 'essai' || retour.type === 'faux') aide.hidden = false;
      if (!partie.close) return;
      saisie.bloquer();
      if (figure.bloquer) figure.bloquer();
      afficherScore();
      valider.hidden = true;
      suite.textContent = partie.numero === partie.total ? 'Voir mon score' : 'Suite';
      suite.hidden = false;
      suite.focus();
    }
    function conclure() {
      const a = MEP.appreciation(partie.score);
      numero.textContent = 'Exercice terminé';
      zone.consigne.append(h('h2', {}, 'Mon appréciation'), h('p', { 'class': 'bilan' }, 'Score : ' + partie.score + ' sur ' + partie.total),
        h('p', {}, a[0]), h('p', {}, a[1]));
      if (exo.essais > 1) zone.consigne.append(h('p', {}, 'Nombre de premières erreurs : ' + partie.premieresErreurs));
      recommencer.focus();
    }
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey && !e.altKey || e.metaKey) return;
      if (!voile.hidden) {
        if (e.key === 'Escape') fermerAide();
        if (e.key === 'Tab') { e.preventDefault(); fermer.focus(); }
        return;
      }
      if (e.key === 'Enter') {
        // Entrée valide, sauf sur un lien ou un bouton d'action, qui gardent leur effet.
        const t = e.target;
        if (t.tagName === 'A' || t.tagName === 'BUTTON' && !t.classList.contains('touche')) return;
        e.preventDefault();
        if (!e.repeat && !partie.close && !partie.terminee) soumettre();
      } else if (saisie && !partie.close && saisie.clavier(e)) e.preventDefault();
    });
    commencer();
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
