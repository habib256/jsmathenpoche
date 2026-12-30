/*
 * 4G5s3ex1.js — « Nature d’une face et calcul de son aire (pyramide) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '4G5s3ex1',
    titre: 'Nature d’une face et calcul de son aire (pyramide)',
    questions: 5,
    essais: 2,
    note: 'dernier',
    modules: ['solides', 'nombres', 'nombres-reels', 'champs', 'deroulement', 'exercices/communs/4G5s3pyramides'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['cos', 'sin', 'tan', 'acos', 'asin', 'atan', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Le nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.parmi(5, [0, 1, 2, 3, 4, 5, 6, 7]); },
    tirer: function (numero, alea, partie) {
      const cas = partie.serie[numero - 1];
      return { cas: cas, c: MEP.pyramides4G5.arete(alea), face: alea.entier(0, MEP.pyramides4G5.CAS[cas].faces.length - 1) };
    },
    face: function (q) { return MEP.pyramides4G5.CAS[q.cas].faces[q.face]; },
    selon: { champ: 'nature', valeurs: { par: [], rectangle: [], losange: [], carre: [], quel: [], equi: [], iso: 'isocèle en {sommet}', rect: 'rectangle en {sommet}', ri: 'rectangle isocèle en {sommet}' } },
    consigne: function (q) {
      const K = MEP.pyramides4G5, s = K.CAS[q.cas], n = K.nom(q.cas);
      return [K.p('Le solide ABCDEFGH est un cube d’arête ' + K.longueurs(q).c.texte() + ' cm. Le solide ' + n + ' est une pyramide inscrite dans ce cube.' + (s.dit ? ' ' + s.dit : '')), K.p('Les arêtes de la pyramide sont en trait épais ; la face étudiée est hachurée. Tu peux faire tourner le solide.')];
    },
    temps: function (q) {
      const K = MEP.pyramides4G5, f = exo.face(q), carre = f[0].length === 4, choix = carre ? ['par', 'rectangle', 'losange', 'carre'] : ['quel', 'iso', 'rect', 'ri', 'equi'];
      const COURTS = { quel: 'quelconque', iso: 'isocèle en…', rect: 'rectangle en…', ri: 'rectangle isocèle en…', equi: 'équilatéral', par: 'un parallélogramme', rectangle: 'un rectangle', losange: 'un losange', carre: 'un carré' };
      const rep = function (n, s) { return { nature: n, sommet: s || '' }; }, lettres = f[0].split('');
      return [{
        titre: 'Nature de la face ' + f[0], essais: 1,
        consigne: function (x, champ) { return [K.p('Tu n’as qu’un seul essai : donne la réponse la plus précise possible.'), K.p('La face ' + f[0] + ' est ' + (carre ? ':' : 'un triangle :')), champ('nature'), K.p([champ('zone:selon')])]; },
        saisie: { type: 'champs', touches: lettres, selon: exo.selon, champs: { nature: { choix: choix.map(function (n) { return [n, COURTS[n]]; }), boutons: true, etiquette: 'Nature de la face' }, sommet: { max: 1, classe: 'chiffre', etiquette: 'Sommet' } } },
        verifier: function (x, r) {
          if (!r || !r.nature) return 'cocher';
          if (['iso', 'rect', 'ri'].indexOf(r.nature) >= 0 && !r.sommet) return 'completer';
          if (r.nature === f[1] && (!f[2] || r.sommet === f[2])) return 'juste';
          const vrai = f[1] === 'ri' ? (r.nature === 'iso' || r.nature === 'rect') && r.sommet === f[2] : f[1] === 'equi' ? r.nature === 'iso' && lettres.indexOf(r.sommet) >= 0 : f[1] === 'carre' || f[1] === 'rectangle' && r.nature === 'par';
          return vrai ? 'precis' : 'faux';
        },
        remarques: { cocher: 'Il faut choisir une proposition !', completer: 'Il faut compléter ta réponse !' },
        messages: { faux: 'Faux !', precis: 'Oui, mais il y a une réponse plus précise !' },
        solution: function () { return rep(f[1], f[2]); },
        exemples: function () {
          const autre = lettres.filter(function (x) { return x !== f[2]; })[0];
          if (f[1] === 'carre') return [[rep('losange'), 'precis'], [rep('par'), 'precis'], [rep(''), 'cocher']];
          if (f[1] === 'rectangle') return [[rep('losange'), 'faux'], [rep('par'), 'precis'], [rep('carre'), 'faux']];
          if (f[1] === 'equi') return [[rep('quel'), 'faux'], [rep('iso', autre), 'precis'], [rep('rect', autre), 'faux']];
          return [[rep(f[1], autre), 'faux'], [rep('quel'), 'faux'], [rep('iso'), 'completer'], [rep('equi'), 'faux']].concat(f[1] === 'ri' ? [[rep('iso', f[2]), 'precis'], [rep('rect', f[2]), 'precis']] : []);
        },
        explication: function () {
          const d = 'Les diagonales des faces du cube ont toutes la même longueur.';
          if (f[1] === 'carre') return 'La face ' + f[0] + ' est un carré.';
          if (f[1] === 'rectangle') return 'Deux de ses côtés sont des arêtes du cube, les deux autres sont des diagonales de faces : c’est un rectangle, pas un carré.';
          return 'Le triangle ' + f[0] + ' est ' + { ri: 'rectangle isocèle en ' + f[2] + ' : deux de ses côtés sont des arêtes du cube.', rect: 'rectangle en ' + f[2] + ' : une arête du cube est perpendiculaire à la face du cube qui contient un autre côté.', equi: 'équilatéral. ' + d, iso: 'isocèle en ' + f[2] + ' : les côtés issus de ' + f[2] + ' ont la même longueur.' }[f[1]];
        },
        figure: function (x, zone) { K.montrer(zone, q, { faces: [f[0]] }); }
      }, {
        titre: 'Aire de la face ' + f[0],
        essais: function (x, reponses, etat) { return etat && etat.echecs ? 1 : 2; },
        consigne: function (x, champ) {
          const i = K.indications(q, [f]);
          return [K.p('La face ' + f[0] + ' est ' + K.NATURES[f[1]] + (f[2] ? ' en ' + f[2] : '') + '. ' + i.join(' '))].concat([K.p(K.approchee([f]) ? 'Quelle valeur de l’aire de cette face peut-on calculer avec ces données ? N’arrondis pas ton résultat.' : 'Calcule l’aire de cette face.'), K.p(['Aire de ' + f[0] + ' : ', champ('reponse'), ' cm²'])]);
        },
        saisie: { type: 'champs', touches: '1234567890,'.split(''), max: 7, champs: { reponse: { etiquette: 'Aire en cm²' } } },
        verifier: function (x, r) {
          const c = K.juger(r, K.aireFace(q, f));
          return c === 'faux' && f[5] === 2 && K.juger(r, K.aireFace(q, f).plus(K.aireFace(q, f))) === 'juste' ? 'moitie' : c;
        },
        messages: { faux: 'Faux !', moitie: 'Faux ! Relis la formule de l’aire d’un triangle.' },
        exemples: function () { return f[5] === 2 ? [[MEP.saisi(K.aireFace(q, f).plus(K.aireFace(q, f))), 'moitie']] : []; },
        solution: function () { return MEP.saisi(K.aireFace(q, f)); },
        explication: function () { return K.pourquoi(f) + ' Son aire est ' + K.calcul(q, f) + ', en cm².'; },
        figure: function (x, zone) { K.montrer(zone, q, { faces: [f[0]], hauteurs: [f] }); }
      }];
    },
    aide: function (zone) { MEP.pyramides4G5.aide(zone, 'face'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
