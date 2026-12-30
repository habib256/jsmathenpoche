/*
 * 4N1s1relatifs.js — calculs sur les relatifs à compléter (4N1, séries 1 à 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// MEP.relatifs4N1 : une question est décrite par un modèle, fait par exo.modele(q) :
//   { titre, lignes: [ligne, …], virgule, simple }
//   ligne : liste de morceaux ; premier morceau '§' : une phrase, sinon un calcul en grand.
//   morceau : texte, nœud, [morceaux] (jamais coupé en fin de ligne), { haut, bas } (fraction) ou champ :
//   R.nombre(nom, valeur, étiquette), R.signe(nom, '+' ou '−', étiquette), R.mot(nom, [mots acceptés], étiquette).
//   simple : une réponse fausse donne le code « faux » ; sinon e1, e2… (nombre d'erreurs), sauf s'il n'y a qu'un champ.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const BLANC = String.fromCharCode(160);
  const S = function () { return MEP.sommesRelatifs; };
  const T = function (n) { return MEP.nb(n).texte(); };
  const distance = function (n) { return S().distance(n); };
  const R = {};

  /* ---------- Nombres ---------- */

  // dec(25, 1, true) donne '-2,5', que lit MEP.nb.
  R.dec = function (n, rang, negatif) { const t = MEP.decimal(n, rang || 0).texte(0, false); return (negatif && t !== '0' ? '-' : '') + t; };
  R.par = function (n) { return MEP.nb(n).signe() < 0 ? '(' + T(n) + ')' : T(n); }; // (−7) ou 7
  R.avecSigne = function (n) { return S().affiche(n); }; // (−7) ou (+7)
  R.op = function (signe) { return ' ' + signe + BLANC; };
  R.permutation = function (alea, n) { const l = []; while (l.length < n) l.push(l.length + 1); return alea.melange(l); };

  /* ---------- Modèle ---------- */

  R.nombre = function (nom, valeur, etiquette) { return { nom: nom, genre: 'nombre', valeur: valeur, etiquette: etiquette || 'Résultat' }; };
  R.signe = function (nom, valeur, etiquette) { return { nom: nom, genre: 'signe', valeur: valeur, etiquette: etiquette || 'Signe' }; };
  R.mot = function (nom, valeurs, etiquette) { return { nom: nom, genre: 'mot', valeur: valeurs[0], mots: valeurs, etiquette: etiquette || 'Mot à écrire' }; };

  const champsDe = function (m) {
    const l = [], voir = function (x) {
      if (Array.isArray(x)) x.forEach(voir);
      else if (x && x.genre) l.push(x);
      else if (x && x.haut !== undefined) { voir(x.haut); voir(x.bas); }
    };
    m.lignes.forEach(voir);
    return l;
  };
  const objet = function (r) { return r && typeof r === 'object' ? r : { reponse: r || '' }; };
  const rendre = function (o) { const n = Object.keys(o); return n.length === 1 && n[0] === 'reponse' ? o.reponse : o; };
  const juste = function (c, t) { return c.genre === 'signe' ? t === c.valeur : c.genre === 'mot' ? MEP.comparerMot(t, c.mots) === 'juste' : S().lire(t).valeur.egale(c.valeur); };

  R.fautes = function (m, r) { r = objet(r); return champsDe(m).filter(function (c) { return !juste(c, r[c.nom]); }).map(function (c) { return c.nom; }); };
  // Codes d'écriture seulement : vide, incomplet, ecriture, zeros, accent, ou ''.
  R.lecture = function (m, r) {
    r = objet(r);
    const l = champsDe(m), vides = l.filter(function (c) { return !r[c.nom]; }).length;
    if (vides) return vides === l.length ? 'vide' : 'incomplet';
    const codes = l.map(function (c) {
      const t = r[c.nom];
      return c.genre === 'signe' ? /^[+−]$/.test(t) ? '' : 'ecriture' : c.genre === 'mot' ? MEP.comparerMot(t, c.mots) === 'accent' ? 'accent' : '' : S().lire(t).code;
    });
    return ['ecriture', 'zeros', 'accent'].filter(function (c) { return codes.indexOf(c) >= 0; })[0] || '';
  };
  R.verifier = function (m, r) {
    const code = R.lecture(m, r);
    if (code) return code;
    const n = R.fautes(m, r).length;
    return n && (m.simple || champsDe(m).length === 1) ? 'faux' : S().compter(n);
  };
  const ecrit = function (c) { return c.genre === 'nombre' ? MEP.saisi(c.valeur).replace(/\s/g, '') : c.valeur; };
  R.solution = function (m) { const o = {}; champsDe(m).forEach(function (c) { o[c.nom] = ecrit(c); }); return rendre(o); };

  const dessiner = function (x, champ) {
    if (Array.isArray(x)) return S().bloc(x.map(function (y) { return dessiner(y, champ); }));
    if (x && x.genre) return champ(x.nom);
    if (x && x.haut !== undefined) return MEP.fraction(dessiner(x.haut, champ), dessiner(x.bas, champ));
    return x;
  };
  R.consigne = function (m, champ) {
    return [MEP.html('p', {}, m.titre)].concat(m.lignes.map(function (l) {
      const phrase = l[0] === '§';
      return MEP.html('p', phrase ? {} : { 'class': 'bilan' }, (phrase ? l.slice(1) : l).map(function (x) { return dessiner(x, champ); }));
    }));
  };
  R.saisie = function (m) {
    const champs = {};
    champsDe(m).forEach(function (c) {
      champs[c.nom] = c.genre === 'signe' ? { max: 1, classe: 'chiffre', touches: ['+', '−'], etiquette: c.etiquette }
        : c.genre === 'mot' ? { max: 12, classe: 'mot-libre', touches: MEP.TOUCHES.lettres, etiquette: c.etiquette } : { max: 8, etiquette: c.etiquette };
    });
    return { type: 'champs', touches: '1234567890'.split('').concat(m.virgule ? [','] : [], ['+', '−']), champs: champs };
  };
  // Pour les tests : une à toutes les réponses fausses, puis les écritures refusées.
  R.exemples = function (m) {
    const l = champsDe(m), base = objet(R.solution(m)), e = [];
    const change = function (o) { return rendre(Object.assign({}, base, o)); };
    const fausse = function (c) { return c.genre === 'signe' ? c.valeur === '+' ? '−' : '+' : c.genre === 'mot' ? 'grand' : MEP.nb(c.valeur).signe() ? MEP.saisi(MEP.nb(c.valeur).oppose()).replace(/\s/g, '') : '99'; };
    l.forEach(function (c, i) {
      const o = {};
      l.slice(0, i + 1).forEach(function (d) { o[d.nom] = fausse(d); });
      e.push([change(o), m.simple || l.length === 1 ? 'faux' : 'e' + (i + 1)]);
      const p = {}, t = ecrit(c);
      if (c.genre === 'nombre') {
        p[c.nom] = '−−3'; e.push([change(p), 'ecriture']);
        if (MEP.nb(c.valeur).signe()) e.push([change((function () { const z = {}; z[c.nom] = t.replace(/^(−?)/, function (x) { return x + '0'; }); return z; })()), 'zeros']);
        if (MEP.nb(c.valeur).signe() > 0) e.push([change((function () { const z = {}; z[c.nom] = '+' + t; return z; })()), 'juste']);
      }
      if (c.genre === 'mot' && /é/.test(t)) { p[c.nom] = t.replace(/é/g, 'e'); e.push([change(p), 'accent']); }
    });
    if (l.length > 1) { const o = {}; o[l[l.length - 1].nom] = ''; e.push([change(o), 'incomplet']); }
    return e;
  };

  /* ---------- Règles ---------- */

  const NOMS = { '×': 'produit', '÷': 'quotient' };
  // Explication d'une somme, d'un produit ou d'un quotient de deux relatifs ; resultat : valeur exacte.
  R.expliquer = function (a, op, b, resultat) {
    if (op === '+') return S().expliquerDeux(a, b);
    a = MEP.nb(a); b = MEP.nb(b);
    if (!a.signe() || !b.signe()) return op === '×' ? 'Le produit d’un nombre par 0 est égal à 0.' : 'Le quotient de 0 par un nombre non nul est égal à 0.';
    const meme = a.signe() === b.signe(), da = distance(a), db = distance(b), rang = (T(db).split(',')[1] || '').length;
    let calcul = T(da) + ' ' + op + ' ' + T(db) + ' = ';
    if (op === '÷' && rang) { const k = MEP.nb(String(Math.pow(10, rang))); calcul += T(da.fois(k)) + ' ÷ ' + T(db.fois(k)) + ' = '; }
    return 'Les deux nombres sont ' + (meme ? 'de même signe' : 'de signes contraires') + ', donc le ' + NOMS[op] + ' est ' + (meme ? 'positif' : 'négatif') + '. On ' + (op === '×' ? 'multiplie' : 'divise') +
      ' les distances à zéro : ' + calcul + T(distance(resultat)) + '. Le résultat est ' + T(resultat) + '.';
  };
  // Aide : règle des signes, puis exemples.
  R.aideRegle = function (zone, op, exemples) {
    const h = MEP.html, nom = NOMS[op];
    R.aide(zone, [[['Le ' + nom + ' de deux nombres ', h('strong', {}, 'de même signe'), ' est positif.'], ['Le ' + nom + ' de deux nombres ', h('strong', {}, 'de signes contraires'), ' est négatif.'],
      'On ' + (op === '×' ? 'multiplie' : 'divise') + ' les distances à zéro (la distance à zéro d’un nombre est ce nombre sans son signe).'], exemples.length > 1 ? 'Exemples :' : 'Exemple :', exemples]);
  };
  // Aide : textes et listes de textes.
  R.aide = function (zone, blocs) {
    const h = MEP.html;
    blocs.forEach(function (b) { zone.append(Array.isArray(b) ? h('ul', {}, b.map(function (t) { return h('li', {}, t); })) : h('p', {}, b)); });
  };
  R.para = function (l) { return l.map(function (t) { return MEP.html('p', {}, t); }); };

  /* ---------- Calcul assisté : questions impaires, même signe ou signes contraires ; questions paires, le calcul ---------- */

  R.assiste = {
    // partie.serie : cinq calculs [a, b, résultat]
    tirer: function (numero, partie, op) { const c = partie.serie[(numero - 1) >> 1]; return { a: c[0], b: c[1], v: c[2], op: op, choix: numero % 2 === 1 }; },
    calcul: function (q) { return R.avecSigne(q.a) + R.op(q.op) + R.avecSigne(q.b); },
    modele: function (q) {
      const c = R.assiste.calcul(q);
      return { titre: 'Effectue ce calcul en trois étapes.', lignes: [[c], ['§', 'Signe de ' + c + ' : ', R.signe('signe', q.v < 0 ? '−' : '+', 'Signe du résultat')],
        ['§', 'Distance à zéro de ' + c + ' : ', R.nombre('distance', Math.abs(q.v), 'Distance à zéro du résultat')], ['§', 'Donc ', [c + ' = ', R.nombre('resultat', q.v)]]] };
    },
    verifier: function (q, r) { return q.choix ? !r ? 'vide' : r === R.assiste.solution(q) ? 'juste' : 'faux' : R.verifier(R.assiste.modele(q), r); },
    solution: function (q) { return q.choix ? q.a < 0 === q.b < 0 ? 'meme' : 'contraires' : R.solution(R.assiste.modele(q)); },
    explication: function (q) {
      const s = function (n) { return R.avecSigne(n) + ' est ' + (n < 0 ? 'négatif' : 'positif'); };
      return q.choix ? s(q.a) + ' et ' + s(q.b) + '.' : R.expliquer(q.a, q.op, q.b, q.v);
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return q.choix ? [h('p', { 'class': 'bilan' }, R.assiste.calcul(q)), h('p', {}, 'Regarde les signes des deux nombres, puis choisis la phrase vraie.')] : R.consigne(R.assiste.modele(q), champ);
    },
    saisie: function (q) { return q.choix ? { type: 'choix', choix: [['meme', 'Les deux nombres sont de même signe.'], ['contraires', 'Les deux nombres sont de signes contraires.']], colonnes: 1 } : R.saisie(R.assiste.modele(q)); },
    exemples: function (q) { return q.choix ? [[R.assiste.solution(q) === 'meme' ? 'contraires' : 'meme', 'faux']] : R.exemples(R.assiste.modele(q)); }
  };

  /* ---------- Égalités à trous : q = { gauche: [terme, terme], droite: terme, sol, strict } ---------- */
  // terme : { v: −5 } (écrit) ou { s: 'signe1', d: 5 } (signe à trouver) ou { s: 'signe1', d: null } (signe et nombre à trouver, champ « nombre »).
  // strict : un signe + au début d'un membre est toujours refusé (remarque) ; sinon, seulement s'il n'en faut aucun ou si l'égalité est vraie.

  R.trous = {
    termes: function (q) { return q.gauche.concat(q.droite); },
    vraie: function (q, r) {
      if (R.trous.termes(q).some(function (t) { return t.s && r[t.s] && !/^[+−]$/.test(r[t.s]); })) return false;
      const v = R.trous.termes(q).map(function (t) { return t.s ? (r[t.s] === '−' ? -1 : 1) * (t.d === null ? Number(r.nombre) : t.d) : t.v; });
      return v[0] + v[1] === v[2];
    },
    simplifiable: function (q, r) { return R.trous.termes(q).some(function (t, i) { return i !== 1 && t.s && r[t.s] === '+' && (q.strict || !q.sol[t.s] || R.trous.vraie(q, r)); }); },
    verifier: function (q, r) {
      if (Object.keys(q.sol).every(function (n) { return !r[n]; })) return 'vide';
      if (r.nombre === '' || q.gauche[1].s && !r[q.gauche[1].s]) return 'incomplet';
      if (r.nombre !== undefined) { const lu = S().lire(r.nombre); if (lu.code) return lu.code; }
      return R.trous.simplifiable(q, r) ? 'simplifier' : R.trous.vraie(q, r) ? 'juste' : 'faux';
    },
    consigne: function (q, champ) {
      const terme = function (t, i) {
        const op = i === 1;
        if (!t.s) return op ? (t.v < 0 ? '−' : '+') + BLANC + Math.abs(t.v) : MEP.nb(t.v).texte();
        return S().bloc([champ(t.s), ' ', t.d === null ? champ('nombre') : String(t.d)]);
      };
      return MEP.html('p', { 'class': 'bilan' }, [terme(q.gauche[0], 0), ' ', terme(q.gauche[1], 1), ' = ', terme(q.droite, 2)]);
    },
    saisie: function (q) {
      const champs = {};
      R.trous.termes(q).forEach(function (t, i) {
        if (t.s) champs[t.s] = { max: 1, classe: 'chiffre', touches: ['+', '−'], etiquette: i === 1 ? 'Signe entre les deux nombres' : i ? 'Signe du résultat' : 'Signe du premier nombre' };
        if (t.d === null) champs.nombre = { max: 3, etiquette: 'Nombre sans son signe' };
      });
      return { type: 'champs', touches: '1234567890'.split(''), champs: champs };
    },
    egalite: function (q, r) { // l'égalité complétée, en écriture simplifiée
      const v = R.trous.termes(q).map(function (t) { return t.s ? (r[t.s] === '−' ? '−' : '+') + (t.d === null ? r.nombre : t.d) : (t.v < 0 ? '−' : '+') + Math.abs(t.v); });
      const debut = function (x) { return x.replace(/^\+/, ''); };
      return debut(v[0]) + ' ' + v[1].charAt(0) + BLANC + v[1].slice(1) + ' = ' + debut(v[2]);
    },
    toutes: function (q) { // toutes les façons de placer les signes, avec le nombre de la solution
      let l = [Object.assign({}, q.sol)];
      R.trous.termes(q).forEach(function (t, i) {
        if (!t.s) return;
        const suite = [];
        l.forEach(function (r) { (i === 1 ? ['+', '−'] : ['', '+', '−']).forEach(function (s) { const o = Object.assign({}, r); o[t.s] = s; suite.push(o); }); });
        l = suite;
      });
      return l;
    },
    autres: function (q) { return R.trous.toutes(q).filter(function (r) { return R.trous.vraie(q, r) && !R.trous.simplifiable(q, r) && Object.keys(r).some(function (n) { return r[n] !== q.sol[n]; }); }); },
    exemples: function (q) {
      const e = R.trous.toutes(q).filter(function (r) { return R.trous.simplifiable(q, r) || !R.trous.vraie(q, r); }).filter(function (r) { return Object.keys(r).some(function (n) { return r[n]; }); })
        .map(function (r) { return [r, R.trous.simplifiable(q, r) ? 'simplifier' : 'faux']; });
      const change = function (o) { return Object.assign({}, q.sol, o); };
      if ('nombre' in q.sol) e.push([change({ nombre: String(Number(q.sol.nombre) + 1) }), 'faux'], [change({ nombre: '012' }), 'zeros']);
      if (q.gauche[1].s) { const o = { signe1: '−' }; o[q.gauche[1].s] = ''; if ('signe1' in q.sol && q.gauche[1].s !== 'signe1') e.push([change(o), 'incomplet']); }
      if ('nombre' in q.sol) { const o = { nombre: '' }; Object.keys(q.sol).forEach(function (n) { if (n !== 'nombre') o[n] = '−'; }); e.push([o, 'incomplet']); }
      return e;
    }
  };

  MEP.relatifs4N1 = R;
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
