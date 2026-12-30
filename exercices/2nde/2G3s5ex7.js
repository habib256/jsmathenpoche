/*
 * 2G3s5ex7.js — « Centre de gravité »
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
    const V = MEP.vecteurs2G3, W = MEP.preuves2G3;
    const PTS = { A: [0, 0], B: [30, 6], C: [12, 30], I: [21, 18], J: [6, 15], G: [14, 12], K: [28, 24] }; // I et J milieux, G centre de gravité, K symétrique de G
    const POINTS = ['A', 'B', 'C', 'I', 'J', 'G', 'K'], sans = function (l) { const o = {}; l.split('').forEach(function (n) { o[n] = PTS[n]; }); return o; };
    const NOMS = [['cercle', 'le centre du cercle circonscrit'], ['ortho', 'l’orthocentre'], ['gravite', 'le centre de gravité'], ['inscrit', 'le centre du cercle inscrit']];
    // Les autres égalités de longueurs vraies pour tout triangle ABC.
    const DEUX = function (s) { return [s, s[1] + s[0]]; }, COTES = [].concat.apply([], POINTS.map(function (a, i) { return POINTS.slice(i + 1).map(function (b) { return a + b; }); }));
    const VRAIES = COTES.map(function (s) { return [s, s]; }).concat([['GI', 'IK'], ['BI', 'CI'], ['AJ', 'CJ'], ['GB', 'CK'], ['GC', 'BK']]).reduce(function (l, e) {
      DEUX(e[0]).forEach(function (x) { DEUX(e[1]).forEach(function (y) { l.push([x, y]); if (e[0] !== e[1]) l.push([y, x]); }); });
      return l;
    }, []);
    const figure = function (q, avecK, fini) {
      const p = q.P, o = { A: W.point(p[0]), B: W.point(p[1]), C: W.point(p[2]), t: ['polygone', 'A', 'B', 'C'], I: ['milieu', 'B', 'C'], J: ['milieu', 'A', 'C'], a: ['codage', 'I', 'B', 1], b: ['codage', 'I', 'C', 1], c: ['codage', 'J', 'A', 2], d: ['codage', 'J', 'C', 2] };
      if (avecK) Object.assign(o, { m: ['segment', 'A', 'I', { style: 'tirets' }], n: ['segment', 'B', 'J', { style: 'tirets' }] }); else Object.assign(o, { m: ['droite', 'A', 'I', { style: 'tirets' }], n: ['droite', 'B', 'J', { style: 'tirets' }] });
      o.G = ['intersection', 'm', 'n'];
      if (avecK) Object.assign(o, { K: ['symetrique', 'G', 'I'], e: ['segment', 'I', 'K', { style: 'tirets' }], p: ['polygone', 'G', 'B', 'K', 'C', { style: '1' }] });
      if (fini === 'para') Object.assign(o, { u: ['vecteur', 'G', 'B', { style: '1' }], v: ['vecteur', 'C', 'K', { style: '1' }], w: ['vecteur', 'G', 'K', { style: '2' }] });
      if (fini === 'trois') Object.assign(o, { u: ['vecteur', 'G', 'A', { style: '1' }], v: ['vecteur', 'G', 'B', { style: '2' }], w: ['vecteur', 'G', 'C', { style: '3' }] });
      return { objets: o, mobiles: ['A', 'B', 'C'], garder: avecK ? ['K'] : [], accepte: W.ouvert('A', 'B', 'C', 60), titre: 'Triangle ABC, I milieu de [BC], J milieu de [AC]' + (avecK ? ', K symétrique de G par rapport à I' : '') };
    };
    return W.exercice({
      id: '2G3s5ex7',
      titre: 'Centre de gravité',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      toujoursExpliquer: true,
      preparer: function (alea) {
        return { choix: alea.melange(NOMS), P: W.tirer(alea, 3, 4, function (p) { const I = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], G = [(2 * I[0] + p[0][0]) / 3, (2 * I[1] + p[0][1]) / 3], K = W.plus(I, G, I); return W.dans(p.concat([K])) && W.distance(G, I) >= 1.3 && p; }) };
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, l: POINTS.slice() }, partie.serie); },
      page: function (q) {
        const ABC = 'ABC est un triangle, I est le milieu du côté [BC], J est le milieu du côté [AC]. G est le point d’intersection des droites (AI) et (BJ).';
        return [null, {
          texte: [ABC, 'G est {p} du triangle ABC.', 'Complète l’égalité de longueurs : AG = {n} × GI.'], chiffres: true, touches: [],
          items: [W.liste('p', 'gravite', q.choix), W.nombre('n', 2)], fig: W.observer(figure(q)),
          exp: ['(AI) et (BJ) sont deux médianes : elles se coupent au centre de gravité du triangle.', 'Le centre de gravité est aux deux tiers de chaque médiane à partir du sommet : AG = 2 × GI.']
        }, {
          texte: [ABC + ' K est le symétrique du point G par la symétrie de centre I.', 'Complète la démonstration suivante.', 'Le quadrilatère GBKC a ses {d} [GK] et [BC] de même {c}.', 'Donc le quadrilatère GBKC est un {m}.'],
          items: [W.mot('d', 'diagonales', 'côtés'), W.mot('c', 'milieu', 'longueur'), W.mot('m', 'parallélogramme', 'rectangle')], fig: W.observer(figure(q, true)),
          exp: ['I est le milieu de [BC], et aussi celui de [GK]. Les diagonales de GBKC ont le même milieu : c’est un parallélogramme.']
        }, {
          texte: ['On rappelle que : AG = 2 × GI. Complète la démonstration.', 'I est le milieu du segment [GK], donc GK = {n} × GI.', 'Or AG = 2 × GI, donc {a} = {b}.', 'Les points A, G et K sont alignés, donc G est le {m} du segment [AK],', 'donc $vec(GA) = vec({v})$.'], chiffres: true,
          items: [W.nombre('n', 2), W.parmi('longueur', ['a', 'b'], [].concat.apply([], ['GK', 'KG'].map(function (x) { return [].concat.apply([], ['GA', 'AG'].map(function (y) { return [[x, y], [y, x]]; })); })), [['GK', 'GI'], ['AK', 'GA'], ['GB', 'GC'], ['AI', 'GK']], { deja: VRAIES }), W.mot('m', 'milieu', 'sommet'), V.vec(PTS, 'v', 'KG', 'GA')], fig: W.observer(figure(q, true)),
          exp: ['GK = 2 × GI et AG = 2 × GI, donc GK = AG. G est entre A et K : c’est le milieu de [AK]. Donc $vec(GA) = vec(KG)$.']
        }, {
          texte: ['GBKC est un parallélogramme,', 'donc $vec(GB) = vec({a})$,', 'donc $vec(GB)+vec(GC) = vec({b})+vec(GC)$,', 'donc d’après la relation de Chasles, $vec(GB)+vec(GC) = vec({c})$.'],
          items: [V.vec(PTS, 'a', 'CK', 'GB'), V.vec(PTS, 'b', 'CK', 'GB'), V.vec(PTS, 'c', 'GK')], fig: W.observer(figure(q, true)), apres: W.observer(figure(q, true, 'para')),
          exp: ['$vec(GB) = vec(CK)$, donc $vec(GB)+vec(GC) = vec(CK)+vec(GC) = vec(GC)+vec(CK) = vec(GK)$.']
        }, {
          texte: ['On rappelle que : $vec(GA) = vec(KG)$ et $vec(GB)+vec(GC) = vec(GK)$.', 'Les vecteurs $vec(GK)$ et $vec(KG)$ sont {m},', 'donc $vec(GA)+vec(GB)+vec(GC) = vec({v})$.'],
          items: [W.mot('m', 'opposés', 'égaux'), W.vec(PTS, 'v', '0', [], { justes: ['KK', 'GG'] })], zero: true, fig: W.observer(figure(q, true)), apres: W.observer(figure(q, false, 'trois')),
          exp: ['$vec(GA)+vec(GB)+vec(GC) = vec(KG)+vec(GK) = vec(0)$.', 'Bilan : si G est le centre de gravité du triangle ABC, alors $vec(GA)+vec(GB)+vec(GC) = vec(0)$.']
        }][q.numero];
      },
      remarques: { liste: 'Il faut choisir une proposition !', facile: 'Oui, mais ce serait trop facile ! Trouve un autre vecteur !', deja: 'C’est vrai, mais utilise les deux égalités GK = 2 × GI et AG = 2 × GI !' },
      messages: { faux: function (q, r) { return q.numero === 1 && r.p !== 'gravite' ? 'Faux ! La proposition pour le point G est fausse !' : 'Faux !'; } },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [60, 40], S: [330, 20], T: [250, 170], L: [290, 95], N: [155, 105] }, taille: [400, 190], tour: 'RST', tirets: ['RL', 'SN'], codes: { SL: 1, LT: 1, RN: 2, NT: 2 }, titre: 'Triangle RST et deux médianes' });
        V.puces(zone, ['Une médiane passe par un sommet et par le milieu du côté opposé. Une hauteur passe par un sommet et est perpendiculaire au côté opposé. Une bissectrice partage un angle en deux angles égaux.', 'Les trois médianes se coupent en un point situé aux deux tiers de chacune, à partir du sommet.', 'Orthocentre : point commun des hauteurs. Centre du cercle circonscrit : point commun des médiatrices. Centre du cercle inscrit : point commun des bissectrices.', 'Deux points P et Q symétriques par rapport à un point O : O est le milieu de [PQ].', 'Dans un parallélogramme RSTU, $vec(RS) = vec(UT)$. Relation de Chasles : $vec(RS)+vec(ST) = vec(RT)$. Deux vecteurs opposés ont pour somme $vec(0)$.']);
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4preuves'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
