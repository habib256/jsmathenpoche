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

  // Composant ajouté sans toucher à ce fichier : le type « repere » ou « repere:points » se charge depuis repere.js,
  // et le module annonce lui-même ce qu'il lui faut : MEP.declarer('repere', { requiert: ['surface', 'formules'], styles: ['repere'] }).
  // Ces modules-là sont chargés après lui : il ne s'en sert que dans ses fonctions, jamais à la lecture du fichier.
  MEP.declarations = MEP.declarations || {};
  MEP.declarer = function (module, d) { MEP.declarations[module] = { requiert: d.requiert || [], styles: d.styles || [] }; };
  MEP.fichierDuType = function (type) { return FICHIERS[type] || type.split(':')[0]; };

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
  // Nombre d'essais d'une question : exo.essais est un nombre, ou une fonction(question, réponse) ; la réponse manque tant que l'élève n'a pas validé.
  MEP.essaisDe = function (exo, question, reponse) { return appel(exo.essais, question, reponse) || 1; };

  // exo.tirer(numero, alea, contexte) renvoie la question ;
  // exo.verifier(question, reponse) renvoie 'vide', 'juste', le code d'une remarque
  // (exo.remarques : l'essai n'est pas compté) ou celui d'une erreur (exo.messages).
  MEP.creerPartie = function (exo, alea, parametres) {
    const p = { total: appel(exo.questions, parametres) || 10, numero: 0, score: 0, premieresErreurs: 0, terminee: false,
      parametres: parametres || null, precedentes: [], meilleur: null, cumul: 0 };
    p.points = exo.points ? exo.total : exo.temps && exo.pointParTemps ? 0 : p.total; // note maximale ; un point par temps : connue à la fin
    if (exo.preparer) p.serie = exo.preparer(alea, p.parametres);
    p.suivante = function () {
      if (p.numero === p.total) { p.terminee = true; return null; }
      if (p.question) p.precedentes.push(p.question);
      p.numero++;
      p.erreurs = 0;
      p.close = false;
      p.gratuites = {};
      p.question = exo.tirer(p.numero, alea, p);
      if (exo.temps) commencerTemps(p, exo);
      return p.question;
    };
    // options : horsDelai (temps écoulé), dixiemes (temps mis, en dixièmes de seconde)
    p.valider = function (reponse, options) {
      if (p.close) return null;
      if (exo.temps) return validerTemps(p, exo, reponse, options || {});
      const o = options || {}, code = exo.verifier(p.question, reponse), remarques = exo.remarques || {};
      const libre = gratuite(p, exo, code, reponse);
      if (libre && !o.horsDelai) return libre;
      const remarque = !(code in (exo.gratuites || {})) && (code === 'vide' || code in remarques);
      if (remarque && !o.horsDelai) {
        return { type: 'remarque', code: code, texte: appel(remarques[code], p.question, reponse) || 'Il faut donner une réponse !' };
      }
      let retour;
      if (code === 'juste') {
        const dit = appel(exo.toujoursExpliquer, p.question, reponse); // un texte remplace « Bravo ! »
        p.score += exo.points ? exo.total : 1;
        p.close = true;
        if (o.dixiemes !== undefined) {
          p.meilleur = p.meilleur === null ? o.dixiemes : Math.min(p.meilleur, o.dixiemes);
          p.cumul += o.dixiemes;
        }
        retour = { type: 'juste', texte: typeof dit === 'string' && dit ? dit : p.erreurs ? 'Bien ! Tu as corrigé ton erreur !' : 'Bravo !' };
      } else {
        p.erreurs++;
        if (p.erreurs === 1) p.premieresErreurs++;
        p.close = p.erreurs >= MEP.essaisDe(exo, p.question, reponse) || !!o.horsDelai;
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

  // exo.gratuites = { non_simplifie: 1 } : ce code ne coûte pas d'essai la première fois ; ensuite c'est une erreur (texte de messages).
  // Le texte de la remarque reçoit en dernier argument le nombre de fois où elle est encore gratuite.
  function gratuite(p, exo, code, reponse) {
    const n = (exo.gratuites || {})[code], deja = p.gratuites[code] || 0;
    if (n === undefined || deja >= n) return null;
    p.gratuites[code] = deja + 1;
    return { type: 'remarque', code: code, reste: n - deja - 1, texte: appel((exo.remarques || {})[code], p.question, reponse, n - deja - 1) || 'Ta réponse n’a pas la forme demandée !' };
  }

  /* ---------- Question en plusieurs temps : exo.temps(q) (voir guide-composants/deroulement.md) ---------- */

  // Un temps vu comme un exercice : mêmes champs, mêmes arguments ; les réponses justes des temps précédents sont ajoutées à la fin.
  // Sert à la partie, à l'écran et aux tests.
  MEP.lierTemps = function (exo, t, q, avant, rang, etat) {
    const reponses = avant.slice();
    const l = { id: exo.id, rang: rang, defini: t, titre: t.titre, observer: !!t.observer, modules: exo.modules, gratuites: Object.assign({}, exo.gratuites, t.gratuites) };
    // Nombre d'arguments propres à chaque fonction, avant « reponses ».
    const places = { consigne: 2, saisie: 1, figure: 3, verifier: 2, solution: 1, explication: 1, fautes: 2, exemples: 1, autresJustes: 1, reponseJuste: 1, etapes: 1 };
    Object.keys(places).forEach(function (n) {
      const f = t[n];
      if (f === undefined) return;
      l[n] = typeof f !== 'function' ? f : function () { const a = [].slice.call(arguments, 0, places[n]); while (a.length < places[n]) a.push(undefined); return f.apply(t, a.concat([reponses])); };
    });
    ['remarques', 'messages'].forEach(function (n) {
      const textes = Object.assign({}, exo[n], t[n]);
      l[n] = {};
      Object.keys(textes).forEach(function (c) { l[n][c] = typeof textes[c] !== 'function' ? textes[c] : function (q, r, reste) { return textes[c](q, r, reponses, reste); }; });
    });
    ['exemples', 'autresJustes'].forEach(function (n) { const v = l[n]; if (v !== undefined && typeof v !== 'function') l[n] = function () { return v; }; });
    ['solution', 'explication', 'consigne'].forEach(function (n) { const v = l[n]; if (typeof v !== 'function') l[n] = function () { return v === undefined ? '' : v; }; });
    if (!l.verifier) l.verifier = function () { return 'juste'; };
    l.essais = appel(t.essais, q, reponses, etat || { echecs: 0, erreurs: 0 }) || MEP.essaisDe(exo, q);
    l.aide = t.aide || exo.aide;
    return l;
  };
  function commencerTemps(p, exo) {
    p.temps = exo.temps(p.question);
    p.reponses = [];     // au rang de chaque temps, une réponse juste ; rien pour un temps sauté
    p.etat = { echecs: 0, erreurs: 0 };
    p.rang = -1;
    tempsSuivant(p, exo);
  }
  function tempsSuivant(p, exo) { // le prochain temps qui a lieu, ou null
    let t = null;
    while (!t && ++p.rang < p.temps.length) {
      t = p.temps[p.rang];
      if (t.si && !t.si(p.question, p.reponses.slice())) t = null;
    }
    p.etape = t ? MEP.lierTemps(exo, t, p.question, p.reponses, p.rang, p.etat) : null;
    p.erreursTemps = 0;
    p.refus = 0; // remarques reçues dans ce temps
    p.gratuites = {};
    if (t && exo.pointParTemps && !t.observer) p.points++;
    return p.etape;
  }
  function validerTemps(p, exo, reponse, o) {
    const e = p.etape, q = p.question, code = e.observer && !e.defini.reussir ? 'juste' : e.verifier(q, reponse);
    if (!o.horsDelai) {
      const libre = gratuite(p, e, code, reponse);
      if (libre) return libre;
      if (!(code in e.gratuites) && (code === 'vide' || code in e.remarques)) {
        p.refus++;
        return { type: 'remarque', code: code, refus: p.refus, texte: appel(e.remarques[code], q, reponse) || 'Il faut donner une réponse !' };
      }
    }
    const retour = { code: code, restants: [] }, finir = function () { p.close = true; p.erreurs = p.etat.erreurs; };
    if (code === 'juste') {
      p.reponses[e.rang] = e.observer ? undefined : reponse;
      if (exo.pointParTemps && !e.observer) p.score++;
      const corrige = p.erreursTemps > 0, dernier = !tempsSuivant(p, exo);
      retour.type = dernier ? 'juste' : 'etape';
      retour.texte = e.observer ? '' : corrige ? 'Bien ! Tu as corrigé ton erreur !' : 'Bravo !';
      if (dernier) {
        finir();
        if (!exo.pointParTemps) {
          if (!p.etat.echecs || exo.note === 'dernier') p.score++;
          else retour.texte = 'Juste ! Mais une étape était fausse : tu n’as pas le point.';
        }
        if (o.dixiemes !== undefined && !p.etat.echecs) {
          p.meilleur = p.meilleur === null ? o.dixiemes : Math.min(p.meilleur, o.dixiemes);
          p.cumul += o.dixiemes;
        }
      } else if (!e.observer) retour.texte += ' Continue !';
    } else {
      if (!p.etat.erreurs) p.premieresErreurs++;
      p.etat.erreurs++;
      p.erreursTemps++;
      const cause = o.horsDelai ? 'Trop tard !' : appel(e.messages[code], q, reponse) || 'Faux !';
      if (p.erreursTemps < e.essais && !o.horsDelai) {
        retour.type = 'essai';
        retour.texte = cause + ' Encore un essai ! Utilise l’aide !';
      } else {
        p.etat.echecs++;
        retour.solution = e.solution(q);
        p.reponses[e.rang] = e.reponseJuste ? e.reponseJuste(q) : retour.solution;
        const clore = o.horsDelai || (e.defini.echec || exo.echec) === 'clore';
        let suivant = tempsSuivant(p, exo);
        if (clore) while (suivant) { // la suite est montrée, corrigée
          if (!suivant.observer) retour.restants.push(suivant);
          p.reponses[suivant.rang] = undefined;
          if (!suivant.observer) p.reponses[suivant.rang] = suivant.reponseJuste ? suivant.reponseJuste(q) : suivant.solution(q);
          suivant = tempsSuivant(p, exo);
        }
        retour.type = suivant ? 'etape-ratee' : 'faux';
        retour.texte = cause + (suivant ? ' Regarde la correction, puis continue.' : ' Regarde bien la correction.');
        if (!suivant) finir();
      }
    }
    MEP.sortieScore({
      exercice: exo.id, question: p.numero, total: p.points, score: p.score,
      premieresErreurs: p.premieresErreurs, questionClose: p.close,
      termine: p.close && p.numero === p.total
    });
    return retour;
  }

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

  // Nom d'une mesure : « Angle ABC », « Angle ^ABC^ », « angle ABC : 40° » -> l'angle porte son chapeau. Ne change que l'affichage, jamais le nom lui-même.
  MEP.nomMesure = function (nom) {
    const a = /^([Aa]ngle (?:.* )?)\^?((?:[A-Z]’?){3})\^?( .*)?$/.exec(nom);
    return a ? [a[1], MEP.chapeau(a[2]), a[3] || ''] : [nom];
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
    if (typeof exo.saisie !== 'function') [].concat(exo.saisie || []).forEach(function (s) { ajouter(MEP.fichierDuType(s.type)); });
    (exo.outils || []).forEach(function (o) { ajouter(OUTILS[o] || o.split(':')[0]); });
    if (exo.duree) ajouter('chrono');
    if (exo.parametres) ajouter('parametres');
    if (exo.temps) ['champs', 'choix', 'deroulement'].forEach(ajouter); // les autres composants des temps : à citer dans « modules »
    return noms;
  };
  // Les mêmes, puis ce que les modules déjà lus ont déclaré : à rappeler tant qu'il en reste à charger.
  MEP.modulesDeclares = function (noms) {
    const tous = noms.slice();
    const ajouter = function (n) { (REQUIS[n] || []).forEach(ajouter); if (tous.indexOf(n) < 0) tous.push(n); };
    for (let i = 0; i < tous.length; i++) ((MEP.declarations[tous[i]] || {}).requiert || []).forEach(ajouter);
    return tous;
  };

  // Le premier caractère de l'identifiant donne le niveau. SEUL endroit où il devient un dossier.
  const DOSSIERS = { 6: '6eme', 5: '5eme', 4: '4eme', 3: '3eme', 2: '2nde' };
  MEP.niveauDe = function (id) { return DOSSIERS[String(id)[0]] || null; };
  MEP.fichierDe = function (id) { // depuis la racine du projet
    return (/^demo/.test(id) ? 'tests/demos/' : 'exercices/' + MEP.niveauDe(id) + '/') + id + '.js';
  };

  function refuser(texte) {
    document.body.append(h('main', { 'class': 'liste' }, [h('h1', {}, 'Mathenpoche'), h('p', { role: 'alert' }, texte), h('a', { href: 'index.html', 'class': 'lien' }, 'Choisir un exercice')]));
  }
  const ouvrirExercice = function (id) {
    MEP.charger(MEP.fichierDe(id)).catch(function () { refuser('L’exercice ' + id + ' n’est pas encore réécrit.'); });
  };

  // Page unique : exercice.html?id=6G4s1ex4
  MEP.ouvrirPage = function () {
    const m = /[?&]id=([^&]*)/.exec(location.search), id = m ? m[1] : '';
    if (!/^[2-6][A-Z]\d{1,2}s\d{1,2}ex\d{1,2}$/.test(id)) { refuser('Cette adresse ne désigne pas un exercice.'); return; }
    ouvrirExercice(id);
  };

  // Même exercice à un autre niveau : MEP.reprendre({ id: '3G0s1ex1', copie_de: '6G0s1ex1' }).
  // Ce que contient copie (id, titre…) remplace les champs de l'original ; tout le reste est son code.
  const reprises = {};
  // Les accesseurs (« get messages() ») sont recopiés tels quels : ils peuvent se servir d'un module qui n'est pas encore chargé.
  const reunir = function (original, copie) {
    return Object.defineProperties(Object.defineProperties({}, Object.getOwnPropertyDescriptors(original)), Object.getOwnPropertyDescriptors(copie));
  };
  MEP.reprendre = function (copie) {
    if (!NAVIGATEUR) return reunir(require('./' + MEP.fichierDe(copie.copie_de)), copie);
    reprises[copie.copie_de] = copie; // MEP.lancer, appelé par l'original, fera l'échange
    ouvrirExercice(copie.copie_de);
    return copie;
  };

  /* ---------- Déroulement à l'écran ---------- */

  // Champs qui dépendent d'un choix. Une définition de saisie peut porter
  //   selon: { champ: 'nb', valeurs: { un: ['x1'], deux: 'x = {x1} ou x = {x2}', autre: champ => […] } }   (ou une liste de telles règles)
  // champ('zone:selon') (ou 'zone:nb') est la place où ces champs apparaissent. Un champ caché est vidé et se lit ''.
  const contenuSelon = function (v, champ) { return v === undefined ? [] : typeof v === 'function' ? [].concat(v(champ)) : Array.isArray(v) ? v.map(champ) : remplir(v, champ); };
  const valeurChoix = function (lu) { return Array.isArray(lu) ? lu.join(' ') : lu || ''; }; // cases à cocher : 'a b'
  MEP.champsSelon = function (selon, valeur) { // noms des champs montrés pour cette valeur
    const noms = [], v = selon.valeurs[valeur];
    if (Array.isArray(v)) return v.slice();
    contenuSelon(v, function (n) { noms.push(n); return document.createElement('span'); });
    return noms;
  };
  // Pour verifier : 'vide' (rien de choisi, ou aucun champ rempli), 'incomplet' (un champ montré est vide) ou ''.
  MEP.etatSelon = function (selon, r) {
    if (!valeurChoix(r[selon.champ])) return 'vide';
    const noms = MEP.champsSelon(selon, valeurChoix(r[selon.champ])), pleins = noms.filter(function (n) { return r[n] && r[n].length; }).length;
    return pleins === noms.length ? '' : pleins ? 'incomplet' : 'vide';
  };

  // Réunit les composants de réponse d'une question ; chacun range ses valeurs sous un nom.
  function creerSaisie(definitions, q, changer) {
    let composants = [], pret = false, corrige = false;
    const elements = {}, places = {}, regles = [];
    const signaler = function () { if (pret) appliquer(); changer(); };
    // Un seul pavé de touches à la fois : celui du champ que l'on remplit.
    signaler.prendre = function (c) {
      if (!pret) return;
      composants.forEach(function (o) { if (o !== c && o.lacher) o.lacher(); });
      if (changer.prendre) changer.prendre(ensemble);
    };
    const liste = [].concat(definitions || []);
    composants = liste.map(function (d) {
      if (!MEP.saisies[d.type]) throw new Error('Composant de réponse non chargé : ' + d.type + ' (à citer dans « modules »)');
      return MEP.saisies[d.type](d, q, signaler);
    });
    composants.forEach(function (c) { Object.keys(c.elements).forEach(function (n) { elements[n] = { noeud: c.elements[n], ou: c.ou }; }); });
    const noms = Object.keys(elements), seul = noms.length === 1 && noms[0] === 'reponse';
    const chacun = function (f) { composants.forEach(f); };
    liste.forEach(function (d, i) {
      [].concat(d.selon || []).forEach(function (s) {
        const tous = Object.keys(s.valeurs).reduce(function (l, v) { return l.concat(MEP.champsSelon(s, v)); }, []);
        const visible = MEP.html('span', {}), cache = MEP.html('span', { hidden: '' });
        if (MEP.styler) MEP.styler(['deroulement']);
        regles.push({ composant: composants[i], selon: s, noms: tous.filter(function (n, k) { return tous.indexOf(n) === k; }), visible: visible, cache: cache, zone: MEP.html('span', { 'class': 'selon' }, [visible, cache]), derniere: null });
      });
    });
    const lireTout = function () {
      const r = {};
      chacun(function (c) { const v = c.lire(); Object.keys(v).forEach(function (n) { r[n] = v[n]; }); });
      return r;
    };
    // bonnes : à la correction, les champs montrés sont ceux de la bonne réponse, et rien n'est vidé.
    function appliquer(bonnes, tour) {
      let change = false; // un champ vidé peut commander une règle déjà passée : on recommence
      regles.forEach(function (g) {
        const valeur = valeurChoix((bonnes || lireTout())[g.selon.champ]);
        if (valeur === g.derniere) return;
        change = true;
        g.derniere = valeur;
        const montres = MEP.champsSelon(g.selon, valeur);
        g.noms.forEach(function (n) { if (!places[n]) g.cache.append(elements[n].noeud); });
        vider(g.visible);
        contenuSelon(g.selon.valeurs[valeur], function (n) { return places[n] ? '' : elements[n].noeud; }).forEach(function (t, i) { g.visible.append(typeof t === 'string' ? typographie(t) : t, ' '); });
        g.composant.montrer(g.noms, montres, !!bonnes);
      });
      if (change && !bonnes && (tour || 0) < regles.length) appliquer(null, (tour || 0) + 1);
    }
    const placer = function (nom) {
      if (!elements[nom]) throw new Error('Champ inconnu : ' + nom);
      places[nom] = true;
      return elements[nom].noeud;
    };
    const ensemble = {
      elements: elements,
      champ: function (nom) {
        const g = /^zone:/.test(nom) && regles.filter(function (g, i) { return nom === 'zone:' + g.selon.champ || nom === 'zone:selon' && !i; })[0];
        if (!g) return placer(nom);
        g.placee = true;
        return g.zone;
      },
      installer: function (zone) { // ce que l'exercice n'a pas placé lui-même
        const caches = regles.reduce(function (l, g) { return l.concat(g.noms); }, []);
        noms.forEach(function (n) { if (!places[n] && caches.indexOf(n) < 0) zone[elements[n].ou].append(' ', elements[n].noeud); });
        regles.forEach(function (g) { // à la suite du choix qui les commande
          const c = elements[g.selon.champ];
          if (!g.placee) (c && !places[g.selon.champ] ? zone[c.ou] : zone.consigne).append(' ', g.zone);
        });
        chacun(function (c) { if (c.bloc) zone.reponse.append(c.bloc); });
        ensemble.demarrer();
      },
      demarrer: function () { // montre les champs du départ et donne la main au premier composant qui a un champ à remplir
        if (pret) return;
        appliquer();
        pret = true;
        const avecPave = composants.filter(function (c) { return c.lacher; });
        if (avecPave.length > 1) { avecPave.forEach(function (c) { c.lacher(); }); avecPave.some(function (c) { return c.activer(); }); }
      },
      lire: function () { const r = lireTout(); return seul ? r.reponse : r; },
      clavier: function (e) { return composants.some(function (c) { return c.clavier(e); }); },
      corriger: function (bonne) {
        corrige = true;
        chacun(function (c) { c.corriger(seul ? { reponse: bonne } : bonne); });
        appliquer(seul ? { reponse: bonne } : bonne);
      },
      marquer: function (fautes) { chacun(function (c) { if (c.marquer) c.marquer(fautes); }); },
      bloquer: function () {
        chacun(function (c) { c.bloquer(); });
        if (corrige) return;
        noms.forEach(function (n) { // réponse juste après une erreur : plus rien n'est marqué faux
          const e = elements[n].noeud;
          [e].concat([].slice.call(e.querySelectorAll('.faute'))).forEach(function (x) { x.classList.remove('faute'); });
        });
      },
      lacher: function () { chacun(function (c) { if (c.lacher) c.lacher(); }); },
      activer: function () { return composants.some(function (c) { return !!c.activer && c.activer(); }); },
      montrer: function (n, montres, correction) { chacun(function (c) { if (c.montrer) c.montrer(n, montres, correction); }); },
      // Écrit des valeurs dans les champs (composants bâtis sur d'autres : voir deroulement.js), sans les corriger.
      remplir: function (valeurs) { chacun(function (c) { if (c.remplir) c.remplir(valeurs); }); appliquer(valeurs); },
      // Temps terminé : la réponse reste à l'écran, mais ses noms sont libérés pour les temps suivants.
      figer: function () {
        chacun(function (c) { if (c.bloc && c.bloc.parentNode) c.bloc.remove(); });
        noms.forEach(function (n) {
          const e = elements[n].noeud;
          [e].concat([].slice.call(e.querySelectorAll('[data-champ],[data-manipuler]'))).forEach(function (x) {
            ['data-champ', 'data-manipuler'].forEach(function (a) { if (x.hasAttribute(a)) { x.setAttribute(a + '-fige', x.getAttribute(a)); x.removeAttribute(a); } });
          });
        });
      }
    };
    return ensemble;
  }
  MEP.creerSaisie = creerSaisie;

  // Texte où {nom} est remplacé par le champ de ce nom.
  MEP.remplir = remplir;
  function remplir(texte, champ) {
    return texte.split(/\{([\w:]+)\}/).map(function (t, i) { return i % 2 ? champ(t) : t; }).filter(function (t) { return t !== ''; });
  }

  MEP.lancer = function (original) {
    const exo = reprises[original.id] ? reunir(original, reprises[original.id]) : original;
    const faits = {}, styles = {};
    const styler = MEP.styler = function (liste) { // feuilles de style, une fois chacune
      return Promise.all(liste.filter(function (s) { return !styles[s] && (styles[s] = true); }).map(function (s) {
        return new Promise(function (ok) {
          const l = h('link', { rel: 'stylesheet', href: s + '.css' });
          l.onload = l.onerror = ok;
          document.head.append(l);
        });
      }));
    };
    const suivant = function (noms) { // l'un après l'autre : un module peut en utiliser un autre
      const tous = MEP.modulesDeclares(noms), m = tous.filter(function (n) { return !faits[n]; })[0];
      if (!m) return styler(tous.reduce(function (l, n) { return l.concat((MEP.declarations[n] || {}).styles || []); }, []));
      faits[m] = true;
      return MEP.charger(m + '.js').then(function () { return suivant(tous); });
    };
    Promise.all([styler(exo.styles || []), suivant(MEP.modulesDe(exo))]).then(function () { demarrer(exo); });
  };

  function demarrer(exo) {
    const m = /[?&]graine=(\d+)/.exec(location.search);
    const alea = MEP.creerAlea(m ? Number(m[1]) : undefined);
    const bouton = function (texte, classe, clic) { return h('button', { type: 'button', 'class': classe, clic: clic }, texte); };
    let partie, saisie, figure, chrono, parametres, outil, retour, dernierCode, etape, bloc, figureCommune, largeur = '';

    const numero = h('span', { 'class': 'numero' });
    const score = h('span', { 'class': 'score' });
    const zone = {
      figure: h('section', { 'class': 'figure', 'aria-label': 'Figure' }),
      consigne: h('div', { 'class': 'consigne' }),
      reponse: h('div', { 'class': 'reponse' })
    };
    const zoneTemps = h('div', { 'class': 'temps-successifs' });
    const zoneChrono = h('div', { 'class': 'chrono' });
    const zoneOutil = h('section', { 'class': 'figure outil', hidden: '' });
    const barre = h('div', { 'class': 'barre-outils' });
    const message = h('p', { 'class': 'message', role: 'status' });
    const valider = bouton('Valider', 'principal', function () { soumettre(); });
    const suite = bouton('Suite', 'principal', function () { if (etape && etape.observer && !partie.close) soumettre(); else avancer(); });
    const recommencer = bouton('Recommencer', 'principal', commencer);
    const regler = bouton('Changer de niveau', 'secondaire', choisirParametres);
    const aide = bouton('Aide', 'secondaire', function () { ouvrirVoile('Aide', (etape || exo).aide, aide); });
    const panneau = h('section', { 'class': 'panneau', 'aria-label': 'Question' },
      [barre, zoneChrono, zone.consigne, zoneTemps, zone.reponse, message, h('div', { 'class': 'actions' }, [aide, valider, suite, regler, recommencer])]);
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
    const boutonsOutils = {};
    (exo.outils || []).forEach(function (nom) {
      const o = MEP.outils[nom];
      const b = bouton(o.titre, 'secondaire', function () { basculerOutil(o, b); });
      b.setAttribute('aria-pressed', 'false');
      boutonsOutils[nom] = b;
      barre.append(b);
    });

    function ouvrirVoile(titre, remplirBoite, bouton) {
      vider(boite);
      boite.setAttribute('aria-label', titre);
      boite.append(h('h2', {}, titre));
      remplirBoite(boite, { question: partie && partie.question, code: dernierCode, rang: etape ? etape.rang : undefined });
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
    function disposer() {
      const figure = !zone.figure.hidden, ouvert = !zoneOutil.hidden, avant = principal.className;
      const etroit = ouvert && /^(Calculatrice|Brouillon)/.test(outil.nom.titre); // outil qui tient dans une colonne étroite
      principal.className = figure || ouvert ? 'avec-figure' + (figure && ouvert ? ' avec-outil' + (etroit ? ' trois-colonnes' : '') : etroit ? ' outil-seul' : '') : exo.large ? 'tres-large' : '';
      if (largeur && !ouvert && figure === /^colonne/.test(largeur)) principal.className += ' ' + largeur + (partie.close ? ' close' : '');
      if (principal.classList.contains('trois-colonnes')) { // tableau trop large pour une colonne étroite : l'outil va au-dessus de la question
        const bord = zone.figure.getBoundingClientRect().right + 1;
        if (zone.figure.scrollWidth > zone.figure.clientWidth + 1 || [].some.call(zone.figure.querySelectorAll('table'), function (t) { return t.getBoundingClientRect().right > bord; })) principal.classList.remove('trois-colonnes');
      }
      // La largeur de la figure change avec un outil ouvert : ses prises se règlent comme à la rotation de la tablette.
      if (/outil/.test(avant + principal.className) && avant !== principal.className) retailler();
    }
    // Question plus haute que l'écran : une colonne plus large (écran en largeur), puis les touches à côté de l'énoncé, si la page raccourcit
    // sans rien faire déborder et si les textes et les prises de la figure restent assez grands. Le choix vaut jusqu'à la question suivante.
    function ajuster() {
      const page = document.documentElement, figure = !zone.figure.hidden;
      if (page.clientWidth < 700 || !zoneOutil.hidden) return;
      const essayer = function (nom) { largeur = nom; disposer(); retailler(); };
      const tailles = function () { // le plus petit texte de la figure et la plus petite cible, en pixels
        let texte = 14, prise = 44;
        if (figure) {
          [].forEach.call(zone.figure.querySelectorAll('svg text'), function (t) { const m = t.getScreenCTM(); if (m && t.textContent.trim()) texte = Math.min(texte, parseFloat(getComputedStyle(t).fontSize) * Math.sqrt(m.a * m.a + m.b * m.b)); });
        }
        [].forEach.call(principal.querySelectorAll('button,select,.champ,.cible,.choix label,.prise'), function (e) { const r = e.getBoundingClientRect(); if (r.width) prise = Math.min(prise, r.width, r.height); });
        return [texte, prise];
      };
      const deborde = function () { return [page, principal, zone.figure, panneau, zone.consigne, zone.reponse, zoneTemps].reduce(function (n, e) { return n + Math.max(0, e.scrollWidth - e.clientWidth - 1); }, 0); };
      let haut = page.scrollHeight, choisie = largeur, large = deborde();
      if (haut <= page.clientHeight + 100 && !(partie.close && large)) return; // à la correction, une ligne trop longue compte aussi
      const avant = tailles(), depart = largeur, classe = principal.className;
      // Dessin à manipuler (instruments, quadrillage, droite graduée…) : sa taille ne change pas.
      const fixe = [].some.call(zone.figure.querySelectorAll('.plan,.surface[data-manipuler],[data-manipuler="dominos"],[data-manipuler^="solides"],[data-manipuler^="repere"]'), function (e) { return !/^(secteurs|barres)/.test(e.getAttribute('data-manipuler')); });
      const cote = exo.temps ? 'temps-a-cote' : 'a-cote', noms = !figure ? [cote] : page.clientWidth < 900 ? ['colonne-0 ' + cote] : fixe ? [] : ['colonne-1', 'colonne-2'].concat(page.clientWidth < 1200 && zone.figure.querySelector('.redaction') ? [] : 'colonne-3 ' + cote); // une démonstration à trous serait hachée dans 350 px
      noms.slice(noms.indexOf(largeur) + 1).forEach(function (nom) { // jamais moins large au cours d'une même question
        if (haut <= page.clientHeight && !large) return;
        essayer(nom);
        const t = tailles(), d = deborde();
        if ((page.scrollHeight <= haut - 40 && d <= large || d < large && page.scrollHeight <= haut) && t[0] >= avant[0] - .1 && t[1] >= avant[1] - .5) { haut = page.scrollHeight; large = d; choisie = nom; }
      });
      if (largeur === choisie) return;
      essayer(choisie);
      if (choisie === depart && principal.className !== classe) { principal.className = classe; retailler(); } // figure laissée au-dessus du texte à la correction
    }
    let retaille = false;
    function retailler() { const e = document.createEvent('Event'); e.initEvent('resize', false, false); retaille = true; window.dispatchEvent(e); retaille = false; }
    // Figure qui n'apparaît qu'à la correction : elle passe à côté du texte, sauf si la colonne étroite le fait déborder ou allonge la page.
    function disposerCorrection() {
      placerCorrection();
      if (largeur) { // la disposition choisie pour répondre reste, sauf si la correction est plus courte dans la disposition habituelle
        const page = document.documentElement, haut = page.scrollHeight, garde = largeur, classe = principal.className;
        largeur = '';
        disposer();
        retailler();
        if (page.scrollHeight > haut - 15 || page.scrollWidth > page.clientWidth) {
          largeur = garde;
          principal.className = classe;
          retailler();
        }
      }
      ajuster(); // une longue explication peut demander une colonne plus large
    }
    function placerCorrection() {
      const avant = principal.className, page = document.documentElement, haut = page.scrollHeight;
      disposer();
      if (principal.className === avant) return;
      const coupe = [].some.call(panneau.querySelectorAll('.formule.bloc,.formule.lignes'), function (f) { return f.scrollWidth > f.clientWidth + 1; });
      if (!coupe && principal.scrollWidth <= principal.clientWidth && page.scrollHeight <= haut) return;
      const outils = /outil/.test(avant + principal.className);
      principal.className = avant;
      if (outils) retailler();
    }
    function dire(type, texte) {
      message.className = 'message ' + type;
      vider(message);
      [].concat(texte).forEach(function (t) { message.append(typeof t === 'string' ? typographie(t) : t); });
    }
    // Une remarque (« Il faut donner une réponse ! ») s'efface dès que l'élève agit.
    function changer() { if (message.classList.contains('remarque')) dire('', ''); }
    function afficherScore() {
      score.textContent = partie.score + ' sur ' + (exo.points ? partie.points : exo.pointParTemps ? partie.points - (partie.close || partie.etape.observer ? 0 : 1) : partie.close ? partie.numero : partie.numero - 1);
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
      chrono = saisie = etape = bloc = null;
      figure = figureCommune = {};
      dernierCode = undefined;
      fermerOutil();
      largeur = '';
      [zone.figure, zone.consigne, zone.reponse, zoneTemps, zoneChrono].forEach(vider);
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
      montrerOutils(0);
      if (exo.temps) {
        if (exo.consigne) ecrire(zone.consigne, appel(exo.consigne, q)); // énoncé commun à tous les temps
        figure = figureCommune = (exo.figure && exo.figure(q, zone.figure)) || {};
        ouvrirTemps();
      } else {
        saisie = creerSaisie(appel(exo.saisie, q), q, changer);
        ecrire(zone.consigne, exo.consigne(q, saisie.champ), saisie.champ);
        figure = (exo.figure && exo.figure(q, zone.figure, saisie.champ)) || {};
        disposer(); // une question sans figure peut cacher la zone : zone.hidden = true
        saisie.installer(zone);
        ajuster();
      }
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      window.scrollTo(0, 0);
      if (exo.duree) chrono = MEP.creerChrono(zoneChrono, appel(exo.duree, q, partie.parametres), function () { soumettre(true); });
    }
    // outilsPour(q, rang) : parmi « outils », ceux de cette question, ou de ce temps (rang à partir de 0).
    function montrerOutils(rang) {
      if (!exo.outilsPour) return;
      const permis = exo.outilsPour(partie.question, rang) || [];
      Object.keys(boutonsOutils).forEach(function (n) { boutonsOutils[n].hidden = permis.indexOf(n) < 0; });
      if (outil && outil.bouton.hidden) fermerOutil();
    }
    function ecrire(ou, contenu, champ) {
      [].concat(typeof contenu === 'string' && champ ? remplir(contenu, champ) : contenu).forEach(function (t) { ou.append(typeof t === 'string' ? typographie(t) : t); });
    }

    /* Question en plusieurs temps : un bloc par temps, le dernier reçoit la réponse, les autres sont figés. */
    function poserTemps(e) {
      const q = partie.question;
      etape = e;
      bloc = { consigne: h('div', { 'class': 'consigne' }), reponse: h('div', { 'class': 'reponse' }), verdict: h('p', { 'class': 'verdict', role: 'status', hidden: '' }) };
      bloc.noeud = h('section', { 'class': 'temps-question', 'aria-label': e.titre || 'Étape ' + (e.rang + 1) }, [e.titre ? h('h2', {}, e.titre) : '', bloc.consigne, bloc.reponse, bloc.verdict]);
      zoneTemps.append(bloc.noeud);
      saisie = creerSaisie(appel(e.saisie, q), q, changer);
      ecrire(bloc.consigne, e.consigne(q, saisie.champ), saisie.champ);
      if (e.figure) { // remplace le dessin du temps précédent, ou s'ajoute dessous (ajouter: true)
        if (!e.defini.ajouter) vider(zone.figure);
        zone.figure.hidden = false;
        const place = h('div', { 'class': 'figure-temps' });
        zone.figure.append(place);
        figure = e.figure(q, place, saisie.champ) || {};
      } else {
        figure = {};
        if (figureCommune.lire) figure.lire = function (lu) { return figureCommune.lire(lu, e.rang); };
        if (figureCommune.corriger) figure.corriger = function () { figureCommune.corriger(e.rang); };
      }
      saisie.installer(bloc);
      disposer();
      if (!partie.close) ajuster();
    }
    function figerTemps(type, contenu) {
      saisie.bloquer();
      if (figure.bloquer) figure.bloquer();
      saisie.figer();
      bloc.noeud.classList.add('fige');
      [].forEach.call(bloc.noeud.parentNode === zoneTemps ? zone.figure.querySelectorAll('[data-champ],[data-manipuler]') : [], function (x) { // dessin d'un temps passé
        ['data-champ', 'data-manipuler'].forEach(function (a) { if (x.hasAttribute(a) && !figureCommune.lire) { x.setAttribute(a + '-fige', x.getAttribute(a)); x.removeAttribute(a); } });
      });
      if (!contenu) return;
      bloc.verdict.className = 'verdict ' + type;
      ecrire(bloc.verdict, contenu);
      bloc.verdict.hidden = false;
    }
    function ouvrirTemps() {
      const precedent = bloc;
      poserTemps(partie.etape);
      montrerOutils(etape.rang);
      valider.hidden = etape.observer;
      suite.hidden = !etape.observer;
      suite.textContent = 'Suite';
      if (precedent) {
        if (etape.defini.aide) aide.hidden = true; // une aide propre à ce temps se montre après une erreur, comme les autres
        dernierCode = undefined;
        dire('', '');
        if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
        if (panneau.getBoundingClientRect().bottom > window.innerHeight) (precedent.verdict.hidden ? bloc.noeud : precedent.verdict).scrollIntoView();
      }
      if (etape.observer) suite.focus();
    }
    function soumettreTemps(horsDelai) {
      const q = partie.question, e = etape, lu = saisie.lire(), reponse = e.observer && !e.defini.reussir ? '' : figure.lire ? figure.lire(lu) : lu;
      const r = partie.valider(reponse, chrono ? { horsDelai: horsDelai === true, dixiemes: chrono.dixiemes() } : undefined);
      if (!r) return;
      if (r.type === 'remarque') { dire(r.type, r.texte); if (figure.refuser) figure.refuser(r.refus); return; }
      if (r.type === 'essai') {
        if (e.fautes) saisie.marquer(e.fautes(q, reponse));
        dire(r.type, r.texte);
        dernierCode = r.code;
        aide.hidden = false;
        return;
      }
      const rate = 'solution' in r, dit = !rate && !e.observer && (appel(exo.toujoursExpliquer, q, reponse) || appel(e.defini.toujoursExpliquer, q, reponse));
      const texte = [r.texte].concat(rate ? [' '].concat(e.explication(q)) : dit ? expliquer(e.explication(q)) : []);
      if (rate) {
        aide.hidden = false;
        saisie.corriger(r.solution);
        if (figure.corriger) figure.corriger();
      }
      if (!partie.close) { figerTemps(rate ? 'faux' : 'juste', r.texte ? texte : ''); ouvrirTemps(); afficherScore(); return; }
      if (!r.restants.length) { figerTemps(); dire(r.type, texte); } else {
        figerTemps('faux', texte);
        r.restants.forEach(function (s) { // la question est finie : le reste est montré, corrigé
          poserTemps(s);
          saisie.corriger(s.solution(q));
          if (figure.corriger) figure.corriger();
          figerTemps('', s.explication(q));
        });
        dire('faux', 'La question s’arrête là. Regarde bien toute la correction.');
      }
      dernierCode = r.code;
      if (figureCommune.bloquer) figureCommune.bloquer();
      terminer();
    }

    // toujoursExpliquer: true, ou une fonction (question, réponse), pour l'exercice ou un temps : l'explication suit aussi une réponse juste.
    function expliquer(contenu) { const s = h('span', { 'class': 'explication' }); ecrire(s, contenu); return s; }
    function soumettre(horsDelai) {
      if (partie.close || partie.terminee || !saisie) return;
      if (exo.temps) { soumettreTemps(horsDelai); return; }
      const lu = saisie.lire(), reponse = figure.lire ? figure.lire(lu) : lu;
      const r = partie.valider(reponse, chrono ? { horsDelai: horsDelai === true, dixiemes: chrono.dixiemes() } : undefined);
      if (!r) return;
      const q = partie.question;
      let texte = [r.texte];
      if (r.type === 'faux') {
        saisie.corriger(exo.solution(q));
        if (figure.corriger) figure.corriger();
        texte = texte.concat(' ', exo.explication(q)); // texte, ou liste de textes et de nœuds
      } else if (r.type === 'juste' && appel(exo.toujoursExpliquer, q, reponse)) texte.push(' ', expliquer(exo.explication(q)));
      else if (r.type === 'essai' && exo.fautes) saisie.marquer(exo.fautes(q, reponse));
      dire(r.type, texte);
      if (r.type === 'remarque') return;
      dernierCode = r.code;
      if (r.type !== 'juste') aide.hidden = false;
      if (!partie.close) return;
      saisie.bloquer();
      if (figure.bloquer) figure.bloquer();
      terminer();
    }
    function terminer() { // la question est close
      if (chrono) chrono.arreter();
      if (!voile.hidden) fermerVoile();
      disposerCorrection();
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
      if (typeof exo.essais === 'function' || exo.essais > 1 || exo.temps) zone.consigne.append(h('p', {}, 'Nombre de premières erreurs : ' + partie.premieresErreurs));
      if (partie.meilleur !== null) zone.consigne.append(h('p', {}, 'Meilleur temps : ' + secondes(partie.meilleur) + '. Temps cumulé des réponses justes : ' + secondes(partie.cumul) + '.'));
      recommencer.focus();
    }
    let ecran = document.documentElement.clientWidth;
    window.addEventListener('resize', function () { // tablette tournée : la disposition est à choisir de nouveau
      const large = document.documentElement.clientWidth;
      if (retaille || large === ecran) return;
      ecran = large;
      if (!largeur && (!partie || partie.close || partie.terminee || !partie.question)) return;
      largeur = '';
      disposer();
      if (partie.close) retailler(); else ajuster();
    });
    zoneOutil.addEventListener('pointerdown', function () { if (outil) outil.actif = true; });
    panneau.addEventListener('pointerdown', function () { if (outil) outil.actif = false; });
    zone.figure.addEventListener('pointerdown', function () { if (outil) outil.actif = false; changer(); });
    zone.reponse.addEventListener('change', changer);
    zone.consigne.addEventListener('change', changer);
    zoneTemps.addEventListener('change', changer);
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
      // Bouton de commande (« Ajouter une case »), bouton rond pas encore choisi, case à cocher : la touche garde son effet habituel.
      if ((e.key === ' ' || e.key === 'Enter') && t.classList.contains('commande')) return;
      if (e.key === ' ' && (t.type === 'radio' && !t.checked || t.type === 'checkbox')) return;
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
