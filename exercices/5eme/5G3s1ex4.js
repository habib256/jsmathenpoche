/*
 * 5G3s1ex4.js — « Retrouver les éléments »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Les dix demandes de l'original, dans un ordre tiré au sort ; genre : sorte d'élément à toucher.
  const DEMANDES = {
    coteOppose: { genre: 'cote', texte: 'Touche le côté opposé au côté %x du quadrilatère %q.' },
    sommetOppose: { genre: 'sommet', texte: 'Touche le sommet opposé au sommet %x du quadrilatère %q.' },
    angleOppose: { genre: 'angle', texte: 'Touche l’angle opposé à l’angle %x du quadrilatère %q.' },
    coteSuivant: { genre: 'cote', texte: 'Touche un côté consécutif au côté %x du quadrilatère %q.' },
    sommetSuivant: { genre: 'sommet', texte: 'Touche un sommet consécutif au sommet %x du quadrilatère %q.' },
    angleSuivant: { genre: 'angle', texte: 'Touche un angle consécutif à l’angle %x du quadrilatère %q.' },
    sommets: { genre: 'sommet', nombre: 4, texte: 'Touche les quatre sommets du quadrilatère %q.' },
    cotes: { genre: 'cote', nombre: 4, texte: 'Touche les quatre côtés du quadrilatère %q.' },
    angles: { genre: 'angle', nombre: 4, texte: 'Touche les quatre angles du quadrilatère %q.' },
    diagonales: { genre: 'diagonale', nombre: 2, texte: 'Touche les deux diagonales du quadrilatère %q.' }
  };
  const genreDe = function (id) { return id.length === 1 ? 'sommet' : id[0] === 'a' ? 'angle' : id[0] === 'd' ? 'diagonale' : 'cote'; };
  // Identifiants des zones : A (sommet), AB (côté), aA (angle de sommet A), dAC (diagonale) ; dans l'ordre du contour.
  const liste = function (q, genre) {
    const n = q.nom;
    if (genre === 'diagonale') return ['d' + n[0] + n[2], 'd' + n[1] + n[3]];
    return [0, 1, 2, 3].map(function (i) { return genre === 'sommet' ? n[i] : genre === 'angle' ? 'a' + n[i] : n[i] + n[(i + 1) % 4]; });
  };
  const nomme = function (q, id) { // comme dans une phrase ; ^ABC^ reçoit un chapeau
    const g = genreDe(id), n = q.nom, i = n.indexOf(id[1]);
    return g === 'sommet' ? id : g === 'cote' ? '[' + id + ']' : g === 'diagonale' ? '[' + id.slice(1) + ']' : '^' + n[(i + 3) % 4] + n[i] + n[(i + 1) % 4] + '^';
  };
  const bonnes = function (q) { // plusieurs réponses possibles pour « consécutif »
    const d = DEMANDES[q.demande], l = liste(q, d.genre);
    if (d.nombre) return [l];
    return /Oppose/.test(q.demande) ? [[l[(q.rang + 2) % 4]]] : [[l[(q.rang + 1) % 4]], [l[(q.rang + 3) % 4]]];
  };
  const exo = {
    id: '5G3s1ex4',
    titre: 'Retrouver les éléments',
    essais: 2,
    modules: ['zones', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3s1figures', 'exercices/communs/5G3couleurs'],
    remarques: {
      vide: function (q) {
        const d = DEMANDES[q.demande], mots = { cote: 'côtés', sommet: 'sommets', angle: 'angles', diagonale: 'diagonales' };
        return d.nombre ? 'Il faut toucher les ' + (d.nombre === 4 ? 'quatre ' : 'deux ') + mots[d.genre] + ' !' : 'Il faut toucher un ' + (d.genre === 'cote' ? 'segment' : d.genre) + ' !';
      },
      nombre: function (q) { return 'Il faut toucher ' + (DEMANDES[q.demande].nombre === 4 ? 'quatre' : 'deux') + ' éléments, ni plus ni moins !'; }
    },
    messages: {
      confusion: function (q) { return 'Tu confonds ' + { cote: 'côtés consécutifs et côtés opposés', sommet: 'sommets consécutifs et sommets opposés', angle: 'angles consécutifs et angles opposés' }[DEMANDES[q.demande].genre] + ' !'; },
      diagonale: 'Tu confonds les diagonales et les côtés !',
      sommetcote: 'Tu confonds les sommets et les côtés !',
      sommetdiagonale: 'Tu confonds les sommets et les diagonales !',
      faux: 'Faux !'
    },
    preparer: function (alea) { return { demandes: alea.melange(Object.keys(DEMANDES)), formes: alea.melange(['convexe', 'convexe', 'convexe', 'rentrant', 'rentrant']) }; },
    tirer: function (numero, alea, partie) {
      const demande = partie.serie.demandes[numero - 1], rang = alea.entier(0, 3);
      // Pas d'angle rentrant quand on demande un angle.
      // Côtés assez longs pour que les quatre angles à toucher restent séparés.
      const angle = DEMANDES[demande].genre === 'angle';
      let q, p;
      do {
        q = MEP.g5q.tirer(alea, angle ? 'convexe' : partie.serie.formes[(numero - 1) % 5]);
        p = q.nom.split('').map(function (n) { return q.points[n]; });
      } while (angle && p.some(function (a, i) { return MEP.g3.distance(a, p[(i + 1) % 4]) < 135; }));
      // Lettres loin des côtés et des diagonales.
      q.nom.split('').forEach(function (n, i) { q.lettres[n] = MEP.couleurs5.lettreCentre(p[i], p.filter(function (a, j) { return j !== i; })).map(Math.round); });
      q.demande = demande; q.rang = rang; q.inverse = alea.entier(0, 1) === 1;
      return q;
    },
    verifier: function (q, r) {
      const d = DEMANDES[q.demande], t = r.zones ? r.zones.split(' ') : [], attendues = bonnes(q);
      if (!t.length) return 'vide';
      if (t.length !== (d.nombre || 1)) return 'nombre';
      if (MEP.comparerZones(r, attendues) === 'juste') return 'juste';
      if (d.nombre) return 'faux';
      const g = genreDe(t[0]), l = liste(q, d.genre), ecart = (l.indexOf(t[0]) - q.rang + 4) % 4;
      if (g === d.genre) return ecart === 0 ? 'faux' : 'confusion';
      return g === 'diagonale' ? (d.genre === 'sommet' ? 'sommetdiagonale' : 'diagonale') : 'sommetcote';
    },
    solution: function (q) { return { zones: bonnes(q)[0].join(' ') }; },
    autresJustes: function (q) { return bonnes(q).slice(1).map(function (z) { return { zones: z.join(' ') }; }); },
    explication: function (q) {
      const d = DEMANDES[q.demande], b = bonnes(q), x = liste(q, d.genre === 'diagonale' ? 'cote' : d.genre)[q.rang], n = b[0].map(function (i) { return nomme(q, i); });
      const mots = { cote: 'côtés', sommet: 'sommets', angle: 'angles' };
      if (d.nombre === 4) return MEP.g3.phrase((d.genre === 'cote' ? 'Les segments ' : d.genre === 'sommet' ? 'Les points ' : 'Les angles ') + n.slice(0, 3).join(', ') + ' et ' + n[3] + ' sont les quatre ' + mots[d.genre] + ' du quadrilatère.');
      if (d.nombre) return 'Les segments ' + n.join(' et ') + ' sont les deux diagonales du quadrilatère : elles relient deux sommets opposés.';
      if (b.length === 1) return MEP.g3.phrase('Les ' + mots[d.genre] + ' ' + nomme(q, x) + ' et ' + n[0] + ' sont opposés.' + (d.genre === 'cote' ? ' Ils n’ont pas de sommet commun.' : ''));
      return MEP.g3.phrase('Les ' + mots[d.genre] + ' ' + nomme(q, x) + ' et ' + n[0] + ' sont consécutifs, et aussi ' + nomme(q, x) + ' et ' + nomme(q, b[1][0]) + '.' + (d.genre === 'cote' ? ' Ils ont un sommet commun.' : ''));
    },
    consigne: function (q) {
      const d = DEMANDES[q.demande];
      let x = d.nombre ? '' : nomme(q, liste(q, d.genre)[q.rang]);
      if (q.inverse) x = x.split('').reverse().join('').replace(/^\](.*)\[$/, '[$1]');
      return MEP.g3.phrase(d.texte.replace('%x', x).replace('%q', q.nom));
    },
    saisie: function (q) {
      const d = DEMANDES[q.demande], P = q.points, n = q.nom, zones = [];
      const seg = function (id, a, b) { zones.push({ id: id, forme: ['segment', P[a], P[b]], etiquette: 'segment [' + a + b + ']' }); };
      const angles = d.genre === 'angle';
      if (!angles || d.nombre) { // un angle parmi les quatre : seuls les angles se touchent
        liste(q, 'cote').forEach(function (c) { seg(c, c[0], c[1]); });
        liste(q, 'diagonale').forEach(function (c) { seg(c, c[1], c[2]); });
      }
      n.split('').forEach(function (a, i) {
        const v = n[(i + 3) % 4], w = n[(i + 1) % 4];
        zones.push(angles ? { id: 'a' + a, forme: ['angle', P[v], P[a], P[w]], etiquette: 'angle ' + v + a + w, rayon: 60 } : { id: a, forme: ['point', P[a]], etiquette: 'point ' + a });
      });
      return { type: 'zones', nombre: d.nombre || 1, zones: zones, largeur: 720, hauteur: 340,
        dessus: function (g) { n.split('').forEach(function (a) { MEP.lettre(P[a][0] + q.lettres[a][0], P[a][1] + q.lettres[a][1], a, g); }); },
        fond: function (svg) { MEP.g3.dessiner(svg, { points: P, polygones: [n], segments: angles && !d.nombre ? [] : [n[0] + n[2], n[1] + n[3]], lettres: false }); } };
    },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    exemples: function (q) {
      const d = DEMANDES[q.demande], l = liste(q, d.genre), c = liste(q, 'cote'), z = function (v, code) { return [{ zones: v }, code]; };
      if (d.nombre) return [z(l[0], 'nombre')].concat(d.genre === 'cote' ? [z(c.slice(0, 3).concat('d' + q.nom[0] + q.nom[2]).join(' '), 'faux')] : d.nombre === 2 ? [z(c.slice(0, 2).join(' '), 'faux')] : [z(c.join(' '), 'faux')]);
      const e = [z(l[q.rang], 'faux'), z(l[(q.rang + (/Oppose/.test(q.demande) ? 1 : 2)) % 4], 'confusion')];
      if (d.genre === 'cote') e.push(z('d' + q.nom[0] + q.nom[2], 'diagonale'), z(q.nom[0], 'sommetcote'));
      if (d.genre === 'sommet') e.push(z('d' + q.nom[0] + q.nom[2], 'sommetdiagonale'), z(c[0], 'sommetcote'));
      return e;
    },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.g3.phrase(t)); }, svg = MEP.g3.feuille(zone, [0, 0, 360, 170], 'Quadrilatère IJKL et ses diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { I: [60, 130], J: [90, 35], K: [250, 30], L: [310, 135] }, polygones: ['IJKL'], tirets: ['IK', 'JL'] });
      p('Les points I, J, K et L sont les quatre sommets de IJKL. J et L sont consécutifs à K : ils sont reliés à K par un côté. I est opposé à K.');
      p('Les segments [IJ], [JK], [KL] et [LI] sont ses quatre côtés. [IJ] et [JK] sont consécutifs : ils ont le sommet J en commun. [IJ] et [KL] sont opposés : ils n’ont pas de sommet commun.');
      p('Les segments [IK] et [JL], en pointillés, sont ses deux diagonales : elles relient deux sommets opposés.');
      p('Le nom d’un angle porte son sommet au milieu. ^IJK^ et ^JKL^ sont consécutifs : leurs sommets J et K se suivent. ^LIJ^ et ^JKL^ sont opposés.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
