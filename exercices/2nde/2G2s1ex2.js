/*
 * 2G2s1ex2.js — « Un angle et deux côtés égaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations', 'exercices/communs/2G2s1isometries']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, I = MEP.isometries2G2;
    const TRIANGLE = { A: [-5.14, 4.62], B: [-5.27, 1.05], C: [.81, 1.83], M: [1.91, 4.65], N: [4.57, .68] }; // en centimètres
    const LETTRES = ['A', 'B', 'C', 'E', 'F', 'G'];
    const image = function (x) { return ['image', x, 'translation', 'M', 'N']; };
    const fig = function (q) {
      const n = q.numero, o = {}, m = [];
      ['A', 'B', 'C', 'M', 'N'].forEach(function (x) { const p = q.p[x]; o[x] = ['point', p[0], p[1]]; });
      o.t1 = ['polygone', 'A', 'B', 'C']; o.v = ['vecteur', 'M', 'N', { nom: 'v' }];
      if (n > 1) Object.assign(o, { D: image('A'), E: image('B'), F: image('C') });
      if (n === 2) {
        o.t2 = ['polygone', 'D', 'E', 'F', { style: '2' }];
        ['AB', 'DE', 'BC', 'EF', 'AC', 'DF'].forEach(function (l) { m.push({ nom: l, valeur: function (g) { return g.distance(l[0], l[1]); }, unite: 'cm', arrondi: 1 }); });
        ['BAC', 'EDF', 'ABC', 'DEF', 'ACB', 'DFE'].forEach(function (l) { m.push({ nom: 'Angle ' + l, valeur: function (g) { return g.angle(l[0], l[1], l[2]); }, unite: '°' }); });
      }
      if (n > 2) Object.assign(o, { s1: ['segment', 'D', 'E'], s2: ['segment', 'E', 'F'], s3: ['segment', 'D', 'F'] });
      if (n > 3) Object.assign(o, { c: ['cercle', 'E', 'D', { style: 'fin' }], G: ['intersection', 's3', 'c', 'D'], t2: ['polygone', 'E', 'G', 'F', { style: '2' }] });
      return { objets: o, mobiles: n === 2 || n > 3 ? [] : ['A', 'B', 'C', 'M', 'N'], garder: Object.keys(o).filter(function (x) { return /^[A-Z]$/.test(x); }), mesures: m, titre: n === 1 ? 'Le triangle ABC et le vecteur v' : n < 4 ? 'Les triangles ABC et DEF' : 'Les triangles ABC, DEF et EFG',
        accepte: function (g) { return g.distance('M', 'N') > 60 && g.angle('A', 'C', 'B') > 15 && g.angle('B', 'A', 'C') > 25 && g.angle('B', 'A', 'C') < 80 && g.distance('B', 'C') > g.distance('A', 'B') + 15; } };
    };
    // Le triangle xyz tracé d'un coup, ou ses côtés l'un après l'autre (deja : côté déjà sur la figure)
    const triangle = function (g, noms, deja) {
      const p = noms.map(function (x) { return g.point(x); });
      if (p.some(function (x) { return !x; })) return false;
      return !!g.unTrace(function (n) { const o = g.objets[n]; return !!o && o.type === 'polygone' && o.points.length === 3 && p.every(function (x) { return o.points.some(function (y) { return R.distance(x, y) < .5; }); }); }) ||
        [[0, 1], [1, 2], [0, 2]].every(function (c) { return noms[c[0]] + noms[c[1]] === deja || R.trait(g, 'segment', noms[c[0]], noms[c[1]]); });
    };
    const voisins = function (a, b) { return R.distance(a, b) < .5; };
    const condition = {
      1: function (g) {
        const but = { D: 'A', E: 'B', F: 'C' }, noms = Object.keys(but);
        if (!noms.every(function (x) { return g.existe(x); })) return 'points';
        const v = [g.point('N')[0] - g.point('M')[0], g.point('N')[1] - g.point('M')[1]], im = noms.map(function (x) { const p = g.point(but[x]); return [p[0] + v[0], p[1] + v[1]]; });
        if (!noms.every(function (x, i) { return voisins(g.point(x), im[i]); })) return noms.every(function (x) { return im.some(function (p) { return voisins(g.point(x), p); }); }) ? 'noms' : false;
        return triangle(g, noms) || 'triangle';
      },
      3: function (g) {
        if (!g.existe('G')) return 'absent';
        if (voisins(g.point('G'), g.point('D'))) return false;
        if (!g.aligne('D', 'F', 'G') || Math.abs(g.distance('E', 'G') - g.distance('E', 'D')) > .5) return false;
        return triangle(g, ['E', 'F', 'G'], 'EF') || 'triangle';
      }
    };
    const SOLUTIONS = {
      1: { D: image('A'), E: image('B'), F: image('C'), t2: ['polygone', 'D', 'E', 'F'] },
      3: { c1: ['cercle', 'E', 'D'], G: ['intersection', 'c1', 's3', 1], t2: ['polygone', 'E', 'F', 'G'] }
    };
    // Une égalité lue : « AB=EG » ou « ACB=EFG », les noms d'un même objet étant ramenés à un seul
    const cle = function (t) { return t.length === 2 ? t.split('').sort().join('') : [t[0], t[2]].sort().join(t[1]); };
    const EGALITES = [['AB', 'EG'], ['BC', 'EF'], ['ACB', 'EFG']], VRAIES = EGALITES.map(function (e) { return e.map(cle).sort().join('='); });
    const CASES = ['a', 'b', 'c', 'd', 'e', 'f'];
    const juger = function (r) {
      const mal = CASES.filter(function (n) { const t = r[n]; return t.length < 2 || t.split('').some(function (x, i) { return t.indexOf(x) !== i; }); });
      if (mal.length) return { code: 'nom', fautes: mal };
      const l = [0, 2, 4].map(function (i) { return [CASES[i], CASES[i + 1]]; }), melange = l.filter(function (c) { return r[c[0]].length !== r[c[1]].length; });
      if (melange.length) return { code: 'melange', fautes: melange[0] };
      const cles = l.map(function (c) { return c.map(function (n) { return cle(r[n]); }).sort().join('='); }), meme = l.filter(function (c, i) { return cle(r[c[0]]) === cle(r[c[1]]); });
      if (meme.length) return { code: 'meme', fautes: meme[0] };
      const double = l.filter(function (c, i) { return cles.indexOf(cles[i]) < i; });
      if (double.length) return { code: 'double', fautes: double[0] };
      const faux = l.filter(function (c, i) { return VRAIES.indexOf(cles[i]) < 0; });
      return faux.length ? { code: 'egalites', fautes: [].concat.apply([], faux) } : 'juste';
    };
    const ecrire = function (l) { const o = {}; CASES.forEach(function (n, i) { o[n] = l[i]; }); return o; };
    const VRAIE = 'Voici la véritable propriété : si deux triangles ont un angle de même mesure compris entre deux côtés respectivement de même longueur, alors ils sont isométriques.';
    const exo = R.exercice({
      id: '2G2s1ex2',
      titre: 'Un angle et deux côtés égaux',
      tirer: function (numero, alea, partie) {
        if (!partie.p) partie.p = R.jusque(function () {
          const p = {}; // la figure de l'original, chaque sommet déplacé de 3 mm au plus : la même pour les cinq questions
          Object.keys(TRIANGLE).forEach(function (x) { const c = R.cm(TRIANGLE[x][0], TRIANGLE[x][1]); p[x] = c.map(function (v) { return 3 * (Math.round(v / 3) + alea.entier(-3, 3)); }); });
          const d = { numero: 4, p: p }, g = MEP.figureDe(fig(d), '');
          return fig(d).garder.every(function (x) { const c = g.point(x); return c && c[0] > 25 && c[0] < 695 && c[1] > 25 && c[1] < 395; }) && g.distance('D', 'G') > 50 && g.distance('F', 'G') > 60 && Math.abs(g.distance('F', 'G') - g.distance('D', 'G')) > 15 && g.distance('D', 'C') > 45 ? p : null;
        });
        return { numero: numero, p: partie.p };
      },
      page: function (q) {
        const n = q.numero, d = fig(q), oui = function (bon) { return R.liste(bon, R.OUI, { boutons: true }); };
        const outils = function (l, noms) { return { saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: l.concat('nommer'), noms: noms, depart: d }, solution: MEP.ecrireConstruction(SOLUTIONS[n]), verifier: function (r) { return MEP.verifierConstruction(d, r.figure, condition[n]); } }; };
        if (n === 1) return { figure: outils(['translation', 'polygone', 'segment'], ['D', 'E', 'F']), texte: ['Construis les points D, E et F, images respectives des points A, B et C par la translation de vecteur vec(v).', 'Trace ensuite le triangle DEF.'], exp: 'Avec l’outil « Translation », on touche le point à transformer, puis l’origine et l’extrémité du vecteur vec(v). On trace enfin le triangle DEF.' };
        if (n === 2) return { fig: d, texte: ['D, E et F sont les images respectives de A, B et C par la translation de vecteur vec(v).', 'Compare les longueurs des côtés et les mesures des angles des deux triangles.', 'Les triangles ABC et DEF sont-ils isométriques ?', '{a}'], att: { a: oui('oui') }, exp: 'Une translation conserve les longueurs et les angles : AB = DE, BC = EF et AC = DF. Les triangles ABC et DEF sont isométriques.' };
        if (n === 3) return { figure: outils(['cercle', 'intersection', 'polygone', 'segment'], ['G']), texte: ['Construis le cercle de centre E passant par le point D. Ce cercle coupe la droite (DF) en D et en un autre point G.', 'Construis le point G, puis trace le triangle EFG.'], exp: 'On trace le cercle de centre E passant par D, on marque son autre point commun avec (DF), puis on trace le triangle EFG.' };
        if (n === 4) return { fig: d, att: CASES.reduce(function (o, x, i) { o[x] = R.nom(EGALITES[i >> 1][i % 2], LETTRES); return o; }, {}), juger: juger,
          texte: ['Le triangle DEF est l’image du triangle ABC par la translation de vecteur vec(v). Le cercle de centre E passant par D recoupe (DF) en G.', 'Donne trois égalités de longueurs ou d’angles entre le triangle ABC et le triangle EFG. Écris une longueur avec deux lettres et un angle avec trois lettres.', '{a} = {b}', '{c} = {d}', '{e} = {f}'],
          autres: [ecrire(['ACB', 'GFE', 'GE', 'BA', 'FE', 'CB']), ecrire(['EF', 'BC', 'EFG', 'BCA', 'AB', 'EG'])],
          plus: [[ecrire(['AB', 'EG', 'BC', 'EF', 'AC', 'FG']), 'egalites'], [ecrire(['AB', 'EG', 'BC', 'EF', 'BAC', 'EGF']), 'egalites'], [ecrire(['AB', 'EG', 'GE', 'BA', 'ACB', 'EFG']), 'double'], [ecrire(['AB', 'EFG', 'BC', 'EF', 'ACB', 'EFG']), 'melange'], [ecrire(['AB', 'BA', 'BC', 'EF', 'ACB', 'EFG']), 'meme'], [ecrire(['AA', 'EG', 'BC', 'EF', 'ACB', 'EFG']), 'nom']],
          exp: 'AB = DE par la translation et DE = EG, car D et G sont sur le cercle de centre E : donc AB = EG. Par la translation, on a aussi BC = EF et ^ACB^ = ^DFE^. Or G est sur [DF], donc ^ACB^ = ^EFG^.' };
        return { fig: d, texte: ['On a : AB = GE, BC = EF et ^BCA^ = ^EFG^.', 'Les triangles ABC et GEF sont-ils isométriques ?', '{a}', 'La propriété suivante est-elle vraie ou fausse ? « Si deux triangles ont un angle égal et deux côtés respectivement égaux, alors ils sont isométriques. »', '{b}'],
          att: { a: oui('non'), b: R.liste('fausse', [['vraie', 'Vraie'], ['fausse', 'Fausse']], { boutons: true }) }, exp: 'Les triangles ABC et GEF ne sont pas isométriques, car AC = DF et GF est plus petit que DF. Ils ont pourtant un angle égal et deux côtés respectivement égaux : la propriété est fausse. ' + VRAIE };
      },
      toujoursExpliquer: function (q) { return q.numero === 2 || q.numero > 3; },
      remarques: {
        vide: function (q) { return ['', 'Il faut construire les points D, E et F !', 'Il faut choisir « Oui » ou « Non » !', 'Il faut construire le point G et tracer le triangle EFG !', 'Il faut donner trois égalités !', 'Il faut répondre aux deux questions !'][q.numero]; },
        incomplet: function (q) { return q.numero === 4 ? 'Il faut donner trois égalités !' : 'Il faut répondre aux deux questions !'; },
        points: 'Il faut construire les points D, E et F, et leur donner leur nom avec l’outil « Nommer » !', absent: 'Je ne vois pas le point G : construis-le et donne-lui son nom avec l’outil « Nommer » !',
        triangle: function (q) { return 'Il faut tracer le triangle ' + (q.numero === 1 ? 'DEF' : 'EFG') + ' !'; }, noms: 'Les points sont bien placés, mais pas leurs noms : D est l’image de A, E celle de B, F celle de C !',
        nom: 'Écris une longueur avec deux lettres différentes, un angle avec trois lettres différentes !', melange: 'Une longueur ne peut pas être égale à un angle !', double: 'Tu as donné deux fois la même égalité !', meme: 'Compare un côté ou un angle de ABC avec un côté ou un angle de EFG !'
      },
      messages: { egalites: 'Au moins une égalité est fausse !', deforme: 'La figure n’est juste qu’à l’œil : construis-la avec les outils !' },
      aide: function (zone) {
        R.puces(zone, ['L’image d’un point P par la translation de vecteur vec(v) est le point P’ tel que le trajet de P à P’ a la même direction, le même sens et la même longueur que le vecteur vec(v).', 'Deux triangles isométriques ont leurs côtés deux à deux de même longueur et leurs angles deux à deux de même mesure.', 'Tous les points d’un cercle sont à la même distance de son centre.', 'Un angle se nomme avec trois lettres : la lettre du milieu est son sommet.', 'Pour montrer qu’une propriété est fausse, il suffit d’un exemple où elle ne marche pas.']);
      }
    });
    return I.essaisParQuestion(exo, function (q) { return q.numero === 2 || q.numero === 5 ? 1 : 2; });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
