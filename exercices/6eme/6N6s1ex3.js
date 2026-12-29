/*
 * 6N6s1ex3.js — « Lire un diagramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LETTRES = 'ABCDE';
  const TRANSPORTS = [['pied', 'À pied'], ['velo', 'À vélo'], ['bus', 'En bus'], ['auto', 'En voiture']];
  const REGIMES = [['ext', 'Externes'], ['dp', 'Demi-pensionnaires'], ['int', 'Internes']];
  const LIEUX = [['campagne', 'Campagne'], ['mer', 'Mer'], ['montagne', 'Montagne']];
  const SPORTS = [['foot', 'Football'], ['tennis', 'Tennis'], ['hand', 'Handball'], ['basket', 'Basket'], ['bad', 'Badminton']];
  const INSTRUMENTS = [['violon', 'Violon'], ['flute', 'Flûte'], ['piano', 'Piano'], ['trompette', 'Trompette'], ['perc', 'Percussions']];
  // parts : valeurs à distribuer au hasard, sur un total ; dire(valeur, nom) : ce que l'énoncé apprend ; demi : semi-circulaire
  const F = function (n, d) { return MEP.fraction(String(n), String(d)); };
  const GRAPHIQUES = [
    { noms: TRANSPORTS, barres: true, intro: 'Le diagramme en barres représente les moyens de transport utilisés par des élèves pour venir au collège.', dire: function (v, n) { return [v + ' élèves viennent ' + n.toLowerCase()]; } },
    { noms: REGIMES, parts: [6, 4, 2], total: 12, intro: 'Le diagramme circulaire représente la répartition des élèves d’un collège.', dire: function (v, n) { return [{ 6: F(1, 2), 4: F(1, 3), 2: F(1, 6) }[v], ' des élèves sont ' + n.toLowerCase()]; } },
    { noms: LIEUX, parts: [2, 3, 7], total: 12, demi: true, intro: 'Le diagramme semi-circulaire représente les lieux de vacances des élèves d’un collège.', dire: function (v, n) { return [{ 2: F(1, 6), 3: F(1, 4), 7: F(7, 12) }[v], ' des élèves sont allés à la ' + n.toLowerCase()]; } },
    { noms: SPORTS.slice(0, 4), parts: [50, 25, 17, 8], total: 100, intro: 'Le diagramme circulaire représente les sports pratiqués dans un club.', dire: function (v, n) { return [n + ' : ' + v + ' % des adhérents']; } },
    { noms: INSTRUMENTS.slice(0, 4), parts: [40, 30, 20, 10], total: 100, demi: true, intro: 'Le diagramme semi-circulaire représente les instruments joués par des élèves.', dire: function (v, n) { return [n + ' : ' + v + ' % des élèves']; } },
    { noms: TRANSPORTS, barres: true, intro: 'Le diagramme en barres représente les moyens de transport utilisés par des élèves pour venir au collège.', demande: function (n) { return 'Quel est le nombre d’élèves venant ' + n.toLowerCase() + ' ?'; }, unite: ' élèves' },
    { noms: REGIMES, intro: 'Le diagramme circulaire représente la répartition des élèves d’un collège.', demande: function (n) { return 'Quel est le nombre d’élèves ' + n.toLowerCase() + ' ?'; }, unite: ' élèves' },
    { noms: LIEUX, demi: true, intro: 'Le diagramme semi-circulaire représente les lieux de vacances d’un groupe d’élèves.', demande: function (n) { return 'Quel est le nombre d’élèves qui sont allés à la ' + n.toLowerCase() + ' pour les vacances ?'; }, unite: ' élèves' },
    { noms: SPORTS, intro: 'Le diagramme circulaire représente les sports pratiqués dans un club.', demande: function (n) { return 'Quel est le nombre d’adhérents pratiquant le ' + n.toLowerCase() + ' ?'; }, unite: ' adhérents' },
    { noms: INSTRUMENTS, demi: true, intro: 'Le diagramme semi-circulaire représente les instruments joués par des élèves.', demande: function (n) { return 'Quel est le nombre d’élèves jouant ' + (/^(Fl|Tr)/.test(n) ? 'de la ' : /^P.*s$/.test(n) ? 'des ' : 'du ') + n.toLowerCase() + ' ?'; }, unite: ' élèves' }
  ];

  const exo = {
    id: '6N6s1ex3',
    titre: 'Lire un diagramme',
    essais: 2,
    modules: ['nombres', 'champs', 'etiquettes', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/6N6donnees'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // q.v[i] : valeur de noms[i] ; q.ordre : ordre sur le diagramme ; q.n : ce qui est demandé
    tirer: function (numero, alea) {
      const g = GRAPHIQUES[numero - 1], n = g.noms.length, i = g.noms.map(function (x, k) { return k; });
      const q = { g: numero - 1, n: alea.entier(0, n - 1), ordre: alea.melange(i) }, serie = function (a, b) { const l = []; for (let k = a; k <= b; k++) l.push(k); return l; };
      do q.v = g.barres ? alea.parmi(n, serie(2, 15)) : g.parts ? alea.melange(g.parts) : alea.parmi(n, serie(30, 99)); while (!g.barres && !g.parts && !MEP.donnees.lisible(q.ordre.map(function (k) { return q.v[k]; }), g.demi));
      return q;
    },
    place: function (q) { return LETTRES[q.ordre.indexOf(q.n)]; },
    verifier: function (q, r) {
      if (q.g >= 5) return MEP.fractions.verifierNombre(r, q.v[q.n]);
      const l = Object.keys(r).filter(function (c) { return r[c]; });
      return !l.length ? 'vide' : l[0] === exo.place(q) ? 'juste' : 'faux';
    },
    solution: function (q) {
      if (q.g >= 5) return String(q.v[q.n]);
      const s = {};
      q.ordre.forEach(function (k, i) { s[LETTRES[i]] = k === q.n ? 'nom' : ''; });
      return s;
    },
    fautes: function (q, r) { return q.g >= 5 ? ['reponse'] : Object.keys(r).filter(function (c) { return r[c]; }); },
    exemples: function (q) {
      if (q.g >= 5) return MEP.fractions.exemplesNombre(q.v[q.n]);
      return q.ordre.map(function (k, i) { const s = {}; q.ordre.forEach(function (x, j) { s[LETTRES[j]] = i === j ? 'nom' : ''; }); return [s, k === q.n ? 'juste' : 'faux']; }).filter(function (e) { return e[1] === 'faux'; });
    },
    explication: function (q) {
      const g = GRAPHIQUES[q.g], nom = g.noms[q.n][1], v = q.v[q.n];
      if (q.g < 5) return MEP.problemes6N5.blocs([[g.barres ? 'La barre ' + exo.place(q) + ' monte jusqu’à ' + v + ' : ' : 'Plus la part est grande, plus le secteur est grand. Le secteur ' + exo.place(q) + ' convient : '].concat(g.dire(v, nom), '.')]);
      return g.barres ? 'La barre « ' + nom + ' » monte jusqu’à ' + v + '.' : 'Dans la légende, on repère le motif de « ' + nom + ' ». On lit le nombre écrit sur la part qui a ce motif : ' + v + '.';
    },
    consigne: function (q, champ) {
      const g = GRAPHIQUES[q.g], p = MEP.problemes6N5.p;
      if (q.g >= 5) return [p(g.intro), p(g.demande(g.noms[q.n][1])), p('Réponse : {reponse}' + g.unite, champ)];
      return [p(g.intro), MEP.problemes6N5.liste(g.noms.map(function (n, k) { return g.dire(q.v[k], n[1]); })), p('Place l’étiquette « ' + g.noms[q.n][1] + ' » ' + (g.barres ? 'sous la bonne barre.' : 'à côté de la bonne lettre de la légende.'))];
    },
    saisie: function (q) {
      if (q.g >= 5) return { type: 'champs', max: 5 };
      const g = GRAPHIQUES[q.g], cibles = {};
      q.ordre.forEach(function (k, i) { cibles[LETTRES[i]] = { etiquette: (g.barres ? 'Barre ' : 'Secteur ') + LETTRES[i] }; });
      return { type: 'etiquettes', etiquettes: [['nom', g.noms[q.n][1]]], cibles: cibles };
    },
    figure: function (q, zone, champ) {
      const g = GRAPHIQUES[q.g], muet = q.g < 5, parts = q.ordre.map(function (k, i) { return [LETTRES[i], muet ? g.barres ? '' : LETTRES[i] : g.noms[k][1], q.v[k]]; });
      if (g.barres) {
        const d = MEP.dessinerBarres(zone, { barres: parts, max: 20, graduation: 5, titreY: 'Nombre d’élèves' });
        if (muet) parts.forEach(function (b) { const c = d.sous(b[0]); MEP.surFigure(d.svg, champ(b[0]), c[0], c[1]); });
        return null;
      }
      MEP.dessinerSecteurs(zone, { parts: parts, total: q.v.reduce(function (s, v) { return s + v; }, 0), demi: g.demi, valeurs: !muet });
      if (muet) zone.append(MEP.html('div', { style: 'text-align:center' }, parts.map(function (b) { return MEP.html('span', { style: 'display:inline-block;margin:6px 10px;white-space:nowrap' }, [b[0] + ' : ', champ(b[0])]); })));
      return null;
    },
    aide: function (zone) {
      const p = MEP.problemes6N5.p;
      MEP.dessinerBarres(zone, { barres: [['a', 'Chats', 4], ['b', 'Chiens', 7], ['c', 'Lapins', 2]], max: 10, graduation: 5, titreY: 'Nombre d’animaux' });
      zone.append(p('Diagramme en barres : on lit sur l’axe vertical la hauteur de chaque barre. Il y a 4 chats, 7 chiens et 2 lapins.'));
      MEP.dessinerSecteurs(zone, { parts: [['a', 'Chats : un quart', 1], ['b', 'Chiens : trois quarts', 3]], total: 4 });
      zone.append(p('Diagramme circulaire ou semi-circulaire : plus la part est grande, plus le secteur est grand. La légende dit ce que représente chaque motif.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
