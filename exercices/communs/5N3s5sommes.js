/*
 * 5N3s5sommes.js — écrire des sommes de relatifs (séries 5 à 8)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const BLANC = String.fromCharCode(160);

  // Écriture à l'écran d'un calcul noté sans espace : '(-3)-(+5)' devient « (−3) − (+5) », '-3-5' devient « −3 − 5 ».
  // Les signes d'opération sont entourés d'espaces ; le signe d'un nombre reste collé à lui.
  const ecrire = function (calcul) {
    return calcul.replace(/([\d)])([-+])/g, '$1 $2' + BLANC).replace(/-/g, '−');
  };
  const relatif = function (n) { return '(' + (n < 0 ? '−' : '+') + Math.abs(n) + ')'; }; // (+31), (−45)
  // Termes d'un calcul complet : '(-3)-(+5)' donne [{ op: '', signe: '-', n: '3' }, { op: '-', signe: '+', n: '5' }].
  const termes = function (calcul) {
    const l = [], r = /([-+]?)\(([-+])([\d,]+)\)/g;
    let m;
    while ((m = r.exec(calcul))) l.push({ op: m[1], signe: m[2], n: m[3] });
    return l;
  };
  // Explication de la simplification, terme par terme.
  const expliquer = function (calcul) {
    const h = MEP.html;
    return h('ul', {}, termes(calcul).map(function (t, i) {
      if (!i) return h('li', {}, ecrire('(' + t.signe + t.n + ')') + ' est le premier terme et il est ' + (t.signe === '-' ? 'négatif : on enlève les parenthèses et on garde son signe, −' + t.n + '.' : 'positif : on enlève les parenthèses et le signe +, il reste ' + t.n + '.'));
      const pareils = t.op === t.signe;
      return h('li', {}, (ecrire('0' + t.op).slice(2)) + ecrire('(' + t.signe + t.n + ')') + ' : deux signes ' + (pareils ? 'identiques' : 'contraires') + ' se suivent, on écrit ' + (pareils ? '+' : '−') + BLANC + t.n + '.');
    }));
  };
  // Aide commune : la règle, avec des exemples donnés par l'exercice.
  const regleSignes = function (zone, exemples) {
    const h = MEP.html, l = function (t) { return h('li', {}, t); };
    zone.append(h('p', {}, 'Avance de gauche à droite.'), h('ul', {}, [
      l('Premier terme : un nombre négatif s’écrit sans parenthèses, avec son signe. Un nombre positif s’écrit sans parenthèses et sans signe.'),
      l('Termes suivants : si deux signes identiques se suivent, on écrit +.'),
      l('Si deux signes contraires se suivent, on écrit −.')
    ]), h('p', {}, exemples.length > 1 ? 'Exemples :' : 'Exemple :'), h('ul', {}, exemples.map(function (e) { return l(ecrire(e[0]) + ' = ' + ecrire(e[1])); })));
  };

  /* ---------- Lire et écrire des réponses ---------- */

  // Relatif tapé par l'élève : code '', vide, ecriture, zeros, ou signe (signe exigé et oublié). options : celles de MEP.lireRelatif.
  const lire = function (texte, options) {
    const lu = MEP.lireRelatif(texte || '', Object.assign({ plus: true }, options));
    const code = !lu.code || lu.code === 'colle' ? /^[+−(]*0\d|,\d*0\)?$/.test(texte) ? 'zeros' : '' : lu.code === 'vide' || lu.code === 'zeros' ? lu.code : lu.code === 'signes' && lu.valeur ? 'signe' : 'ecriture';
    return { code: code, valeur: lu.valeur };
  };
  // Plusieurs champs : { code, valeurs: { nom: nombre } }. code : vide, incomplet, ecriture, zeros, signe, ou ''.
  const lireTout = function (r, noms, options) {
    const lus = noms.map(function (n) { return lire(r[n], typeof options === 'function' ? options(n) : options); }), codes = lus.map(function (l) { return l.code; }), valeurs = {};
    const vides = codes.filter(function (c) { return c === 'vide'; }).length;
    noms.forEach(function (n, i) { valeurs[n] = lus[i].valeur; });
    return { code: vides ? vides === noms.length ? 'vide' : 'incomplet' : codes.indexOf('ecriture') >= 0 ? 'ecriture' : codes.indexOf('zeros') >= 0 ? 'zeros' : codes.indexOf('signe') >= 0 ? 'signe' : '', valeurs: valeurs };
  };
  // Messages e1, e2… : nombre d'erreurs. S.compter(3) donne le code e3 ou juste.
  const NOMBRES = ['', 'Une erreur', 'Deux erreurs', 'Trois erreurs', 'Quatre erreurs', 'Cinq erreurs', 'Six erreurs', 'Sept erreurs', 'Huit erreurs'];
  const compter = function (n) { return n ? 'e' + n : 'juste'; };
  // Somme simplifiée tapée (« −5+6−7 ») : { code, nombres }. code : vide, ecriture, zeros ou ''.
  const lireSomme = function (texte) {
    const lu = MEP.lireFormule(texte || ''), rendre = function (code, nombres) { return { code: code, nombres: nombres || [] }; };
    if (lu.code) return rendre(lu.code === 'vide' ? 'vide' : 'ecriture');
    const a = lu.arbre, l = a.t === 'somme' ? a.l : a.t === 'oppose' ? [{ s: '−', n: a.n }] : [{ s: '+', n: a }];
    if (l.some(function (x) { return x.n.t !== 'nombre'; })) return rendre('ecriture');
    const lus = l.map(function (x) { return lire(x.n.v); });
    if (lus.some(function (x) { return x.code; })) return rendre(lus.some(function (x) { return x.code && x.code !== 'zeros'; }) ? 'ecriture' : 'zeros');
    return rendre('', lus.map(function (x, i) { return l[i].s === '−' ? x.valeur.oppose() : x.valeur; }));
  };
  const signe = function (n) { return (MEP.nb(n).signe() > 0 ? '+' : '') + MEP.saisi(n); }; // −7, +7, 0
  const affiche = function (n) { return '(' + (MEP.nb(n).signe() > 0 ? '+' : '') + MEP.nb(n).texte() + ')'; }; // (−7), (+7), (0)
  const distance = function (n) { return MEP.nb(n).signe() < 0 ? MEP.nb(n).oppose() : MEP.nb(n); }; // distance à zéro
  // Termes d'une somme simplifiée : '-4+9-3' donne les nombres −4, 9 et −3 ; et l'inverse.
  const decouper = function (somme) { return somme.match(/[-+]?[\d,]+/g).map(function (t) { return MEP.nb(t.replace('+', '')); }); };
  const joindre = function (nombres) { return nombres.map(function (n, i) { return (i && n.signe() >= 0 ? '+' : '') + n.texte(0, false).replace('−', '-'); }).join(''); };
  const total = function (nombres) { return nombres.reduce(function (s, n) { return s.plus(n); }, MEP.nb(0)); };
  const touches = function (plus) { return '1234567890'.split('').concat(plus || [], ['+', '−']); };
  // Champ moins large, pour écrire plusieurs champs sur une ligne ; contenu gardé sur la même ligne.
  const etroit = function (enveloppe, largeur) { if (enveloppe.firstChild && enveloppe.firstChild.style) enveloppe.firstChild.style.minWidth = (largeur || 76) + 'px'; return enveloppe; };
  const bloc = function (contenu) { const s = MEP.html('span', {}, contenu); s.style.whiteSpace = 'nowrap'; return s; };

  // Lignes de calcul : [['A', contenu], …] ; contenu : texte ou liste de morceaux, coupée seulement entre deux morceaux.
  const lignes = function (l) {
    const h = MEP.html;
    return l.map(function (x) { return h('p', { 'class': 'bilan' }, [x[0] + ' = '].concat(x[1])); });
  };

  // Explication d'une somme de deux relatifs, a + b.
  const expliquerDeux = function (a, b) {
    a = MEP.nb(a); b = MEP.nb(b);
    const da = distance(a), db = distance(b), s = a.plus(b), t = function (n) { return n.texte(); };
    if (!a.signe() || !b.signe()) return 'Ajouter 0 ne change pas un nombre : le résultat est ' + t(s) + '.';
    if (a.signe() === b.signe()) return 'Les deux nombres sont ' + (a.signe() > 0 ? 'positifs' : 'négatifs') + ', donc le résultat est ' + (a.signe() > 0 ? 'positif' : 'négatif') + '. On ajoute les distances à zéro : ' + t(da) + ' + ' + t(db) + ' = ' + t(distance(s)) + '. Le résultat est ' + t(s) + '.';
    if (!s.signe()) return 'Les deux nombres sont opposés : leur somme est 0.';
    const g = da.compare(db) > 0 ? a : b, dg = distance(g), dp = g === a ? db : da;
    return 'Les deux nombres sont de signes contraires. ' + t(dg) + ' est plus grand que ' + t(dp) + ', donc le résultat est ' + (g.signe() > 0 ? 'positif' : 'négatif') + '. On soustrait les distances à zéro : ' + t(dg) + ' − ' + t(dp) + ' = ' + t(distance(s)) + '. Le résultat est ' + t(s) + '.';
  };
  // Aide commune : somme de deux relatifs. exemples : trois calculs déjà écrits et leur explication.
  const aideDeux = function (zone, exemples) {
    const h = MEP.html, l = function (t) { return h('li', {}, t); };
    zone.append(h('p', {}, 'La distance à zéro d’un nombre est ce nombre sans son signe. Il y a deux cas :'), h('ul', {}, [
      l(['Si les deux nombres sont ', h('strong', {}, 'de même signe'), ', le résultat a ce signe. On ajoute les distances à zéro.']),
      l(['Si les deux nombres sont ', h('strong', {}, 'de signes contraires'), ', le résultat a le signe du nombre qui a la plus grande distance à zéro. On soustrait les distances à zéro, la plus grande moins la plus petite.'])
    ]), h('p', {}, 'Exemples :'), h('ul', {}, exemples.map(l)));
  };
  MEP.sommesRelatifs = { lire: lire, lireTout: lireTout, NOMBRES: NOMBRES, compter: compter, lireSomme: lireSomme, lignes: lignes, signe: signe, affiche: affiche, distance: distance, decouper: decouper, joindre: joindre,
    total: total, touches: touches, etroit: etroit, bloc: bloc, expliquerDeux: expliquerDeux, aideDeux: aideDeux,
    ecrire: ecrire, relatif: relatif, termes: termes, expliquer: expliquer, regleSignes: regleSignes };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
