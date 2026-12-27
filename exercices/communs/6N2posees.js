/*
 * 6N2posees.js — ce que partagent les opérations posées des chapitres 6N2 et 6N3
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une question contient op (voir operations-posees.js) et genre : 'somme', 'difference', 'produit' ou 'division' ;
// partiel: true si l'original signale une partie des colonnes calculées à l'envers ; compte: true si l'original compte seulement les erreurs, sans dire d'où elles viennent.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOTS = ['', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze', 'Treize', 'Quatorze', 'Quinze', 'Seize', 'Dix-sept', 'Dix-huit'];
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const nu = function (t) { return (t || '').replace(/,/g, '') || '0'; }; // le chiffre seul ; une case vide vaut 0
  const texte = function (n) { return MEP.nb(n).texte(); };

  // Le chiffre que l'on écrit dans cette case quand on oublie la retenue de sa colonne (undefined : aucun).
  const oubli = function (op, nom) {
    const p = (op.pieges.retenues || {})[nom], bon = nu(op.solution[nom]), terme = /^t\d+_(\d+)$/.exec(nom);
    if (terme) {
      const r = Number(op.solution['retenue' + terme[1]] || 0);
      return r ? String((Number(bon) + r) % 10) : undefined;
    }
    return p === undefined || p === bon ? undefined : p;
  };

  const P = MEP.posees = {
    h: h, texte: texte,
    p: function (t) { return h('p', {}, t); },
    liste: function (l) { return h('ul', {}, l.map(function (t) { return h('li', {}, t); })); },
    // Nombre dont on donne les chiffres de droite à gauche ; place : rang du chiffre des unités (1 : nombre entier).
    nombre: function (chiffres, place) { return MEP.decimal(Number(chiffres.slice().reverse().join('')), (place || 1) - 1); },
    combien: function (n) { return n === 1 ? 'Une erreur !' : (MOTS[n] || n) + ' erreurs !'; },
    compter: function (q, r) { return P.combien(P.analyser(q, r).fautes.length); },

    analyser: function (q, r) {
      const op = q.op, a = MEP.analyserOperation(op, r), general = a.code === 'faux' || a.code === 'retenues' || a.code === 'envers';
      if (!general) return a;
      if (q.compte) return { code: 'faux', fautes: a.fautes };
      if (q.genre === 'division') { // le dernier reste doit être plus petit que le diviseur
        const noms = Object.keys(op.solution), n = Math.max.apply(null, noms.map(function (x) { return x[0] === 'r' ? parseInt(x.slice(1), 10) : 0; }));
        let reste = '';
        for (let k = 0; op.solution['r' + n + '_' + k] !== undefined; k++) reste = nu(r['r' + n + '_' + k]) + reste;
        return { code: Number(reste) >= q.b ? 'reste' : 'faux', fautes: a.fautes };
      }
      if (a.code !== 'faux') return a;
      const lu = function (n) { return nu(r[n]); };
      if (q.genre === 'difference') return { code: q.partiel && a.fautes.some(function (n) { return op.pieges.envers[n] === lu(n); }) ? 'partiel' : 'faux', fautes: a.fautes };
      return { code: a.fautes.some(function (n) { return oubli(op, n) === lu(n); }) ? 'retenues' : 'faux', fautes: a.fautes };
    },

    // L'opération écrite en entier, sans champ (aides, corrections, division à lire).
    fixe: function (op) {
      return op.dessin(function (nom) {
        const t = op.solution[nom].replace(',', '');
        return h('span', op.champs[nom].facultatif ? { style: 'display:inline-block;min-width:14px;font-size:16px;color:#3d4c5a' } : { 'class': 'pose' }, t);
      });
    },

    addition: function (op, termes) { return termes.map(texte).join(' + ') + ' = ' + op.resultat.texte() + '.'; },
    expliquerDivision: function (q) {
      const a = texte(q.a), b = texte(q.b), k = q.op.resultat.texte();
      if (!q.op.reste.signe()) return a + ' ÷ ' + b + ' = ' + k + ', car ' + b + ' × ' + k + ' = ' + a + '. Le reste est 0.';
      return 'Le quotient est ' + k + ' et le reste est ' + q.op.reste.texte() + ' : ' + a + ' = ' + b + ' × ' + k + ' + ' + q.op.reste.texte() + ', et ' + q.op.reste.texte() + ' est plus petit que ' + b + '.';
    },
    division: function (a, b, options) { return { genre: 'division', a: MEP.nb(a).texte(0, false), b: b, op: MEP.divisionPosee(a, String(b), options) }; },
    // Quotient décimal exact, chiffres donnés de droite à gauche ; le dividende garde ses zéros à droite.
    divisionExacte: function (quotient, b, place, assistee) {
      const n = Number(quotient.slice().reverse().join('')) * b;
      return P.division(MEP.decimal(n, place - 1), b, { assistee: assistee, decimales: place - 1, virgule: 'saisie' });
    },

    // Tirage recommencé tant que le chiffre de droite du résultat est 0 : il ne serait pas écrit.
    sansZeroFinal: function (tirer) {
      let q;
      do { q = tirer(); } while (q.op.resultat.decimales < q.place - 1);
      return q;
    },

    /* ---------- Cas pour les tests ---------- */

    exemples: function (q) {
      const op = q.op, s = op.solution, l = [], noms = op.ordre;
      const avec = function (c) { return Object.assign({}, s, c); };
      const ecrire = function (n, c) { return c + (s[n].indexOf(',') >= 0 ? ',' : ''); };
      const changer = function (liste, valeurs) { return avec(liste.reduce(function (r, n) { r[n] = ecrire(n, valeurs[n]); return r; }, {})); };
      const pleins = noms.filter(function (n) { return s[n] && op.zeros.indexOf(n) < 0; });
      if (pleins.length > 1) l.push([avec({ [pleins[0]]: '' }), 'incomplet']);
      if (q.genre === 'division') {
        const derniers = noms.filter(function (n) { return n.indexOf('r' + (noms.filter(function (x) { return x[0] === 'q'; }).length - 1) + '_') === 0; }), neufs = {};
        derniers.forEach(function (n) { neufs[n] = '9'; });
        l.push([avec(neufs), 'reste']);
      } else if (!q.compte && q.genre === 'difference') {
        const e = op.pieges.envers, o = op.pieges.retenues, oublis = noms.filter(function (n) { return o[n] !== nu(s[n]); }), envers = noms.filter(function (n) { return e[n] !== nu(s[n]); });
        if (oublis.length) l.push([changer(oublis, o), 'retenues']);
        if (envers.some(function (n) { return e[n] !== o[n]; })) {
          l.push([changer(envers, e), 'envers']);
          const un = envers.filter(function (n) { return e[n] !== o[n]; })[0], autre = noms.filter(function (n) { return n !== un; })[0];
          const libre = '123456789'.split('').filter(function (c) { return c !== nu(s[autre]) && c !== e[autre] && c !== o[autre]; })[0];
          l.push([changer([un, autre], { [un]: e[un], [autre]: libre }), q.partiel ? 'partiel' : 'faux']);
        }
      } else if (!q.compte) {
        const n = noms.filter(function (x) { return oubli(op, x) !== undefined; })[0];
        if (n) l.push([changer([n], { [n]: oubli(op, n) }), 'retenues']);
      }
      op.groupes.forEach(function (g) {
        const u = g.attendue, autre = g.noms.filter(function (n) { return n !== u && s[n]; })[0];
        if (!g.facultative) l.push([avec({ [u]: nu(s[u]) }), 'virgule_absente']);
        if (autre) l.push([avec({ [u]: nu(s[u]), [autre]: nu(s[autre]) + ',' }), 'virgule'], [avec({ [u]: nu(s[u]) + ',', [autre]: nu(s[autre]) + ',' }), 'virgules']);
      });
      return l;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
