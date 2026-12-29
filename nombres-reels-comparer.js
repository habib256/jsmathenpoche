/*
 * nombres-reels-comparer.js — comparer une réponse à un nombre : exact, arrondi, fraction, relatif, liste (suite de nombres-reels.js)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chargé par nombres-reels.js. Documentation : guide-composants/nombres-reels.md. Toutes les fonctions rendent des codes, jamais des messages.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const B = BigInt, ZERO = B(0), UN = B(1);
  const abs = function (n) { return n < ZERO ? -n : n; };
  const pgcd = function (a, b) { a = abs(a); b = abs(b); while (b) { const r = a % b; a = b; b = r; } return a; };
  const nu = function (n) { while (n && n.t === 'paren') n = n.n; return n; };
  const attendre = function (v) { const r = MEP.reel(v); if (r.erreur) throw new Error('Valeur attendue impossible (' + r.erreur + ') : ' + v); return r; };

  /* ---------- Écriture des nombres ---------- */

  // Code du plus grave défaut d'écriture d'un nombre dans le texte : '' zeros ecriture. zerosPermis : décimales que l'on peut compléter par des zéros.
  const ecritureNombres = function (texte, zerosPermis) {
    let code = '';
    MEP.jetonsFormule(texte).forEach(function (j) {
      if (j.t !== 'nombre') return;
      const brut = texte.substr(j.i, j.n).replace(/\s/g, ' '), c = MEP.lireNombre(brut).code, f = brut.replace(/ /g, '').split(',')[1] || '';
      if (/^(signes|virgule|espaces)$/.test(c)) code = 'ecriture';
      else if (/^0[\d ]/.test(brut) || /0$/.test(f) && f.length > (zerosPermis || 0)) code = code || 'zeros';
    });
    return code;
  };
  // Nombre seul, avec ou sans signe -> { valeur, decimales écrites }, sinon null.
  const nombreSeul = function (n) {
    let s = 1;
    if (n.t === 'oppose') { s = -1; n = n.n; } else if (n.t === 'somme' && n.l.length === 1) n = n.l[0].n;
    if (n.t !== 'nombre') return null;
    const v = MEP.nb(n.v);
    return { valeur: s < 0 ? v.oppose() : v, decimales: (n.v.split(',')[1] || '').length };
  };

  /* ---------- Forme d'une valeur exacte ---------- */

  const NON = { refus: true }; // calcul non effectué
  // Exposant écrit comme un entier relatif seul, sinon null (10^(2+2) : calcul à faire).
  const exposantEcrit = function (n) { const e = nombreSeul(nu(n)); return e && !e.valeur.decimales ? Number(e.valeur.entier) : null; };
  const carre = function (n) { try { return MEP.simplifierRacine(n); } catch (e) { return null; } };
  // Un terme : coefficient × √b × π^k. simple : écriture la plus simple ; moins : signe « − » au dénominateur.
  const monome = function (n) {
    const r = { num: UN, den: UN, decimal: false, nombres: 0, dix: 0, puissances: 0, racines: 0, b: '', pi: 0, pis: 0, barre: false, negatif: false, moins: false, simple: true, un: false };
    n = nu(n);
    if (n.t === 'nombre') {
      const v = MEP.nb(n.v);
      r.nombres = 1;
      if (v.decimales) r.decimal = true; else r.num = v.entier;
    } else if (n.t === 'lettre' && n.v === 'π') { r.pi = r.pis = 1; }
    else if (n.t === 'oppose') { const m = monome(n.n); if (m.negatif) m.simple = false; m.negatif = !m.negatif; return m; }
    else if (n.t === 'somme' && n.l.length === 1) return monome(n.l[0].n);
    else if (n.t === 'racine') {
      const v = MEP.reel(n.n).exact(), dedans = nu(n.n);
      if (!v || !/^(nombre|fraction)$/.test(dedans.t)) throw NON;
      const e = carre(v.num * v.den);
      r.racines = 1;
      r.b = e ? String(e.b) : String(v);
      r.simple = dedans.t === 'nombre' && v.den === UN && !!e && e.a === 1 && e.b !== 1;
    } else if (n.t === 'puissance') {
      const base = nu(n.base), exp = exposantEcrit(n.exp);
      if (exp === null) throw NON;
      if (base.t === 'lettre' && base.v === 'π') { r.pis = 1; r.pi = exp; r.simple = exp > 1; }
      else {
        if (!/^(nombre|oppose|fraction)$/.test(base.t)) throw NON;
        r.puissances = r.nombres = 1;
        r.dix = base.v === '10' ? 1 : 0;
        r.simple = false;
      }
    } else if (n.t === 'fraction') {
      const h = monome(n.num), d = monome(n.den);
      if (d.nombres > 1 || h.barre && d.barre) throw NON;
      Object.assign(r, h, { barre: true, den: h.den * d.num, decimal: h.decimal || d.decimal, negatif: h.negatif !== d.negatif, moins: d.negatif || h.moins,
        simple: h.simple && !h.barre && !d.barre && !d.racines && !d.pis && !d.puissances && d.simple });
      if (h.negatif && d.negatif) r.moins = true;
    } else if (n.t === 'produit') {
      n.l.forEach(function (x, i) {
        if (x.s === '÷') throw NON;
        const f = monome(x.n);
        if (i && f.negatif) r.simple = false;
        r.un = r.un || f.nombres === 1 && !f.barre && !f.decimal && f.num === UN && !f.puissances;
        r.num *= f.num; r.den *= f.den;
        r.decimal = r.decimal || f.decimal; r.barre = r.barre || f.barre; r.moins = r.moins || f.moins; r.simple = r.simple && f.simple;
        r.negatif = r.negatif !== f.negatif;
        r.nombres += f.nombres; r.dix += f.dix; r.puissances += f.puissances; r.racines += f.racines; r.pi += f.pi; r.pis += f.pis;
        r.b += f.b;
      });
      if (r.nombres === 2 ? r.dix !== 1 || r.puissances !== 1 : r.nombres > 2) throw NON;
      if (r.racines > 1 || r.pis > 1 || r.puissances !== r.dix) throw NON; // 4² × π : calcul à faire
      if (r.un && !r.barre || r.num === ZERO) r.simple = false; // 1√5, 0√5
    } else throw NON;
    return r;
  };
  const irreductible = function (l, den, barre) { // une même barre pour tous les termes de l
    if (!barre) return true;
    return den !== UN && !l.some(function (m) { return m.decimal; }) && l.reduce(function (g, m) { return pgcd(g, m.num); }, den) === UN;
  };
  // { simple, moins } si l'écriture est une somme de termes réduite (k×π, a√b, a+b√c, fraction, puissance), sinon null.
  const formeExacte = function (n) {
    try {
      n = nu(n);
      let signes = true, somme = n, den = null;
      if (n.t === 'oppose' && nu(n.n).t === 'fraction' && nu(nu(n.n).num).t === 'somme') somme = nu(n.n); // −(1+√5)/2
      if (somme.t === 'fraction' && nu(somme.num).t === 'somme' && nu(somme.num).l.length > 1) { den = monome(somme.den); somme = nu(somme.num); if (den.racines || den.pis || den.barre || den.puissances) signes = false; }
      if (somme.t !== 'somme' || somme.l.length < 2) {
        const m = monome(n);
        return { simple: m.simple && irreductible([m], m.den, m.barre), moins: m.moins };
      }
      const l = somme.l.map(function (x) { return monome(x.n); }), vus = {};
      l.forEach(function (m) { const c = (m.b === '1' ? '' : m.b) + '|' + m.pi; if (vus[c]) throw NON; vus[c] = true; });
      const simple = l.every(function (m) { return m.simple && !m.negatif && m.num !== ZERO && (den ? !m.barre : irreductible([m], m.den, m.barre)); });
      return { simple: simple && signes && (!den || den.simple && !den.negatif && irreductible(l, den.num, true)), moins: !!den && den.negatif || l.some(function (m) { return m.moins; }) };
    } catch (e) { if (e !== NON) throw e; return null; }
  };

  /* ---------- Réponse en plusieurs champs ---------- */

  const entoure = function (t) { return /^[\d ,]+$|^\(.*\)$/.test(t) ? t : '(' + t + ')'; };
  // { mantisse, exposant } a × 10ⁿ ; { signe, num, den, fois } fraction (fois : '' ou 'π') ; { entier, signe, coef, racine } a + b√c, coefficient vide = 1.
  // -> { code: '' vide incomplet, texte }
  MEP.assemblerReel = function (r) {
    if (typeof r === 'string') return { code: r.trim() ? '' : 'vide', texte: r };
    const lu = {};
    Object.keys(r).forEach(function (c) { lu[c] = String(r[c] === undefined || r[c] === null ? '' : r[c]).trim(); });
    const voulus = 'mantisse' in lu ? ['mantisse', 'exposant'] : 'num' in lu ? ['num', 'den'] : 'entier' in lu ? ['entier', 'racine'] : ['racine'];
    const manque = voulus.filter(function (c) { return !lu[c]; }).length;
    if (manque) return { code: Object.keys(lu).every(function (c) { return !lu[c] || c === 'fois'; }) ? 'vide' : 'incomplet', texte: '' };
    const moins = lu.signe === '−' || lu.signe === '-', p = moins ? '−' : lu.signe === '+' ? '+' : '';
    if ('mantisse' in lu) return { code: '', texte: lu.mantisse + '×10^(' + lu.exposant + ')' };
    if ('num' in lu) return { code: '', texte: p + '(' + lu.num + ')/' + entoure(lu.den) + (lu.fois || '') };
    const c = lu.coef || '', negatif = /^[−-]/.test(c), radical = c.replace(/^[+−-]/, '') + '√' + entoure(lu.racine);
    if (!('entier' in lu)) return { code: '', texte: moins && negatif ? '−(' + c + '√' + entoure(lu.racine) + ')' : (moins || negatif ? '−' : '') + radical };
    return { code: '', texte: lu.entier + (moins !== negatif ? '−' : '+') + radical };
  };

  /* ---------- Comparer un réel ---------- */

  const approcheDe = function (n, a) { // n = arrondi ou troncature de a, ou valeur trouvée avec π ≈ 3,14
    const d = n.decimales, q = a.exact();
    if (!n.entier || a.nombre() || q && !d) return false;
    if (n.egale(a.arrondi(d)) || n.egale(a.tronque(d))) return true;
    const ecart = MEP.reel(n).moins(a), part = a.fois(MEP.quotient(1, 1000));
    return !q && (ecart.signe() < 0 ? ecart.oppose() : ecart).compare(part.signe() < 0 ? part.oppose() : part) <= 0;
  };
  const proche = function (x, a, tolerance) { // |x − a| ≤ tolerance
    if (tolerance === undefined) return x.egale(a);
    const e = x.moins(a);
    return (e.signe() < 0 ? e.oppose() : e).compare(tolerance) <= 0;
  };

  // MEP.comparerReels(reponse, attendu, { forme, rang, tolerance, decimales: 'exigees', confusions: { code: calcul }, base, renommer: { code: autre } }) -> code
  MEP.comparerReels = function (reponse, attendu, options) {
    const o = options || {}, code = comparer(reponse, attendre(attendu), o);
    return o.renommer && o.renommer[code] || code;
  };
  function comparer(reponse, a, o) {
    const forme = o.forme || 'libre', arrondie = forme === 'arrondie' || forme === 'tronquee', rang = o.rang || 0;
    const mis = MEP.assemblerReel(reponse), t = mis.texte;
    if (mis.code) return mis.code;
    const lu = MEP.lireFormule(t);
    if (lu.code) return lu.code === 'vide' ? 'vide' : 'ecriture';
    const ecrit = ecritureNombres(t, arrondie ? rang : o.zeros || 0);
    if (ecrit) return ecrit;
    const r = MEP.reel(lu.arbre);
    if (r.erreur) return r.erreur === 'zero' ? 'denominateur_nul' : 'ecriture';
    const seul = nombreSeul(nu(lu.arbre)), egal = r.egale(a);
    const erreur = function (vise) { // aucune des formes attendues : confusion déclarée, signe, ou faux
      const c = Object.keys(o.confusions || {}).filter(function (n) {
        const x = attendre(o.confusions[n]);
        return r.egale(arrondie ? forme === 'arrondie' ? x.arrondi(rang) : x.tronque(rang) : x);
      })[0];
      return c || (r.signe() && r.egale(vise.oppose()) ? 'signe' : 'faux');
    };

    if (arrondie) {
      const vise = forme === 'arrondie' ? a.arrondi(rang) : a.tronque(rang), autre = forme === 'arrondie' ? a.tronque(rang) : a.arrondi(rang);
      if (!seul) return egal ? 'approche' : erreur(MEP.reel(vise));
      const n = seul.valeur;
      if (n.egale(vise)) return o.decimales === 'exigees' && seul.decimales < rang ? 'rang' : 'juste';
      if (o.tolerance !== undefined && MEP.reel(n).arrondi(rang).egale(n) && proche(r, MEP.reel(vise), o.tolerance)) return 'juste';
      if (n.egale(autre)) return forme === 'arrondie' ? 'tronque' : 'arrondi';
      if (egal) return 'approche';
      const e = erreur(MEP.reel(vise));
      if (e !== 'faux') return e;
      for (let k = n.decimales > rang ? n.decimales : rang - 1; k >= (rang > 0 ? 0 : rang - 2); k--) { // bonne valeur, autre rang
        if (k !== rang && n.entier && (n.egale(a.arrondi(k)) || n.egale(a.tronque(k)))) return 'rang';
        if (k > rang) k = rang;
      }
      return 'faux';
    }

    if (forme === 'scientifique') {
      const s = lireScientifique(lu.arbre);
      if (egal) return s && s.normale ? 'juste' : 'mantisse';
      const juste = a.nombre() && MEP.scientifique(a.nombre());
      if (s && juste && s.exposant !== juste.exposant && s.mantisse.egale(juste.mantisse)) return 'exposant';
      return erreur(a);
    }

    if (o.tolerance !== undefined ? proche(r, a, o.tolerance) : egal) {
      if (forme === 'libre' || o.tolerance !== undefined) return 'juste';
      if (forme === 'puissance') {
        const p = lirePuissance(lu.arbre);
        return p && p.ecrite && (o.base === undefined || p.base.egale(attendre(o.base))) ? 'juste' : 'forme';
      }
      const f = formeExacte(lu.arbre);
      if (!f) return 'non_simplifie';
      if (forme === 'exacte' || f.simple && !f.moins) return 'juste';
      return f.simple ? 'denominateur' : 'non_simplifie';
    }
    const e = erreur(a);
    if (e !== 'faux' || forme === 'libre') return e;
    const sansPi = a.somme && a.somme.length && a.somme.every(function (x) { return x.k === 1; });
    if (sansPi && r.fois('π').egale(a)) return 'pi_oublie';
    return seul && approcheDe(seul.valeur, a) ? 'valeur_exacte' : 'faux';
  }

  /* ---------- Puissances ---------- */

  // a^n, avec ou sans signe devant (−2^3 : base 2) -> { base (réel), exposant, ecrite : la base est un nombre, une fraction ou π, sans calcul à faire }, sinon null
  function lirePuissance(n) {
    n = nu(n);
    if (n.t === 'oppose') n = nu(n.n); else if (n.t === 'somme' && n.l.length === 1) n = nu(n.l[0].n);
    if (n.t !== 'puissance') return null;
    const e = exposantEcrit(n.exp), b = MEP.reel(n.base);
    let x = nu(n.base);
    if (x.t === 'oppose') x = nu(x.n);
    const ecrite = !!nombreSeul(x) || x.t === 'lettre' || x.t === 'fraction' && !!nombreSeul(nu(x.num)) && !!nombreSeul(nu(x.den));
    return e !== null && !b.erreur ? { base: b, exposant: e, ecrite: ecrite } : null;
  }
  // a × 10ⁿ (a : nombre décimal) -> { mantisse, exposant, normale }, sinon null ; normale : 1 ≤ distance à zéro de a < 10
  function lireScientifique(n) {
    let moins = false;
    n = nu(n);
    if (n.t === 'oppose') { moins = true; n = nu(n.n); } else if (n.t === 'somme' && n.l.length === 1) n = nu(n.l[0].n);
    if (n.t !== 'produit' || n.l.length !== 2 || n.l[1].s === '÷') return null;
    const m = nombreSeul(nu(n.l[0].n)), p = nu(n.l[1].n), q = p.t === 'puissance' && lirePuissance(p);
    if (!m || !q || nu(p.base).v !== '10') return null;
    const v = moins ? m.valeur.oppose() : m.valeur, d = v.signe() < 0 ? v.oppose() : v;
    return { mantisse: v, exposant: q.exposant, normale: d.compare(1) >= 0 && d.compare(10) < 0 };
  }
  MEP.lireScientifique = function (reponse) { // texte ou { mantisse, exposant }
    const mis = MEP.assemblerReel(reponse), lu = mis.code ? mis : MEP.lireFormule(mis.texte);
    return lu.arbre ? lireScientifique(lu.arbre) : null;
  };

  /* ---------- Nombres relatifs ---------- */

  // options.plus : false (défaut, « +7 » a le code plus), true (permis), 'exige' ; options.parentheses : false (défaut), true (permises), 'exigees' (autour d'un nombre qui a un signe)
  // code : '' vide ecriture signes plus parenthese, et ceux de MEP.lireNombre (virgule espaces colle zeros). valeur dès que le nombre est lisible.
  MEP.lireRelatif = function (texte, options) {
    const o = options || {}, t = texte.trim().replace(/[-–]/g, '−').replace(/\s/g, ' ');
    const rendre = function (code, valeur, signe) { return { code: code, valeur: valeur || null, signe: signe || '' }; };
    if (!t) return rendre('vide');
    const ouvre = (t.match(/\(/g) || []).length, ferme = (t.match(/\)/g) || []).length;
    let dedans = t;
    if (ouvre || ferme) {
      const m = /^\(([^()]*)\)$/.exec(t);
      if (!m) return rendre(ouvre !== ferme ? 'parenthese' : 'ecriture');
      dedans = m[1].trim();
    }
    if (/[^\d ,+−]/.test(dedans)) return rendre('ecriture');
    const signe = /^[+−]/.test(dedans) ? dedans[0] : '', reste = signe ? dedans.slice(1) : dedans;
    if (/[+−]/.test(reste) || !reste || signe && reste[0] === ' ') return rendre('signes', null, signe);
    const lu = MEP.lireNombre(reste);
    if (!lu.valeur) return rendre(lu.code === 'virgule' ? 'virgule' : 'ecriture', null, signe);
    const valeur = signe === '−' ? lu.valeur.oppose() : lu.valeur;
    if (ouvre && !o.parentheses || !ouvre && o.parentheses === 'exigees' && signe) return rendre('parenthese', valeur, signe);
    if (signe === '+' && !o.plus) return rendre('plus', valeur, signe);
    if (o.plus === 'exige' && !signe && valeur.signe() > 0) return rendre('signes', valeur, signe);
    return rendre(lu.code, valeur, signe);
  };
  // Codes : juste signe faux, ceux de lireRelatif, et ceux de options.confusions : { somme: '−3' }. options.tolere : codes d'écriture acceptés, ['colle'] par défaut.
  MEP.comparerNombreRelatif = function (reponse, attendu, options) {
    const o = options || {}, lu = MEP.lireRelatif(reponse, o), a = attendre(attendu);
    if (lu.code && !(lu.valeur && (o.tolere || ['colle']).indexOf(lu.code) >= 0)) return lu.code;
    const r = MEP.reel(lu.valeur);
    if (r.egale(a)) return 'juste';
    const c = Object.keys(o.confusions || {}).filter(function (n) { return r.egale(attendre(o.confusions[n])); })[0];
    return c || (r.egale(a.oppose()) ? 'signe' : 'faux');
  };
  // −7 ; +7 avec plus ; (−7) et (+7) avec parentheses. parentheses: 'negatifs' : seulement autour des négatifs.
  MEP.ecrireNombreRelatif = function (n, options) {
    const o = options || {}, v = MEP.nb(n), t = (o.plus && v.signe() > 0 ? '+' : '') + v.texte();
    return o.parentheses && (o.parentheses === 'negatifs' ? v.signe() < 0 : /^[+−]/.test(t)) ? '(' + t + ')' : t;
  };
  // [-7, 3, -2] -> « −7 + 3 − 2 » ; avec parentheses: true : « (−7) + (+3) + (−2) »
  MEP.ecrireSomme = function (termes, options) {
    if ((options || {}).parentheses) return termes.map(function (n) { return MEP.ecrireNombreRelatif(n, { plus: true, parentheses: true }); }).join(' + ');
    return termes.map(function (n, i) { const v = MEP.nb(n); return !i ? v.texte() : (v.signe() < 0 ? ' − ' + v.oppose().texte() : ' + ' + v.texte()); }).join('');
  };

  // Anciens noms, gardés pour les exercices écrits avant que expressions.js ne les prenne (il les remplace s'il est chargé).
  if (!MEP.comparerRelatif) MEP.comparerRelatif = MEP.comparerNombreRelatif;
  if (!MEP.ecrireRelatif) MEP.ecrireRelatif = MEP.ecrireNombreRelatif;

  /* ---------- Fractions relatives ---------- */

  // Texte (« −3/5 », « (−3)/(−5) », « −0,6 ») ou { signe, num, den } -> { code, num, den, valeur, barre }
  // code : '' vide incomplet ecriture zeros denominateur_nul ; num et den : ce qui est écrit, signe compris ; barre : false pour un nombre sans barre
  MEP.lireFraction = function (reponse) {
    const mis = MEP.assemblerReel(reponse), rendre = function (code, x) { return Object.assign({ code: code, num: null, den: null, valeur: null, barre: false }, x); };
    if (mis.code) return rendre(mis.code);
    const lu = MEP.lireFormule(mis.texte);
    if (lu.code) return rendre(lu.code === 'vide' ? 'vide' : 'ecriture');
    const zeros = ecritureNombres(mis.texte);
    if (zeros === 'ecriture') return rendre('ecriture');
    let n = nu(lu.arbre), moins = false;
    if (n.t === 'oppose' && nu(n.n).t === 'fraction') { moins = true; n = nu(n.n); } else if (n.t === 'somme' && n.l.length === 1) n = nu(n.l[0].n);
    const barre = n.t === 'fraction', a = nombreSeul(barre ? nu(n.num) : n), b = barre ? nombreSeul(nu(n.den)) : { valeur: MEP.nb(1) };
    if (!a || !b) return rendre('ecriture');
    if (!b.valeur.signe()) return rendre('denominateur_nul', { barre: true });
    const num = moins ? a.valeur.oppose() : a.valeur;
    return rendre(zeros, { num: num, den: b.valeur, valeur: MEP.quotient(num, b.valeur), barre: barre, moins: moins && a.valeur.signe() < 0 });
  };
  // options : forme 'simplifiee' (défaut) ou 'libre' ; decimal: false refuse une réponse sans barre quand la valeur n'est pas entière (code forme) ; confusions
  // Codes : juste vide incomplet ecriture zeros denominateur_nul ; valeur juste : non_simplifie moins_un denominateur entier forme ; valeur fausse : signe inverse faux
  MEP.comparerFractions = function (reponse, attendu, options) {
    const o = options || {}, r = MEP.lireFraction(reponse), a = attendre(attendu).exact();
    if (!a) throw new Error('Fraction attendue : ' + attendu);
    if (r.code) return r.code;
    if (!r.valeur.egale(a)) {
      const c = Object.keys(o.confusions || {}).filter(function (n) { return attendre(o.confusions[n]).egale(r.valeur); })[0];
      if (c) return c;
      if (r.valeur.egale(a.fois(-1))) return 'signe';
      return a.num && r.valeur.num === a.den * (a.num < ZERO ? -UN : UN) && r.valeur.den === abs(a.num) ? 'inverse' : 'faux';
    }
    if (!r.barre) return o.decimal === false && a.den !== UN ? 'forme' : 'juste';
    if (o.forme === 'libre') return 'juste';
    if (a.den === UN) return 'entier';
    if (r.num.decimales || r.den.decimales || pgcd(r.num.entier, r.den.entier) !== UN) return 'non_simplifie';
    if (r.moins || r.den.signe() < 0) return r.moins || r.num.signe() < 0 ? 'moins_un' : 'denominateur';
    return 'juste';
  };

  /* ---------- Listes de nombres ---------- */

  const auRang = function (o) { return o.forme === 'arrondie' || o.forme === 'tronquee'; };
  const AUCUN = /^(∅|\{\}|aucun|;)$/;
  // « 3 ; −2 ; √5 » (un « ; » final est toléré), « ∅ » ou « ; » : liste vide. -> { code: '' vide ecriture zeros accolades, valeurs: [réels], textes }
  // options.ensemble : accolades exigées, {3 ; −2} ou ∅ ; forme 'arrondie' et rang : zéros permis jusqu'à ce rang
  MEP.lireListe = function (texte, options) {
    let t = texte.trim();
    const rendre = function (code, textes) { return { code: code, textes: textes || [], valeurs: (textes || []).map(function (x) { return MEP.reel(x); }) }; };
    if (!t) return rendre('vide');
    if (AUCUN.test(t.replace(/\s/g, ''))) return rendre('');
    const m = /^\{([^{}]*)\}$/.exec(t);
    if (m) t = m[1].trim(); else if (/[{}]/.test(t)) return rendre('ecriture');
    const l = t.replace(/;\s*$/, '').split(';').map(function (x) { return x.trim(); }), o = options || {}, zerosPermis = auRang(o) ? o.rang : 0, codes = l.map(function (x) { return ecritureNombres(x, zerosPermis); });
    if (l.some(function (x) { return !x || MEP.reel(x).erreur; }) || codes.indexOf('ecriture') >= 0) return rendre('ecriture');
    return rendre(codes.indexOf('zeros') >= 0 ? 'zeros' : (options || {}).ensemble && !m ? 'accolades' : '', l);
  };
  // attendus : liste de nombres ou de calculs ([] : aucun). options : ordre: true (celui de attendus), tolerance, ensemble, forme (celles de comparerReels, pour chaque nombre, avec rang, decimales et base)
  // Codes : juste vide ecriture zeros accolades double ordre manque trop faux, et avec forme : valeur_exacte (arrondie : tronque rang approche ; tronquee : arrondi), ou le code du premier nombre mal présenté
  MEP.comparerListe = function (reponse, attendus, options) {
    const o = options || {}, lu = MEP.lireListe(reponse, o), arrondis = auRang(o);
    if (lu.code) return lu.code;
    const presenter = function (t, y, valeurSeule) { return MEP.comparerReels(t, y, { forme: o.forme, rang: o.rang, decimales: valeurSeule ? undefined : o.decimales, base: o.base, tolerance: arrondis ? o.tolerance : undefined }); };
    const v = lu.valeurs, but = attendus.map(attendre);
    if (v.some(function (x, i) { return v.slice(0, i).some(function (y) { return x.egale(y); }); })) return 'double';
    // Chaque nombre écrit reçoit un nombre attendu différent, quitte à en déplacer un autre (deux valeurs voisines et une tolérance).
    const permis = v.map(function (x, i) { return but.map(function (y) { return arrondis ? presenter(lu.textes[i], y, true) === 'juste' : proche(x, y, o.tolerance); }); }), pris = but.map(function () { return undefined; });
    const placer = function (i, vus) {
      return but.some(function (y, k) {
        if (!permis[i][k] || vus[k]) return false;
        vus[k] = true;
        if (pris[k] !== undefined && !placer(pris[k], vus)) return false;
        pris[k] = i;
        return true;
      });
    };
    v.forEach(function (x, i) { placer(i, {}); });
    const place = v.map(function (x, i) { const k = pris.indexOf(i); return k < 0 ? undefined : k; }), libres = pris.filter(function (i) { return i === undefined; });
    const faux = place.indexOf(undefined) >= 0;
    if (faux) {
      if (!libres.length) return 'trop';
      const codes = !o.forme ? [] : v.map(function (x, i) { // un nombre mal arrondi, ou approché au lieu d'exact, proche d'un nombre attendu resté sans réponse
        return place[i] !== undefined ? '' : but.map(function (y, k) { return pris[k] === undefined ? presenter(lu.textes[i], y) : ''; }).filter(function (c) { return /^(valeur_exacte|approche|tronque|arrondi|rang)$/.test(c); })[0] || 'faux';
      }).filter(function (c) { return c; });
      return codes.length && codes.every(function (c) { return c !== 'faux'; }) ? codes[0] : 'faux';
    }
    if (libres.length) return 'manque';
    if (o.ordre && permis.some(function (p, i) { return !p[i]; })) return 'ordre';
    if (o.forme) {
      const c = lu.textes.map(function (t, i) { return presenter(t, but[place[i]]); }).filter(function (x) { return x !== 'juste'; })[0];
      if (c) return c;
    }
    return 'juste';
  };

  /* ---------- Touches et boutons ---------- */

  const TOUCHES = { '^': ['^(', 'xⁿ', 'exposant'], '√': ['√', '√', 'racine carrée'], 'π': ['π', 'π', 'pi'], '/': ['/', 'a/b', 'barre de fraction'], '²': ['²', 'x²', 'au carré'], '∅': ['∅', 'aucun', 'aucun nombre'] };
  // Pavé tout prêt : MEP.touchesReel('−,√π/^') : chiffres puis une touche par signe ; « ^ » écrit ^( : ajouter « ) ».
  MEP.touchesReel = function (signes) {
    return '1234567890'.split('').concat((signes || '').split('').map(function (s) { return TOUCHES[s] || s; }));
  };
  // Manipulation non notée : a × 10ⁿ dont le facteur et l'exposant changent ensemble, l'égalité restant vraie.
  // { facteur: '3,2', exposant: 5, min: 0, max: 8 } -> nœud
  MEP.exposantABoutons = function (options) {
    const h = MEP.html, depart = MEP.nb(options.facteur), n0 = options.exposant, bornes = [options.min === undefined ? n0 - 5 : options.min, options.max === undefined ? n0 + 5 : options.max];
    let n = n0;
    const vu = h('div', { 'class': 'egalite', role: 'status' });
    const facteur = function () { return MEP.foisDix(depart, n0 - n); };
    const bouton = function (texte, pas) { return h('button', { type: 'button', 'class': 'touche mot', clic: function () { n += pas; montrer(); } }, texte); };
    const plus = bouton('exposant + 1, facteur ÷ 10', 1), moins = bouton('exposant − 1, facteur × 10', -1);
    const montrer = function () {
      MEP.vider(vu);
      vu.append(MEP.formule(MEP.ecrirePuissanceDeDix(depart, n0) + ' = ' + MEP.ecrirePuissanceDeDix(facteur(), n)));
      plus.disabled = n >= bornes[1];
      moins.disabled = n <= bornes[0];
    };
    montrer();
    const commandes = h('div', { 'class': 'commandes' }, [moins, plus]);
    // Espace et Entrée actionnent le bouton : elles ne vont ni au champ, ni à « Valider ».
    commandes.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') e.stopPropagation(); });
    return h('div', { 'class': 'exposant-boutons' }, [vu, commandes]);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
