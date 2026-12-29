/*
 * 5N6commun.js — questions de statistiques : nombres, choix et diagrammes dans une même réponse (5N6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « 6N4fractions », « 6N5problemes » et « 5N5problemes ». L'exercice donne sa liste de problèmes (exo.liste) ; q.rang choisit le problème.
// Un problème :
//   tirer(alea, partie)   données simples
//   texte(q, champ)       liste de paragraphes ; {nom} devient le champ
//   reponses(q)           { nom: [valeur, étiquette, genre, dénominateur] }, comme dans 6N5problemes : genre rien, 'prix', 'annee' (écrite sans espace) ou 'fraction'
//   choix(q)              facultatif : { nom: { choix: [[code, libellé], …], bonne: code ou liste de codes, etiquette } } ; une liste : cases à cocher
//   secteurs(q)           facultatif : { parts: [[nom, libellé], …], valeurs: [degrés], demi } ; diagramme à régler, au degré près
//   colonnes              facultatif : nombre de colonnes des boutons
//   dire(q)               correction ; pieges(q) -> [[réponse complète, code], …] ; figure(q, zone, champ)
// Une seule réponse nommée « reponse » : la réponse de l'exercice est un texte, sinon un objet.
// Codes : vide, incomplet, choixVide, ecriture, zeros ; pièges ; faux (un seul nombre) ou e1, e2… (nombre d'erreurs) ; choixFaux ; diagramme.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const copie = function (o, c) { return Object.assign({}, o, c); };
  const cles = function (o) { return Object.keys(o); };
  const memes = function (a, b) { return Array.isArray(b) ? a.length === b.length && b.every(function (x) { return a.indexOf(x) >= 0; }) : a === b; };

  const S = MEP.stats = {
    T: function (n) { return MEP.nb(n).texte(); },
    somme: function (l) { return l.reduce(function (s, v) { return s + v; }, 0); },
    // « C'est 3 + 7. », ou rien s'il n'y a qu'un effectif.
    detail: function (l) { return l.length > 1 ? ' C’est ' + l.join(' + ') + '.' : ''; },
    // Arrondi exact de a ÷ b (entiers positifs), r chiffres après la virgule.
    arrondi: function (a, b, r) { const n = a * Math.pow(10, r); return MEP.decimal(Math.floor((2 * n + b) / (2 * b)), r); },
    // « = 0,25 » si a ÷ b s'écrit avec r chiffres après la virgule, sinon « ≈ 0,333 ».
    signe: function (a, b, r) { return (a * Math.pow(10, r) % b ? ' ≈ ' : ' = ') + S.T(S.arrondi(a, b, r)); },
    // Faux si a ÷ b tombe juste au milieu de deux valeurs arrondies : cas écarté des tirages.
    net: function (a, b, r) { return 2 * a * Math.pow(10, r) % (2 * b) !== b; },
    // Liste a, a + pas, … jusqu'à b.
    suite: function (a, b, pas) { const l = []; for (let v = a; v <= b; v += pas || 1) l.push(v); return l; },

    de: function (exo, q) { return exo.liste[q.rang]; },
    morceaux: function (exo, q) { const pb = S.de(exo, q); return { pb: pb, rep: pb.reponses ? pb.reponses(q) : {}, choix: pb.choix ? pb.choix(q) : {}, sec: pb.secteurs ? pb.secteurs(q) : null }; },
    champsDe: function (rep) { return cles(rep).reduce(function (l, n) { return l.concat(rep[n][2] === 'fraction' ? [n + 'n', n + 'd'] : n); }, []); },
    seul: function (m) { const n = cles(m.rep).concat(cles(m.choix)); return n.length === 1 && n[0] === 'reponse' && !m.sec && m.rep.reponse && m.rep.reponse[2] !== 'fraction' || n.length === 1 && n[0] === 'reponse' && !!m.choix.reponse; },
    rendre: function (m, o) { return S.seul(m) ? o.reponse : o; },
    objet: function (m, r) { return S.seul(m) ? { reponse: r } : r; },

    tirer: function (exo, numero, alea, partie) { return MEP.problemes6N5.tirer(exo, numero - 1, alea, partie); },
    consigne: function (exo, q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    explication: function (exo, q) { return MEP.problemes6N5.explication(exo, q); },
    figure: function (exo, q, zone, champ) { return MEP.problemes6N5.figure(exo, q, zone, champ); },
    saisie: function (exo, q) {
      const m = S.morceaux(exo, q), l = [], champs = {}, un = {}, plusieurs = {};
      cles(m.rep).forEach(function (n) {
        const e = m.rep[n][1] || 'Ta réponse';
        if (m.rep[n][2] === 'fraction') { champs[n + 'n'] = { max: 6, etiquette: e + ', numérateur' }; champs[n + 'd'] = { max: 6, etiquette: e + ', dénominateur' }; } else champs[n] = { max: 9, etiquette: e };
      });
      if (cles(champs).length) l.push({ type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs });
      cles(m.choix).forEach(function (n) { const c = m.choix[n]; (Array.isArray(c.bonne) ? plusieurs : un)[n] = { choix: c.choix, etiquette: c.etiquette || 'Ta réponse' }; });
      if (cles(un).length) l.push({ type: 'choix', groupes: un, colonnes: m.pb.colonnes });
      if (cles(plusieurs).length) l.push({ type: 'cases', groupes: plusieurs, colonnes: 3 });
      if (m.sec) l.push({ type: 'secteurs', diagramme: { parts: m.sec.parts, total: m.sec.demi ? 180 : 360, demi: m.sec.demi, unite: '°' }, pas: 1 });
      return l.length === 1 ? l[0] : l;
    },
    solution: function (exo, q) {
      const m = S.morceaux(exo, q), s = {};
      cles(m.rep).forEach(function (n) {
        const v = m.rep[n];
        if (v[2] === 'fraction') { s[n + 'n'] = MEP.saisi(v[0]); s[n + 'd'] = MEP.saisi(v[3]); } else s[n] = v[2] === 'annee' ? String(v[0]) : v[2] === 'prix' ? MEP.fractions.saisirPrix(v[0]) : MEP.saisi(v[0]);
      });
      cles(m.choix).forEach(function (n) { s[n] = m.choix[n].bonne; });
      if (m.sec) m.sec.parts.forEach(function (p, i) { s[p[0]] = String(m.sec.valeurs[i]); });
      return S.rendre(m, s);
    },
    // Avis complet : code, noms des champs faux.
    examiner: function (exo, q, reponse) {
      const m = S.morceaux(exo, q), brut = S.objet(m, reponse), r = MEP.grandeurs.lisser(S.champsDe(m.rep).reduce(function (o, n) { o[n] = brut[n]; return o; }, {}));
      const nb = cles(m.rep).length, avis = nb ? MEP.problemes6N5.comparer(m.rep, r) : { code: 'juste', fautes: [] };
      const vides = cles(m.choix).filter(function (n) { return !brut[n].length; }), regle = !m.sec || m.sec.parts.some(function (p) { return brut[p[0]]; });
      if ((!nb || avis.code === 'vide') && vides.length === cles(m.choix).length && !(m.sec && regle)) return { code: 'vide', fautes: [] };
      if (avis.code === 'vide' || avis.code === 'incomplet') return { code: 'incomplet', fautes: [] };
      if (/^(ecriture|zeros?)$/.test(avis.code)) return { code: avis.code, fautes: [] };
      if (vides.length) return { code: 'choixVide', fautes: [] };
      if (!regle) return { code: 'regler', fautes: [] };
      const noms = avis.fautes.reduce(function (l, n) { return l.concat(m.rep[n][2] === 'fraction' ? [n + 'n', n + 'd'] : n); }, []);
      if (avis.fautes.length) {
        const pareil = function (x) { // mêmes nombres, écrits autrement ou non
          const s = MEP.grandeurs.lisser(S.objet(m, x));
          return cles(r).every(function (n) { return MEP.nb(r[n]).egale(s[n]); });
        };
        const piege = m.pb.pieges ? m.pb.pieges(q).filter(function (x) { return pareil(x[0]); })[0] : null;
        return { code: piege ? piege[1] : S.seul(m) ? 'faux' : 'e' + avis.fautes.length, fautes: noms };
      }
      const mal = cles(m.choix).filter(function (n) { return !memes(brut[n], m.choix[n].bonne); });
      if (mal.length) return { code: nb ? 'choixFaux' : 'faux', fautes: mal };
      const parts = m.sec ? m.sec.parts.filter(function (p, i) { return brut[p[0]] !== String(m.sec.valeurs[i]); }).map(function (p) { return p[0]; }) : [];
      return parts.length ? { code: nb ? 'diagramme' : 'faux', fautes: parts } : { code: 'juste', fautes: [] };
    },
    verifier: function (exo, q, r) { return S.examiner(exo, q, r).code; },
    fautes: function (exo, q, r) { return S.examiner(exo, q, r).fautes; },
    // Cas de test : une réponse par code.
    exemples: function (exo, q) {
      const m = S.morceaux(exo, q), juste = S.objet(m, S.solution(exo, q)), l = [], pieges = m.pb.pieges ? m.pb.pieges(q) : [], tout = {}, noms = cles(m.rep);
      const avec = function (o) { return S.rendre(m, copie(juste, o)); };
      noms.forEach(function (n, i) {
        const c = m.rep[n][2] === 'fraction' ? n + 'n' : n;
        for (let k = 1; ; k++) {
          tout[c] = MEP.saisi(MEP.nb(juste[c]).plus(k));
          if (!pieges.some(function (x) { return S.verifier(exo, q, avec(tout)) === x[1]; })) break;
        }
        l.push([avec(tout), S.seul(m) ? 'faux' : 'e' + (i + 1)]);
        if (m.rep[n][2] === 'fraction') {
          const o = {}, f = {}; f[n + 'n'] = MEP.saisi(MEP.nb(m.rep[n][0]).fois(2)); f[n + 'd'] = MEP.saisi(MEP.nb(m.rep[n][3]).fois(2)); o[n + 'd'] = '0';
          l.push([avec(f), 'juste'], [avec(o), 'zero']);
        }
      });
      if (noms.length) {
        const c = S.champsDe(m.rep)[0], t = juste[c], o = function (v) { const x = {}; x[c] = v; return avec(x); };
        l.push([o('1 23'), 'ecriture'], [o((/^\d{3}( |,|$)/.test(t) ? '0 ' : '0') + t), 'zeros']);
        if (/^\d+( \d{3})+$/.test(t)) l.push([o(t.replace(/ /g, '')), 'juste']);
        if (cles(juste).length > 1) l.push([o(''), 'incomplet']);
      }
      cles(m.choix).forEach(function (n) {
        const c = m.choix[n], x = {}, y = {}, multiple = Array.isArray(c.bonne);
        y[n] = multiple ? [] : '';
        if (cles(juste).length > 1) l.push([avec(y), 'choixVide']);
        if (multiple) { x[n] = c.bonne.slice(1); if (x[n].length) l.push([avec(x), noms.length ? 'choixFaux' : 'faux']); }
        c.choix.forEach(function (v) {
          const z = {}; z[n] = multiple ? c.bonne.concat(v[0]) : v[0];
          if ((multiple ? c.bonne : [c.bonne]).indexOf(v[0]) < 0) l.push([avec(z), noms.length ? 'choixFaux' : 'faux']);
        });
      });
      return l.concat(pieges);
    },
    regles: function (zone) { MEP.fractions.regles(zone); },

    // Arrondis d'une autre façon que demandé, pour un message précis : [[texte, code], …] ; r : 0 ou 1 chiffre après la virgule.
    approches: function (a, b, r) {
      const n = a * Math.pow(10, r), vus = [S.arrondi(a, b, r)];
      return [[MEP.decimal(Math.floor(n / b), r), 'defaut'], [MEP.decimal(Math.ceil(n / b), r), 'exces'], r ? [S.arrondi(a, b, 0), 'unite'] : [S.arrondi(a, b, 1), 'dixieme']].filter(function (x) {
        const neuf = !vus.some(function (v) { return v.egale(x[0]); });
        vus.push(x[0]);
        return neuf;
      }).map(function (x) { return [MEP.saisi(x[0]), x[1]]; });
    },
    // Liste de valeurs à barrer pour les compter : une aide, jamais notée. Rend le nœud à placer dans la figure.
    liste: function (valeurs, titre) {
      const grille = MEP.html('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(48px,1fr));grid-gap:4px', role: 'group', 'aria-label': titre || 'Liste à barrer' }, valeurs.map(function (v) {
        const b = MEP.html('button', { type: 'button', 'class': 'touche', style: 'min-height:44px;padding:4px', 'aria-pressed': 'false', clic: function () {
          const barre = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', String(barre));
          b.style.textDecoration = barre ? 'line-through' : '';
          b.style.opacity = barre ? '.55' : '';
        } }, String(v));
        return b;
      }));
      return MEP.html('div', {}, [MEP.html('p', {}, titre || 'Touche une valeur pour la barrer quand tu l’as comptée.'), grille]);
    },
    // Fréquence d'une catégorie. o : { tirer(alea) -> { v: effectif, t: effectif total, l: liste facultative }, phrase(q), genre, rang, note, approche: reconnaît les mauvais arrondis }
    frequence: function (o) {
      const cent = o.genre === 'pourcent' ? 100 : 1, r = o.rang === undefined ? 3 : o.rang;
      const pb = {
        tirer: o.tirer,
        texte: function (q, champ) { return [].concat(o.phrase(q), o.note || [], o.genre === 'fraction' ? [['Fréquence : ', MEP.fraction(champ('fn'), champ('fd'))]] : 'Fréquence : {reponse}' + (cent === 100 ? ' %' : '')); },
        reponses: function (q) { return o.genre === 'fraction' ? { f: [q.v, 'Fréquence', 'fraction', q.t] } : { reponse: [S.arrondi(q.v * cent, q.t, r), 'Fréquence']}; },
        pieges: function (q) { return o.approche ? S.approches(q.v * cent, q.t, r) : []; },
        dire: function (q) {
          const l = [(q.l ? 'On compte ' + q.v + ' valeurs qui conviennent, sur ' + q.t + ' : ' : 'L’effectif est ' + S.T(q.v) + ' et l’effectif total est ' + S.T(q.t) + '. ') + 'la fréquence est l’effectif divisé par l’effectif total.'];
          l[0] = l[0].replace('. la', '. La');
          return l.concat(o.genre === 'fraction' ? [['Fréquence : ', MEP.fractions.fr(q.v, q.t), '. Une fraction égale convient aussi.']] : 'Fréquence : ' + S.T(q.v) + (cent === 100 ? ' × 100' : '') + ' ÷ ' + S.T(q.t) + S.signe(q.v * cent, q.t, r) + (cent === 100 ? ', donc ' + S.T(S.arrondi(q.v * cent, q.t, r)) + ' %.' : '.'));
        }
      };
      if (o.liste) pb.figure = function (q, zone) { zone.append(S.liste(q.l)); return null; };
      return pb;
    },

    /* ---------- Listes de valeurs dont on cherche la fréquence d'une catégorie ---------- */

    // Remplit une liste mélangée : effectifs[i] valeurs tirées par tirages[i]().
    remplir: function (alea, effectifs, tirages) {
      const l = [];
      effectifs.forEach(function (n, i) { for (let k = 0; k < n; k++) l.push(tirages[i]()); });
      return alea.melange(l);
    },
    listes: function (genre) { // cinq problèmes, communs à 5N6s1ex3 et 5N6s1ex5 ; genre : 'fraction' ou 'pourcent'
      const cent = genre === 'pourcent', en = cent ? ', en pourcentage,' : '', deux = function (alea, t, v, dedans, dehors) { return { v: v, t: t, l: S.remplir(alea, [v, t - v], [dedans, dehors]) }; };
      const EFFECTIFS = { 24: [3, 6, 12], 25: [5, 10], 28: [7, 14], 30: [3, 6, 9, 12] }, tirage = function (alea, table) { const t = alea.un(Object.keys(table).map(Number)); return [t, alea.un(table[t])]; };
      const sauf = function (alea, a, b, x) { return function () { return MEP.fractions.jusqua(function () { return alea.entier(a, b); }, function (n) { return n !== x; }); }; };
      const STATUTS = ['I', 'DP', 'E'], QUI = ['internes', 'demi-pensionnaires', 'externes'];
      const AGES = [['moins de 20 ans', 18, 19], ['de 20 à 29 ans', 20, 29], ['de 30 à 39 ans', 30, 39], ['de 40 à 49 ans', 40, 49], ['50 ans ou plus', 50, 62]];
      const CINEMA = ['une fois par mois ou moins', '2 ou 3 fois par mois', '4 fois par mois ou plus'], PRISES = ['au moins une prise', 'deux prises ou plus', 'plus de deux prises', 'moins de deux prises'];
      const decimal = { genre: cent ? 'pourcent' : 'decimal', rang: cent ? 1 : 3, liste: true }, exact = { genre: cent ? 'pourcent' : 'fraction', liste: true };
      return [
        S.frequence(copie(cent ? decimal : exact, {
          tirer: function (alea) {
            const x = cent ? tirage(alea, EFFECTIFS) : null, t = x ? x[0] : alea.entier(20, 30), v = x ? x[1] : Math.round(t * alea.entier(4, 16) / 20), c = alea.entier(0, 2);
            return copie(deux(alea, t, v, function () { return STATUTS[c]; }, function () { return STATUTS[(c + alea.entier(1, 2)) % 3]; }), { c: c });
          },
          phrase: function (q) { return ['Voici la liste des statuts des ' + q.t + ' élèves d’une classe. I : interne ; DP : demi-pensionnaire ; E : externe.', 'Donne la fréquence' + en + ' correspondant aux élèves ' + QUI[q.c] + '.']; } })),
        S.frequence(copie(decimal, {
          tirer: function (alea) { const x = tirage(alea, EFFECTIFS), c = alea.entier(5, 8); return copie(deux(alea, x[0], x[1], function () { return c; }, sauf(alea, 0, 8, c)), { c: c }); },
          phrase: function (q) { return ['La liste donne le nombre de journées d’absence des ' + q.t + ' élèves d’une classe au cours du mois de décembre.', 'Calcule la fréquence' + en + ' correspondant aux élèves qui ont été absents ' + q.c + ' jours.']; } })),
        S.frequence(copie(exact, { rang: 1, approche: cent, note: cent ? 'Arrondis, si nécessaire, à 0,1 près.' : undefined,
          tirer: function (alea) {
            return MEP.fractions.jusqua(function () {
              const n = [alea.entier(1, 5), alea.entier(8, 12), alea.entier(3, 7), alea.entier(3, 7)], t = alea.entier(15, 30), c = alea.entier(0, 4);
              n.push(t - S.somme(n));
              return { c: c, v: n[c], t: t, l: n[4] > 0 ? S.remplir(alea, n, AGES.map(function (a) { return function () { return alea.entier(a[1], a[2]); }; })) : null };
            }, function (q) { return q.l && !(q.t === 24 && q.v === 9) && (!cent || S.net(100 * q.v, q.t, 1)); } /* 9 sur 24 : l'exemple de l'aide */);
          },
          phrase: function (q) { return ['Le directeur d’une entreprise a noté les âges de ses ' + q.t + ' employés.', 'Calcule la fréquence' + en + ' correspondant aux employés qui ont ' + AGES[q.c][0] + '.']; } })),
        S.frequence(copie(decimal, {
          tirer: function (alea) {
            const x = tirage(alea, { 24: [3, 6, 12, 15, 18], 25: [5, 10, 15], 28: [7, 14, 21], 30: [3, 6, 9, 12, 15, 18, 21] }), t = x[0], v = x[1], c = v < .35 * t ? 0 : v > .7 * t ? 1 : 2;
            const hors = function () { const n = alea.entier(0, 3); return n < 2 * c ? n : n + 2; };
            return copie(deux(alea, t, v, function () { return 2 * c + alea.entier(0, 1); }, hors), { c: c });
          },
          phrase: function (q) { return ['On a demandé aux ' + q.t + ' élèves d’une classe combien de fois par mois ils vont au cinéma. Voici leurs réponses.', 'Calcule la fréquence' + en + ' correspondant aux élèves qui vont au cinéma ' + CINEMA[q.c] + '.']; } })),
        S.frequence(copie(exact, { rang: 0, approche: cent, note: cent ? 'Arrondis, si nécessaire, à l’unité.' : undefined,
          tirer: function (alea) {
            return MEP.fractions.jusqua(function () {
              const n = cent ? [alea.entier(0, 2), alea.entier(15, 28), alea.entier(10, 15)] : [alea.entier(0, 2), alea.entier(10, 22), alea.entier(5, 10)], t = cent ? alea.entier(31, 39) : alea.entier(20, 30), c = alea.entier(0, 3);
              n.push(t - S.somme(n));
              return { c: c, v: [n[1] + n[2] + n[3], n[2] + n[3], n[3], n[0] + n[1]][c], t: t, l: n[3] > 0 ? S.remplir(alea, n, [0, 1, 2, 3].map(function (k) { return function () { return k; }; })) : null };
            }, function (q) { return q.l && (!cent || S.net(100 * q.v, q.t, 0)); });
          },
          phrase: function (q) { return ['Voici les résultats d’une enquête sur le nombre de prises téléphoniques dans les ' + q.t + ' logements d’un quartier.', 'Calcule la fréquence' + en + ' correspondant aux logements qui possèdent ' + PRISES[q.c] + '.']; } }))
      ];
    },

    /* ---------- Tableau d'effectifs et de fréquences ---------- */

    // o : { phrase, note, legende, noms, tirer(alea) -> effectifs, genre: 'decimal', 'pourcent' ou 'fraction', rang, donne: total et fréquence totale imprimés,
    //       effectif: titre de la ligne, frequence: titre de la ligne, autre: rang d'arrondi reconnu comme erreur, code: son code }
    frequences: function (o) {
      const cent = o.genre === 'pourcent' ? 100 : 1, r = o.rang || 0, arrondi = function (v, t) { return S.arrondi(v * cent, t, r); };
      return {
        tirer: function (alea) { return { n: o.tirer(alea) }; },
        texte: function (q, champ) {
          const t = S.somme(q.n), total = o.donne ? [S.T(t), String(cent)] : [champ('t'), champ('f')];
          const cases = o.noms.map(function (x, i) { return o.genre === 'fraction' ? MEP.fraction(champ('r' + i + 'n'), champ('r' + i + 'd')) : champ('r' + i); });
          return [].concat(o.phrase, MEP.tableauDonnees([[o.legende].concat(o.noms, 'Total'), [o.effectif || 'Effectif'].concat(q.n.map(S.T), total[0]), [o.frequence || 'Fréquence'].concat(cases, total[1])], { debout: true }), o.note || []);
        },
        reponses: function (q) {
          const t = S.somme(q.n), rep = o.donne ? {} : { t: [t, 'Effectif total'] };
          q.n.forEach(function (v, i) { rep['r' + i] = o.genre === 'fraction' ? [v, o.noms[i] + ', fréquence', 'fraction', t] : [arrondi(v, t), o.noms[i] + ', fréquence']; });
          if (!o.donne) rep.f = [cent, 'Total des fréquences'];
          return rep;
        },
        pieges: function (q) {
          if (o.autre === undefined) return [];
          const t = S.somme(q.n), s = { t: MEP.saisi(t), f: '100' };
          let change = false;
          q.n.forEach(function (v, i) { const a = S.arrondi(v * cent, t, o.autre); s['r' + i] = MEP.saisi(a); if (!a.egale(arrondi(v, t))) change = true; });
          return change ? [[s, o.code]] : [];
        },
        dire: function (q) {
          const t = S.somme(q.n), l = o.donne ? [] : ['Effectif total : ' + q.n.map(S.T).join(' + ') + ' = ' + S.T(t) + '.'];
          let ajout = MEP.nb(0);
          q.n.forEach(function (v, i) {
            const nom = (/^\d/.test(o.noms[i]) ? 'Classe ' : '') + o.noms[i] + ' : ';
            ajout = ajout.plus(arrondi(v, t));
            l.push(o.genre === 'fraction' ? [nom, MEP.fractions.fr(v, t), '.'] : nom + S.T(v) + (cent === 100 ? ' × 100' : '') + ' ÷ ' + S.T(t) + S.signe(v * cent, t, r) + '.');
          });
          const fin = 'Le total des fréquences est ' + (cent === 100 ? '100 %.' : '1.');
          return l.concat(o.genre === 'fraction' || ajout.egale(cent) ? fin : fin + ' Ici, la somme des fréquences arrondies est un peu différente, à cause des arrondis.');
        }
      };
    },

    /* ---------- Diagrammes circulaires et semi-circulaires ---------- */

    // Effectifs d'un total de n parts égales de k, pour des angles entiers. angle : 360 ou 180 ; de, a : bornes du total ;
    // un, deux : bornes des premiers pourcentages ; sans « deux », trois parts ; avec « deux », quatre parts. haut : règle la part suivante.
    repartir: function (alea, angle, de, a, un, haut, deux) {
      const L = angle === 360 ? [5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72] : [5, 6, 9, 10, 12, 15, 18, 20, 30, 36, 45, 60];
      return MEP.fractions.jusqua(function () {
        const n = alea.un(L), k = Math.round(alea.entier(de, a) / n), p = [alea.entier(un[0], un[1])];
        if (deux) p.push(alea.entier(deux[0], deux[1]));
        p.push(alea.entier(10, haut + 10 - S.somme(p)));
        const parts = p.map(function (x) { return Math.round(x * n / 100); });
        return parts.concat(n - S.somme(parts)).map(function (x) { return x * k; });
      }, function (l) { return S.distincts(l) && S.somme(l) !== 360; });
    },
    cent: function (alea) { // quatre pourcentages multiples de 5
      return MEP.fractions.jusqua(function () { const a = 5 * alea.entier(5, 7), b = 5 * alea.entier(4, 6), c = 5 * alea.entier(2, Math.round((85 - a - b) / 5) + 2); return [a, b, c, 100 - a - b - c]; }, S.distincts);
    },
    distincts: function (l) { return l.every(function (v, i) { return v > 0 && l.indexOf(v) === i; }); },
    // o : { angle, phrase, ligne, legende, noms, tirer(alea), tableau: 'donne' (total et angle total imprimés), 'complet' (à compléter) ou 'lu' (rien à écrire),
    //       regler: l'élève construit le diagramme }
    angles: function (o) {
      const mesure = function (q, v) { return o.angle * v / S.somme(q.n); }, demi = o.angle === 180, dessin = 'diagramme ' + (demi ? 'semi-' : '') + 'circulaire'; // toujours un entier
      const pb = {
        noms: o.noms,
        tirer: function (alea) { return { n: o.tirer(alea) }; },
        texte: function (q, champ) {
          const t = S.T(S.somme(q.n)), lignes = [[o.legende || ''].concat(o.regler ? o.noms.map(function (x, i) { return x + ' (part ' + 'ABCD'[i] + ')'; }) : o.noms, 'Total'), [o.ligne].concat(q.n.map(S.T), o.tableau === 'complet' ? champ('t') : t)];
          if (o.tableau !== 'lu') lignes.push(['Angle (°)'].concat(o.noms.map(function (x, i) { return champ('r' + i); }), o.tableau === 'complet' ? champ('c') : String(o.angle)));
          return [o.phrase, MEP.tableauDonnees(lignes, { debout: true }), [o.regler ? (o.tableau === 'lu' ? 'Construis' : 'Complète le tableau, puis construis') + ' un ' : 'Complète le tableau pour réaliser un ', MEP.html('strong', {}, dessin), '.']];
        },
        reponses: function (q) {
          if (o.tableau === 'lu') return {};
          const r = o.tableau === 'complet' ? { t: [S.somme(q.n), 'Total'], c: [o.angle, 'Angle total'] } : {};
          q.n.forEach(function (v, i) { r['r' + i] = [mesure(q, v), o.noms[i] + ', angle']; });
          return r;
        },
        dire: function (q) {
          const t = S.T(S.somme(q.n));
          return (o.tableau === 'complet' ? ['Total : ' + q.n.map(S.T).join(' + ') + ' = ' + t + '.'] : []).concat((demi ? 'Le demi-disque correspond à un angle de 180°' : 'Le disque entier correspond à un angle de 360°') + ', pour un total de ' + t + '. Les angles sont proportionnels aux nombres du tableau :',
            q.n.map(function (v, i) { return o.noms[i] + ' : ' + S.T(v) + ' × ' + o.angle + ' ÷ ' + t + ' = ' + mesure(q, v) + ', donc ' + mesure(q, v) + '°.'; }));
        },
        figure: function (q, zone, champ) {
          if (o.regler) { zone.append(champ('graphique')); return null; }
          zone.hidden = true;
          return { corriger: function () { zone.hidden = false; MEP.dessinerSecteurs(zone, { parts: q.n.map(function (v, i) { return ['s' + i, o.noms[i], mesure(q, v)]; }), total: o.angle, demi: demi, unite: '°', valeurs: true }); } };
        }
      };
      if (o.regler) pb.secteurs = function (q) { return { parts: o.noms.map(function (n, i) { return ['s' + i, 'Part ' + 'ABCD'[i]]; }), valeurs: q.n.map(function (v) { return mesure(q, v); }), demi: demi }; };
      return pb;
    },

    /* ---------- Effectifs cumulés ---------- */

    // Cinq problèmes ; croissants : vrai ou faux. Les trois derniers demandent de compléter les effectifs cumulés.
    cumules: function (croissants) {
      const adjectif = croissants ? 'croissants' : 'décroissants', L = 'Effectifs cumulés ' + adjectif;
      const cumuler = function (n) { return n.map(function (v, i) { return S.somme(croissants ? n.slice(0, i + 1) : n.slice(i)); }); };
      // total, p : bornes ; bornes : limites des classes ; lettre, legende ; demande(limite) ; note : classes ouvertes à gauche (0 < N ≤ 5)
      const pb = function (o) {
        const k = o.bornes.length - 1, dedans = function (i) { const a = o.bornes[i], b = o.bornes[i + 1]; return o.note && i ? a + ' < ' + o.lettre + ' ≤ ' + b : a + ' ≤ ' + o.lettre + (o.note ? ' ≤ ' : ' < ') + b; };
        const cumul = function (i) { return croissants ? o.lettre + (o.note ? ' ≤ ' : ' < ') + o.bornes[i + 1] : o.lettre + (o.note && i ? ' > ' : ' ≥ ') + o.bornes[i]; };
        const rang = [], limite = function (q) { return o.bornes[croissants ? q.c + 1 : q.c]; };
        for (let i = 0; i < k; i++) rang.push(i);
        const nom = o.remplir ? 'rep' : 'reponse';
        return {
          tirer: function (alea) {
            const n = MEP.fractions.jusqua(function () { const p = o.p.map(function (b) { return alea.entier(b[0], b[1]); }), t = alea.entier(o.total[0], o.total[1]) * (o.fois || 1); return p.concat(100 - S.somme(p)).map(function (x) { return Math.round(t * x / 100); }); }, function (l) { return l.every(function (v) { return v > 0; }); });
            return { n: n, c: alea.entier(1, 3) };
          },
          texte: function (q, champ) {
            const c = cumuler(q.n), cases = rang.map(function (i) { return o.remplir ? champ('c' + i) : String(c[i]); });
            const debut = o.phrase(S.somme(q.n));
            return (o.unique ? [debut + ' Complète le tableau, puis réponds à la question.', MEP.tableauDonnees([[o.legende].concat(rang.map(dedans)), ['Effectifs'].concat(q.n), [L].concat(cases)], { debout: true })]
              : [debut + (o.remplir ? ' Complète le deuxième tableau, puis réponds à la question.' : ' Dans le deuxième tableau, on a cumulé les effectifs du premier.'), MEP.tableauDonnees([[o.legende].concat(rang.map(cumul)), [L].concat(cases)], { debout: true })])
              .concat(o.demande(limite(q)), 'Réponse : {' + nom + '}' + o.unite);
          },
          reponses: function (q) {
            const c = cumuler(q.n), r = {};
            if (o.remplir) rang.forEach(function (i) { r['c' + i] = [c[i], (o.unique ? dedans(i) : cumul(i)) + ', effectif cumulé']; });
            r[nom] = [c[q.c], 'Réponse à la question'];
            return r;
          },
          dire: function (q) {
            const c = cumuler(q.n), l = [];
            if (o.remplir) {
              l.push(croissants ? 'On part de la première classe et on ajoute les effectifs un par un :' : 'On part de la dernière classe et on ajoute les effectifs en remontant :');
              const suite = croissants ? rang : rang.slice().reverse();
              l.push(suite.map(function (i, j) { return j ? c[suite[j - 1]] + ' + ' + q.n[i] + ' = ' + c[i] : String(c[i]); }).join(' ; ') + '.');
            }
            return l.concat('On lit l’effectif cumulé de la ligne « ' + (o.unique ? dedans(q.c) : cumul(q.c)) + ' » : ' + c[q.c] + '.' + S.detail(croissants ? q.n.slice(0, q.c + 1) : q.n.slice(q.c)));
          },
          figure: o.unique ? undefined : function (q, zone) { zone.append(MEP.tableauDonnees([[o.legende].concat(rang.map(dedans)), ['Effectifs'].concat(q.n)], { debout: true })); return null; }
        };
      };
      const ou = croissants ? function (avant, n, unite) { return avant + 'moins de ' + n + unite + ' ?'; } : function (avant, n, unite) { return avant + n + unite + ' ou plus ?'; };
      return [
        pb({ note: true, bornes: [0, 5, 10, 15, 20], lettre: 'N', legende: 'Notes N', total: [20, 28], p: [[5, 15], [15, 35], [25, 45]], unite: ' élèves',
          phrase: function (t) { return 'Le premier tableau donne la répartition des ' + t + ' élèves d’une classe selon leur note à un devoir.'; },
          demande: function (n) { return 'Combien d’élèves ont eu une note ' + (croissants ? 'inférieure ou égale' : 'strictement supérieure') + ' à ' + n + ' ?'; } }),
        pb({ bornes: [20, 30, 40, 50, 60, 70], lettre: 'A', legende: 'Âges A (ans)', total: [5, 15], fois: 10, p: [[25, 45], [20, 30], [5, 15], [1, 5]], unite: ' employés',
          phrase: function (t) { return 'Le premier tableau donne la répartition des ' + t + ' employés d’une entreprise selon leur âge.'; }, demande: function (n) { return ou('Combien d’employés ont ', n, ' ans'); } }),
        pb({ remplir: true, bornes: [0, 2, 3, 4, 5], lettre: 'H', legende: 'Heures H', total: [22, 30], p: [[15, 35], [20, 35], [10, 20]], unite: ' élèves',
          phrase: function (t) { return 'Le premier tableau donne la répartition des ' + t + ' élèves d’une classe selon leur nombre d’heures d’activités sportives par semaine.'; }, demande: function (n) { return ou('Combien d’élèves ont, par semaine, une activité sportive de ', n, ' heures'); } }),
        pb({ remplir: true, bornes: [50, 60, 70, 80, 90, 100], lettre: 'M', legende: 'Masses M (kg)', total: [50, 100], p: [[10, 25], [15, 35], [10, 20], [5, 15]], unite: ' salariés',
          phrase: function (t) { return 'Le premier tableau donne la répartition des ' + t + ' salariés d’une entreprise selon leur masse.'; }, demande: function (n) { return ou('Combien de salariés ont une masse de ', n, ' kg'); } }),
        pb({ remplir: true, unique: true, bornes: [0, 5, 10, 15, 20, 25], lettre: 'D', legende: 'Distances D (km)', total: [50, 100], p: [[10, 25], [15, 35], [10, 20], [5, 15]], unite: ' élèves',
          phrase: function (t) { return 'Ce tableau donne la répartition des ' + t + ' élèves de cinquième d’un collège selon la distance entre leur domicile et le collège.'; }, demande: function (n) { return ou('Combien d’élèves habitent à ', n, ' km') .replace(' ou plus ?', ' ou plus du collège ?').replace(/(moins de \d+ km) \?/, '$1 du collège ?'); } })
      ];
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
