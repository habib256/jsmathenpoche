/*
 * 4N5guide.js — équations résolues par étapes, avec des phrases à compléter (4N5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une étape (un « temps » du moteur) : { lignes, champs, cor, essais, echange, fractions, figure, messages, justes }.
//   lignes   phrases ; $…$ est une formule, {nom} un champ, dans la phrase ou dans la formule ; une ligne « {nom} » seule : un choix
//   champs   { nom: { but, signe, forme, max, choix } } ; signe: true : l'élève écrit aussi l'opération (« −5 », « +3x », « ×4 ») ;
//            forme : celle de comparerExpressions (« reduite » par défaut) ; choix : [[valeur, libellé], …]
//   echange  deux champs qui peuvent être échangés (les deux membres d'une équation)
//   fractions [{ n: ['a', 'c'], d: ['b', 'e'], but: [num, den], simple: true }] : produit des numérateurs et des dénominateurs saisis
//   facultatif : case d'une étape non évaluée ; somme: true et sommes [{ n: ['n1', 'n2'], signe: '−', but }] : seule la somme des cases compte
//   nombre: true : un nombre exact (fraction simplifiée ou décimal ; simple: true dans l'étape pour en faire des remarques) ; libre: true : toute expression égale
//   equation : l'équation que les champs g et d doivent traduire (toute équation équivalente, non résolue)
//   rapports : trois rapports égaux [num, dén], champs n0 d0 n1 d1 n2 d2 (segments: true et points : des segments) ; proportion : { champs: [n1, d1, n2, d2], produits } : produits en croix attendus
//   resoudre : une équation de MEP.resolution4N5 à résoudre pas à pas
//   figure   { schema: […] } ou { balance: [gauche, droite], etat, fin: [gauche, droite] }
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const pgcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  const entier = function (t) { return /^−?\d+$/.test(t) ? Number(t.replace('−', '-')) + 0 : null; };
  const EXACTES = ['zeros', 'denominateur_nul', 'non_simplifie', 'denominateur', 'valeur_exacte'];
  const LIBRES = ['ecriture', 'parenthese', 'signes', 'operation', 'zero'];

  const G = MEP.guide4N5 = {
    pgcd: pgcd,
    entier: entier,
    n: function (x) { return x < 0 ? '−' + -x : String(x + 0); },
    p: function (x) { return x < 0 ? '(−' + -x + ')' : String(x + 0); },
    op: function (x) { return x < 0 ? '−' + -x : '+' + x; },
    jusqua: function (g, si) { for (;;) { const q = g(); if (si(q)) return q; } },
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : ta réponse est mal écrite !',
      operation: 'Écris aussi l’opération : +, − ou × devant le nombre !', zero: 'Un dénominateur n’est jamais égal à 0 !' },
    messages: { faux: 'Faux !', effectue: 'Faux ! Il ne t’est pas demandé de réduire lors de cette étape !', non_reduite: 'Faux ! Il faut réduire ta réponse !', non_simplifie: 'La fraction n’est pas simplifiée !' },

    juger: function (c, r) { // une case
      if (c.facultatif) return 'juste';
      if (!r) return 'vide';
      if (c.choix) return r === c.but ? 'juste' : 'faux';
      if (c.segment) return r.length === 2 && r.split('').sort().join('') === c.but.split('').sort().join('') ? 'juste' : 'faux';
      if (c.nombre) { const s = MEP.comparerReels(r, c.but, { forme: 'simplifiee' }); return s === 'juste' || EXACTES.indexOf(s) >= 0 ? s : 'faux'; }
      if (c.libre) { const s = MEP.comparerExpressions(r, c.but, { forme: 'libre' }).code; return s === 'juste' || LIBRES.indexOf(s) >= 0 ? s : 'faux'; }
      if (c.somme) { const s = MEP.comparerExpressions(r, c.but, { forme: 'libre' }).code; return LIBRES.indexOf(s) >= 0 ? s : 'juste'; }
      if (c.fraction) return entier(r) === null ? 'ecriture' : 'juste';
      if (c.signe) {
        if (!/^[+−×÷]/.test(r)) return 'operation';
        if (/^[×÷]/.test(c.but) || /^[×÷]/.test(r)) { const o = MEP.comparerOperateur(r, [c.but]).code; return o === 'juste' || o === 'ecriture' ? o : 'faux'; }
      }
      const code = MEP.comparerExpressions(r, c.but, { forme: c.forme || 'reduite' }).code;
      return code === 'non_developpee' ? 'non_reduite' : ['juste', 'effectue', 'non_reduite'].concat(LIBRES).indexOf(code) >= 0 ? code : 'faux';
    },
    codes: function (t, r) {
      const s = {}, noms = Object.keys(t.champs);
      noms.forEach(function (k) { s[k] = G.juger(t.champs[k], r[k]); });
      if (t.echange) {
        const a = t.echange[0], b = t.echange[1];
        if (r[a] && r[b] && (s[a] !== 'juste' || s[b] !== 'juste')) {
          const u = G.juger(t.champs[b], r[a]), v = G.juger(t.champs[a], r[b]);
          if (u !== 'faux' && v !== 'faux') { s[a] = u; s[b] = v; }
        }
      }
      (t.fractions || []).forEach(function (f) {
        const l = f.n.concat(f.d);
        if (l.some(function (k) { return s[k] !== 'juste'; })) return;
        const v = function (m) { return m.reduce(function (p, k) { return p * entier(r[k]); }, 1); }, n = v(f.n), d = v(f.d);
        const code = d === 0 ? 'zero' : n * f.but[1] !== d * f.but[0] ? 'faux' : f.simple && (d < 0 || pgcd(n, d) !== 1) ? 'non_simplifie' : 'juste';
        const autres = l.filter(function (k) { return r[k] !== String(t.champs[k].but); }); // on ne signale que les cases à changer
        (code === 'juste' || !autres.length ? l : autres).forEach(function (k) { s[k] = code; });
      });
      if (t.rapports) { // trois rapports égaux, dans l'ordre voulu, tous dans un sens ou tous dans l'autre
        const egal = function (u, v) { return t.segments ? u.split('').sort().join('') === v.split('').sort().join('') : MEP.comparerExpressions(u, v, { forme: 'libre' }).code === 'juste'; };
        const lus = [0, 1, 2].map(function (i) {
          const u = r['n' + i] || '', v = r['d' + i] || '', l = { rang: -1, sens: 0 };
          if (u && v) t.rapports.forEach(function (R, j) { if (egal(u, R[0]) && egal(v, R[1])) { l.rang = j; l.sens = 1; } else if (egal(u, R[1]) && egal(v, R[0])) { l.rang = j; l.sens = -1; } });
          return l;
        }), sens = lus.reduce(function (n, l) { return n + l.sens; }, 0) < 0 ? -1 : 1;
        lus.forEach(function (l, i) {
          const c = l.sens !== sens ? 'faux' : lus.some(function (m, j) { return j < i && m.rang === l.rang; }) ? 'deux_fois' : 'juste';
          ['n', 'd'].forEach(function (k) { if (r[k + i] && LIBRES.indexOf(s[k + i]) < 0) s[k + i] = c; });
        });
      }
      if (t.proportion) { // n1/d1 = n2/d2 : ce sont les produits en croix qui comptent
        const P = t.proportion, l = P.champs, v = l.map(function (k) { return '(' + (r[k] || '') + ')'; });
        if (l.every(function (k) { return r[k] && LIBRES.indexOf(s[k]) < 0; })) {
          const p = v[0] + '×' + (v[3] || '1'), q = v[2] + '×' + v[1], egal = function (u, w) { return MEP.comparerExpressions(u, w, { forme: 'libre' }).code === 'juste'; };
          const bon = egal(p, P.produits[0]) && egal(q, P.produits[1]) || egal(p, P.produits[1]) && egal(q, P.produits[0]), autres = l.filter(function (k) { return s[k] !== 'juste'; });
          l.forEach(function (k) { s[k] = bon || autres.length && autres.indexOf(k) < 0 ? 'juste' : 'faux'; });
        }
      }
      if (t.equation) { // deux champs g et d : toute équation équivalente traduit le problème, sauf l'équation déjà résolue
        if (r.g && r.d) {
          const c = MEP.comparerEgalites(r.g + '=' + r.d, t.equation, { mode: 'equivalente' }).code, seul = function (u, v) { return /^[a-z]$/.test(u) && !/[a-z]/.test(v); };
          s.g = s.d = c !== 'juste' ? (LIBRES.indexOf(c) >= 0 ? c : 'faux') : seul(r.g, r.d) || seul(r.d, r.g) ? 'resolue' : 'juste';
        }
      }
      (t.sommes || []).forEach(function (f) { // n1 − n2 : la différence compte, pas chaque case
        const l = f.n, u = r[l[0]], v = r[l[1]];
        if (l.some(function (k) { return s[k] !== 'juste'; })) return;
        const e = l.length > 1 ? '(' + u + ')' + f.signe + '(' + v + ')' : u;
        if (MEP.comparerExpressions(e, f.but, { forme: 'libre' }).code === 'juste') return;
        const autres = l.filter(function (k) { return MEP.comparerExpressions(r[k], t.champs[k].but, { forme: 'libre' }).code !== 'juste'; });
        autres.forEach(function (k) { s[k] = 'faux'; });
      });
      return s;
    },
    verifier: function (t, r) {
      const s = G.codes(t, r), l = Object.keys(s).filter(function (k) { return !t.champs[k].facultatif; }).map(function (k) { return s[k]; }), a = function (c) { return l.indexOf(c) >= 0; };
      if (l.every(function (c) { return c === 'vide'; })) return 'vide';
      if (a('vide')) return 'incomplet';
      const libre = LIBRES.concat('resolue', t.simple ? EXACTES : []).filter(a)[0];
      if (libre) return libre;
      const f = l.filter(function (c) { return c !== 'juste'; });
      return !f.length ? 'juste' : f.every(function (c) { return c === f[0]; }) ? f[0] : 'faux';
    },
    solution: function (t) {
      const s = {};
      Object.keys(t.champs).forEach(function (k) { s[k] = String(t.champs[k].but); });
      return s;
    },
    exemples: function (t) {
      const s = G.solution(t), l = [], avec = function (k, v) { const o = Object.assign({}, s); o[k] = v; return o; }, noms = Object.keys(t.champs).filter(function (k) { return !t.champs[k].facultatif; });
      noms.forEach(function (k) {
        const c = t.champs[k];
        if (c.facultatif) return;
        if (c.choix) c.choix.forEach(function (x) { if (x[0] !== c.but) l.push([avec(k, x[0]), 'faux']); });
        else if (c.segment) l.push([avec(k, c.but[0] + c.but[0]), 'faux']);
        else if (c.nombre || c.libre) l.push([avec(k, c.nombre ? '1' + c.but.replace('−', '') : c.but + '+1'), 'faux']);
        else if (c.somme) l.push([avec(k, c.but + '+1'), 'faux']);
        else if (c.signe && !/×/.test(c.but)) l.push([avec(k, (c.but[0] === '−' ? '+' : '−') + c.but.slice(1)), 'faux'], [avec(k, c.but.slice(1)), 'operation']);
        else if (c.signe) l.push([avec(k, c.but.slice(1)), 'operation'], [avec(k, '÷' + c.but.slice(1)), 'faux']);
        else if (c.fraction) l.push([avec(k, String(Number(entier(c.but)) + 1).replace('-', '−')), 'faux']);
        else if (entier(c.but) !== null) { l.push([avec(k, G.n(entier(c.but) + 1)), 'faux']); if (t.plus) l.push([avec(k, c.but + '+0'), 'non_reduite']); }
        else { if ((c.forme || 'reduite') === 'reduite') l.push([avec(k, c.but + '+0'), 'non_reduite']); l.push([avec(k, c.but + '+1'), /termes/.test(c.forme) ? 'faux' : 'faux']); }
        if (noms.length > 1) l.push([avec(k, ''), 'incomplet']);
      });
      return l.concat(t.exemples || []);
    },
    consigne: function (t, champ) {
      const I = MEP.ineg;
      return t.lignes.map(function (x) { const seul = /^\{(\w+)\}$/.exec(x); return seul ? champ(seul[1]) : I.para(x, champ); });
    },
    saisie: function (t, lettres) {
      const ecrits = {}, groupes = {}, nombres = {}, segments = {}, l = [];
      Object.keys(t.champs).forEach(function (k, i) {
        const c = t.champs[k];
        if (c.choix) groupes[k] = { etiquette: c.etiquette || 'Réponse', choix: c.choix.map(function (x) { return [x[0], MEP.html('span', {}, MEP.ineg.contenu(x[1]))]; }) };
        else if (c.segment) segments[k] = { max: 2, etiquette: c.etiquette || 'Case ' + (i + 1) };
        else if (c.nombre) nombres[k] = { max: c.max || 8, etiquette: c.etiquette || 'Réponse ' + (i + 1) };
        else ecrits[k] = { max: c.max || 6, etiquette: c.etiquette || 'Case ' + (i + 1), facultatif: Boolean(c.facultatif) };
      });
      if (Object.keys(ecrits).length) l.push({ type: 'expressions', avec: t.avec, lettres: lettres || [], sans: (t.touches && t.touches.indexOf('²') >= 0 ? [] : ['²']).concat(t.touches && t.touches.indexOf('×') >= 0 ? [] : ['×'], t.touches && t.touches.indexOf('(') >= 0 ? [] : ['(', ')'], lettres && lettres.length || t.plus ? [] : ['+']), champs: ecrits });
      if (Object.keys(segments).length) l.push({ type: 'champs', touches: t.points, champs: segments });
      if (Object.keys(nombres).length) l.push({ type: 'champs', touches: function () { return MEP.touchesReel(t.touchesNombre || ','); }, curseur: true, champs: nombres });
      if (Object.keys(groupes).length) l.push({ type: 'choix', groupes: groupes, choix: [], colonnes: t.colonnes || 1 });
      return l;
    },
    figure: function (f, zone) {
      if (f.dessin) { MEP.figures4N5[f.dessin[0]](zone, f.dessin[1]); return undefined; }
      if (f.schema) { zone.append(MEP.schemaOperateurs(f.schema, undefined, { debout: Boolean(f.debout), titre: f.titre })); return undefined; }
      const svg = MEP.svg('svg', { viewBox: '0 0 720 304', 'class': 'eq-balance' }), b = MEP.dessinerBalance(svg, { gauche: f.balance[0], droite: f.balance[1], etat: f.etat || 'equilibre' });
      zone.append(svg);
      return f.fin ? { bloquer: function () { b.charger(f.fin[0], f.fin[1]); b.pencher('equilibre'); } } : undefined;
    },
    // Toucher des termes. zones : { texte, nombre (de termes), but: '1 5', partiel: ['1 5'…] (vrai, incomplet), opposes: deux termes à ne pas toucher ensemble, seul: un seul côté, exemples }
    toucher: function (t) {
      const z = t.zones, trier = function (r) { return String(r.zones || '').split(' ').filter(Boolean).sort(function (a, b) { return a - b; }).join(' '); };
      return {
        essais: t.essais || 2, saisie: { type: 'zones:expression', texte: z.texte, toucher: 'termes', nombre: z.nombre },
        messages: t.messages, remarques: t.remarques,
        verifier: function (q, r) { const v = trier(r); return !v ? 'vide' : v === z.but ? 'juste' : z.partiel.indexOf(v) >= 0 ? 'partiel' : z.opposes.every(function (o) { return v.split(' ').indexOf(o) >= 0; }) ? 'opposes' : (z.seul || []).indexOf(v) >= 0 ? 'un_cote' : 'faux'; },
        solution: function () { return { zones: z.but }; }, explication: function () { return MEP.ineg.blocs(t.cor); }, exemples: function () { return z.exemples; }
      };
    },
    // Balance à essayer. pesee : { gauche, droite, x }
    peser: function (t) {
      const p = t.pesee;
      return {
        essais: 2, saisie: { type: 'equations:pesee', gauche: p.gauche, droite: p.droite, touches: '1234567890'.split(''), taille: 3 },
        remarques: { vide: 'Il faut compléter la zone de saisie !' }, messages: { faux: 'Faux !' },
        verifier: function (q, r) { return !r.x ? 'vide' : Number(r.x) === p.x ? 'juste' : 'faux'; },
        solution: function () { return { x: String(p.x) }; }, explication: function () { return MEP.ineg.blocs(t.cor); },
        exemples: function () { return [[{ x: String(p.x + 1) }, 'faux'], [{ x: String(p.x - 1) }, 'faux']]; }
      };
    },
    // Les temps d'une question : q.t, liste d'étapes. { voir: true } : rien à répondre, bouton « Suite ».
    temps: function (q) {
      return q.t.map(function (t) {
        const o = { consigne: function (q2, champ) { return G.consigne(t, champ); } };
        if (t.figure) o.figure = function (q2, zone) { return G.figure(t.figure, zone); };
        if (t.resoudre) return Object.assign(o, MEP.resolution4N5.temps(t.resoudre, t.lignes));
        if (t.zones) return Object.assign(o, G.toucher(t));
        if (t.pesee) return Object.assign(o, G.peser(t));
        if (t.voir) return Object.assign(o, { observer: true });
        return Object.assign(o, {
          essais: t.essais || 2, saisie: G.saisie(t, q.lettres), messages: t.messages || {}, remarques: t.remarques || {},
          verifier: function (q2, r) { return G.verifier(t, r); },
          fautes: function (q2, r) { const s = G.codes(t, r); return Object.keys(s).filter(function (k) { return s[k] !== 'juste'; }); },
          solution: function () { return G.solution(t); },
          explication: function () { return MEP.ineg.blocs(t.cor); },
          exemples: function () { return G.exemples(t); },
          autresJustes: function () {
            const l = (t.justes || []).slice();
            if (t.echange) { const s = G.solution(t), u = Object.assign({}, s); u[t.echange[0]] = s[t.echange[1]]; u[t.echange[1]] = s[t.echange[0]]; l.push(u); }
            return l;
          }
        });
      });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
