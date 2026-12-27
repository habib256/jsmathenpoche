/*
 * 6G2s1ex4.js — « Vocabulaire »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2couleurs']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const ETIQUETTES = { p: 'perpendiculaire(s)', lp: 'la perpendiculaire', up: 'une perpendiculaire', q: 'parallèle(s)', lq: 'la parallèle', uq: 'une parallèle', s: 'sécante(s)', a: 'angle droit', d: 'droite(s)' };
    const GRILLE = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 2, 6, 10, 14], [15, 3, 7, 11, 16]], BOUTS = [1, 5, 9, 13, 15];

    const exo = {
      id: '6G2s1ex4',
      titre: 'Vocabulaire',
      essais: 2,
      modules: MODULES.concat('etiquettes'),
      remarques: { vide: 'Ta phrase est incomplète !', incomplet: 'Ta phrase est incomplète !' },
      messages: {
        confusion: 'Tu confonds parallèle et perpendiculaire !',
        aussi: 'Oui, mais elles sont aussi perpendiculaires !',
        pareil: 'Deux perpendiculaires sont toujours sécantes : cherche un mot plus précis !',
        la: '« La » est un article défini : ici, il y en a plusieurs !',
        une: '« Une » est un article indéfini : par ce point, il n’y en a qu’une !',
        article: 'Il manque un article !',
        faux: 'Faux !'
      },
      tirer: function (numero, alea) {
        const g2 = MEP.g2, q = { numero: numero };
        if (numero === 1) { // (d3) et ses parallèles ou perpendiculaires
          q.pose = g2.pose(alea, 'reseau');
          q.noms = ['d1', 'd3', 'd2', 'd4', 'd5'];
          q.autre = alea.un([0, 2, 3, 4]);
        } else if (numero === 2) { // un carré et ses diagonales
          const l = alea.lettres(5), c = alea.un([[0, 1, 1, 2], [1, 2, 2, 3], [2, 3, 3, 0], [3, 0, 0, 1], [0, 2, 1, 3]]);
          q.lettres = l;
          q.tourne = alea.un([-20, -12, 12, 20]);
          q.deux = ['(' + l[c[0]] + l[c[1]] + ')', '(' + l[c[2]] + l[c[3]] + ')'];
        } else if (numero === 3) {
          const angles = MEP.g2.directions(alea, 3, 90);
          const visible = function (d) { const p = g2.croisement(d[0], d[2]); return g2.loin(p, d[0]) < 1 && g2.loin(p, d[2]) < 1; };
          do q.figure = g2.semis(alea, [['par', 0], ['seul', 1]], angles, 330, 0); while (!visible(q.figure.droites)); // on voit (d1) couper (d3)
          q.noms = ['d3', 'd2', 'd1'];
        } else {
          q.pose = g2.pose(alea, 'reseau');
          q.lettres = alea.lettres(16);
          const nom = function (i, sauf) { return g2.nommer(alea, GRILLE[i].filter(function (p) { return p !== sauf; }).map(function (p) { return p - 1; }), q.lettres); };
          const sens = alea.entier(0, 1), un = alea.un(sens ? [3, 4] : [0, 1, 2]), perp = alea.un(sens ? [0, 1, 2] : [3, 4]), par = alea.un((sens ? [3, 4] : [0, 1, 2]).filter(function (i) { return i !== un; }));
          const autre = numero === 4 || numero === 7 || numero === 9 ? perp : par; // la droite cherchée ou décrite
          const bout = GRILLE[autre].filter(function (p) { return BOUTS.indexOf(p) >= 0; })[0];
          q.relation = autre === perp ? 'perpendiculaire' : 'parallèle';
          q.un = nom(un);
          q.bon = autre;
          const point = numero > 8 ? bout : alea.un(GRILLE[autre]);
          q.point = q.lettres[point - 1];
          q.autre = nom(autre, numero === 6 ? 0 : point); // le point donné n'est pas dans le nom
          if (numero === 7 || numero === 8) { q.choix = GRILLE.map(function (l, i) { return i === autre ? q.autre : nom(i); }); q.ordre = alea.melange([0, 1, 2, 3, 4]); }
          if (numero > 8) { q.choix = BOUTS.map(function (p) { return q.lettres[p - 1]; }); q.bon = BOUTS.indexOf(bout); q.ordre = alea.melange([0, 1, 2, 3, 4]); }
        }
        return q;
      },
      justes: function (q) { // toutes les phrases exactes
        const n = q.numero;
        if (n === 1) return q.autre < 3 ? [{ r1: 'd', r2: 'q' }, { r1: 'd', r2: 'uq' }] : [{ r1: 'd', r2: 'p' }, { r1: 'd', r2: 'up' }];
        if (n === 2) return [{ r1: 'd', r2: 'p', r3: 'a' }, { r1: 's', r2: 'p', r3: 'a' }];
        if (n === 3) return [{ r1: 'd', r2: 'q', r3: 's' }];
        if (n === 4) return [{ r1: 'lp' }];
        if (n === 5) return [{ r1: 'lq' }];
        if (n === 6) return [{ r1: 'q' }];
        return [{ r1: 'c' + q.bon }];
      },
      solution: function (q) { return exo.justes(q)[0]; },
      autresJustes: function (q) { return exo.justes(q).slice(1); },
      verifier: function (q, r) {
        const s = exo.solution(q), noms = Object.keys(s), vides = noms.filter(function (n) { return !r[n]; }).length, n = q.numero;
        if (vides) return vides === noms.length ? 'vide' : 'incomplet';
        if (exo.justes(q).some(function (j) { return noms.every(function (k) { return j[k] === r[k]; }); })) return 'juste';
        const est = function (nom, liste) { return liste.indexOf(r[nom]) >= 0; }, PERP = ['p', 'lp', 'up'], PAR = ['q', 'lq', 'uq'];
        if (n === 1 && r.r1 === 'd') {
          if (est('r2', q.autre < 3 ? PERP : PAR)) return 'confusion';
          if (est('r2', ['lp', 'lq'])) return 'la';
          if (r.r2 === 's' && q.autre > 2) return 'aussi';
        }
        if (n === 2) {
          if (est('r1', PAR) || est('r2', PAR)) return 'confusion';
          if (r.r2 === 's' && r.r3 === 'a') return r.r1 === 'p' ? 'pareil' : r.r1 === 'd' ? 'aussi' : 'faux';
        }
        if (n === 3 && est('r2', PERP)) return 'confusion';
        if (n >= 4 && n <= 6) {
          const bons = n === 4 ? PERP : PAR;
          if (est('r1', n === 4 ? PAR : PERP)) return 'confusion';
          if (n < 6 && r.r1 === bons[2]) return 'une';
          if (n < 6 && r.r1 === bons[0]) return 'article';
        }
        return 'faux';
      },
      exemples: function (q) {
        const n = q.numero;
        if (n === 1) return q.autre < 3 ? [[{ r1: 'd', r2: 'p' }, 'confusion'], [{ r1: 'd', r2: 'lq' }, 'la'], [{ r1: 's', r2: 'q' }, 'faux']] : [[{ r1: 'd', r2: 'uq' }, 'confusion'], [{ r1: 'd', r2: 'lp' }, 'la'], [{ r1: 'd', r2: 's' }, 'aussi']];
        if (n === 2) return [[{ r1: 'd', r2: 's', r3: 'a' }, 'aussi'], [{ r1: 'p', r2: 's', r3: 'a' }, 'pareil'], [{ r1: 'd', r2: 'q', r3: 'a' }, 'confusion'], [{ r1: 'a', r2: 'p', r3: 'd' }, 'faux']];
        if (n === 3) return [[{ r1: 'd', r2: 'p', r3: 's' }, 'confusion'], [{ r1: 'd', r2: 'q', r3: '' }, 'incomplet']];
        if (n === 4) return [[{ r1: 'up' }, 'une'], [{ r1: 'p' }, 'article'], [{ r1: 'lq' }, 'confusion'], [{ r1: 's' }, 'faux']];
        if (n === 5) return [[{ r1: 'uq' }, 'une'], [{ r1: 'q' }, 'article'], [{ r1: 'lp' }, 'confusion']];
        return n === 6 ? [[{ r1: 'p' }, 'confusion'], [{ r1: 's' }, 'faux']] : [[{ r1: 'c' + (q.bon + 1) % 5 }, 'faux']];
      },
      consigne: function (q, champ) {
        const n = q.numero, h = MEP.html, l = MEP.g2.riche;
        const phrase = {
          1: function () { return ['La ', champ('r1')].concat(l(' (' + q.noms[q.autre] + ') est '), champ('r2'), l(' à la droite (d3).')); },
          2: function () { return ['Les ', champ('r1'), ' ' + q.deux[0] + ' et ' + q.deux[1] + ' sont ', champ('r2'), '. On dit qu’elles forment un ', champ('r3'), '.']; },
          3: function () { return ['Les ', champ('r1')].concat(l(' (d3) et (d2) semblent '), champ('r2'), l('. Les droites (d1) et (d3) sont '), champ('r3'), '.'); },
          6: function () { return ['Les droites ' + q.un + ' et ' + q.autre + ' sont ', champ('r1'), ' entre elles.']; }
        }[n] || (n < 6 ? function () { return ['La droite ' + q.autre + ' est ', champ('r1'), ' à la droite ' + q.un + ' passant par le point ' + q.point + '.']; }
          : n < 9 ? function () { return ['La ' + q.relation + ' à la droite ' + q.un + ' passant par le point ' + q.point + ' est la droite ', champ('r1'), '.']; }
            : function () { return ['La ' + q.relation + ' à la droite ' + q.un + ' passant par le point ', champ('r1'), ' est la droite ' + q.autre + '.']; });
        return [h('p', {}, 'Observe la figure et complète la phrase.'), h('p', { 'class': 'phrase' }, phrase())];
      },
      saisie: function (q) {
        const n = q.numero, cibles = {};
        Object.keys(exo.solution(q)).forEach(function (r, i) { cibles[r] = { etiquette: 'Mot numéro ' + (i + 1) }; });
        if (n > 6) return { type: 'etiquettes', etiquettes: q.ordre.map(function (i) { return ['c' + i, q.choix[i]]; }), cibles: cibles };
        const ids = Object.keys(ETIQUETTES).filter(function (e) { return (n !== 2 && n !== 3) || (e !== 'up' && e !== 'uq'); });
        return { type: 'etiquettes', etiquettes: ids.map(function (e) { return [e, ETIQUETTES[e]]; }), cibles: cibles,
          libelle: function (id, cible) { // au singulier ou au pluriel, selon la phrase
            const pluriel = n === 6 || (n === 2 || n === 3) && cible !== (n === 2 ? 'r3' : '');
            return ETIQUETTES[id].replace('(s)', pluriel ? 's' : '');
          } };
      },
      explication: function (q) {
        const n = q.numero;
        if (n === 1) return MEP.g2.riche(q.autre < 3 ? 'Les deux droites portent le même codage de couleur : elles sont parallèles.' : 'Le petit carré code un angle droit entre les deux droites : elles sont perpendiculaires.');
        if (n === 2) return 'Deux droites qui forment un angle droit sont perpendiculaires.';
        if (n === 3) return MEP.g2.riche('(d3) et (d2) ont la même direction ; (d1) coupe (d3) en un point.');
        if (n === 4 || n === 5) return 'On dit « la » : par un point donné, il passe une seule ' + q.relation + ' à une droite.';
        if (n === 6) return 'Ces deux droites portent le même codage de couleur.';
        return 'La droite ' + q.autre + ' passe par ' + q.point + ' et elle est ' + q.relation + ' à ' + q.un + '.';
      },
      figure: function (q, zone) {
        const g2 = MEP.g2, n = q.numero;
        if (n === 2) {
          const a = q.tourne * Math.PI / 180, P = {}, D = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]];
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (p, i) { P[i] = [320 + 120 * (p[0] * Math.cos(a) - p[1] * Math.sin(a)), 215 + 120 * (p[0] * Math.sin(a) + p[1] * Math.cos(a))]; });
          const droites = D.map(function (d) { return { a: g2.sur({ a: P[d[0]], b: P[d[1]] }, -0.18), b: g2.sur({ a: P[d[0]], b: P[d[1]] }, 1.18), points: d }; });
          g2.dessiner(zone, droites, { points: P, lettres: q.lettres, droits: [[0, 1], [1, 2], [2, 3], [0, 3], [4, 5]], etiquette: 'Un quadrilatère et ses diagonales, avec des angles droits codés' });
          return;
        }
        const f = n === 3 ? q.figure : g2.placer(q.pose), grille = n !== 3;
        g2.dessiner(zone, f.droites, { points: n > 3 ? f.points : {}, lettres: n > 3 ? q.lettres.reduce(function (o, l, i) { o[i + 1] = l; return o; }, {}) : {}, noms: n < 4 ? q.noms : null,
          familles: grille ? [[0, 1, 2], [3, 4]] : [], droits: grille ? g2.relations(f.droites).perp : [], etiquette: 'Des droites avec leurs codages' });
      },
      aide: function (zone) {
        const h = MEP.html, b = function (t) { return h('strong', {}, t); };
        MEP.g2.schemaPositions(zone, ['sécantes', 'perpendiculaires', 'parallèles']);
        zone.append(h('ul', {}, [
          h('li', {}, [b('Sécantes'), ' : elles se coupent en un point.']),
          h('li', {}, [b('Perpendiculaires'), ' : elles se coupent en formant un angle droit, codé par un petit carré.']),
          h('li', {}, [b('Parallèles'), ' : elles ne sont pas sécantes. Ici, elles ont la même couleur et le même numéro.'])]),
        h('p', {}, 'Une droite a beaucoup de parallèles : on dit « une parallèle ». Mais par un point donné, il n’en passe qu’une : on dit alors « la parallèle à cette droite passant par ce point ». C’est la même chose pour les perpendiculaires.'),
        h('p', {}, 'Emploie toujours le mot le plus précis.'));
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
