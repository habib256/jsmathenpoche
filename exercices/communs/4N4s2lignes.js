/*
 * 4N4s2lignes.js — réduire et développer ligne par ligne (4N4, séries 2 à 4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Terme : [3, 'x²'], [-5, ''] ; somme : liste de termes. Écritures : celles de syntaxe.js.
// q : { numero, nom, lettres, lignes: [[nom, écriture avec {champ}, indication], …], controles, solution, correction: [écriture, …], phrase }
// Contrôle : { n: 'l1', forme, attendue, dire: 'première ligne' } une expression ;
//   { genre: 'facteur', noms: [f1, f2, …, g], signes: ['+', '−'], termes: ['3x', '−5x'] } pour (f1 + f2 …) × g ;
//   { genre: 'produits', noms: [p1, p2, …], signes: ['+', …], attendus: [['3', 'x'], …], strict } pour p1 × p2 + p3 × p4 …
// Un champ de q.libres n'est jamais évalué.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOINS = '−', REMARQUES = ['ecriture', 'parenthese', 'signes', 'plus', 'facteurs'];
  const nombre = function (n) { return String(n).replace('-', MOINS); };
  const memes = function (liste, garder) { // la même liste, à l'ordre près ?
    const reste = garder.slice();
    return liste.length === reste.length && liste.every(function (v) { const i = reste.indexOf(v); if (i >= 0) reste.splice(i, 1); return i >= 0; });
  };

  const M = MEP.lignesLitterales = {
    /* ---------- Tirage et écriture ---------- */
    lettres: function (alea, n) { return alea.melange(alea.un([['a', 'b', 'c'], ['x', 'y', 'z']])).slice(0, n); },
    n: function (alea, min, max) { return alea.entier(min || 2, max || 9); },
    // Nombres de 2 à 9 rangés dans un objet : M.tirer(alea, 'abcd', condition).
    tirer: function (alea, noms, condition, bornes) {
      let t;
      do { t = {}; noms.split('').forEach(function (c) { const b = (bornes || {})[c] || [2, 9]; t[c] = alea.entier(b[0], b[1]); }); } while (condition && !condition(t));
      return t;
    },
    mono: function (t) { return t[1] && Math.abs(t[0]) === 1 ? (t[0] < 0 ? MOINS : '') + t[1] : nombre(t[0]) + t[1]; },
    par: function (t) { return t[0] < 0 ? '(' + M.mono(t) + ')' : M.mono(t); },
    // 3x² − 5x + 2 ; les termes nuls ne s'écrivent pas
    S: function (termes) {
      return termes.filter(function (t) { return t[0]; }).reduce(function (e, t) { return e + (e && t[0] > 0 ? '+' : '') + M.mono(t); }, '') || '0';
    },
    P: function (termes) { return '(' + M.S(termes) + ')'; },
    oppose: function (termes) { return termes.map(function (t) { return [-t[0], t[1]]; }); },
    fois: function (u, v) { // produit de deux termes, au plus un carré par lettre
      const l = (u[1] + v[1]).replace(/([a-zπ])²/g, '$1$1').split('').sort().join('');
      return [u[0] * v[0], l.replace(/([a-zπ])\1/g, '$1²')];
    },
    dev: function (U, V) { return U.reduce(function (l, u) { return l.concat(V.map(function (v) { return M.fois(u, v); })); }, []); },
    // [[1, u, v], [-1, u, v], …] -> u × v − u × v …
    chaine: function (produits) {
      return produits.reduce(function (e, p) {
        return e + (p[0] < 0 ? MOINS : e ? '+' : '') + (e || p[0] < 0 ? M.par(p[1]) : M.mono(p[1])) + '×' + M.par(p[2]);
      }, '');
    },
    // Tous les produits de U par V ; le signe de chaque terme de U devient celui du produit.
    produits: function (U, V) {
      return U.reduce(function (l, u) { return l.concat(V.map(function (v) { return [u[0] < 0 ? -1 : 1, [Math.abs(u[0]), u[1]], v]; })); }, []);
    },
    // Morceaux [termes, signe] ; signe 0 : sans parenthèses, 1 ou -1 : parenthèses après + ou −. Écritures avec, puis sans parenthèses.
    enlever: function (morceaux) {
      const ecrire = function (nue) {
        return morceaux.reduce(function (e, m) {
          const s = nue ? M.S(m[1] < 0 ? M.oppose(m[0]) : m[0]) : m[1] ? (m[1] < 0 ? MOINS : '') + M.P(m[0]) : M.S(m[0]);
          return e + (e && s[0] !== MOINS ? '+' : '') + s;
        }, '');
      };
      return { depart: ecrire(false), termes: ecrire(true) };
    },
    reduit: function (e) { return MEP.developper(e); },

    /* ---------- Vérification ---------- */
    lire: function (e) { const l = MEP.lireFormule(e); return l.code ? l.code : MEP.polynome(e) ? '' : 'ecriture'; },
    expression: function (c, r) {
      const v = r[c.n], d = MEP.comparerExpressions(v, c.attendue, { forme: c.forme === 'produits' ? 'developpee' : c.forme, precis: true });
      let code = d.code;
      if (c.forme === 'produits' && code === 'juste') { // développée, réduite ou non, mais sans signe ×
        if (v.indexOf('×') >= 0) code = 'non_reduite';
      }
      if (code === 'juste' && v[0] === '+') code = 'plus';
      if (c.forme === 'identique' && code !== 'juste' && REMARQUES.indexOf(code) < 0) { // égale : ordre changé ou déjà réduite ; sinon fausse
        const p = MEP.polynome(v);
        code = !p || !p.egale(c.attendue) ? 'faux' : code === 'ordre' ? code : 'effectue';
      }
      if (c.forme === 'termes' && code === 'autre_calcul') code = 'effectue';
      if (c.forme === 'reduite' && code === 'signe_fois') code = 'non_reduite';
      if (c.forme === 'termes' && (code === 'non_reduite' || code === 'signe_fois')) code = 'simplifier';
      return { code: code, fautes: code === 'juste' ? [] : [c.n] };
    },
    facteur: function (c, r) { // (f1 + f2 …) × g
      const g = r[c.noms[c.noms.length - 1]], f = c.noms.slice(0, -1).map(function (n) { return r[n]; });
      const calcul = '(' + f.map(function (v, i) { return (i ? c.signes[i - 1] : '') + v; }).join('') + ')×(' + g + ')', code = M.lire(calcul);
      if (code) return { code: code, fautes: c.noms };
      const obtenus = f.map(function (v, i) { return M.reduit((i && c.signes[i - 1] === MOINS ? MOINS : '') + '(' + v + ')×(' + g + ')'); });
      if (MEP.polynome(g).lettres().length && memes(obtenus, c.termes)) return { code: 'juste', fautes: [] };
      if (MEP.polynome(calcul).egale(c.termes.reduce(function (e, t) { return e + (e && t[0] !== MOINS ? '+' : '') + t; }, ''))) return { code: 'facteurs', fautes: c.noms }; // (2x + 3x) × 2 pour 4x + 6x
      const s = c.solution;
      return { code: 'faux', fautes: c.noms.filter(function (n) { return r[n] !== s[n]; }) };
    },
    produitsLus: function (c, r) { // p1 × p2 + p3 × p4 …
      const paires = c.attendus.map(function (p, i) { return [r[c.noms[2 * i]], r[c.noms[2 * i + 1]]]; });
      const calcul = paires.map(function (p, i) { return (i ? c.signes[i - 1] : '') + p[0] + '×' + p[1]; }).join(''), code = M.lire(calcul);
      if (code) return { code: code, fautes: c.noms };
      const cle = function (p, i) { return (i ? c.signes[i - 1] : '+') + p.map(function (v) { const m = MEP.polynome(v); return m ? m.texte() : v; }).sort().join('×'); };
      if (memes(paires.map(cle), c.attendus.map(cle))) return { code: 'juste', fautes: [] };
      const attendu = c.attendus.map(function (p, i) { return (i ? c.signes[i - 1] : '') + p[0] + '×' + p[1]; }).join('');
      if (MEP.polynome(calcul).egale(attendu)) return { code: c.strict ? 'facteurs' : 'juste', fautes: c.strict ? c.noms : [] };
      const s = c.solution;
      return { code: 'faux', fautes: c.noms.filter(function (n) { return r[n] !== s[n]; }) };
    },
    nomsDe: function (c) { return c.noms || [c.n]; },
    juger: function (q, r) { // { code, fautes, dire }
      const exiges = q.controles.reduce(function (l, c) { return l.concat(M.nomsDe(c)); }, []), vides = exiges.filter(function (n) { return !(r[n] || '').trim(); });
      if (vides.length) return { code: vides.length === exiges.length ? 'vide' : 'incomplet', fautes: [] };
      const lus = q.controles.map(function (c) {
        const d = c.genre === 'facteur' ? M.facteur(c, r) : c.genre === 'produits' ? M.produitsLus(c, r) : M.expression(c, r);
        d.dire = c.dire;
        return d;
      }).filter(function (d) { return d.code !== 'juste'; });
      if (!lus.length) return { code: 'juste', fautes: [] };
      const retenu = lus.filter(function (d) { return REMARQUES.indexOf(d.code) >= 0; })[0] || lus[0];
      return { code: retenu.code, dire: q.controles.length > 1 ? retenu.dire : '', fautes: lus.reduce(function (l, d) { return l.concat(d.fautes); }, []) };
    },
    // « Faux ! » suivi de la place de la première erreur
    faux: function (q, r) { const d = M.juger(q, r); return d.dire ? 'Faux ! Il y a une erreur : regarde la ' + d.dire + ' !' : 'Faux !'; },
    effectue: function (q, r) { return 'Faux ! Il ne faut pas réduire à la ' + (M.juger(q, r).dire || 'première ligne') + ' !'; },
    // Terme mal simplifié dans la réponse : 1x, 0x
    terme: function (q, r, k) {
      const l = q.controles.map(function (c) { return c.n ? r[c.n] : ''; }).join(' ').match(new RegExp('(^|[^0-9])(' + k + '[a-z]²?)'));
      return 'Faux ! Il faut écrire plus simplement ' + (l ? l[2] : k + q.lettres[0]) + ' !';
    },

    /* ---------- Écran ---------- */
    p: function (contenu) { return MEP.html('p', {}, contenu); },
    quelconques: function (q) {
      const l = q.lettres.slice().sort().map(function (x) { return MEP.formule(x); });
      if (l.length === 1) return M.p([l[0], ' désigne un nombre quelconque.']);
      return M.p([l[0]].concat(l.length === 3 ? [', ', l[1]] : [], [' et ', l[l.length - 1], ' désignent des nombres quelconques.']));
    },
    consigne: function (q, champ, phrase) { return [M.p(phrase), M.quelconques(q), MEP.lignesFormules(q.lignes, champ)].concat(q.phrase ? [M.p(q.phrase)] : []); },
    explication: function (q, phrase) { return [phrase || 'Voici le calcul :', MEP.lignesFormules([q.depart].concat(q.correction).map(function (e, i) { return [i ? '' : q.nom, e]; }))]; },
    // noms : étiquettes des champs ; reglages : { champ: { max } }
    saisie: function (q, noms, options) {
      const champs = {};
      Object.keys(q.solution).forEach(function (n) { champs[n] = { etiquette: noms[n] || 'Case ' + n, max: /^[pfg]\d?$/.test(n) ? 4 : (q.libres || []).indexOf(n) >= 0 ? 60 : 40 }; if ((q.libres || []).indexOf(n) >= 0) champs[n].facultatif = true; });
      return Object.assign({ type: 'expressions', lettres: q.lettres, sans: q.libres && q.libres.length ? [] : ['×', '(', ')'], champs: champs }, options);
    },
    // Cas d'essai communs : une ligne fausse, réduite trop tôt, pas réduite, mal écrite…
    exemples: function (q) {
      const s = q.solution, avec = function (n, v) { const r = Object.assign({}, s); r[n] = v; return r; }, l = [];
      const noms = q.controles.reduce(function (t, c) { return t.concat(M.nomsDe(c)); }, []);
      if (noms.length > 1) l.push([avec(noms[0], ''), 'incomplet']);
      q.controles.forEach(function (c) {
        if (c.genre) { l.push([avec(c.noms[0], '13'), 'faux']); if (c.strict && s.p1 !== '1') { const r = avec('p1', M.reduit('2×(' + s.p1 + ')')), r2 = M.reduit('2×(' + s.p3 + ')'); r.p3 = r2; l.push([r, 'faux']); } return; }
        const v = s[c.n], reduit = M.reduit(c.attendue), autre = M.reduit(c.attendue + '+' + (q.lettres[0]) + '+1');
        l.push([avec(c.n, autre), 'faux'], [avec(c.n, v + '+'), 'ecriture']);
        if (c.forme === 'termes') l.push([avec(c.n, '(' + v + ')'), 'non_developpee'], [avec(c.n, v + '×1'), 'simplifier'], [avec(c.n, v + '+1' + q.lettres[0] + MOINS + '1' + q.lettres[0]), 'un']);
        if (c.forme === 'produits') l.push([avec(c.n, '(' + v + ')'), 'non_developpee']);
        l.push([avec(c.n, v + ')'), 'parenthese']);
        if (v[0] !== MOINS) l.push([avec(c.n, '+' + v), 'plus']);
        if ((c.forme === 'termes' || c.forme === 'identique') && MEP.comparerExpressions(reduit, c.attendue, { forme: c.forme }).code !== 'juste') l.push([avec(c.n, reduit), 'effectue']);
        if (c.forme === 'reduite') l.push([avec(c.n, v + '+1−1'), 'non_reduite'], [avec(c.n, '0' + q.lettres[0] + (v[0] === MOINS ? '' : '+') + v), 'zero']);
        if (c.forme === 'reduite' && /(^|[+−])[a-z]/.test(v)) l.push([avec(c.n, v.replace(/(^|[+−])([a-z])/, '$11$2').replace(/^\+/, '')), 'un']);
      });
      return l;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
