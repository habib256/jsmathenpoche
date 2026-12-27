/*
 * 6G4s1ex7.js — « La notation correspond-elle ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const RANGS = [0, 1, 2], CHAMPS = ['f1', 'f2', 'f3'];

  const exo = {
    id: '6G4s1ex7',
    titre: 'La notation correspond-elle ?',
    essais: 2,
    modules: ['figures', 'choix', 'exercices/communs/6G4figures'],
    remarques: { vide: 'Choisis vrai ou faux pour chaque angle !', incomplet: 'Ta réponse est incomplète !' },
    messages: { deux: 'Deux bonnes réponses !', une: 'Une seule bonne réponse !', faux: 'Faux !' },
    // Étoile, triangle, puis droites sécantes. Un à trois noms sont corrects, comme dans l'original ;
    // un nom incorrect est celui d'un autre angle de la figure, qui n'est pas marqué.
    tirer: function (numero, alea) {
      const F = MEP.figuresAngles, nom = numero < 4 ? 'etoile' : numero < 7 ? 'triangle' : 'secantes', f = F.figure(nom);
      const lettres = alea.lettres(f.points.length), ordre = alea.melange(f.angles.map(function (a, i) { return i; }));
      const vrais = alea.parmi(alea.entier(1, 3), RANGS);
      return {
        figure: nom, lettres: lettres, angles: ordre.slice(0, 3),
        vrais: RANGS.map(function (i) { return vrais.indexOf(i) >= 0; }),
        noms: RANGS.map(function (i) { return alea.un(F.noms(f.angles[ordre[vrais.indexOf(i) >= 0 ? i : i + 3]], lettres)); })
      };
    },
    fautes: function (q, r) { const s = exo.solution(q); return CHAMPS.filter(function (n) { return r[n] !== s[n]; }); },
    verifier: function (q, r) {
      const vides = CHAMPS.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      return ['juste', 'deux', 'une', 'faux'][exo.fautes(q, r).length];
    },
    solution: function (q) { return CHAMPS.reduce(function (s, n, i) { s[n] = q.vrais[i] ? 'vrai' : 'faux'; return s; }, {}); },
    exemples: function (q) {
      const s = exo.solution(q), non = function (n) { const v = {}; n.forEach(function (k) { v[k] = s[k] === 'vrai' ? 'faux' : 'vrai'; }); return Object.assign({}, s, v); };
      return [[non(['f1']), 'deux'], [non(['f1', 'f2']), 'une'], [non(CHAMPS), 'faux'], [Object.assign({}, s, { f2: '' }), 'incomplet']];
    },
    explication: function (q) {
      const F = MEP.figuresAngles, f = F.figure(q.figure);
      return RANGS.reduce(function (t, i) {
        return t.concat('Angle ' + (i + 1) + (q.vrais[i] ? ' : ' : ', nom possible : '), MEP.chapeau(q.vrais[i] ? q.noms[i] : F.noms(f.angles[q.angles[i]], q.lettres)[0]), q.vrais[i] ? ' est correct. ' : '. ');
      }, []);
    },
    consigne: function (q, champ) {
      const h = MEP.html, F = MEP.figuresAngles;
      return [h('p', {}, 'Les noms des angles sont-ils corrects ou pas ?')].concat(RANGS.map(function (i) {
        return h('div', { style: 'display:flex;align-items:center;margin:10px 0' }, [
          h('span', { style: 'flex:0 0 128px' }, [F.pastille(i), ' ', MEP.chapeau(q.noms[i])]), champ(CHAMPS[i])]);
      }));
    },
    saisie: { type: 'choix', colonnes: 2, choix: [['vrai', 'Vrai'], ['faux', 'Faux']], groupes: { f1: { etiquette: 'Angle 1' }, f2: { etiquette: 'Angle 2' }, f3: { etiquette: 'Angle 3' } } },
    figure: function (q, zone) { const F = MEP.figuresAngles; F.dessiner(zone, q.figure, q.lettres, { secteurs: F.secteursNumerotes(q) }); },
    aide: function (zone) {
      MEP.figuresAngles.aideNoms(zone);
      zone.append(MEP.html('p', {}, 'Si la lettre du milieu n’est pas celle du sommet, ou si une autre lettre n’est pas sur un côté, le nom est faux.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
