/*
 * 2G4s2ex1.js — « Coordonnées, égalité (découverte) »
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
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s2ex1',
      titre: 'Coordonnées, égalité (découverte)',
      questions: 10,
      essais: 2,
      toujoursExpliquer: true, // l'original donne la propriété aussi après une réponse juste
      remarques: { vide: 'Il faut donner une réponse !', bouger: 'Tu n’as pas bougé le point !' },
      messages: { place: 'Ton point est mal placé !' },
      preparer: function (alea) {
        const a = [C.tirerSauf(alea, -10, 2, [0]), C.tirerSauf(alea, -7, 2, [0])], v = [alea.entier(2, 4), alea.entier(5, 7)], e = [a[0] + alea.entier(3, 5), a[1] - alea.entier(2, 4)];
        return { a: a, v: v, e: e, r: [alea.entier(-10, 3), alea.entier(-4, 11)], w: [alea.entier(5, 6), -alea.entier(4, 5)] };
      },
      tirer: function (numero, alea, partie) {
        const s = partie.serie, q = { numero: numero };
        if (numero < 5) return Object.assign(q, { a: s.a, v: s.v, e: s.e });
        if (numero < 7) return Object.assign(q, { a: [alea.entier(-4, 3), alea.entier(-3, 3)], v: [alea.entier(2, 6), alea.entier(5, 6)], n: numero === 5 ? alea.entier(5, 7) : alea.entier(2, 6) });
        if (numero < 9) return Object.assign(q, { a: [4, alea.entier(1, 2)], v: [alea.entier(2, 4), alea.entier(4, 5)] });
        return Object.assign(q, { a: s.r, v: s.w });
      },
      page: function (q) {
        const k = q.numero, a = q.a, v = q.v, e = q.e, plus = function (p, d) { return [p[0] + d[0], p[1] + d[1]]; }, b = plus(a, v), f = e && plus(e, v);
        const fl = function (p, r, nom, o) { return ['vecteur', p[0], p[1], r[0], r[1], nom].concat(o ? [o] : []); }, pt = function (p, n) { return ['point', p[0], p[1], n]; }, R = function (objets) { return C.repere(C.GRAND[0], C.GRAND[1], { objets: objets }); }, D = function (objets) { return C.dessin(R(objets)); };
        const chemin = function (p, r) { return [['segment', p[0], p[1], r[0], p[1], '', { style: 'tirets' }], ['segment', r[0], p[1], r[0], r[1], '', { style: 'tirets' }]]; }, AB = [fl(a, b, 'AB'), pt(a, 'A'), pt(b, 'B')], co = '(' + C.n(v[0]) + ' ; ' + C.n(v[1]) + ')';
        if (k === 1) return { texte: ['Pour aller de A vers B, on effectue une translation de {x} unités vers la droite, suivie d’une translation de {y} unités vers le haut.'], items: [C.nombres({ x: v[0], y: v[1] })], fig: D(AB), apres: D(chemin(a, b).concat(AB)),
          exp: ['On dit que ' + co + ' sont les coordonnées du vecteur de la translation qui transforme A en B : [[$vec(AB)$' + co + ']].'] };
        const EF = [fl(e || a, f || b, 'EF'), pt(e || a, 'E'), pt(f || b, 'F')];
        if (k === 2) return { texte: ['Place F, image de E dans la translation de vecteur $vec(AB)$, et complète :', 'Le déplacement de E vers F est le même que celui de A vers B, donc le vecteur $vec(EF)$ a pour coordonnées [[({x} ; {y})]].'],
          items: [C.point('F', f, function (p) { return p[0] === f[0] && p[1] === f[1]; }, { repere: R(AB), depart: { E: e, F: [12, 10] }, liens: [['vecteur', 'E', 'F']], correction: chemin(e, f) }), C.nombres({ x: v[0], y: v[1] })],
          special: function (r) { return r.F !== MEP.pointRepere(f) ? 'place' : ''; }, exp: ['Deux vecteurs égaux ont les mêmes coordonnées : [[$vec(AB)$' + co + ']] et [[$vec(EF)$' + co + ']].'] };
        if (k === 3) return { texte: ['Déplace l’extrémité du vecteur $vec(u)$ pour qu’il ait les mêmes coordonnées que $vec(AB)$ et $vec(EF)$.'],
          items: [C.point('U', v, function (p) { return p[0] === v[0] && p[1] === v[1]; }, { repere: Object.assign(R(AB.concat(EF)), { origine: '' }), depart: { O: [0, 0], U: [11, 8] }, liens: [['vecteur', 'O', 'U', 'u']], sansNoms: true })],
          special: function () { return 'place'; }, exp: ['L’origine de $vec(u)$ est O : pour que $vec(u)$ ait pour coordonnées ' + co + ', son extrémité est le point de coordonnées ' + co + '.'] };
        if (k === 4) return { texte: ['Le déplacement de l’origine de $vec(u)$ vers son extrémité résulte de la translation de ' + v[0] + ' unités vers la droite, suivie de la translation de ' + v[1] + ' unités vers le haut.', 'Par ce déplacement, l’image de A est {a} et celle de E est {e}.', 'Autrement dit [[$vec(u) = vec({A})$]] [[$= vec({E})$]]'],
          touches: ['A', 'B', 'E', 'F', 'O'], items: [(function () { const n = ['a', 'e', 'A', 'E'], sol = ['B', 'F', 'AB', 'EF'], c = {}; n.forEach(function (x, i) { c[x] = { max: sol[i].length, etiquette: i < 2 ? 'Point' : 'Vecteur, deux points' }; });
            return { genre: 'lettres', champs: n, sol: sol, justes: [], faux: [['F', 'B', 'AB', 'EF'], ['B', 'F', 'BA', 'EF']], juger: function (l) { const f = n.filter(function (x, i) { return l[i] !== sol[i]; }); return f.length ? { code: 'faux', fautes: f, nombre: f.length } : 'juste'; }, composant: { type: 'champs', majuscules: true, touches: ['A', 'B', 'E', 'F', 'O'], champs: c } }; })()], fig: D(AB.concat(EF, [fl([0, 0], v, 'u')])), apres: D(AB.concat(EF, [fl([0, 0], v, 'u')])), exp: ['L’image de A est B et celle de E est F : $vec(u) = vec(AB) = vec(EF)$. Ces trois vecteurs ont les mêmes coordonnées ' + co + '.'] };
        if (k < 7) {
          const x = k === 5, but = x ? [a[0] - q.n, b[1]] : [b[0], a[1] - q.n], i = x ? 0 : 1;
          return { texte: ['Déplace B pour que l’' + (x ? 'abscisse' : 'ordonnée') + ' du vecteur $vec(AB)$ soit égale à ' + C.n(-q.n) + ', et complète :', x ? 'Un déplacement vers la droite est repéré par une abscisse {p}, alors qu’un déplacement vers la gauche est repéré par une abscisse {n}.' : 'Un déplacement vers le haut est repéré par une ordonnée {p}, alors qu’un déplacement vers le bas est repéré par une ordonnée {n}.'],
            items: [C.point('B', but, function (p) { return p[i] - a[i] === -q.n; }, { repere: R([]), depart: { A: a, B: b }, liens: [['vecteur', 'A', 'B', 'AB']] }), C.listes({ p: 'positive', n: 'négative' }, ['positive', 'négative'])],
            special: function (r) { return C.place(r.B)[i] - a[i] !== -q.n ? 'place' : ''; },
            exp: [x ? 'B doit être à ' + q.n + ' unités à gauche de A : $x_B−x_A = ' + C.n(but[0]) + '−' + C.par(a[0]) + ' = ' + C.n(-q.n) + '$.' : 'B doit être ' + q.n + ' unités plus bas que A : $y_B−y_A = ' + C.n(but[1]) + '−' + C.par(a[1]) + ' = ' + C.n(-q.n) + '$.', x ? 'Vers la droite, l’abscisse est positive ; vers la gauche, elle est négative.' : 'Vers le haut, l’ordonnée est positive ; vers le bas, elle est négative.'] };
        }
        const dessin = C.dessin(C.repere([-2, 11], [-2, 9], { objets: AB })), calcul = C.calculVecteur('AB', a, b);
        if (k === 7) { const l = function (c, t) { return '$' + c + ' = ' + t + '$'; }, A = a, B = b;
          return { texte: ['Sélectionne les calculs qui donnent les coordonnées $x$ et $y$ du vecteur $vec(AB)$.', '{x}', '{y}'], fig: dessin, apres: dessin, exp: calcul,
            items: [C.choix('x', 'ba', [['ab', l('x', A[0] + '−' + B[0])], ['ba', l('x', B[0] + '−' + A[0])], ['som', l('x', B[0] + '+' + A[0])]], { colonnes: 3 }), C.choix('y', 'ba', [['som', l('y', B[1] + '+' + A[1])], ['ab', l('y', A[1] + '−' + B[1])], ['ba', l('y', B[1] + '−' + A[1])]], { colonnes: 3 })] };
        }
        if (k === 8) return { texte: ['Observe l’abscisse et l’ordonnée du vecteur $vec(AB)$, avec ' + C.pt('A', a[0], a[1]) + ' et ' + C.pt('B', b[0], b[1]) + '. Compare ces valeurs avec les résultats de ces calculs :', '[[$x_B−x_A = {x}$]]', '[[$y_B−y_A = {y}$]]'], items: [C.nombres({ x: v[0], y: v[1] })], fig: dessin, apres: dessin,
          exp: calcul.slice(0, 1).concat('Le vecteur $vec(AB)$ avec [[A($x_A$ ; $y_A$)]] et [[B($x_B$ ; $y_B$)]] a pour coordonnées [[($x_B−x_A$ ; $y_B−y_A$)]].') };
        const RS = [pt(a, 'R'), pt(b, 'S')], grand = [fl(a, b, 'RS')].concat(RS), sr = k === 10, n = sr ? 'SR' : 'RS', d = sr ? [-v[0], -v[1]] : v, texte = 'On a ' + C.pt('R', a[0], a[1]) + ' et ' + C.pt('S', b[0], b[1]) + '.';
        return { texte: [texte + (sr ? ' On a vu que [[$vec(RS)$' + co + ']].' : ''), 'Le vecteur $vec(' + n + ')$ a pour coordonnées [[($x_' + n[1] + '−x_' + n[0] + '$ ; $y_' + n[1] + '−y_' + n[0] + '$)]]. Donc ce vecteur a pour coordonnées :', '[[$vec(' + n + ')$({x} ; {y})]]'], items: [C.nombres({ x: d[0], y: d[1] })],
          fig: D(sr ? [fl(b, a, 'SR')].concat(RS) : grand), apres: D(sr ? [fl(b, a, 'SR')].concat(RS) : grand), exp: (sr ? C.calculVecteur('SR', b, a) : C.calculVecteur('RS', a, b)).concat(sr ? ['Les coordonnées de $vec(SR)$ sont les opposées de celles de $vec(RS)$.'] : []) };
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:440px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerRepere(d, C.repere([-6, 6], [-2, 5], { objets: [['segment', -4, -1, 1, -1, '', { style: 'tirets' }], ['segment', 1, -1, 1, 2, '', { style: 'tirets' }], ['vecteur', -4, -1, 1, 2, 'KL'], ['point', -4, -1, 'K'], ['point', 1, 2, 'L']] }));
        C.dire(zone, 'Pour aller de K vers L, on avance de 5 unités vers la droite, puis de 3 unités vers le haut : [[$vec(KL)$(5 ; 3)]]. Vers la gauche ou vers le bas, on compte négativement : [[$vec(LK)$(−5 ; −3)]].',
          'Avec les coordonnées des points : $x_L−x_K = 1−(−4) = 5$ et $y_L−y_K = 2−(−1) = 3$.', 'Deux vecteurs égaux ont les mêmes coordonnées.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
