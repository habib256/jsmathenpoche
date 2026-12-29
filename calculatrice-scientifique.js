/*
 * calculatrice-scientifique.js — outil : calculatrice scientifique du collège et de la 2nde, jamais notée
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// exo.outils : ['calculatrice-scientifique'] ; réglages facultatifs, exo.calculatrice :
//   sans  touches retirées : ['÷']
//   avec  seules touches scientifiques gardées, en plus des chiffres, des quatre opérations et des parenthèses : ['π', '²']
//         noms : fraction √ ² ^ inverse ×10^ π cos sin tan acos asin atan
// MEP.calculerScientifique('25×sin(34)', dernier) -> { texte, exact, erreur, place, note, suite }
//   texte   résultat en écriture en ligne, 10 chiffres au plus ('13,97982259', '3,84×10^(11)') ; '' s'il y a une erreur
//   exact   true si texte est la valeur exacte ; erreur : phrase pour l'élève, ou '' ; place : rang du caractère en cause, ou -1
//   note    remarque qui n'est pas une erreur ; dernier : résultat précédent (l'objet, ou un texte), appelé par MEP.REP
// Tout le calcul passe par MEP.reel (nombres-reels.js).
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const CHIFFRES = 10, LIMITE = 100, LONGUEUR = 20000;
  MEP.outils = MEP.outils || {};
  MEP.declarer('calculatrice-scientifique', { requiert: ['syntaxe', 'nombres', 'nombres-reels', 'formules', 'calculatrice-scientifique-ligne'], styles: ['calculatrice-scientifique'] });
  if (MEP.FICHIERS_OUTILS) MEP.FICHIERS_OUTILS['calculatrice-scientifique'] = 'calculatrice-scientifique';

  /* ---------- Calcul ---------- */

  function Refus(phrase) { this.phrase = phrase; }
  const refuser = function (phrase) { throw new Refus(phrase); };
  const abs = function (b) { return b < BigInt(0) ? -b : b; };
  const chiffres = function (b) { return abs(b).toString().length; };

  const direEcriture = function (texte, lu) {
    const c = texte[lu.place], avant = texte.slice(0, lu.place).replace(/\s+$/, ''), signe = c && /[+−×÷]/.test(c);
    if (lu.code === 'vide') return 'Écris d’abord un calcul.';
    if (lu.code === 'parenthese') return c === ')' ? 'Il y a une parenthèse fermante en trop.' : 'Il manque une parenthèse fermante.';
    if (c === '−' && /[+−×÷√/]$|(cos|sin|tan)(⁻¹)?$/.test(avant)) return 'Mets le nombre négatif entre parenthèses, comme 5 × (−3).';
    if (lu.code === 'signes') return 'Deux signes d’opération se suivent : enlèves-en un.';
    if (c === undefined) return 'Le calcul n’est pas terminé.';
    if (c === ',' || /^\d*,(?!\d)/.test(texte.slice(lu.place))) return 'Une virgule est mal placée.';
    if (c === ')') return /\($/.test(avant) ? 'Il n’y a rien entre les parenthèses.' : 'Il manque un nombre avant la parenthèse fermante.';
    if (signe) return 'Il manque un nombre avant le signe ' + c + '.';
    return 'Ce calcul est mal écrit.';
  };

  // Remplace « Rép » par le dernier résultat, entre parenthèses.
  const remplacer = function (n, dernier) {
    if (Array.isArray(n)) return n.map(function (x) { return remplacer(x, dernier); });
    if (!n || typeof n !== 'object') return n;
    if (n.t === 'texte') {
      if ('"' + n.v + '"' !== MEP.REP) refuser('Ce calcul est mal écrit.');
      if (!dernier) refuser('Il n’y a pas encore de résultat : la touche Rép reprend le dernier résultat.');
      return { t: 'paren', v: '(', n: dernier };
    }
    const r = {};
    Object.keys(n).forEach(function (k) { r[k] = remplacer(n[k], dernier); });
    return r;
  };

  // Rang du premier chiffre : 0 pour 7, 2 pour 345, −3 pour 0,002 ; null si le nombre est nul (ou plus petit que 10^(−110)).
  const ordre = function (r) {
    const e = r.tronque(0).entier;
    if (e !== BigInt(0)) return chiffres(e) - 1;
    for (let k = 0, rangs = [12, 110]; k < 2; k++) {
      const p = r.arrondi(rangs[k]);
      if (p.entier !== BigInt(0)) return chiffres(p.entier) - 1 - p.decimales;
    }
    return null;
  };

  // Logarithme décimal approché de la valeur absolue : ne sert qu'à écarter les puissances démesurées.
  const grandeur = function (r) {
    const o = ordre(r);
    if (o === null) return 0;
    const s = abs(r.arrondi(12 - o).entier).toString().slice(0, 13);
    return o + Math.log(Number(s)) / Math.LN10 - (s.length - 1);
  };

  const direErreur = function (n, code) {
    if (n.t === 'fonction') {
      if (/^a(cos|sin)$/.test(n.v)) return n.v.slice(1) + '⁻¹ demande un nombre compris entre −1 et 1.';
      return 'Cet angle n’a pas de tangente.';
    }
    if (n.t === 'puissance') return code === 'zero' ? '0 n’a pas d’inverse !' : MEP.reel(n.base).signe() ? 'Cet exposant est trop grand pour la calculatrice.' : '0 exposant 0 n’est pas défini.';
    if (code === 'racine') return 'Un nombre négatif n’a pas de racine carrée.';
    if (code === 'zero') return 'On ne peut pas diviser par zéro !';
    return 'Ce calcul est impossible.';
  };
  const TROP = 'Ce nombre est trop grand pour la calculatrice.';

  // Des plus petits calculs aux plus grands : la première erreur trouvée est la vraie cause, et aucun nombre n'explose.
  const controler = function (n) {
    if (n.t === 'nombre') return;
    if (n.t === 'lettre') { if (n.v !== 'π') refuser('La calculatrice ne connaît pas la lettre ' + n.v + '.'); return; }
    if (['somme', 'produit', 'oppose', 'fraction', 'puissance', 'racine', 'fonction', 'paren'].indexOf(n.t) < 0) refuser('Ce calcul est mal écrit.');
    [n.n, n.num, n.den, n.base, n.exp].concat((n.l || []).map(function (x) { return x.n; })).forEach(function (x) { if (x) controler(x); });
    if (n.t === 'paren') return;
    if (n.t === 'puissance') {
      if (n.base.t === 'puissance') refuser('Deux exposants se suivent : mets des parenthèses.');
      const e = MEP.reel(n.exp).exact(), b = MEP.reel(n.base).exact();
      if (!e || e.den !== BigInt(1)) refuser('Ici, un exposant doit être un nombre entier.');
      if (chiffres(e.num) > 4 || abs(e.num) > BigInt(1000) || b && Math.max(chiffres(b.num), chiffres(b.den)) * Number(abs(e.num)) > LONGUEUR) refuser('Cet exposant est trop grand pour la calculatrice.');
      if (grandeur(MEP.reel(n.base)) * Number(e.num) >= LIMITE + 1) refuser(TROP); // refusé avant un calcul interminable
    }
    const r = MEP.reel(n);
    if (r.erreur) refuser(direErreur(n, r.erreur));
    const o = ordre(r);
    if (o !== null && o >= LIMITE) refuser(TROP);
  };

  // 1,5×10^(11)÷3×10^(8) : l'élève pense souvent diviser par 3×10^(8).
  const diviseurOublie = function (n) {
    if (!n || typeof n !== 'object') return false;
    if (Array.isArray(n)) return n.some(diviseurOublie);
    if (n.t === 'produit' && n.l.some(function (x, i) { return i && x.s === '×' && n.l[i - 1].s === '÷' && x.n.t === 'puissance' && x.n.base.v === '10'; })) return true;
    return Object.keys(n).some(function (k) { return diviseurOublie(n[k]); });
  };

  const scientifique = function (n, o) { // n : Nombre dont le premier chiffre est au rang o
    const m = o >= 0 ? n.fois(MEP.decimal(1, o)) : n.fois(MEP.nb('1' + '0'.repeat(-o)));
    return m.texte() + '×10^(' + (o < 0 ? '−' : '') + Math.abs(o) + ')';
  };

  MEP.calculerScientifique = function (texte, dernier) {
    const faux = function (phrase, place) { return { texte: '', exact: false, erreur: phrase, place: place === undefined ? -1 : place, note: '', suite: '' }; };
    const lu = MEP.lireFormule(texte);
    if (lu.code) return faux(direEcriture(texte, lu), lu.place);
    try {
      const avant = dernier && (typeof dernier === 'string' ? dernier : dernier.suite) || '';
      const arbre = remplacer(lu.arbre, avant ? MEP.lireFormule(avant).arbre : null);
      controler(arbre);
      const r = MEP.reel(arbre), fraction = r.exact(), decimal = fraction && fraction.decimal();
      let o = ordre(r), texteResultat, valeur, exact;
      if (o === null) { valeur = MEP.nb(0); texteResultat = '0'; exact = !!fraction && fraction.egale(0); }
      else {
        valeur = r.arrondi(CHIFFRES - 1 - o); // dix chiffres à partir du premier
        const v = abs(valeur.entier); // 9,99999999999 devient 10
        o = valeur.decimales ? chiffres(v) - 1 - valeur.decimales : chiffres(v) - 1;
        const tient = o < CHIFFRES && valeur.decimales < CHIFFRES;
        exact = !!decimal && decimal.egale(valeur);
        if (tient || !exact && o < CHIFFRES && o >= -6) { valeur = r.arrondi(Math.min(CHIFFRES - 1, CHIFFRES - 1 - Math.max(o, 0))); texteResultat = valeur.texte(); }
        else texteResultat = scientifique(valeur, o);
      }
      // Ce que « Rép » reprendra : la valeur exacte quand elle est connue, sinon le calcul lui-même.
      let suite = decimal ? decimal.texte(0, false) : fraction ? '(' + (fraction.num < BigInt(0) ? '−' : '') + abs(fraction.num) + '/' + fraction.den + ')' : texte.split(MEP.REP).join('(' + avant + ')');
      if (suite.length > 300) suite = r.arrondi(30 - (o || 0)).texte(0, false);
      return { texte: texteResultat, exact: exact, erreur: '', place: -1, suite: suite,
        note: diviseurOublie(arbre) ? 'Les × et ÷ se font de gauche à droite. Pour diviser par un nombre comme 3 × 10ⁿ, mets-le entre parenthèses.' : '' };
    } catch (e) {
      if (!(e instanceof Refus)) throw e;
      return faux(e.phrase);
    }
  };

  /* ---------- Outil ---------- */

  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const reciproque = function (nom) { return function () { return h('span', {}, [nom, h('sup', {}, '−1')]); }; };
  const exposant = function (e) { return function () { return h('span', {}, ['x', h('sup', {}, e)]); }; };
  // nom : [jeton inséré, libellé, nom lu]
  const SCIENTIFIQUES = {
    cos: ['cos(', 'cos', 'cosinus'], sin: ['sin(', 'sin', 'sinus'], tan: ['tan(', 'tan', 'tangente'],
    acos: ['cos⁻¹(', reciproque('cos'), 'angle dont on connaît le cosinus'], asin: ['sin⁻¹(', reciproque('sin'), 'angle dont on connaît le sinus'], atan: ['tan⁻¹(', reciproque('tan'), 'angle dont on connaît la tangente'],
    '√': ['√', '√', 'racine carrée'], '²': ['²', exposant('2'), 'au carré'], '^': ['^', exposant('n'), 'exposant'], inverse: ['inverse', exposant('−1'), 'inverse'],
    '×10^': ['×10^', function () { return h('span', {}, ['×10', h('sup', {}, 'n')]); }, 'fois dix puissance'], 'π': ['π', 'π', 'pi'],
    fraction: ['fraction', function () { return h('span', { 'class': 'fraction' }, [h('span', { 'class': 'num' }, 'a'), h('span', { 'class': 'den' }, 'b')]); }, 'fraction']
  };
  const BASE = ['7', '8', '9', '÷', '(', ')', '4', '5', '6', '×', '◄', '►', '1', '2', '3', '−', '⌫', 'C', '0', ',', 'Rép', '+', 'fraction', '='];
  const NOMS = { '÷': 'divisé par', '×': 'multiplié par', '−': 'moins', '+': 'plus', '=': 'égale', C: 'Tout effacer', '⌫': 'Effacer', ',': 'virgule', '(': 'ouvrir la parenthèse', ')': 'fermer la parenthèse',
    '◄': 'Curseur à gauche', '►': 'Curseur à droite', 'Rép': 'dernier résultat' };
  const CLAVIER = { '*': '×', '/': '÷', ':': '÷', '-': '−', '.': ',', Enter: '=', Backspace: '⌫', Escape: 'C', ArrowLeft: '◄', ArrowRight: '►', p: 'π', r: '√', c: 'cos', s: 'sin', t: 'tan', a: 'Rép' };

  let memoire = null; // calcul en cours : retrouvé si l'élève ferme puis rouvre l'outil pendant la même question

  MEP.outils['calculatrice-scientifique'] = {
    titre: 'Calculatrice scientifique',
    creer: function (zone, exo, q) {
      const reglages = (exo && exo.calculatrice) || {}, sans = reglages.sans || [];
      const garde = function (n) { return sans.indexOf(n) < 0 && (!SCIENTIFIQUES[n] || !reglages.avec || reglages.avec.indexOf(n) >= 0); };
      if (!memoire || memoire.question !== q || memoire.exo !== exo) memoire = { question: q, exo: exo, ligne: MEP.creerLigne({ multiplier: true }), dernier: null, fini: false };
      const m = memoire, ligne = m.ligne;
      const calcul = h('div', { 'class': 'calcul ligne-formule', role: 'textbox', 'aria-readonly': 'true', tabindex: '0' });
      const resultat = h('div', { 'class': 'resultat', role: 'status' });

      const dire = function (classe, contenu) { resultat.className = 'resultat ' + classe; MEP.vider(resultat); [].concat(contenu).forEach(function (c) { resultat.append(c); }); };
      const afficher = function () { MEP.montrerLigne(calcul, ligne, 'Calcul', true); };
      const montrerResultat = function (r, fermees) {
        const l = [h('span', { 'class': 'valeur', 'data-resultat': (r.exact ? '=' : '≈') + r.texte }, [(r.exact ? '= ' : '≈ '), MEP.formule(r.texte)])];
        const notes = (fermees ? [fermees > 1 ? fermees + ' parenthèses ont été fermées à la fin.' : 'Une parenthèse a été fermée à la fin.'] : []).concat(r.note || []);
        if (notes.length) l.push(h('span', { 'class': 'note' }, notes.join(' ')));
        dire('', l);
      };
      const appuyer = function (t) {
        if (t === '=') {
          const fermees = ligne.fermer();
          ligne.completer();
          const r = MEP.calculerScientifique(ligne.texte(), m.dernier);
          m.fini = !r.erreur;
          if (r.erreur) { if (r.place >= 0) ligne.placer(ligne.rangDuCaractere(r.place)); dire('souci', r.erreur); }
          else { m.dernier = r; m.fermees = fermees; montrerResultat(r, fermees); }
          afficher();
          return;
        }
        dire('', '');
        if (t === 'C') ligne.vider();
        else if (t === '⌫') ligne.enlever();
        else if (t === '◄') ligne.decaler(-1);
        else if (t === '►') ligne.decaler(1);
        else {
          if (m.fini) ligne.remplacer(/^([+−×÷²^]|inverse|×10\^)$/.test(t) ? [MEP.REP] : []); // on continue avec le résultat, ou nouveau calcul
          ligne.inserer(SCIENTIFIQUES[t] ? SCIENTIFIQUES[t][0] : t === 'Rép' ? MEP.REP : t);
        }
        m.fini = false;
        afficher();
      };

      const touche = function (nom) {
        const s = SCIENTIFIQUES[nom], libelle = !s ? nom : typeof s[1] === 'function' ? s[1]() : s[1];
        const b = h('button', { type: 'button', 'class': 'touche' + (s ? ' savante' : nom === '=' ? ' egal' : ''), 'data-touche': nom, clic: function () { appuyer(nom); } }, libelle);
        const lu = s ? s[2] : NOMS[nom];
        if (lu) { b.setAttribute('aria-label', lu); b.setAttribute('title', lu); }
        return b;
      };
      const savantes = Object.keys(SCIENTIFIQUES).filter(function (n) { return n !== 'fraction' && garde(n); });
      const grille = savantes.map(touche);
      while (grille.length % 6) grille.push(h('span', {}));
      // Touches de base : toujours à la même place ; une touche retirée laisse sa case vide.
      BASE.forEach(function (n) {
        if (garde(n)) grille.push(touche(n)); else if (n !== 'fraction') grille.push(h('span', {}));
      });
      if (!garde('fraction')) grille[grille.length - 1].classList.add('double');

      calcul.addEventListener('click', function (e) { MEP.toucherLigne(calcul, ligne, e); m.fini = false; dire('', ''); afficher(); });
      zone.append(h('div', { 'class': 'ecran ecran-savant' }, [calcul, resultat]));
      if (['cos', 'sin', 'tan', 'acos', 'asin', 'atan'].some(garde)) zone.append(h('p', { 'class': 'mode-angle' }, 'Angles en degrés.'));
      zone.append(h('div', { 'class': 'calculatrice savant' }, grille));
      afficher();
      if (m.fini) montrerResultat(m.dernier, m.fermees);
      MEP.saisirLigne(calcul);

      return function (e) {
        const t = CLAVIER[e.key] || MEP.toucheLigne(e);
        // Un signe sans touche ici ne doit pas s'écrire dans la réponse de l'exercice.
        if (!(BASE.indexOf(t) >= 0 || SCIENTIFIQUES[t]) || !garde(t)) return t.length === 1 && t !== ' ';
        appuyer(t);
        return true;
      };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
