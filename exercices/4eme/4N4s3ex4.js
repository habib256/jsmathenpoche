/*
 * 4N4s3ex4.js — « Distributivité double (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const EGALITE = '(a+b)(c+d)=ac+ad+bc+bd';
  const p = function (t) { return MEP.html('p', {}, t); }, f = function (t, champ) { return p(MEP.formule(t, champ)); };

  // Deux fois le rectangle ABCD : d'une seule couleur, puis en quatre rectangles. a et b en haut, c et d à gauche.
  const dessin = function (zone) {
    const S = MEP.svg, X = [0, 80, 140], Y = [0, 70, 100];
    const svg = S('svg', { viewBox: '0 0 400 175', style: 'width:100%;max-width:640px;display:block;margin:auto', role: 'img', 'aria-label': 'Rectangle ABCD dessiné deux fois. Le côté AB est partagé en deux longueurs a et b, le côté AD en deux longueurs c et d. Le deuxième dessin montre les quatre rectangles ainsi formés.' }, zone);
    const trait = function (x1, y1, x2, y2, tirets) { S('line', Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2, stroke: '#1f2937', 'stroke-width': tirets ? 1.5 : 2 }, tirets ? { 'stroke-dasharray': '5 4' } : {}), svg); };
    const texte = function (x, y, t, italique) { S('text', { x: x, y: y, 'text-anchor': 'middle', style: 'font-size:17px;fill:#1f2937;stroke:none' + (italique ? ';font-style:italic' : '') }, svg, t); };
    [30, 235].forEach(function (x0, k) {
      const y0 = 45, couleurs = k ? ['#cfe3f7', '#fbe0b8', '#d5eccb', '#f3d0dc'] : ['#e3e8ef', '#e3e8ef', '#e3e8ef', '#e3e8ef'];
      [0, 1].forEach(function (i) { [0, 1].forEach(function (j) { S('rect', { x: x0 + X[i], y: y0 + Y[j], width: X[i + 1] - X[i], height: Y[j + 1] - Y[j], fill: couleurs[2 * j + i] }, svg); }); });
      trait(x0 + 80, y0, x0 + 80, y0 + 100, !k); trait(x0, y0 + 70, x0 + 140, y0 + 70, !k);
      trait(x0, y0, x0 + 140, y0); trait(x0, y0 + 100, x0 + 140, y0 + 100); trait(x0, y0, x0, y0 + 100); trait(x0 + 140, y0, x0 + 140, y0 + 100);
      texte(x0 + 40, y0 - 9, 'a', 1); texte(x0 + 110, y0 - 9, 'b', 1); texte(x0 - 11, y0 + 40, 'c', 1); texte(x0 - 11, y0 + 90, 'd', 1);
      texte(x0 - 9, y0 - 8, 'A'); texte(x0 + 149, y0 - 8, 'B'); texte(x0 + 149, y0 + 117, 'C'); texte(x0 - 9, y0 + 117, 'D');
    });
  };

  const cases = function (noms, bonnes) { const s = {}; noms.forEach(function (n, i) { s[n] = bonnes[i]; }); return s; };
  // Un champ : code du comparateur, ramené à « faux » s'il n'est ni juste ni une remarque.
  const lire = function (r, attendue, forme) {
    const c = MEP.comparerExpressions(r, attendue, { forme: forme || 'reduite', precis: true }).code;
    return c === 'juste' || c === 'un' || exo.remarques[c] ? c : 'faux';
  };
  const parCases = function (q, r) { // chaque case, puis les produits que l'on peut écrire dans n'importe quel ordre
    const noms = Object.keys(q.solution), vides = noms.filter(function (n) { return !r[n]; });
    if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
    let mauvais = [], codes = [];
    if (q.libre) { // les quatre produits, dans l'ordre voulu
      const reste = q.produits.slice(), n = q.libre;
      for (let i = 0; i < noms.length; i += n) {
        const groupe = noms.slice(i, i + n), lus = groupe.map(function (k) { return lire(r[k], MEP.polynome(r[k]) ? r[k] : 'a'); });
        const rang = lus.every(function (c) { return c === 'juste'; }) ? reste.findIndex(function (t) { return lire(n > 1 ? '(' + r[groupe[0]] + ')×(' + r[groupe[1]] + ')' : r[groupe[0]], t, n > 1 ? 'libre' : 'reduite') === 'juste'; }) : -1;
        if (rang >= 0) reste.splice(rang, 1); else { mauvais = mauvais.concat(groupe); codes = codes.concat(lus.filter(function (c) { return c !== 'juste'; }), exo.remarques[lus[0]] ? [] : 'faux'); }
      }
    } else {
      q.variantes.map(function (v) { return noms.filter(function (n, i) { return lire(r[n], v[i]) !== 'juste'; }); }).sort(function (a, b) { return a.length - b.length; }).slice(0, 1).forEach(function (l) { mauvais = l; });
      codes = mauvais.map(function (n) { return lire(r[n], q.solution[n]); });
    }
    const remarque = codes.filter(function (c) { return exo.remarques[c]; })[0];
    return { code: !mauvais.length ? 'juste' : remarque || (codes.indexOf('un') >= 0 ? 'un' : 'faux'), fautes: mauvais };
  };

  const exo = {
    id: '4N4s3ex4',
    titre: 'Distributivité double (découverte)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'figures'],
    remarques: {
      vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Ton expression est mal écrite !',
      parenthese: 'Il manque une parenthèse !', signes: 'Deux signes se suivent : relis ton expression !', egal: 'Il faut écrire une égalité, avec un seul signe = !',
      facteurs: 'C’est égal, mais écris un produit de deux sommes, puis une somme de quatre produits !'
    },
    messages: { faux: 'Faux !', un: 'Faux ! Il est inutile d’écrire le nombre 1 devant une lettre !' },
    tirer: function (numero) {
      return [
        { genre: 'aire', lettres: ['a', 'b', 'c', 'd'], solution: { produit: '(a+b)(c+d)', somme: 'ac+ad+bc+bd' } },
        { genre: 'egalite', lettres: ['a', 'b', 'c', 'd'], solution: { egalite: EGALITE } },
        { genre: 'k', lettres: ['k', 'a', 'b', 'c', 'd'], solution: cases(['k1', 'k2', 'k3', 'k4', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'], ['k', 'c', 'k', 'd', 'a', 'b', 'a', 'b', 'c', 'a', 'b', 'd']) },
        { genre: 'cases', libre: 2, produits: ['ac', 'bc', 'ad', 'bd'], lettres: ['a', 'b', 'c', 'd'], solution: cases(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'], ['a', 'c', 'b', 'c', 'a', 'd', 'b', 'd']) },
        { genre: 'cases', libre: 1, produits: ['xz', 'xt', 'yz', 'yt'], lettres: ['x', 'y', 'z', 't'], solution: cases(['p1', 'p2', 'p3', 'p4'], ['xz', 'xt', 'yz', 'yt']) }
      ].map(function (q, i) { return Object.assign({ numero: i + 1 }, q); })[numero - 1];
    },
    figure: function (q, zone) { if (q.numero < 3) dessin(zone); else zone.hidden = true; },

    /* ---------- Jugement ---------- */
    // Une aire écrite en produit de deux sommes, ou en somme de quatre produits.
    cote: function (texte, sorte) {
      const c = lire(texte, 'ac+ad+bc+bd', 'libre');
      if (c !== 'juste') return c;
      const net = String(texte).replace(/[\s×]/g, ''), deux = /^\(([a-d])\+([a-d])\)\(([a-d])\+([a-d])\)$/.test(net), quatre = /^[a-d]{2}(\+[a-d]{2}){3}$/.test(net);
      return (sorte ? sorte === 'produit' ? deux : quatre : deux || quatre) ? 'juste' : 'facteurs';
    },
    juger: function (q, r) {
      r = r || {};
      if (q.genre === 'aire') {
        const noms = ['produit', 'somme'], vides = noms.filter(function (n) { return !r[n]; });
        if (vides.length) return { code: vides.length === 2 ? 'vide' : 'incomplet', fautes: [] };
        const codes = noms.map(function (n) { return exo.cote(r[n], n); });
        return { code: codes.filter(function (c) { return exo.remarques[c]; })[0] || codes.filter(function (c) { return c !== 'juste'; })[0] || 'juste', fautes: noms.filter(function (n, i) { return codes[i] !== 'juste'; }) };
      }
      if (q.genre === 'egalite') {
        if (!r.egalite) return { code: 'vide', fautes: [] };
        const m = String(r.egalite).split('=');
        if (m.length !== 2 || !m[0] || !m[1]) return { code: 'egal', fautes: [] };
        const c = m.map(function (t) { return exo.cote(t); }), formes = m.map(function (t) { return t.indexOf('(') >= 0; });
        const code = c.filter(function (v) { return exo.remarques[v]; })[0] || c.filter(function (v) { return v !== 'juste'; })[0] || (formes[0] === formes[1] ? 'facteurs' : 'juste');
        return { code: code, fautes: code === 'juste' ? [] : ['egalite'] };
      }
      if (q.genre === 'k') { // l'ordre des facteurs, des termes et des produits est libre
        const V = [];
        [['c', 'd'], ['d', 'c']].forEach(function (s) { for (let i = 0; i < 4; i++) V.push([].concat(i & 1 ? [s[0], 'k'] : ['k', s[0]], i & 2 ? [s[1], 'k'] : ['k', s[1]])); });
        const W = [], S = [['a', 'b'], ['b', 'a']];
        S.forEach(function (u) { S.forEach(function (v) { S.forEach(function (w) { [['c', 'd'], ['d', 'c']].forEach(function (s) { W.push([].concat(u, v, s[0], w, s[1])); }); }); }); });
        const partie = function (debut, variantes) {
          const s = {}, noms = Object.keys(q.solution).filter(function (n) { return n[0] === debut; }), lu = {};
          noms.forEach(function (n) { s[n] = q.solution[n]; lu[n] = r[n]; });
          return parCases({ solution: s, variantes: variantes }, lu);
        };
        const x = partie('k', V), y = partie('m', W), codes = [x.code, y.code];
        if (codes[0] === codes[1]) return { code: codes[0], fautes: x.fautes.concat(y.fautes) };
        return { code: codes.indexOf('vide') >= 0 || codes.indexOf('incomplet') >= 0 ? 'incomplet' : codes.filter(function (c) { return exo.remarques[c]; })[0] || codes.filter(function (c) { return c !== 'juste'; })[0], fautes: x.fautes.concat(y.fautes) };
      }
      return parCases(q, r);
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) { return q.solution; },

    /* ---------- Textes ---------- */
    consigne: function (q, champ) {
      if (q.genre === 'aire') return [p('Exprime l’aire du rectangle ABCD à l’aide des lettres a, b, c et d.'), p(['Sous la forme d’un produit de deux sommes : ', champ('produit')]), p(['Sous la forme d’une somme de quatre termes : ', champ('somme')])];
      if (q.genre === 'egalite') return [p('L’aire du rectangle ABCD s’écrit de deux façons :'), f('"aire de ABCD" = (a+b)(c+d)'), f('"aire de ABCD" = ac+ad+bc+bd'), p('À l’aide des deux égalités, écris une nouvelle égalité :'), p(champ('egalite'))];
      if (q.genre === 'k') return [p(['On souhaite établir l’égalité ', MEP.formule(EGALITE), ' pour des nombres quelconques a, b, c et d.']), p(['On pose ', MEP.formule('k=a+b'), '. Complète :']), f('k(c+d)={k1}×{k2}+{k3}×{k4}', champ), p('donc :'), f('({m1}+{m2})(c+d)=({m3}+{m4})×{m5}+({m6}+{m7})×{m8}', champ)];
      if (q.libre === 2) return [p('Développe maintenant les deux produits :'), f('(a+b)(c+d)=(a+b)×c+(a+b)×d'), f('={p1}×{p2}+{p3}×{p4}+{p5}×{p6}+{p7}×{p8}', champ)];
      return [p(['On a établi que, pour des nombres quelconques a, b, c et d : ', MEP.formule(EGALITE)]), p('Développe le produit suivant :'), f('(x+y)(z+t)={p1}+{p2}+{p3}+{p4}', champ)];
    },
    saisie: function (q) {
      const champs = {}, noms = Object.keys(q.solution), court = q.genre === 'k' || q.genre === 'cases';
      noms.forEach(function (n, i) { champs[n] = court ? { max: 3, etiquette: 'Case n° ' + (i + 1) } : { max: q.genre === 'egalite' ? 30 : 18, classe: 'long', etiquette: { produit: 'Aire sous la forme d’un produit', somme: 'Aire sous la forme d’une somme', egalite: 'Nouvelle égalité' }[n] }; });
      return { type: 'expressions', touches: q.lettres.concat(court ? [] : ['+', '×', '(', ')'], q.genre === 'egalite' ? '=' : []), champs: champs };
    },
    explication: function (q) {
      if (q.genre === 'aire') return ['Les côtés du rectangle ABCD mesurent a + b et c + d : son aire est leur produit. C’est aussi la somme des aires des quatre rectangles :', f('(a+b)(c+d) "et" ac+ad+bc+bd')];
      if (q.genre === 'egalite') return ['Les deux expressions donnent la même aire, donc, pour des nombres positifs a, b, c et d quelconques :', f(EGALITE)];
      if (q.genre === 'k') return ['On développe avec la distributivité simple, puis on remplace k par a + b :', f('k(c+d)=k×c+k×d'), f('(a+b)(c+d)=(a+b)×c+(a+b)×d')];
      if (q.libre === 2) return ['On utilise deux fois la distributivité simple :', f('(a+b)×c+(a+b)×d=a×c+b×c+a×d+b×d'), 'On a donc, pour des nombres quelconques :', f(EGALITE)];
      return ['Chaque terme de la première parenthèse est multiplié par chaque terme de la deuxième :', f('(x+y)(z+t)=xz+xt+yz+yt')];
    },
    exemples: function (q) {
      const s = q.solution, avec = function (o) { return Object.assign({}, s, o); };
      if (q.genre === 'aire') return [[avec({ produit: '(a+c)(b+d)' }), 'faux'], [avec({ somme: 'ab+cd' }), 'faux'], [avec({ produit: 'ac+ad+bc+bd' }), 'facteurs'], [avec({ somme: '' }), 'incomplet'], [avec({ somme: 'ac+' }), 'ecriture'], [avec({ produit: '(a+b)(c+d' }), 'parenthese'], [avec({ somme: 'ac++ad' }), 'signes']];
      if (q.genre === 'egalite') return [[{ egalite: '(a+b)(c+d)' }, 'egal'], [{ egalite: '(a+b)(c+d)=ac+bd' }, 'faux'], [{ egalite: '(a+b)(c+d)=(c+d)(a+b)' }, 'facteurs']];
      if (q.genre === 'k') return [[avec({ k2: 'a' }), 'faux'], [avec({ m5: 'd', m8: 'd' }), 'faux'], [avec({ m1: '' }), 'incomplet']];
      return [[avec(q.libre === 2 ? { p1: 'b' } : { p1: 'xy' }), 'faux'], [avec({ p2: '' }), 'incomplet'], [avec(q.libre === 2 ? { p1: '1a' } : { p1: '1xz' }), 'un']];
    },
    autresJustes: function (q) {
      if (q.genre === 'aire') return [{ produit: '(d+c)×(b+a)', somme: 'db+ca+bc+da' }];
      if (q.genre === 'egalite') return [{ egalite: 'ac+bc+ad+bd=(c+d)(a+b)' }];
      if (q.genre === 'k') return [cases(Object.keys(q.solution), ['d', 'k', 'k', 'c', 'b', 'a', 'a', 'b', 'd', 'b', 'a', 'c'])];
      return [cases(Object.keys(q.solution), q.libre === 2 ? ['d', 'b', 'a', 'c', 'c', 'b', 'a', 'd'] : ['ty', 'zx', 'yz', 'xt'])];
    },
    aide: function (zone) {
      zone.append(p('Aire d’un rectangle : longueur × largeur. L’aire d’une figure découpée est la somme des aires des morceaux.'),
        p('Distributivité simple, pour des nombres quelconques m, n et r :'), f('m(n+r)=m×n+m×r'), p('La même règle s’applique quand le facteur est écrit à droite :'), f('(n+r)×m=n×m+r×m'),
        p('Si deux expressions sont égales au même nombre, elles sont égales entre elles.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
