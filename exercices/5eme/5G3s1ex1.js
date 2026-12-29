/*
 * 5G3s1ex1.js — « Nommer un quadrilatère »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const GENRES = ['convexe', 'rentrant', 'croise', 'convexe', 'rentrant', 'convexe', 'rentrant', 'croise', 'convexe', 'rentrant'];
  // À partir de la question 6, une lettre du nom est donnée : on relit le mot entier.
  const mot = function (q, r) { return q.place < 0 ? r : [0, 1, 2, 3].map(function (i) { return i === q.place ? q.donnee : r['l' + i]; }).join(''); };
  const couper = function (q, m) {
    if (q.place < 0) return m;
    const r = {};
    [0, 1, 2, 3].forEach(function (i) { if (i !== q.place) r['l' + i] = m[i]; });
    return r;
  };

  const exo = {
    id: '5G3s1ex1',
    titre: 'Nommer un quadrilatère',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3s1figures'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut écrire les quatre sommets !' },
    messages: { ordre: 'Ce sont les bons sommets, mais pas dans le bon ordre !', faux: 'Chaque sommet doit apparaître une seule fois !' },
    tirer: function (numero, alea) {
      const q = MEP.g5q.tirer(alea, GENRES[numero - 1]);
      q.place = numero < 6 ? -1 : alea.entier(0, 3);
      q.donnee = numero < 6 ? '' : alea.un(q.nom.split(''));
      return q;
    },
    verifier: function (q, r) {
      const m = mot(q, r);
      if (!m || (q.place >= 0 && m.length === 1)) return 'vide';
      if (m.length < 4) return 'incomplet';
      return MEP.g3.memePolygone(q.nom, m) ? 'juste' : MEP.g3.memesLettres(q.nom, m) ? 'ordre' : 'faux';
    },
    solution: function (q) { return couper(q, exo.justes(q)[0]); },
    autresJustes: function (q) { return exo.justes(q).slice(1).map(function (m) { return couper(q, m); }); },
    justes: function (q) { return MEP.g5q.noms(q.nom).filter(function (m) { return q.place < 0 || m[q.place] === q.donnee; }); },
    explication: function (q) { return MEP.g5q.expliquer(q.nom); },
    consigne: function (q, champ) {
      if (q.place < 0) return ['Nomme ce quadrilatère à l’aide de ses sommets : ', champ('reponse')];
      return ['Complète le nom de ce quadrilatère : ', MEP.html('span', { style: 'white-space:nowrap' }, [0, 1, 2, 3].map(function (i) { return i === q.place ? MEP.html('strong', { style: 'font-size:1.3em;padding:0 .4em' }, q.donnee) : champ('l' + i); }))];
    },
    saisie: {
      type: 'champs', majuscules: true, avance: true, touches: function (q) { return q.nom.split('').sort(); },
      champs: function (q) {
        if (q.place < 0) return { reponse: { max: 4, etiquette: 'Nom du quadrilatère' } };
        const c = {};
        [0, 1, 2, 3].forEach(function (i) { if (i !== q.place) c['l' + i] = { max: 1, classe: 'chiffre', etiquette: 'Lettre ' + (i + 1) }; });
        return c;
      }
    },
    exemples: function (q) {
      const garde = function (m) { return q.place < 0 || m[q.place] === q.donnee; };
      const l = MEP.g5q.autres(q.nom).filter(garde).map(function (m) { return [couper(q, m), 'ordre']; });
      l.push([couper(q, [q.nom[0], q.nom[1], q.nom[0], q.nom[2]].map(function (n, i) { return i === q.place ? q.donnee : q.donnee || n; }).join('')), 'faux']);
      return q.place < 0 ? l.concat([[q.nom.slice(0, 3), 'incomplet'], [q.nom.slice(0, 1) + q.nom.slice(0, 3), 'faux']]) : l;
    },
    figure: function (q, zone) { MEP.g5q.dessiner(zone, q); },
    aide: function (zone) { MEP.g5q.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
