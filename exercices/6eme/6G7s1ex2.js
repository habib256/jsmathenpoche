/*
 * 6G7s1ex2.js — « Nommer faces, arêtes et sommets »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Cinq solides ; les rangs suivent l'ordre des lettres. Éléments à nommer relevés dans l'original.
  const SOLIDES = [
    { nom: 'pavé droit', fait: function (S) { const p = S.pave(6, 4, 4); return renumeroter(p, [6, 7, 4, 5, 2, 3, 0, 1]); }, faces: ['4567', '0374', '3267'], aretes: ['01', '26', '47'], sommets: ['4', '2', '7'] },
    { nom: 'solide à quatre faces', fait: function (S) { return { sommets: [[0, 0, 0], [2.6, 1.2, 4.4], [2.4, 4.2, 0], [5.6, 0, 0]], faces: [[0, 2, 3], [0, 1, 2], [1, 2, 3], [0, 1, 3]] }; }, faces: ['012', '123', '013'], aretes: ['01', '13', '23'], sommets: ['0', '1', '2'] },
    { nom: 'solide à cinq faces', fait: function (S) { return S.prisme([[0, 2], [3.6, 0], [4.4, 3]], 6); }, faces: ['1254', '012', '0253'], aretes: ['01', '35', '14'], sommets: ['0', '4', '3'] },
    { nom: 'solide à sept faces', fait: function (S) { return S.prisme([[0, 2.6], [.6, 0], [3.6, 0], [4.4, 2.2], [2.4, 3.6]], 6); }, faces: ['01234', '0495', '2387'], aretes: ['01', '16', '59'], sommets: ['8', '6', '2'] },
    { nom: 'cube', fait: function (S) { return renumeroter(S.pave(4, 4, 4), [4, 5, 6, 7, 0, 1, 2, 3]); }, faces: ['1265', '4567', '0154'], aretes: ['01', '56', '37'], sommets: ['5', '7', '0'] }
  ];
  // ordre[i] : rang, dans le pavé de base, du sommet qui porte la lettre i.
  function renumeroter(p, ordre) {
    return { sommets: ordre.map(function (r) { return p.sommets[r]; }), faces: p.faces.map(function (f) { return f.map(function (r) { return ordre.indexOf(r); }); }) };
  }
  const NATURES = { face: 'une face', arete: 'une arête', sommet: 'un sommet' };
  const lire = function (q) { return q.rangs.split('').map(function (r) { return q.lettres[r]; }).join(''); };

  const exo = {
    id: '6G7s1ex2',
    titre: 'Nommer faces, arêtes et sommets',
    questions: 5,
    essais: 2,
    modules: ['figures', 'exercices/communs/6G7solides'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète : choisis dans la liste et écris le nom !' },
    messages: { notation: 'Notation incorrecte !', nature: 'Ce n’est pas ce genre d’élément !', faux: 'Faux !' },
    // Deux faces, deux arêtes et un sommet, répartis au hasard entre les cinq solides.
    preparer: function (alea) { return alea.melange(['face', 'face', 'arete', 'arete', 'sommet']); },
    tirer: function (numero, alea, partie) {
      const s = SOLIDES[numero - 1], nature = partie.serie[numero - 1], debut = alea.entier(65, 79), n = [8, 4, 6, 10, 8][numero - 1], lettres = [];
      for (let i = 0; i < n; i++) lettres.push(String.fromCharCode(debut + i));
      return { solide: numero - 1, nature: nature, lettres: lettres, rangs: alea.un(s[nature + 's']) };
    },
    noms: function (q) {
      const l = lire(q);
      return q.nature === 'sommet' ? [l] : q.nature === 'arete' ? MEP.solides.nomsArete('[' + l + ']') : MEP.solides.nomsFace(l);
    },
    verifier: function (q, r) {
      if (!r.nom) return r.nature ? 'incomplet' : 'vide';
      if (!r.nature) return 'incomplet';
      if (r.nature !== q.nature) return 'nature';
      if (exo.noms(q).indexOf(r.nom) >= 0) return 'juste';
      // Arête sans crochets (ou mal fermée), face ou sommet avec crochets.
      return q.nature === 'arete' ? /^\[[A-Z]{2}\]$/.test(r.nom) ? 'faux' : 'notation' : /[[\]]/.test(r.nom) ? 'notation' : 'faux';
    },
    autresJustes: function (q) { return exo.noms(q).slice(1).map(function (n) { return { nature: q.nature, nom: n }; }); },
    solution: function (q) { return { nature: q.nature, nom: exo.noms(q)[0] }; },
    explication: function (q) {
      const n = exo.noms(q)[0];
      if (q.nature === 'sommet') return 'C’est le sommet ' + n + '.';
      if (q.nature === 'arete') return 'C’est l’arête ' + n + '. On peut aussi écrire ' + exo.noms(q)[1] + '. Une arête est un segment : son nom s’écrit entre crochets.';
      return 'C’est la face ' + n + '. On peut partir d’un autre sommet, si l’on suit le tour de la face : ' + exo.noms(q)[1] + ', par exemple.';
    },
    exemples: function (q) {
      const autre = q.nature === 'face' ? 'arete' : 'face', nom = exo.noms(q)[0], cas = [[{ nature: autre, nom: nom }, 'nature'], [{ nature: q.nature, nom: '' }, 'incomplet']];
      cas.push(q.nature === 'arete' ? [{ nature: 'arete', nom: lire(q) }, 'notation'] : [{ nature: q.nature, nom: '[' + nom + ']' }, 'notation']);
      if (q.nature === 'face' && nom.length > 3) cas.push([{ nature: 'face', nom: nom[1] + nom[0] + nom.slice(2) }, 'faux']);
      return cas;
    },
    consigne: function (q, champ) { return ['L’élément mis en évidence est ', champ('nature'), ' ', champ('nom')]; },
    saisie: {
      type: 'champs', max: 7, majuscules: true, touches: function (q) { return q.lettres.concat('[', ']'); },
      champs: { nature: { etiquette: 'Genre d’élément', choix: Object.keys(NATURES).map(function (n) { return [n, NATURES[n]]; }) }, nom: { etiquette: 'Nom de l’élément' } }
    },
    figure: function (q, zone) {
      const S = MEP.solides, s = SOLIDES[q.solide], solide = s.fait(S), r = q.rangs.split('').map(Number), o = { lettres: q.lettres };
      o[q.nature] = q.nature === 'sommet' ? r[0] : r;
      const svg = S.feuille(zone, 520, 380, s.nom + ' en perspective, avec un élément mis en évidence');
      S.dessiner(svg, solide, S.cadrer(solide, [45, 40, 430, 300]), o);
    },
    aide: function (zone) {
      const S = MEP.solides, solide = S.prisme([[0, 0], [4, 0], [1.4, 3.4]], 6), svg = S.feuille(zone, 380, 210, 'Solide UVWXYZ', 'schema');
      S.dessiner(svg, solide, S.cadrer(solide, [70, 30, 240, 145]), { lettres: 'UVWXYZ'.split('') });
      S.puces(zone, ['Un sommet est un point : son nom est une lettre. Exemple : U.',
        'Une arête est un segment : on écrit ses deux extrémités entre crochets. Exemple : [UV].',
        'Une face se nomme en suivant son contour, d’un sommet à son voisin. Exemple : la face UVYX. UYVX serait faux, car on traverserait la face.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
