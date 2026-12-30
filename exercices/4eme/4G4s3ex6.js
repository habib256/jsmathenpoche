/*
 * 4G4s3ex6.js — « Calcul de l’hypoténuse »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['demonstration', 'nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  const exo = {
    id: '4G4s3ex6',
    titre: 'Calcul de l’hypoténuse',
    questions: 5,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: q.t.split('').sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut tout compléter !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Une réponse est mal écrite !' },
    messages: {
      faux: function (q, r) { return MEP.direFautes(exo.modele(q).analyser(r).nombre); },
      tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !',
      rang: 'Une erreur ! Regarde bien l’arrondi demandé !'
    },
    // q.t : les trois lettres ; la première est au bout de l'hypoténuse, la deuxième au sommet de l'angle, la troisième à l'angle droit.
    modele: function (q) {
      return MEP.modeleTrigo({ triangle: q.t, droit: q.t[2], angle: q.t[1], fonction: 'cos', cherche: q.cherche, mesure: q.m ? String(q.m) : undefined, valeurs: exo.valeurs(q), ordre: q.ordre }, { lignes: ['lettres', 'nombres', 'calcul', 'resultat'] });
    },
    valeurs: function (q) { const v = {}; if (q.adj) v[q.t[2] + q.t[1]] = String(q.adj); if (q.hyp) v[q.t[0] + q.t[1]] = String(q.hyp); return v; },
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, t = alea.lettres(3);
      return K.nouveau(partie, function () {
        let v;
        do v = { m: K.angle(alea), adj: alea.entier(2, 82), cherche: 'hypotenuse' }; while (!K.net(v.adj + '/cos(' + v.m + ')', 1));
        v.cle = v.adj;
        return K.pose(Object.assign({ rang: numero, t: [].concat(t).join(''), ordre: alea.melange([0, 1, 2, 3]) }, v), alea);
      });
    },
    verifier: function (q, r) {
      const a = exo.modele(q).analyser(r);
      return a.code === 'faux' && a.nombre === 1 && (a.detail.r === 'tronque' || a.detail.r === 'rang') ? a.detail.r : a.code;
    },
    fautes: function (q, r) { return exo.modele(q).analyser(r).fautes; },
    solution: function (q) { return exo.modele(q).solution; },
    autresJustes: function (q) {
      const s = exo.solution(q), l = [];
      ['n', 'd'].forEach(function (k) { const o = {}; o[k] = s[k][1] + s[k][0]; l.push(Object.assign({}, s, o)); });
      return l.concat([Object.assign({}, s, { g: s.g[2] + s.g[1] + s.g[0] })]);
    },
    exemples: function (q) {
      const s = exo.solution(q), calcul = q.cherche === 'angle' ? 'acos(' + q.adj + '/' + q.hyp + ')' : q.cherche === 'adjacent' ? q.hyp + '×cos(' + q.m + ')' : q.adj + '/cos(' + q.m + ')', rang = q.cherche === 'angle' ? 0 : 1;
      const l = [[Object.assign({}, s, { n: s.d }), 'faux'], [Object.assign({}, s, { r: s.r + ',' }), 'ecriture'], [Object.assign({}, s, { r: '' }), 'incomplet']], v = MEP.reel(calcul);
      if (!v.tronque(rang).egale(v.arrondi(rang))) l.push([Object.assign({}, s, { r: MEP.saisi(v.tronque(rang)) }), 'tronque']);
      if (!v.arrondi(rang + 1).egale(v.arrondi(rang)) && !v.arrondi(rang + 1).egale(v.tronque(rang + 1))) l.push([Object.assign({}, s, { r: MEP.saisi(v.arrondi(rang + 1)) }), 'rang']);
      return l;
    },
    consigne: function (q, champ) {
      const K = MEP.cos4G4, t = q.t, but = q.cherche === 'angle' ? ['Trouve la mesure de l’angle ', MEP.chapeau(t), ', au degré près.'] : ['Trouve la longueur ', q.cherche === 'adjacent' ? 'du côté adjacent [' + t[2] + t[1] + ']' : 'de l’hypoténuse [' + t[0] + t[1] + ']', ', au millimètre près.'];
      const indice = q.rang > 2 ? K.p('Fais un dessin pour t’aider.') : null;
      return [K.p.apply(null, but), K.p('Le triangle ' + t + ' est rectangle en ' + t[2] + '. On donne ', q.m ? K.f('ang(' + t + ') = ' + q.m + '"°"') : t[0] + t[1] + ' = ' + q.hyp + ' cm', ' et ' + (q.m ? (q.hyp ? t[0] + t[1] + ' = ' + q.hyp : t[2] + t[1] + ' = ' + q.adj) : t[2] + t[1] + ' = ' + q.adj) + ' cm.'), indice, exo.modele(q).dessin(champ)].filter(Boolean);
    },
    saisie: function (q) { return exo.modele(q).saisie; },
    explication: function (q) {
      const K = MEP.cos4G4, r = Object.assign({ n: { A: q.t[0], B: q.t[1], C: q.t[2] } }, q);
      return K.lignes(K.expliquer(r, 'ABC', { adj: q.adj, hyp: q.hyp, m: q.m }, exo.solution(q).r));
    },
    // La figure n'est montrée d'emblée que pour les deux premières questions ; ensuite, l’élève la dessine. Elle apparaît à la correction.
    figure: function (q, zone) {
      const K = MEP.cos4G4, m = q.m || Math.acos(q.adj / q.hyp) * 180 / Math.PI, hyp = q.hyp || q.adj / Math.cos(m * Math.PI / 180);
      K.figure(zone, { n: { A: q.t[0], B: q.t[1], C: q.t[2] } }, { titre: 'Triangle ' + q.t + ' rectangle en ' + q.t[2], points: K.rectangle(m, hyp), polygones: ['ABC'], droits: ['ACB'], tour: q.tour, cote: q.cote,
        angles: [['ABC', q.m ? q.m + '°' : '?']], mesures: [['AB', q.hyp ? K.cm(q.hyp) : '?', 'C']].concat(q.adj || q.cherche === 'adjacent' ? [['BC', q.adj ? K.cm(q.adj) : '?', 'A']] : []) });
      zone.hidden = q.rang > 2;
      return { corriger: function () { zone.hidden = false; }, bloquer: function () {} };
    },
    regles: function (zone) { zone.append(MEP.html('p', {}, 'Complète la première ligne avec les lettres de la figure, puis la deuxième avec les données. Choisis ensuite le calcul à faire à la calculatrice et écris le résultat.')); },
    aide: function (zone) {
      const K = MEP.cos4G4;
      K.exemple(zone, { DF: '23 cm', FG: '?' }, { DFG: '48°' });
      zone.append(K.p('Exemple : le triangle DFG est rectangle en D, avec FD = 23 cm et un angle de 48° en F. On cherche FG.'));
      K.liste(zone, ['[FD] est le côté adjacent à l’angle de 48° ; [FG] est l’hypoténuse.', [K.f('cos(ang(GFD)) = FD/FG'), ' donc ', K.f('cos(48) = 23/FG')], ['Avec les produits en croix : FG × cos(48°) = 23, donc ', K.f('FG = 23/cos(48) ≈ 34,4'), '.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
