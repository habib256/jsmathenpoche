/*
 * 4G2s3ex1.js — « Conjecture »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const T = MEP.t4, G = MEP.g3;
    const COTES = ['AB', 'AC', 'BC', 'AI', 'AJ', 'IJ'], PETIT = ['AI', 'AJ', 'IJ'], GRAND = ['AB', 'AC', 'BC'], MOT = ['proportionnelles', 'proportionnelle'];
    const cent = function (x) { return MEP.decimal(Math.round(100 * x), 2).texte(); };
    const exo = T.conjecture({
      id: '4G2s3ex1',
      titre: 'Conjecture',
      modules: T.instruments.concat('champs', 'choix', 'demonstration', 'exercices/communs/6G3deplacer'),
      remarques: {
        vide: function (q) { return !q || q.rang === 1 ? 'Il faut tracer une droite !' : q.rang === 3 ? 'Il faut déplacer le point ' + q.n.A + ' !' : q.rang === 4 ? 'Il faut déplacer la droite (' + T.nom(q, 'IJ') + ') !' : 'Il faut compléter les six cases !'; },
        aucune: 'Il faut tracer une droite !', incomplet: 'Il faut compléter les six cases !', phrase: 'Il faut compléter la phrase !', ecriture: 'Une mesure est mal écrite !',
        orthographe: 'Tu y es presque : vérifie l’orthographe !', lettres: 'Une longueur se note avec deux points différents de la figure !'
      },
      messages: {
        parallele: function (q) { return 'Faux ! Ta droite n’est pas parallèle à (' + T.nom(q, 'BC') + ').'; },
        passe: function (q) { return 'Faux ! Ta droite est parallèle à (' + T.nom(q, 'BC') + '), mais elle ne passe pas par ' + q.n.I + '.'; },
        mesures: function (q, r) { return 'Faux ! ' + MEP.direFautes(exo.fautes(q, r).length); },
        mot: 'Faux ! Observe les trois quotients pendant que la figure change.', place: function (q) { return 'Faux ! Les quotients ne sont pas environ égaux à ' + MEP.decimal(q.vise, 2).texte() + '.'; },
        renverse: 'Faux ! Un quotient est renversé par rapport aux autres !', double: 'Faux ! Tu as écrit deux fois le même quotient !', rapports: 'Faux ! Dans un quotient, les longueurs ne se correspondent pas !', faux: 'Faux !'
      },
      // La même figure sert aux trois premières questions.
      preparer: function (alea) { return exo.triangle(alea); },
      triangle: function (alea) {
        const n = T.lettres(alea, []), l = alea.parmi(2, 'IJKL'.split('')).sort(), cote = alea.signe(), k = alea.un([0.3, 0.35, 0.4, 0.6, 0.65, 0.7]);
        n.I = l[0]; n.J = l[1];
        const P = T.centrer(function () { return T.triangleMm(20 * alea.entier(3, 4), T.pairs(alea, 60, 94), T.pairs(alea, 76, 120), alea.entier(-6, 6), cote); });
        P.I = T.arrondi(T.sur(P.A, P.B, k)); P.J = T.arrondi(T.sur(P.A, P.C, k));
        return { n: n, P: P, k: k };
      },
      tirer: function (numero, alea, partie) {
        const q = Object.assign({ rang: numero, genre: numero === 1 ? 'plan' : numero === 2 || numero === 5 ? 'observer' : 'mobile' }, JSON.parse(JSON.stringify(numero < 4 ? partie.serie : exo.triangle(alea))));
        if (numero === 3) {
          q.mobile = 'A';
          do q.arrivee = G.arrondi([q.P.A[0] + alea.signe() * alea.entier(50, 110), q.P.A[1] + alea.entier(-40, 40)]); while (!exo.permis([q.arrivee, q.P.B, q.P.C]));
        }
        if (numero === 4) { q.mobile = 'I'; q.vise = q.k < 0.5 ? alea.entier(55, 90) : alea.entier(10, 45); }
        return q;
      },
      permis: function (t) { return G.dedans(t, 24) && G.lisible(t, 0.95, -0.9) && G.distance(t[0], t[1]) > 90 && G.distance(t[0], t[2]) > 90; },
      plan: function (q) {
        if (q.rang === 1) return { outils: ['crayon', 'gomme', 'regle', 'compas', 'requerre'], modes: ['droite', 'segment'], objets: T.donnees(q, ['A', 'B', 'C', 'I'], ['AB', 'AC', 'BC']) };
        return { outils: ['regle'], modes: [], objets: T.observee(q) };
      },
      // Question 3 : A se déplace, I et J gardent leur place relative ; question 4 : I glisse sur [AB] et entraîne la droite (IJ).
      mobile: function (q) {
        const nom = function (r) { return T.nom(q, r); };
        const brut = function (e) { const P = { A: e.p || q.P.A, B: q.P.B, C: q.P.C }; P.I = T.sur(P.A, P.B, e.k); P.J = T.sur(P.A, P.C, e.k); return P; };
        return {
          brut: brut, etat: q.rang === 3 ? { p: q.P.A, k: q.k } : { k: q.k }, but: q.rang === 3 ? { p: q.arrivee, k: q.k } : { k: q.vise / 100 }, mobiles: [nom(q.mobile)],
          points: function (e) { return T.renommer(q, brut(e)); },
          bouger: function (e, n, p) {
            if (q.rang === 3) { const a = G.arrondi(p); return exo.permis([a, q.P.B, q.P.C]) ? { p: a, k: e.k } : null; }
            const A = q.P.A, u = [q.P.B[0] - A[0], q.P.B[1] - A[1]], k = ((p[0] - A[0]) * u[0] + (p[1] - A[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]);
            return { k: Math.round(1000 * Math.max(0.05, Math.min(0.95, k))) / 1000 };
          },
          dessin: function (P) { return { polygones: [nom('ABC')], droites: [[P[q.n.I], P[q.n.J]]], croix: (q.rang === 3 ? ['I', 'J'] : ['J']).map(nom) }; },
          mesures: function (P) {
            const d = function (s) { return G.distance(P[q.n[s[0]]], P[q.n[s[1]]]); }, quotients = PETIT.map(function (s, i) { return nom(s) + '/' + nom(GRAND[i]) + ' ≈ ' + cent(d(s) / d(GRAND[i])); });
            return q.rang === 4 ? quotients : COTES.map(function (x) { return nom(x) + ' = ' + G.mesure(P[q.n[x[0]]], P[q.n[x[1]]]); }).concat(quotients);
          }
        };
      },
      quotients: function (q, r) { return MEP.verifierRapports(r, { rapports: PETIT.map(function (s, i) { return [T.nom(q, s), T.nom(q, GRAND[i])]; }) }); },
      bonneMesure: function (q, s, t) { // à 1,5 mm près
        const v = MEP.lireNombre(t || '').valeur, d = G.distance(q.P[s[0]], q.P[s[1]]) * 10 / 3;
        return !!v && v.compare(MEP.decimal(Math.ceil(d - 15), 2)) >= 0 && v.compare(MEP.decimal(Math.floor(d + 15), 2)) <= 0;
      },
      fautes: function (q, r) {
        const t = r.texte || {};
        return q.rang === 2 ? COTES.filter(function (s) { return !exo.bonneMesure(q, s, t[s]); }) : q.rang === 3 ? (T.jugerMot(t.mot || '', MOT) === 'faux' ? ['mot'] : []) : q.rang === 5 ? exo.quotients(q, t).fautes || [] : [];
      },
      verifier: function (q, r) {
        if (!r) return 'vide';
        const t = r.texte || {}, geo = MEP.geo;
        if (q.rang === 1) {
          const d = (r.objets || []).filter(function (o) { return o.type === 'droite'; }), bc = { type: 'droite', a: q.P.B, b: q.P.C };
          if (!r.gestes) return 'vide';
          if (!d.length) return 'aucune';
          const par = d.filter(function (o) { return geo.paralleles(o, bc) && geo.distanceDroite(q.P.B, o.a, o.b) > 6; });
          return !par.length ? 'parallele' : par.some(function (o) { return geo.passePar(o, q.P.I); }) ? 'juste' : 'passe';
        }
        if (q.rang === 3) {
          if (!r.gestes) return 'vide';
          if (!t.mot) return 'phrase';
          const j = T.jugerMot(t.mot, MOT);
          return j === 'juste' ? 'juste' : j === 'presque' || T.jugerMot(t.mot, ['proportionnel']) !== 'faux' ? 'orthographe' : 'mot';
        }
        if (q.rang === 4) return !r.gestes ? 'vide' : Math.abs(Math.round(1000 * r.etat.k) - 10 * q.vise) <= 10 ? 'juste' : 'place';
        const l = Object.keys(exo.solution(q)), vides = l.filter(function (c) { return !t[c]; }).length;
        if (vides) return vides === l.length ? 'vide' : 'incomplet';
        if (q.rang === 2) return COTES.some(function (s) { return !MEP.lireNombre(t[s]).valeur; }) ? 'ecriture' : exo.fautes(q, r).length ? 'mesures' : 'juste';
        const noms = Object.keys(q.n).map(function (x) { return q.n[x]; });
        if (l.some(function (c) { return t[c].length !== 2 || t[c][0] === t[c][1] || noms.indexOf(t[c][0]) < 0 || noms.indexOf(t[c][1]) < 0; })) return 'lettres';
        const c = exo.quotients(q, t).code;
        return c === 'faux' ? 'rapports' : c === 'juste' || exo.messages[c] || exo.remarques[c] ? c : 'faux';
      },
      solution: function (q) {
        const s = {};
        if (q.rang === 2) COTES.forEach(function (c) { s[c] = MEP.saisi(MEP.decimal(Math.round(G.distance(q.P[c[0]], q.P[c[1]]) / 3), 1)); });
        if (q.rang === 3) s.mot = 'proportionnelles';
        if (q.rang === 5) PETIT.forEach(function (c, i) { s['n' + (i + 1)] = T.nom(q, c); s['d' + (i + 1)] = T.nom(q, GRAND[i]); });
        return s;
      },
      saisie: function (q) {
        if (q.rang === 1 || q.rang === 4) return [];
        const c = {};
        if (q.rang === 2) { COTES.forEach(function (s) { c[s] = { etiquette: 'Longueur ' + T.nom(q, s) }; }); return { type: 'champs', touches: '1234567890'.split('').concat(','), max: 4, champs: c }; }
        if (q.rang === 3) return { type: 'champs', touches: T.LETTRES, max: 18, champs: { mot: { etiquette: 'Mot manquant', classe: 'mot-libre' } } };
        ['n1', 'd1', 'n2', 'd2', 'n3', 'd3'].forEach(function (n) { c[n] = { etiquette: n[0] === 'n' ? 'Numérateur' : 'Dénominateur' }; });
        return { type: 'champs', touches: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), majuscules: true, max: 2, champs: c };
      },
      consigne: function (q, champ) {
        const n = function (r) { return T.nom(q, r); }, h = MEP.html, serre = function (l) { return h('span', { style: 'white-space:nowrap;display:inline-block;margin:0 10px 4px 0' }, l); };
        const situation = n('I') + ' est sur [' + n('AB') + '], ' + n('J') + ' est sur [' + n('AC') + '] et les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles.';
        if (q.rang === 1) return [T.p(n('ABC') + ' est un triangle et ' + n('I') + ' est un point de [' + n('AB') + ']. Trace la parallèle à (' + n('BC') + ') passant par le point ' + n('I') + '.')];
        if (q.rang === 2) {
          const ligne = function (l) { return h('p', {}, l.map(function (s) { return serre([n(s) + ' = ', T.unite(champ(s))]); })); };
          return [T.p(situation + ' Mesure les côtés des deux triangles avec la règle graduée, à 0,1 cm près.'), T.p('Côtés de ' + n('ABC') + ' :'), ligne(GRAND), T.p('Côtés de ' + n('AIJ') + ' :'), ligne(PETIT)];
        }
        const f = MEP.fraction, trois = [f(n('AI'), n('AB')), ' ; ', f(n('AJ'), n('AC')), ' ; ', f(n('IJ'), n('BC'))];
        if (q.rang === 3) return [T.p(situation + ' Les longueurs sont arrondies à 0,1 cm près et les quotients au centième.'), T.p(['Déplace le point ' + n('A') + ' et observe les quotients : '].concat(trois)),
          h('p', {}, ['On constate que les longueurs ' + n('AI') + ', ' + n('AJ') + ', ' + n('IJ') + ' et les longueurs ' + n('AB') + ', ' + n('AC') + ', ' + n('BC') + ' semblent ', serre([champ('mot'), '.'])])];
        if (q.rang === 4) return [T.p(situation), T.p(['Déplace la droite (' + n('IJ') + '), en tirant le point ' + n('I') + ', pour que les quotients '].concat(trois, ' soient environ égaux à ' + MEP.decimal(q.vise, 2).texte() + '.')), T.p('Les quotients affichés sont arrondis au centième.')];
        return [T.p('Dans le triangle ' + n('ABC') + ', ' + situation), T.p('Écris les égalités entre les trois quotients de longueurs.'), h('p', {}, MEP.rapports(3, champ, {}))];
      },
      etapes: function (q) {
        const n = function (r) { return T.nom(q, r); };
        if (q.rang === 1) return T.etapesParallele(q.P.I, q.P.B, q.P.C, '(' + n('BC') + ')', n('I'));
        if (q.rang === 2) { const x = q.P.A[0] < q.P.B[0] ? ['A', 'B'] : ['B', 'A']; return [{ texte: 'La règle graduée, posée le long de [' + n('AB') + '], donne ' + n('AB') + ' et ' + n('AI') + '. On fait de même pour les autres côtés.', instruments: { regle: G.regle(q.P[x[0]], q.P[x[1]]) } }]; }
        return [{ texte: q.rang === 4 ? 'Voici une figure qui convient.' : q.rang === 3 ? 'Quand ' + n('A') + ' se déplace, les trois quotients restent égaux.' : 'Le petit triangle ' + n('AIJ') + ' et le grand triangle ' + n('ABC') + ' ont le sommet ' + n('A') + ' en commun.' }];
      },
      explication: function (q) {
        const n = function (r) { return T.nom(q, r); };
        if (q.rang === 1) return 'La droite tracée a la même direction que (' + n('BC') + ') et passe par ' + n('I') + '.';
        if (q.rang === 2) return 'Un écart de 1 mm sur une mesure est accepté.';
        if (q.rang === 3) return 'Les trois quotients sont égaux : on passe des côtés du grand triangle à ceux du petit en multipliant par le même nombre.';
        if (q.rang === 4) return 'Les trois quotients changent ensemble et restent égaux entre eux.';
        return 'Propriété de Thalès : si, dans un triangle ' + n('ABC') + ', ' + n('I') + ' est un point de [' + n('AB') + '] et ' + n('J') + ' un point de [' + n('AC') + '] tels que (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles, alors ' + [0, 1, 2].map(function (i) { return n(PETIT[i]) + '/' + n(GRAND[i]); }).join(' = ') + '. On peut aussi écrire ' + [0, 1, 2].map(function (i) { return n(GRAND[i]) + '/' + n(PETIT[i]); }).join(' = ') + '.';
      },
      aide: function (zone) {
        G.liseAide(zone, 'Une conjecture est une propriété que l’on observe sur plusieurs figures, avant de la démontrer.', [
          'Pour tracer une parallèle avec la règle-équerre : pose un côté de l’équerre sur la droite donnée, tiens la règle, fais glisser l’équerre jusqu’au point, puis trace.',
          'Pour mesurer un segment, place le zéro de la règle sur une extrémité et lis la graduation à l’autre extrémité.',
          'Quand on passe d’une liste de longueurs à une autre en multipliant toujours par le même nombre, les deux listes ont un lien vu dans les tableaux : cherche le mot qui le décrit.',
          'Dans chaque quotient, compare un côté du petit triangle avec le côté du grand triangle qui est sur la même droite ou qui lui est parallèle. Garde le même ordre dans les trois quotients.',
          'Pour déplacer un point au plus juste, touche-le, puis utilise les flèches.']);
      }
    });
    const etapes = exo.etapes;
    exo.etapes = function (q) { return T.suite(etapes(q)); };
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G2figures', '6G2tracer', '4G2', '4G2construire'].reduce(function (avant, f) {
    return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); });
  }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/4G2.js, exercices/communs/4G2construire.js
