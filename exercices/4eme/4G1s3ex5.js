/*
 * 4G1s3ex5.js — « Ce qu’on peut calculer avec le théorème »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les cinq figures, dessinées à l'échelle. Points numérotés, repère d'axe vertical montant, longueurs t[1] < t[2] < … en centimètres.
  // donnees : ['13', longueur, place] ; place : 'mesures' (vers l'extérieur), 'dedans' ou 'cotes' (longueur totale, double flèche).
  const FIGURES = [null,
    function (t) {
      const x = Math.sqrt(t[2] * t[2] - t[1] * t[1]);
      return { P: { 1: [0, 0], 2: [x, 0], 3: [x, t[1]], 4: [x + t[1] * t[1] / x, 0] }, segments: ['14', '13', '34', '32'], droits: ['423', '134'], donnees: [['13', t[2], 'mesures'], ['32', t[1], 'droite']], bons: ['12'], triangle: '123', lettres: { 2: [0, 24], 3: [0, -22] } };
    },
    function (t) {
      const a = [0, t[3]], b = [t[1] + t[4], 0], d = MEP.g3.distance(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], k = t[1] * u[0] - t[3] * u[1], h = t[4] * t[3] / d;
      const e = t[2] > h ? Math.sqrt(t[2] * t[2] - h * h) : NaN, r = [k - e, k + e].filter(function (v) { return v > 0.15 * d && v < 0.85 * d; }).sort(function (v, w) { return Math.abs(v - d / 2) - Math.abs(w - d / 2); })[0];
      return r && { P: { 5: [0, 0], 4: [t[1], 0], 2: b, 1: a, 3: [a[0] + r * u[0], a[1] + r * u[1]] }, segments: ['15', '54', '42', '13', '32', '43'], droits: ['154'], donnees: [['15', t[3], 'mesures'], ['54', t[1], 'mesures'], ['42', t[4], 'mesures'], ['43', t[2], 'cote']], bons: ['12', '14'], lettres: { 3: [12, -20], 4: [0, 24] } };
    },
    function (t) {
      if (t[2] * t[2] + t[3] * t[3] === t[4] * t[4]) return null; // le triangle 243 serait rectangle sans que la figure le dise
      const c = (t[2] * t[2] + t[4] * t[4] - t[3] * t[3]) / (2 * t[2] * t[4]), s = Math.sqrt(1 - c * c), x = t[1] * c / s;
      return { P: { 2: [0, 0], 5: [-x, 0], 1: [-x, t[1]], 4: [t[2], 0], 3: [t[4] * c, -t[4] * s] }, segments: ['54', '15', '13', '43'], droits: ['152'], donnees: [['15', t[1], 'mesures'], ['24', t[2], 'mesures'], ['43', t[3], 'mesures'], ['23', t[4], 'mesures']], bons: [], lettres: { 2: [-6, 24] } };
    },
    function (t) {
      const p = Math.sqrt(t[2] * t[2] + t[3] * t[3]), x = t[2] / Math.tan(Math.atan2(t[2], t[3]) + Math.acos(t[1] / p)), L = t[5] + t[3] - x;
      const a = [t[5] - x, t[2]], b = [t[5], 0], d = MEP.g3.distance(a, b), k = t[1] / d;
      return a[0] > 0.8 && t[3] - x > 0.8 && k < 0.85 && { P: { 5: [0, 0], 1: [0, t[2]], 2: b, 4: a, 3: [L, 0], 6: [L, t[2]], 7: [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])] }, segments: ['16', '63', '35', '51', '17', '73', '42'], droits: ['152', '463', '473'],
        donnees: [['15', t[2], 'mesures'], ['63', t[2], 'mesures'], ['46', t[3], 'mesures'], ['52', t[5], 'mesures'], ['47', t[1], 'cote']], bons: ['12', '34'], lettres: { 7: [-20, 12], 4: [0, -22], 2: [0, 24] } };
    },
    function (t) {
      const a = [-t[3], 0], b = [0, -t[1]], c = MEP.g3.distance(a, b), u = [(b[0] - a[0]) / c, (b[1] - a[1]) / c], k = (t[4] * t[4] + c * c - t[3] * t[3]) / (2 * c), h = Math.sqrt(t[4] * t[4] - k * k);
      const e = [a[0] + k * u[0] - h * u[1], a[1] + k * u[1] + h * u[0]];
      return e[0] > 1 && e[1] > 0.8 && { P: { 1: a, 2: b, 3: [0, 0], 5: e, 4: [0, e[1] * t[3] / (e[0] + t[3])], 6: [e[0] * t[1] / (e[1] + t[1]), 0] }, segments: ['15', '52', '42', '16'], droits: ['132'], donnees: [['13', t[3], 'dessous'], ['32', t[1], 'gauche'], ['15', t[4], 'cotes'], ['52', t[3], 'cotes']], bons: ['12'], lettres: { 4: [18, 18], 3: [-16, -16], 6: [-16, -16] } };
    }];

  const exo = {
    id: '4G1s3ex5',
    titre: 'Ce qu’on peut calculer avec le théorème',
    questions: 5,
    essais: 1,
    modules: ['nombres', 'figures', 'choix', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun'],
    remarques: { vide: 'Il faut choisir une réponse !', preciser: 'Il faut préciser le nom de cette longueur !', ecriture: 'Écris le nom de la longueur avec deux points de la figure, sans crochets !' },
    messages: { faux: 'Faux !', donnee: 'Cette longueur est déjà donnée !', possible: 'Si, on peut en calculer une !', impossible: 'Non ! Il faut un triangle rectangle dont on connaît deux côtés.' },
    preparer: function (alea) { return alea.melange([1, 2, 3]).concat(4, 5); },
    tirer: function (numero, alea, partie) {
      const f = partie.serie[numero - 1];
      for (;;) {
        const t = [0, alea.entier(3, 5)];
        for (let i = 2; i < 6; i++) t.push(t[i - 1] + alea.entier(1, 2));
        const d = FIGURES[f](t);
        if (!d) continue;
        const cles = Object.keys(d.P), pts = MEP.g3.cadrer(cles.map(function (k) { return [d.P[k][0], -d.P[k][1]]; }), [85, 55, 550, 300]);
        if (cles.some(function (k, i) { return cles.some(function (j, m) { return m < i && MEP.g3.distance(pts[i], pts[m]) < 45; }); })) continue; // points trop serrés
        return { f: f, t: t, cles: cles.join(''), points: pts, l: MEP.g3.lettres(alea, 7, 2) };
      }
    },
    nom: function (q, s) { return s.split('').map(function (n) { return q.l[n - 1]; }).join(''); },
    bons: function (q) { return FIGURES[q.f](q.t).bons.map(function (s) { return exo.nom(q, s); }); },
    donnees: function (q) { return FIGURES[q.f](q.t).donnees.map(function (d) { return exo.nom(q, d[0]); }); },
    verifier: function (q, r) {
      const b = exo.bons(q), meme = function (n) { return MEP.g3.memesLettres(n, r.nom); };
      if (!r.choix) return 'vide';
      if (r.choix === 'non') return b.length ? 'possible' : 'juste';
      if (r.choix !== 'oui') return 'faux';
      if (!r.nom) return 'preciser';
      if (r.nom.length !== 2 || r.nom[0] === r.nom[1] || r.nom.split('').some(function (n) { return q.l.indexOf(n) < 0 || q.cles.indexOf(q.l.indexOf(n) + 1) < 0; })) return 'ecriture';
      return !b.length ? 'impossible' : b.some(meme) ? 'juste' : exo.donnees(q).some(meme) ? 'donnee' : 'faux';
    },
    solution: function (q) { const b = exo.bons(q); return b.length ? { choix: 'oui', nom: b[0] } : { choix: 'non', nom: '' }; },
    autresJustes: function (q) {
      return exo.bons(q).reduce(function (l, n) { return l.concat({ choix: 'oui', nom: n }, { choix: 'oui', nom: n[1] + n[0] }); }, []);
    },
    exemples: function (q) {
      const d = exo.donnees(q)[0], n = exo.bons(q).length;
      return [[{ choix: 'non', nom: '' }, n ? 'possible' : 'juste'], [{ choix: 'oui', nom: '' }, 'preciser'], [{ choix: 'oui', nom: d }, n ? 'donnee' : 'impossible'], [{ choix: 'oui', nom: d[0] + d[0] }, 'ecriture'], [{ choix: '', nom: '' }, 'vide']];
    },
    explication: function (q) {
      const n = function (s) { return exo.nom(q, s); }, d = FIGURES[q.f](q.t);
      if (!d.bons.length) return 'Le seul angle droit codé est celui du triangle ' + n('152') + ', rectangle en ' + n('5') + ' : on n’y connaît qu’une longueur, ' + n('15') + '. Rien ne dit que le triangle ' + n('243') + ' est rectangle.';
      const l = {
        1: ['Le triangle ' + n('123') + ' est rectangle en ' + n('2') + ' ; on connaît ' + n('13') + ' et ' + n('23') + ' : on peut calculer ' + n('12') + '.'],
        2: ['Le triangle ' + n('152') + ' est rectangle en ' + n('5') + ' ; on connaît ' + n('15') + ', et ' + n('52') + ' = ' + n('54') + ' + ' + n('42') + ' : on peut calculer ' + n('12') + '.', 'On peut aussi calculer ' + n('14') + ' dans le triangle ' + n('154') + ', rectangle en ' + n('5') + '.'],
        4: ['Le triangle ' + n('152') + ' est rectangle en ' + n('5') + ' ; on connaît ' + n('15') + ' et ' + n('52') + ' : on peut calculer ' + n('12') + '.', 'On peut aussi calculer ' + n('34') + ' dans le triangle ' + n('463') + ', rectangle en ' + n('6') + '.'],
        5: ['Le triangle ' + n('132') + ' est rectangle en ' + n('3') + ' ; on connaît ' + n('13') + ' et ' + n('32') + ' : on peut calculer ' + n('12') + '.']
      };
      return l[q.f].join(' ');
    },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Peut-on calculer une longueur de cette figure en appliquant une seule fois le théorème de Pythagore ? Les longueurs sont en centimètres.'), champ('choix'), MEP.g3.phrase('Si oui, quelle longueur ? {nom}', champ)];
    },
    saisie: [
      { type: 'choix', groupes: { choix: { etiquette: 'Peut-on calculer une longueur ?', choix: [['oui', 'Oui, on peut'], ['non', 'Non, on ne peut pas']] } } },
      { type: 'champs', champs: function (q) { return { nom: { max: 2, facultatif: !exo.bons(q).length, etiquette: 'Nom de la longueur' } }; }, majuscules: true, touches: function (q) { return q.cles.split('').map(function (k) { return q.l[k - 1]; }).sort(); } }
    ],
    figure: function (q, zone) {
      const d = FIGURES[q.f](q.t), P = {}, n = function (s) { return exo.nom(q, s); }, f = { points: P, segments: d.segments.map(n), droits: d.droits.map(n), mesures: {}, cotes: {}, lettres: {} };
      q.cles.split('').forEach(function (k, i) { P[q.l[k - 1]] = q.points[i]; });
      Object.keys(d.lettres).forEach(function (k) { f.lettres[n(k)] = d.lettres[k]; });
      const svg = MEP.g3.feuille(zone, [0, 0, 720, 410], 'Figure avec ' + d.droits.length + ' angle' + (d.droits.length > 1 ? 's droits codés' : ' droit codé'));
      const poser = { droite: [18, 0], gauche: [-18, 0], dessous: [0, 20], cote: [18, -6] };
      d.donnees.forEach(function (g) { if (f[g[2]]) f[g[2]][n(g[0])] = String(g[1]); });
      MEP.g3.dessiner(svg, f);
      d.donnees.forEach(function (g) {
        const e = poser[g[2]], m = MEP.g3.milieu(P[n(g[0][0])], P[n(g[0][1])]);
        if (e) MEP.g3.ecrire([m[0] + e[0], m[1] + e[1]], String(g[1]), svg);
      });
    },
    aide: function (zone) {
      const svg = MEP.g3.feuille(zone, [0, 0, 460, 170], 'Triangle KLM rectangle en L avec LK = 3 et LM = 6', 'schema');
      MEP.g3.dessiner(svg, { points: { K: [110, 30], L: [110, 130], M: [310, 130] }, polygones: ['KLM'], droits: ['KLM'], mesures: { KL: '3', LM: '6' } });
      zone.append(MEP.html('p', {}, 'Pour appliquer le théorème de Pythagore, il faut un triangle rectangle dont on connaît deux côtés. Ici, on peut calculer KM.'),
        MEP.html('p', {}, 'Seuls les petits carrés prouvent qu’un angle est droit. Les points qui semblent alignés le sont, et la longueur cherchée n’est pas toujours tracée.'),
        MEP.html('p', {}, 'Une double flèche donne la longueur totale entre ses deux extrémités.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
