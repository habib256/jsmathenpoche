/*
 * 2G3s5ex6.js — « Parallélogramme, milieu (niveau 2) »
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
    const PTS = { A: [0, 0], B: [7, 1], C: [3, 11], M: [-7, -1] }; // A milieu de [BM]
    const triangle = function (l) { return { A: W.point(l[0]), B: W.point(l[1]), C: W.point(l[2]), t: ['polygone', 'A', 'B', 'C'] }; };
    const premiere = function (q) { return { objets: triangle(q.un), mobiles: ['A', 'B', 'C'], accepte: W.ouvert('A', 'B', 'C', 40), titre: 'Triangle ABC' }; };
    const troisieme = function (q) { return { objets: triangle(q.deux), mobiles: ['A', 'B', 'C'], accepte: W.ouvert('A', 'B', 'C', 40), titre: 'Triangle ABC' }; };
    const milieux = function (q, fini) { // I milieu de [BC] et de [AD]
      const f = premiere(q);
      Object.assign(f.objets, { I: ['milieu', 'B', 'C'], D: ['symetrique', 'A', 'I'], a: ['segment', 'A', 'D'], b: ['codage', 'I', 'B', 1], c: ['codage', 'I', 'C', 1], d: ['codage', 'I', 'A', 2], e: ['codage', 'I', 'D', 2] });
      if (fini) f.objets.p = ['polygone', 'A', 'B', 'D', 'C', { style: '1' }];
      return Object.assign(f, { garder: ['D'], titre: 'Triangle ABC, I milieu de [BC] et de [AD]' });
    };
    const somme = function (q, fini) { // CM = BA + CA
      const f = troisieme(q);
      Object.assign(f.objets, { N: ['image', 'C', 'translation', 'B', 'A', { cache: true, inerte: true }], M: ['symetrique', 'B', 'A'], u: ['vecteur', 'B', 'A', { style: '1' }], v: ['vecteur', 'C', 'A', { style: '2' }], w: ['vecteur', 'C', 'M', { style: '3' }] });
      if (fini === 'chemin') Object.assign(f.objets, { x: ['vecteur', 'C', 'N', { style: '1' }], y: ['vecteur', 'N', 'M', { style: '2' }] });
      if (fini === 'milieu') f.objets.x = ['vecteur', 'A', 'M', { style: '1' }];
      return Object.assign(f, { garder: ['M', 'N'], titre: 'Triangle ABC et point M' });
    };
    const DEUX = function () { return MEP.ecrireConstruction({ I: ['milieu', 'BC'], D: ['symetrique', 'A', 'I'] }); }, PAR = function () { return MEP.ecrireConstruction({ N: ['image', 'C', 'translation', 'B', 'A'], M: ['image', 'N', 'translation', 'C', 'A'] }); };
    const construire = function (q) {
      const un = q.numero === 1, d = un ? premiere(q) : troisieme(q), condition = un ? function (g) {
        if (!g.existe('I')) return 'pasI';
        if (!g.estMilieu('I', 'B', 'C')) return 'malI';
        return !g.existe('D') ? 'pasD' : g.estMilieu('I', 'A', 'D') || 'malD';
      } : function (g) { return !g.existe('M') ? 'pasM' : g.estMilieu('A', 'B', 'M') || 'malM'; };
      const item = V.surFigure('figure', { composant: { type: 'figure-dynamique:outils', outils: un ? ['milieu', 'symetrique', 'segment', 'nommer'] : ['translation', 'vecteur', 'nommer'], noms: un ? ['I', 'D'] : ['M', 'N'], depart: d }, sol: un ? DEUX() : PAR(), juger: function (r) { return MEP.verifierConstruction(d, r, condition); } });
      return Object.assign(item, { codes: true });
    };
    const exo = W.exercice({
      id: '2G3s5ex6',
      titre: 'Parallélogramme, milieu (niveau 2)',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      toujoursExpliquer: true,
      preparer: function (alea) {
        return {
          un: W.tirer(alea, 3, 3, function (p) { const I = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], D = W.plus(I, p[0], I); return W.dans(p.concat([I, D])) && W.ecartes(p.concat([I, D]), 2) && p; }),
          deux: W.tirer(alea, 3, 3, function (p) { const M = W.plus(p[0], p[1], p[0]), N = W.plus(p[2], p[1], p[0]); return W.dans(p.concat([M, N])) && W.ecartes(p.concat([M, N]), 2) && p; })
        };
      },
      tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, l: ['A', 'B', 'C'].concat(numero === 2 ? ['D', 'I'] : numero > 3 ? ['M'] : []) }, partie.serie); },
      page: function (q) {
        const NON = 'A, B et C sont trois points non alignés.';
        return [null, {
          texte: [NON, 'Construis les points I et D tels que : $vec(IB)+vec(IC) = vec(0)$ et $vec(DI) = vec(IA)$.'], items: [construire(q)],
          exp: ['$vec(IB)+vec(IC) = vec(0)$ : I est le milieu du segment [BC].', '$vec(DI) = vec(IA)$ : I est aussi le milieu de [AD]. D est le symétrique de A par la symétrie de centre I.']
        }, {
          texte: ['Complète la démonstration suivante.', '$vec(IB)+vec(IC) = vec(0)$, donc I est le {a} de {s}.', '$vec(DI) = vec(IA)$, donc I est le {b} de {t}.', 'Le quadrilatère ABDC a ses {d} [BC] et [AD] de même {c}.', 'Donc le quadrilatère ABDC est un {m}.'],
          items: [W.mot('a', 'milieu', 'sommet'), V.segment('s', 'BC', ['A', 'B', 'C', 'D', 'I']), W.mot('b', 'milieu', 'sommet'), V.segment('t', 'AD', ['A', 'B', 'C', 'D', 'I']), W.mot('d', 'diagonales', 'côtés'), W.mot('c', 'milieu', 'longueur'), W.mot('m', 'parallélogramme', 'rectangle')],
          fig: W.observer(milieux(q)), apres: W.observer(milieux(q, true)), exp: ['Le quadrilatère ABDC a ses diagonales [BC] et [AD] de même milieu I, donc c’est un parallélogramme.']
        }, {
          texte: [NON, 'Construis le point M tel que : $vec(CM) = vec(BA)+vec(CA)$.'], items: [construire(q)],
          exp: ['M est l’image du point C quand on fait l’une après l’autre les translations de vecteurs $vec(BA)$ et $vec(CA)$. L’ordre ne change rien.']
        }, {
          texte: [NON + ' On considère le point M tel que : $vec(CM) = vec(BA)+vec(CA)$. Complète la démonstration.', 'D’après la relation de Chasles, $vec(AM) = vec(AC)+vec({a})$,', 'donc $vec(AM) = vec(AC)+vec({b})+vec({c})$', 'et enfin $vec(AM) = vec({d})$.'],
          items: [V.vec(PTS, 'a', 'CM'), W.parmi('vec', ['b', 'c'], [['BA', 'CA'], ['CA', 'BA']], [['AB', 'CA'], ['BA', 'AC'], ['BA', 'BA'], ['BM', 'CA']], { donnee: [['CA', 'AM'], ['CB', 'BM'], ['CM', 'AA'], ['CM', 'BB'], ['CM', 'CC'], ['CM', 'MM']].reduce(function (l, e) { return l.concat([e, [e[1], e[0]]]); }, []) }), V.vec(PTS, 'd', 'BA', 'AM')],
          fig: W.observer(somme(q)), apres: W.observer(somme(q, 'chemin')), exp: ['$vec(AM) = vec(AC)+vec(CM) = vec(AC)+vec(BA)+vec(CA)$. Or $vec(AC)+vec(CA) = vec(0)$, donc $vec(AM) = vec(BA)$.']
        }, {
          texte: [NON + ' On considère le point M tel que : $vec(CM) = vec(BA)+vec(CA)$.', 'On a démontré précédemment que : $vec(AM) = vec(BA)$. Complète la démonstration.', '$vec(AM) = vec(BA)$, donc A est le {a} de {s},', 'donc B et M sont {b} par rapport à A.'],
          items: [W.mot('a', 'milieu', 'sommet'), V.segment('s', 'BM', ['A', 'B', 'M']), W.mot('b', 'symétriques', 'parallèles')],
          fig: W.observer(somme(q)), apres: W.observer(somme(q, 'milieu')), exp: ['$vec(BA) = vec(AM)$ : A est le milieu du segment [BM], donc B et M sont symétriques par rapport à A.']
        }][q.numero];
      },
      remarques: {
        vide: function (q) { return q.numero === 1 ? 'Il faut construire les points I et D !' : q.numero === 3 ? 'Il faut construire le point M !' : 'Il faut compléter la phrase !'; },
        pasI: 'Je ne vois pas le point I ! Donne-lui son nom avec l’outil « Nommer ».', pasD: 'Je ne vois pas le point D ! Donne-lui son nom avec l’outil « Nommer ».', pasM: 'Je ne vois pas le point M ! Donne-lui son nom avec l’outil « Nommer ».',
        donnee: 'C’est vrai, mais utilise l’égalité qui définit le point M !', facile: 'Oui, mais ce serait trop facile ! Trouve un autre vecteur !'
      },
      messages: { malI: 'Faux ! Le point I est mal placé !', malD: 'Faux ! Le point D est mal placé !', malM: 'Faux ! Le point M est mal placé !', deforme: 'Faux ! Ta construction ne reste pas juste quand on déplace A, B ou C : utilise les outils !' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [60, 100], K: [195, 65], S: [330, 30] }, taille: [390, 130], fleches: ['RK', 'KS'], teintes: [0, 1], titre: 'K milieu de [RS], vecteurs RK et KS' });
        V.puces(zone, ['$vec(RK) = vec(KS)$ : K est le milieu de [RS], et S est le symétrique de R par la symétrie de centre K. On peut aussi écrire $vec(KR)+vec(KS) = vec(0)$.', 'Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.', 'Pour placer T tel que $vec(RT) = vec(u)+vec(v)$, on prend l’image de R par la translation de vecteur $vec(u)$, puis l’image du point obtenu par la translation de vecteur $vec(v)$.', 'Relation de Chasles : $vec(RT) = vec(RS)+vec(ST)$. Deux vecteurs opposés s’annulent : $vec(RS)+vec(SR) = vec(0)$.']);
      }
    });
    // Les cas des deux constructions sont dans tests/constructions/2G3s5ex6.js.
    const autres = exo.exemples;
    exo.exemples = function (q) { return q.numero === 1 || q.numero === 3 ? [] : autres(q); };
    exo.departDe = function (q) { return q.numero === 1 ? premiere(q) : troisieme(q); };
    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else ['exercices/communs/2G3s1vecteurs', 'exercices/communs/2G3s4preuves'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
