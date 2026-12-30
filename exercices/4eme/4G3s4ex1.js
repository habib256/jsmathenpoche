/*
 * 4G3s4ex1.js — « Découverte »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3tangentes'];
  const O = [200, 210]; // centre du cercle sur la feuille
  const points = function (q, l) { return l < q.r ? '2' : l === q.r ? '1' : '0'; };
  const solutions = function (q) { const s = {}; q.l.forEach(function (l, i) { s['n' + i] = points(q, l); }); return s; };
  const fautes = function (q, t) { const s = solutions(q); return Object.keys(s).filter(function (k) { return t[k] !== s[k]; }).length; };
  // Point mobile sur l'horizontale de O, au millimètre ; la droite passe par ce point, perpendiculaire à (OA).
  const glisser = function (q) {
    const Q = MEP.q3, a = q.n.A, lieu = function (e) { return [O[0] + 3 * e.d, O[1]]; };
    return Q.mobile({ libre: true, etat: { d: q.depart }, but: { d: q.r }, mobiles: [a],
      points: function (e) { const P = { O: O }; P[a] = lieu(e); return P; },
      bouger: function (e, n, p) { const f = Q.fleche(p, lieu(e)), d = f ? e.d + (f[0] > 0 ? 1 : f[0] < 0 ? -1 : 0) : Math.round((p[0] - O[0]) / 3); return { d: Math.max(6, Math.min(80, d)) }; },
      lignes: function (P) { return [[P[a], 90]]; },
      dessin: function (P) { const f = { segments: ['O' + a], cercles: [[O, [O[0] + 3 * q.r, O[1]]]], croix: ['O', a], droits: ['O' + a + 'z'], lettres: { O: [-18, 0], z: null } }; f.lettres[a] = [24, 20]; P.z = [P[a][0], 100]; return f; },
      mesures: function (P) { return ['O' + a + ' = ' + Q.cm(Math.round((P[a][0] - O[0]) / 3))]; } });
  };
  // Questions 4 et 5 : la figure obtenue, sans rien à déplacer.
  const fixe = function (q) {
    const A = [O[0] + 3 * q.r, O[1]];
    return { outils: [], modes: [], objets: [{ type: 'cercle', centre: O, rayon: 3 * q.r }, MEP.g3.seg(O, A), MEP.g3.droite(A, [A[0], 300]), { type: 'point', p: O, nom: 'O', lettre: [-18, 0] }, { type: 'point', p: A, nom: q.n.A, lettre: [18, 16] }] };
  };
  const longueur = function (q, sous, sur) { MEP.g3.ecrire([O[0] + 1.5 * q.r, 228], MEP.q3.cm(q.r), sur); if (q.genre === 'phrase') MEP.g3.ecrire([O[0] + 3 * q.r + 16, 60], 'x', sur); };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s4ex1',
      titre: 'Découverte',
      questions: 5,
      modules: Q.modules.concat('tableaux'),
      codes: ['une', 'deux'],
      messages: { nombre: function (q, r) { const n = fautes(q, r.texte); return n === 1 ? 'Faux ! Il y a une erreur dans le tableau.' : 'Faux ! Il y a ' + n + ' erreurs dans le tableau.'; } },
      preparer: function (alea) { // le même cercle pour les cinq questions ; longueurs en millimètres
        const r = alea.entier(24, 38), l = alea.parmi(2, [6, 8, 10, 12, 14]).map(function (d) { return r - d; }).concat(r, alea.parmi(2, [6, 8, 10, 12, 14]).map(function (d) { return r + d; }));
        return { r: r, l: alea.melange(l), n: { A: alea.un('ABCDEFGKLM'.split('')) } };
      },
      tirer: function (numero, alea, partie) {
        const q = Object.assign({ genre: ['tableau', 'longueur', 'tourner', 'phrase', 'distance'][numero - 1] }, partie.serie);
        if (numero < 3) do q.depart = alea.entier(12, 55); while (Math.abs(q.depart - q.r) < 4);
        if (numero === 3) q.angle = alea.un([alea.entier(40, 70), alea.entier(110, 140)]);
        if (numero === 4) q.ordre = alea.melange(['perpendiculaires', 'parallèles', 'confondues']);
        return q;
      },
      genres: {
        tableau: {
          vide: 'Il faut compléter tout le tableau !',
          consigne: function (q, champ) {
            const a = q.n.A;
            return ['Le cercle a pour rayon ' + Q.cm(q.r) + '. Déplace le point ' + a + '. La droite tracée reste perpendiculaire à (O' + a + '). Complète le tableau avec le nombre de points d’intersection de cette droite et du cercle.',
              MEP.tableauDonnees([['O' + a, 'Points d’intersection']].concat(q.l.map(function (l, i) { return [Q.cm(l), champ('n' + i)]; })))];
          },
          saisie: function (q) { const c = {}; q.l.forEach(function (l, i) { c['n' + i] = { max: 1, etiquette: 'Nombre de points pour ' + Q.cm(l) }; }); return { type: 'champs', touches: ['0', '1', '2'], champs: c }; },
          solution: function (q) { const s = {}; q.l.forEach(function (l, i) { s['n' + i] = points(q, l); }); return s; },
          ecrits: function (q) {
            const s = solutions(q), f = function (k) { const x = Object.assign({}, s); k.forEach(function (n) { x[n] = x[n] === '2' ? '0' : '2'; }); return x; };
            return [[f(['n0']), 'nombre'], [f(['n0', 'n3']), 'nombre'], [Object.assign({}, s, { n2: '' }), 'vide']];
          },
          verifier: function (q, r) { const t = r.texte || {}; return q.l.some(function (l, i) { return !t['n' + i]; }) ? 'vide' : fautes(q, t) ? 'nombre' : 'juste'; },
          mobile: glisser,
          etapes: function (q) { return [{ texte: 'Quand O' + q.n.A + ' est égale au rayon, ' + Q.cm(q.r) + ', la droite et le cercle ont un seul point commun.' }]; },
          explication: function (q) { return 'Le rayon mesure ' + Q.cm(q.r) + '. Si O' + q.n.A + ' est plus petite, il y a 2 points ; si elle est égale au rayon, 1 point ; si elle est plus grande, aucun.'; }
        },
        longueur: {
          consigne: function (q, champ) { return ['Pour que la droite et le cercle n’aient qu’un seul point d’intersection, il faut que O' + q.n.A + ' = ', champ('reponse'), ' cm.']; },
          saisie: function () { return { type: 'champs', touches: Q.PAVE, max: 5 }; },
          solution: function (q) { return MEP.decimal(q.r, 1).texte(); },
          ecrits: function (q) { return [[MEP.decimal(q.r + 3, 1).texte(), 'faux'], [MEP.decimal(q.r - 5, 1).texte(), 'faux'], ['', 'vide'], ['2,,', 'ecriture']]; },
          verifier: function (q, r) { return Q.jugerNombre(r.texte, q.r * 10, 0); },
          mobile: glisser,
          etapes: function (q) { return [{ texte: 'O' + q.n.A + ' est égale au rayon du cercle : ' + Q.cm(q.r) + '. La droite est tangente au cercle.' }]; },
          explication: function (q) { return 'Le rayon du cercle mesure ' + Q.cm(q.r) + '.'; }
        },
        tourner: {
          vide: 'Il faut faire tourner la droite !',
          consigne: function (q) { return 'Ici, O' + q.n.A + ' = ' + Q.cm(q.r) + '. Fais tourner la droite (' + q.n.A + 'x), avec le rond, pour qu’elle ne coupe le cercle qu’en un seul point.'; },
          mobile: function (q) {
            const A = [O[0] + 3 * q.r, O[1]], a = q.n.A;
            return Q.mobile({ etat: { a: q.angle }, but: { a: 90 }, mobiles: ['x'], noms: { x: 'le rond de la droite' },
              points: function (e) { const P = { O: O }; P[a] = A; P.x = MEP.polaire(A[0], A[1], 130, 180 + e.a); return P; },
              bouger: function (e, n, p) {
                const c = MEP.polaire(A[0], A[1], 130, 180 + e.a), f = Q.fleche(p, c), t = (180 + e.a + 90) * Math.PI / 180;
                const v = f ? e.a + (f[0] * Math.cos(t) + f[1] * Math.sin(t) > 0 ? 1 : -1) : Math.round(MEP.geo.ecartAngle(180, MEP.direction(A, p)));
                return { a: Math.max(12, Math.min(168, v)) };
              },
              lignes: function (P) { return [[A, MEP.direction(A, P.x)]]; },
              dessin: function (P) { const f = { segments: ['O' + a], cercles: [[O, A]], croix: ['O', a], lettres: { O: [-18, 0] }, angles: {} }; f.lettres[a] = [22, 16]; f.angles['O' + a + 'x'] = { rayon: 26 }; f.textes = [[[(O[0] + A[0]) / 2, 226], Q.cm(q.r)]]; return f; },
              mesures: function (P) { return ['angle O' + a + 'x : ' + Math.round(MEP.geo.angle(O, A, P.x)) + '°']; } });
          },
          jugerMobile: function (q, P, e) { return e.a === 90 ? 'juste' : 'faux'; },
          etapes: function (q) { return [{ texte: 'La droite (' + q.n.A + 'x) est perpendiculaire à (O' + q.n.A + ') : elle ne coupe le cercle qu’en ' + q.n.A + '.' }]; },
          explication: function () { return 'Pour un autre angle, la droite recoupe le cercle en un deuxième point.'; }
        },
        phrase: {
          vide: 'Il faut compléter les deux réponses !',
          consigne: function (q, champ) { const a = q.n.A; return ['Si la droite (' + a + 'x) coupe le cercle en un seul point, ' + a + ', alors les droites (' + a + 'x) et (O' + a + ') sont ', champ('mot'), ' et O' + a + ' = ', champ('nombre'), ' cm.']; },
          saisie: function (q) { return { type: 'champs', touches: Q.PAVE, champs: { mot: Q.liste(q.ordre), nombre: { max: 5, etiquette: 'Longueur en centimètres' } } }; },
          solution: function (q) { return { mot: 'perpendiculaires', nombre: MEP.decimal(q.r, 1).texte() }; },
          ecrits: function (q) { const v = MEP.decimal(q.r, 1).texte(), w = MEP.decimal(2 * q.r, 1).texte(); return [[{ mot: 'parallèles', nombre: v }, 'une'], [{ mot: 'perpendiculaires', nombre: w }, 'une'], [{ mot: 'confondues', nombre: w }, 'deux'], [{ mot: '', nombre: v }, 'vide'], [{ mot: 'perpendiculaires', nombre: ',' }, 'ecriture']]; },
          verifier: function (q, r) {
            const t = r.texte || {}, n = Q.jugerNombre(t.nombre, q.r * 10, 0);
            if (!t.mot || n === 'vide') return 'vide';
            if (n === 'ecriture') return n;
            return ['juste', 'une', 'deux'][(t.mot === 'perpendiculaires' ? 0 : 1) + (n === 'juste' ? 0 : 1)];
          },
          plan: fixe, decor: longueur,
          etapes: function (q) { return [{ texte: 'La droite (' + q.n.A + 'x) est la tangente au cercle en ' + q.n.A + ' : elle est perpendiculaire au rayon [O' + q.n.A + '].' }]; },
          explication: function (q) { return 'La longueur O' + q.n.A + ' est le rayon du cercle.'; }
        },
        distance: {
          consigne: function (q, champ) { return ['Une droite coupe ce cercle en un seul point lorsque la distance entre cette droite et le centre du cercle est exactement égale à ', champ('reponse'), ' cm.']; },
          saisie: function () { return { type: 'champs', touches: Q.PAVE, max: 5 }; },
          solution: function (q) { return MEP.decimal(q.r, 1).texte(); },
          ecrits: function (q) { return [[MEP.decimal(2 * q.r, 1).texte(), 'faux'], ['0', 'faux'], ['', 'vide']]; },
          verifier: function (q, r) { return Q.jugerNombre(r.texte, q.r * 10, 0); },
          plan: fixe, decor: longueur,
          etapes: function (q) { return [{ texte: 'La distance de O à la droite est O' + q.n.A + ' : c’est le rayon du cercle, ' + Q.cm(q.r) + '.' }]; },
          explication: function () { return 'Une droite est tangente à un cercle quand sa distance au centre est égale au rayon.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.tangente(), 'Une droite est placée perpendiculairement à (OM), au point M. On compare OM et le rayon d’un cercle de centre O. Exemple avec un rayon de 6,3 cm :',
          ['OM est plus petite que 6,3 cm : la droite coupe le cercle en deux points.', 'OM est égale à 6,3 cm : la droite touche le cercle en un seul point. Elle est tangente au cercle.', 'OM est plus grande que 6,3 cm : la droite ne coupe pas le cercle.', 'Si M est sur le cercle et si la droite n’est pas perpendiculaire à (OM), elle recoupe le cercle en un autre point.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
