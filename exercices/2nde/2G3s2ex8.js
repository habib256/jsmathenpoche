/*
 * 2G3s2ex8.js — « Vecteurs particuliers »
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
    const V = MEP.vecteurs2G3;
    const NULS = function (l) { // les vecteurs nuls des deuxième et troisième points, dans n'importe quel ordre
      const bons = [l[1] + l[1], l[2] + l[2]];
      return {
        genre: 'vec', champs: ['a', 'b'], sol: bons, justes: [[bons[1], bons[0]]], faux: [[l[1] + l[2], bons[1]], [bons[0], l[2] + l[1]], [bons[0], bons[0]], [l[0] + l[0], bons[1]], [l[1], bons[1]]],
        juger: function (v) {
          if (v.some(function (x) { return !/^[A-Z]{2}$/.test(x) || x.split('').some(function (c) { return l.indexOf(c) < 0; }); })) return 'ecriture';
          const f = ['a', 'b'].filter(function (c, i) { return v[i][0] !== v[i][1]; });
          return f.length ? { code: 'faux', fautes: f, nombre: f.length } : v[0] === v[1] || v.indexOf(l[0] + l[0]) >= 0 ? 'facile' : 'juste';
        }
      };
    };
    const CASES = function (champ, bons, choix) {
      const ids = choix.map(function (c) { return c[0]; });
      return {
        genre: 'cases', codes: true, champs: [champ], sol: [bons], justes: [], faux: [[bons.slice(1)], [ids], [ids.filter(function (c) { return bons.indexOf(c) < 0; })]],
        composant: { type: 'cases', choix: choix, colonnes: 4 },
        juger: function (v) { const n = ids.filter(function (c) { return (bons.indexOf(c) >= 0) !== (v[0].indexOf(c) >= 0); }).length; return n ? { code: 'cases', nombre: n } : 'juste'; }
      };
    };
    const exo = V.exercice({
      id: '2G3s2ex8',
      titre: 'Vecteurs particuliers',
      questions: 5,
      tirer: function (numero, alea) {
        return { l: V.lettres(alea, 7, ['A', 'B', 'O']), numero: numero, ordre: alea.melange(numero < 4 ? [0, 1, 2] : [0, 1, 2, 3, 4, 5, 6]) };
      },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, k = q.numero;
        if (k < 4) return {
          texte: ['Lis la définition, puis complète :'].concat(q.ordre.map(function (i) { return n(['L’opposé du vecteur $vec(12)$ est le vecteur $−vec({a})$.', '$vec(34)$ est l’opposé du vecteur $vec({b})$.', '$−vec(56) = vec({c})$'][i]); })),
          touches: q.l.slice(0, 6).sort(),
          fig: function (zone) {
            V.dessiner(zone, { P: { A: [150, 80], B: [590, 30] }, taille: [740, 105], fleches: ['AB'], titre: 'Vecteur AB' });
            V.dire(zone, 'La translation de vecteur $vec(BA)$ se fait dans la même direction et de la même longueur que celle de vecteur $vec(AB)$, mais dans le sens contraire. On dit que le vecteur $vec(BA)$ est l’opposé du vecteur $vec(AB)$ et on note :');
            zone.append(MEP.formule('vec(BA) = −vec(AB)', null, { bloc: true }));
          },
          items: q.ordre.map(function (i) { const p = V.libres({ l: q.l.slice(2 * i, 2 * i + 2) }); return i ? V.vec(p, 'abc'[i], n(['', '43', '65'][i])) : V.vec(p, 'a', n('12')); }),
          exp: [n('Pour écrire l’opposé d’un vecteur, on échange les deux lettres, ou bien on met un signe − devant : l’opposé de $vec(12)$ est $−vec(12) = vec(21)$ ; $vec(34) = −vec(43)$ ; $−vec(56) = vec(65)$.')]
        };
        if (k === 4) return {
          fig: function (zone) { V.dire(zone, 'La translation qui transforme un point A en lui-même ne déplace rien. On note $vec(AA) = vec(0)$, et ce vecteur s’appelle le vecteur nul.'); },
          texte: ['Lis la définition.', n('Complète avec les points 2 et 3 :'), n('$vec(11) = vec({a}) = vec({b}) = vec(0)$')],
          items: [NULS(q.l.slice(0, 3))], touches: q.l.slice(0, 3).sort(),
          exp: [n('Quand l’origine et l’extrémité sont le même point, rien ne se déplace : $vec(11) = vec(22) = vec(33) = vec(0)$.')]
        };
        const nuls = [1, 2, 5], choix = q.ordre.map(function (i) { return ['v' + i, MEP.formule(n(['vec(12)', 'vec(0)', 'vec(11)', 'vec(33’)', 'vec(45)', 'vec(55)', 'vec(67)'][i]))]; });
        const bons = q.ordre.filter(function (i) { return nuls.indexOf(i) >= 0; }).map(function (i) { return 'v' + i; });
        return {
          texte: ['Deux lettres différentes désignent des points distincts du plan. Sélectionne tous les représentants du vecteur nul :'],
          items: [CASES('reponse', bons, choix)],
          exp: [n('Aller d’un point à lui-même, c’est ne pas bouger : $vec(11) = vec(55) = vec(0)$. Attention : 3 et 3’ sont deux points distincts, donc $vec(33’)$ n’est pas égal à $vec(0)$.')]
        };
      },
      remarques: { facile: 'Utilise les points demandés, une fois chacun !' },
      messages: { cases: function (q, r) { const p = V.juger(exo.page(q), r); return V.erreurs(p.nombre); } },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [60, 80], S: [330, 30], T: [60, 130], U: [330, 80] }, taille: [390, 155], fleches: ['RS', 'UT'], teintes: [0, 1], titre: 'Vecteurs RS et UT, de sens contraires' });
        V.puces(zone, ['$vec(RS)$ et $vec(UT)$ ont la même direction et la même longueur, mais des sens contraires : ils sont opposés, $vec(UT) = −vec(RS)$.', 'Échanger l’origine et l’extrémité donne l’opposé : $vec(SR) = −vec(RS)$.', 'Aller d’un point à lui-même, c’est ne pas bouger : $vec(RR) = vec(0)$.', 'Pour aller d’un point à un autre point distinct, il faut bouger : le vecteur n’est pas nul.']);
      }
    });
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
