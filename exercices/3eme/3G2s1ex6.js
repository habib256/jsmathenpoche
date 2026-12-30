/*
 * 3G2s1ex6.js — « Pythagore »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const RAD = Math.PI / 180;
  const TRIPLETS = [[5, 4, 3], [10, 8, 6], [17, 15, 8], [20, 16, 12], [13, 12, 5], [26, 24, 10], [29, 21, 20], [34, 30, 16], [40, 32, 24], [37, 35, 12]];
  const dixiemes = function (n) { return MEP.saisi(MEP.decimal(n, 1)); };
  const carre = function (n) { return MEP.decimal(n * n, 2); };
  // Calcul de la longueur manquante, à partir des longueurs en dixièmes.
  const racineDe = function (c) { return '√(' + MEP.saisi(MEP.decimal(c[0] === null ? c[1] * c[1] + c[2] * c[2] : c[0] * c[0] - (c[1] || c[2]) * (c[1] || c[2]), 2)) + ')'; };

  const exo = {
    id: '3G2s1ex6',
    titre: 'Pythagore',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s1trigo'],
    styles: ['exercices/3eme/3Gcalculs'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function (q) { return { lettres: q.t.split('').sort(), avec: ['≈'] }; },
    remarques: { vide: 'Il faut compléter le calcul !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Une réponse est mal écrite !', unite: 'Il faut un chiffre des dixièmes !', dixieme: 'Il faut arrondir au dixième !' },
    messages: {
      faux: function (q, r) { return MEP.direFautes(exo.juger(q, r).nombre); },
      tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !'
    },
    // Première question : hypoténuse, valeur exacte. Puis, dans un ordre tiré au sort : côté exact, hypoténuse arrondie, côté arrondi.
    preparer: function (alea) { return { types: [1].concat(alea.melange([2, 3, 4])) }; },
    // q.t : les trois lettres, l'angle droit en dernier ; q.c : longueurs AB, AC et CB en dixièmes de centimètre (null : à calculer).
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, t = MEP.g3.lettres(alea, 3, 3).join(''), type = numero === 5 ? 5 : partie.serie.types[numero - 1];
      return K.nouveau(partie, function () {
        let c, ok;
        do {
          ok = true;
          if (type < 3) { c = TRIPLETS[alea.entier(0, 9)].map(function (n) { return 10 * n; }); if (type === 1) c[0] = null; else c[2] = null, c = [c[0], null, c[1]]; }
          else if (type === 5) { const m = alea.entier(3, 11), n = alea.entier(2, m - 1); c = [m * m + n * n, m * m - n * n, 2 * m * n]; ok = Math.min(c[1], c[2]) > .22 * c[0]; } // aucun angle de moins de 13°
          else {
            const h = type === 3 ? null : alea.entier(50, 83), b = alea.entier(20, 75), a = alea.entier(20, 75);
            c = type === 3 ? [null, a, b] : [h, null, b];
            const x = type === 3 ? Math.sqrt(a * a + b * b) : h > b ? Math.sqrt(h * h - b * b) : 0, u = Math.atan(type === 3 ? a / b : x / b) / RAD;
            ok = x > 15 && u > 20 && u < 70 && Math.round(x) % 10 !== 0 && Math.abs(x - Math.round(x)) > 1e-6 && MEP.loinDuMilieu(racineDe(c), 1); // ni valeur exacte, ni arrondi entier
          }
        } while (!ok);
        return K.pose({ cle: type + ':' + c.join(), type: type, t: t, c: c, ordre: alea.melange([0, 1, 2]) }, alea);
      });
    },
    cotes: function (q) { return [q.t[0] + q.t[1], q.t[0] + q.t[2], q.t[2] + q.t[1]]; },
    modele: function (q) {
      const n = exo.cotes(q), v = {};
      q.c.forEach(function (x, i) { if (x) v[n[i]] = dixiemes(x); });
      return MEP.modelePythagore({ triangle: q.t, droit: q.t[2], cherche: n[q.c.indexOf(null)], valeurs: v, unite: 'cm', rang: 1 }, { lignes: ['triangle', 'lettres', 'calcul', 'resultat'] });
    },
    juger: function (q, r) {
      return q.type < 5 ? exo.modele(q).analyser(r) : MEP.fautesRedaction(r, exo.solution(q), { nombres: { h: true, a: true, b: true, c: true }, echangeables: [['a', 'b']] });
    },
    verifier: function (q, r) {
      const j = exo.juger(q, r);
      if (q.type > 2 && q.type < 5 && j.code !== 'vide' && j.code !== 'incomplet' && j.code !== 'ecriture') { // comme dans l'original, un arrondi au mauvais rang ne coûte pas d'essai
        const d = r.r.split(',')[1];
        if (d === undefined) return 'unite';
        if (d.length !== 1) return 'dixieme';
      }
      return j.code === 'faux' && j.nombre === 1 && j.detail.r === 'tronque' ? 'tronque' : j.code;
    },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) {
      if (q.type < 5) return exo.modele(q).solution;
      const k = q.c.map(function (x) { return carre(x).texte(0, false); });
      return { s1: q.t[2], h: k[0], a: k[1], b: k[2], c: k[0], s2: q.t[2] };
    },
    autresJustes: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); }, r = MEP.g3.retourne;
      return q.type === 5 ? [avec({ a: s.b, b: s.a })] : [avec({ t: s.t[2] + s.t[0] + s.t[1] }), avec({ t: r(s.t), h: r(s.h) }), avec({ a: s.b, b: s.a }), avec({ a: r(s.a) })];
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      if (q.type === 5) return [[avec({ s1: q.t[0] }), 'faux'], [avec({ s2: q.t[1] }), 'faux'], [avec({ h: s.a }), 'faux'], [avec({ a: s.b }), 'faux'], [avec({ b: s.a }), 'faux'], [avec({ c: s.c + ',' }), 'ecriture'], [avec({ h: '' }), 'incomplet']];
      const l = [[avec({ h: s.a, a: s.h }), 'faux'], [avec({ s: q.t[0] }), 'faux'], [avec({ b: s.a }), 'faux'], [avec({ c: '1' }), 'faux'], [avec({ r: '' }), 'incomplet'], [avec({ c: s.c + ',' }), 'ecriture']];
      if (q.type < 3) return l.concat([[avec({ r: s.c }), 'faux']]);
      const v = MEP.reel(racineDe(q.c));
      l.push([avec({ r: v.tronque(0).texte() }), 'unite'], [avec({ r: MEP.saisi(MEP.decimal(Number(v.tronque(0).texte()) * 100 + 57, 2)) }), 'dixieme']);
      if (!v.tronque(1).egale(v.arrondi(1)) && v.tronque(1).decimales === 1) l.push([avec({ r: MEP.saisi(v.tronque(1)) }), 'tronque']);
      return l;
    },
    consigne: function (q, champ) {
      const n = exo.cotes(q), g = MEP.g3.phrase, d = function (i) { return n[i] + ' = ' + MEP.nb(dixiemes(q.c[i])).texte() + ' cm'; };
      if (q.type < 5) {
        const l = [0, 1, 2].filter(function (i) { return q.c[i]; }), x = n[q.c.indexOf(null)];
        return [g(q.t + ' est un triangle rectangle en ' + q.t[2] + ' tel que ' + d(l[0]) + ' et ' + d(l[1]) + '. Calcule ' + x + (q.type > 2 ? ', arrondi au dixième.' : '.')), exo.modele(q).dessin(champ)];
      }
      return [g('Soit un triangle ' + q.t + ' tel que ' + d(q.ordre[0]) + ', ' + d(q.ordre[1]) + ' et ' + d(q.ordre[2]) + '. Démontre que ce triangle est rectangle.'),
        g('Si le triangle ' + q.t + ' est rectangle, c’est en {s1}, car [' + n[0] + '] est le plus long côté. On compare :', champ),
        MEP.html('p', {}, [MEP.formule(n[0] + '² = {h}', champ)]), MEP.html('p', {}, ['et ', MEP.formule(n[1] + '² + ' + n[2] + '² = {a} + {b} = {c}', champ), '.']),
        g('On a donc ' + n[0] + '² = ' + n[1] + '² + ' + n[2] + '².'), g('Ainsi, d’après la réciproque du théorème de Pythagore, le triangle ' + q.t + ' est rectangle en {s2}.', champ)];
    },
    saisie: function (q) {
      if (q.type < 5) return exo.modele(q).saisie;
      const l = q.t.split('').sort(), n = exo.cotes(q), s = function (e) { return { touches: l, max: 1, classe: 'chiffre', etiquette: e }; }, k = function (e) { return { max: 6, etiquette: e }; };
      return { type: 'champs', touches: '1234567890'.split('').concat(','), majuscules: true, champs: { s1: s('Sommet de l’angle droit'), h: k('Carré de ' + n[0]), a: k('Premier carré'), b: k('Second carré'), c: k('Somme des deux carrés'), s2: s('Sommet de l’angle droit') } };
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, c = q.c, m = (c[0] === null ? Math.atan(c[1] / c[2]) : Math.acos(c[2] / c[0])) / RAD;
      K.figure(zone, { n: { A: q.t[0], B: q.t[1], C: q.t[2] } }, { titre: 'Triangle ' + q.t + (q.type < 5 ? ' rectangle en ' + q.t[2] : ''), points: K.rectangle(m, 10), polygones: ['ABC'], droits: ['ACB'], tour: q.tour, cote: q.cote });
      if (q.type < 5) return;
      zone.hidden = true; // l'angle droit est à démontrer : la figure n'apparaît qu'à la correction
      return { corriger: function () { zone.hidden = false; }, bloquer: function () {} };
    },
    explication: function (q) {
      const n = exo.cotes(q), s = exo.solution(q), T = MEP.cos4G4, f = MEP.formule, v = q.c.map(function (x) { return x && MEP.nb(dixiemes(x)).texte(); }), k = q.c.map(function (x) { return x && carre(x).texte(); });
      if (q.type === 5) return T.lignes([['[' + n[0] + '] est le plus long côté : l’angle droit ne peut être qu’en ' + q.t[2] + '.'], [f(n[0] + '² = ' + v[0] + '² = ' + k[0]), ' et ', f(n[1] + '² + ' + n[2] + '² = ' + k[1] + ' + ' + k[2] + ' = ' + k[0]), ' : les deux résultats sont égaux.']]);
      const x = q.c.indexOf(null), autre = x === 1 ? 2 : 1, l = [['L’hypoténuse est [' + n[0] + '], le côté opposé à l’angle droit : ', f(n[0] + '² = ' + n[1] + '² + ' + n[2] + '²'), '.']];
      const c2 = MEP.nb(s.c).texte();
      l.push(x === 0 ? ['Donc ', f(n[0] + '² = ' + v[1] + '² + ' + v[2] + '² = ' + k[1] + ' + ' + k[2] + ' = ' + c2), '.'] : ['Donc ', f(n[x] + '² = ' + v[0] + '² − ' + v[autre] + '² = ' + k[0] + ' − ' + k[autre] + ' = ' + c2), '.']);
      return T.lignes(l.concat([[f(n[x] + ' = √(' + s.c + ') ' + (q.type < 3 ? '=' : '≈') + ' ' + s.r), ' ; ' + n[x] + (q.type < 3 ? ' mesure ' : ' mesure environ ') + s.r + ' cm.']]));
    },
    aide: function (zone, c) {
      const K = MEP.cos4G4, p = K.p, f = MEP.formule, type = c && c.question ? c.question.type : 1;
      if (type === 5) {
        zone.append(p('Réciproque du théorème de Pythagore : si, dans un triangle, le carré de la longueur du plus grand côté est égal à la somme des carrés des longueurs des deux autres côtés, alors ce triangle est rectangle.'), p('Exemple : dans le triangle DFG, FG = 7,5 cm, DF = 6 cm et DG = 4,5 cm.'));
        K.liste(zone, ['Le plus long côté est [FG] : l’angle droit ne peut être qu’en D, le sommet opposé.', [f('FG² = 7,5² = 56,25'), ' et ', f('DF² + DG² = 36 + 20,25 = 56,25'), '.'], 'Les deux résultats sont égaux : le triangle DFG est rectangle en D.']);
        return;
      }
      zone.append(p('Théorème de Pythagore : si un triangle est rectangle, alors le carré de la longueur de l’hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.'));
      K.exemple(zone);
      zone.append(p('Le triangle DFG est rectangle en D : ', f('FG² = DF² + DG²'), '.'));
      K.liste(zone, type % 2 ? [['On cherche l’hypoténuse, avec DF = 9 cm et DG = 5 cm : ', f('FG² = 9² + 5² = 81 + 25 = 106'), '.'], ['On utilise la touche √ : ', f('FG = √(106) ≈ 10,3'), ' au dixième.']]
        : [['On cherche DF, avec FG = 11 cm et DG = 6 cm : ', f('DF² = FG² − DG² = 11² − 6² = 121 − 36 = 85'), '.'], ['On utilise la touche √ : ', f('DF = √(85) ≈ 9,2'), ' au dixième.']]);
      if (type > 2) zone.append(p('Arrondir au dixième, c’est garder un seul chiffre après la virgule, en regardant le chiffre des centièmes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
