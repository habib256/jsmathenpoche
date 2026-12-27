/*
 * exercices/communs/6G1plan.js — modèles d’exercices du chapitre 6G1 : nommer, repasser, mesurer, comparer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chaque modèle reçoit ce qui est propre à l'exercice (titre, tirage…) et renvoie l'exercice complet.
// À appeler dans une fonction ou après le chargement de 6G1.js.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g1 = MEP.g1 = MEP.g1 || {};
  const liste = function (zone, balise, textes) { zone.append(MEP.html(balise, {}, textes.map(function (t) { return MEP.html('li', {}, t); }))); };

  /* ---------- Partie d'une ligne : de la position i à la position j ---------- */

  // noms : une ligne de gauche à droite. Le premier et le dernier sont des directions (x, y…), ou null
  // si le bout n'est pas nommé ; les autres sont des points. fin : la ligne s'arrête à son dernier point.
  const direction = function (l, k) { return k === 0 || k === l.noms.length - 1 && !l.fin; };
  g1.nature = function (l, i, j) { const n = [i, j].filter(function (k) { return direction(l, k); }).length; return n === 2 ? 'droite' : n ? 'demi-droite' : 'segment'; };
  // Toutes les écritures justes de la partie [i ; j] : [type, a, b]
  g1.ecritures = function (l, i, j) {
    const type = g1.nature(l, i, j), r = [];
    l.noms.forEach(function (a, u) {
      l.noms.forEach(function (b, v) {
        if (!a || !b || u === v) return;
        const bon = type === 'droite' ? true
          : type === 'segment' ? u === i && v === j || u === j && v === i
          : direction(l, j) ? u === i && v > i : u === j && v < j;
        if (bon) r.push([type, a, b]);
      });
    });
    return r;
  };

  /* ---------- « Nomme la partie coloriée » ---------- */

  g1.nommer = function (exo) {
    const L = 720, H = 150, Y = 96;
    const justes = function (q) { return g1.ecritures(q, q.i, q.j).map(function (e) { return g1.noter.apply(null, e); }); };
    const moi = Object.assign({
      essais: 2,
      modules: ['figures', 'exercices/communs/6G1', 'exercices/communs/6G1plan'],
      remarques: {
        vide: 'Il faut écrire une réponse !',
        forme: 'Ta réponse est mal écrite : il faut deux lettres différentes, entre crochets ou parenthèses !',
        ordre: 'C’est la bonne demi-droite, mais on écrit son origine en premier, avec le crochet : recommence !'
      },
      messages: { nature: 'Faux ! Regarde où la partie rouge s’arrête, et où elle continue.', points: 'Faux ! Les crochets et parenthèses conviennent, mais pas les lettres.' },
      verifier: function (q, r) {
        if (!r) return 'vide';
        const n = g1.lireNotation(r);
        if (!n || q.noms.indexOf(n.a) < 0 || q.noms.indexOf(n.b) < 0) return 'forme';
        if (justes(q).indexOf(g1.noter(n.type, n.a, n.b)) >= 0) return n.retourne ? 'ordre' : 'juste';
        return n.type === g1.nature(q, q.i, q.j) ? 'points' : 'nature';
      },
      solution: function (q) { // la première et la dernière lettre possibles
        const t = g1.ecritures(q, q.i, q.j), type = t[0][0], n = q.noms.filter(Boolean);
        if (type === 'droite') return g1.noter(type, n[0], n[n.length - 1]);
        if (type === 'segment') return g1.noter(type, q.noms[q.i], q.noms[q.j]);
        return g1.noter.apply(null, t[direction(q, q.j) ? t.length - 1 : 0]);
      },
      autresJustes: justes,
      exemples: function (q) {
        const n = q.noms.filter(Boolean), a = q.noms[q.i] || n[0], b = q.noms[q.j] || n[n.length - 1], l = [['[' + n[0], 'forme'], ['[' + n[0] + n[1] + n[1] + ']', 'forme']], bons = justes(q);
        ['(' + a + b + ')', '[' + a + b + ']', '[' + a + b + ')', '[' + b + a + ')'].forEach(function (t) {
          const m = g1.lireNotation(t);
          if (bons.indexOf(t) < 0) l.unshift([t, m.type === g1.nature(q, q.i, q.j) ? 'points' : 'nature']);
        });
        if (g1.nature(q, q.i, q.j) === 'demi-droite') l.push(['(' + bons[0][2] + bons[0][1] + ']', 'ordre']);
        return l;
      },
      explication: function (q) {
        const type = g1.nature(q, q.i, q.j), s = moi.solution(q);
        if (type === 'droite') return 'La partie rouge ne s’arrête d’aucun côté : c’est la droite ' + s + '.';
        if (type === 'segment') return 'La partie rouge s’arrête en ' + s[1] + ' et en ' + s[2] + ' : c’est le segment ' + s + '.';
        return 'La partie rouge part de ' + s[1] + ' et continue vers ' + s[2] + ' : c’est la demi-droite ' + s + ', d’origine ' + s[1] + '.';
      },
      consigne: function () { return 'Nomme la partie de la ligne qui est en rouge, en trait épais : {reponse}'; },
      saisie: { type: 'champs', max: 4, touches: function (q) { return ['[', ']', '(', ')'].concat(q.noms.filter(Boolean).slice().sort(function (a, b) { return a.localeCompare(b); })); } },
      figure: function (q, zone) {
        const svg = g1.feuille(zone, L, H, 'Ligne qui porte les points ' + q.noms.filter(Boolean).join(', ') + ' ; une partie est coloriée en rouge');
        MEP.trait([q.x[0], Y], [q.x[q.x.length - 1], Y], svg);
        g1.surligner(svg, [q.x[q.i], Y], [q.x[q.j], Y], '#c0282d');
        q.noms.forEach(function (n, k) {
          if (!direction(q, k)) MEP.svg('path', { 'class': 'trait', d: 'M' + q.x[k] + ' ' + (Y - 10) + 'v20', 'stroke-width': 2.4 }, svg);
          if (n) g1.ecrire(svg, q.x[k] + (k === 0 ? 8 : k === q.noms.length - 1 ? -8 : 0), Y - 30, n);
        });
      },
      aide: function (zone) {
        const svg = g1.feuille(zone, 460, 190, 'Le segment [EF], la demi-droite [EF) et la droite (EF)', 'schema');
        [[110, 250, '[EF]'], [110, 340, '[EF)'], [20, 340, '(EF)']].forEach(function (c, i) {
          const y = 45 + 60 * i;
          MEP.trait([20, y], [340, y], svg);
          g1.surligner(svg, [c[0], y], [c[1], y], '#c0282d');
          [['E', 110], ['F', 250]].forEach(function (p) { MEP.trait([p[1], y - 7], [p[1], y + 7], svg); MEP.lettre(p[1], y - 20, p[0], svg); });
          MEP.lettre(410, y, c[2], svg);
        });
        liste(zone, 'ul', ['Un segment s’arrête des deux côtés : un crochet à chaque extrémité, [EF] ou [FE].', 'Une demi-droite s’arrête d’un seul côté, à son origine : crochet à l’origine, parenthèse de l’autre côté. [EF) part de E et passe par F.', 'Une droite ne s’arrête pas : deux parenthèses, (EF) ou (FE).', 'Une petite lettre au bout de la ligne, comme x, indique une direction : [Ex) part de E et va vers x.']);
      }
    }, exo);
    return moi;
  };

  /* ---------- « Repasse en couleur… » ---------- */

  // q.lignes : [{ noms, p: positions, fin }] ; q.ligne : la ligne demandée ; q.i, q.j : la partie
  const DEBUT = 'Repasse au crayon, sur la plus grande longueur possible, ';
  g1.enMots = function (e, mots) { // e : [type, a, b]
    if (!mots) return ({ droite: 'la droite ', segment: 'le segment ', 'demi-droite': 'la demi-droite ' })[e[0]] + g1.noter.apply(null, e);
    if (e[0] === 'droite') return 'la droite passant par les points ' + e[1] + ' et ' + e[2];
    if (e[0] === 'segment') return 'le segment d’extrémités ' + e[1] + ' et ' + e[2];
    return 'la demi-droite d’origine ' + e[1] + ' passant par ' + e[2];
  };
  g1.repasserLigne = function (exo) {
    const but = function (q) { const l = q.lignes[q.ligne]; return [l.p[q.i], l.p[q.j]]; };
    const moi = Object.assign({
      essais: 2,
      modules: ['instruments', 'exercices/communs/6G1', 'exercices/communs/6G1plan'],
      styles: ['instruments'],
      remarques: { vide: 'Il faut dessiner quelque chose !' },
      messages: { ligne: 'Faux ! Ton trait n’est pas sur la bonne ligne.', court: 'Ton trait est trop court !', faux: 'Faux ! Regarde bien où il faut s’arrêter, et où il faut continuer.' },
      but: but,
      verifier: function (q, r) {
        const traits = r ? r.objets.filter(function (o) { return o.type === 'segment' && g1.dist(o.a, o.b) > 4; }) : [], b = but(q), D = g1.dist(b[0], b[1]);
        if (!traits.length) return 'vide';
        if (traits.some(function (t) { return g1.versDroite(t.a, b[0], b[1]) > 5 || g1.versDroite(t.b, b[0], b[1]) > 5; })) return 'ligne';
        const l = q.lignes[q.ligne], fin = l.noms.length - 1;
        const morceaux = traits.map(function (t) { // dépasser le bout de la ligne dessinée n'est pas une erreur
          return [t.a, t.b].map(function (p) {
            const s = g1.rang(p, b[0], b[1]) * D;
            return q.i === 0 && s < 0 ? 0 : q.j === fin && !l.fin && s > D ? D : s;
          }).sort(function (u, v) { return u - v; });
        }).sort(function (u, v) { return u[0] - v[0]; });
        let bout = morceaux[0][1], trou = false;
        morceaux.forEach(function (m) { if (m[0] > bout + 5) trou = true; bout = Math.max(bout, m[1]); });
        const debut = morceaux[0][0];
        if (debut < -5 || bout > D + 5) return 'faux';
        return trou || debut > 5 || bout < D - 5 ? 'court' : 'juste';
      },
      solution: function () { return {}; },
      etapes: function (q) { const b = but(q), e = q.ecriture; return [{ texte: 'On repasse ' + g1.enMots(e, false) + '.', objets: [{ type: 'segment', a: b[0], b: b[1] }] }]; },
      explication: function (q) {
        const e = q.ecriture;
        return e[0] === 'droite' ? 'Une droite ne s’arrête pas aux points qui la nomment : on repasse toute la ligne.'
          : e[0] === 'segment' ? 'Le segment s’arrête à ses deux extrémités, ' + e[1] + ' et ' + e[2] + '.'
          : 'La demi-droite part de son origine ' + e[1] + ', va vers ' + e[2] + ' et continue jusqu’au bout du trait.';
      },
      consigne: function (q) { return DEBUT + (q.forme === 'partie' ? 'la partie suivante : ' + g1.noter.apply(null, q.ecriture) : g1.enMots(q.ecriture, q.forme === 'mots')) + '.'; },
      saisie: [],
      figure: function (q, zone) {
        const traits = q.lignes.map(function (l) { return { a: l.p[0], b: l.p[l.p.length - 1] }; }), obstacles = traits.slice(), vus = {}, objets = [];
        q.lignes.forEach(function (l, k) { objets.push({ type: 'segment', a: traits[k].a, b: traits[k].b }); });
        q.lignes.forEach(function (l) {
          l.noms.forEach(function (n, k) {
            if (!n || vus[n]) return;
            vus[n] = true;
            const p = l.p[k], m = g1.placer(g1.autour(p, 24), obstacles, [0, 0, 720, 420], 22), lettre = [m[0] - p[0], m[1] - p[1]];
            obstacles.push({ p: m });
            objets.push(direction(l, k) ? { type: 'segment', a: p, b: [p[0] + 0.01, p[1]], nom: n, lettre: lettre } : { type: 'point', p: p, nom: n, lettre: lettre });
          });
        });
        g1.repasser(zone);
        const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme'], modes: ['segment'], actif: 'crayon', objets: objets });
        return { lire: plan.lire, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      },
      aide: function (zone) {
        const svg = g1.feuille(zone, 460, 190, 'Le segment [EF], la demi-droite [FE) et la droite (EF) repassés sur une ligne qui porte E et F', 'schema');
        [[130, 260, '[EF]'], [20, 260, '[FE)'], [20, 350, '(EF)']].forEach(function (c, i) {
          const y = 45 + 60 * i;
          MEP.trait([20, y], [350, y], svg);
          g1.surligner(svg, [c[0], y], [c[1], y], '#c0282d');
          [['E', 130], ['F', 260]].forEach(function (p) { MEP.trait([p[1], y - 7], [p[1], y + 7], svg); MEP.lettre(p[1], y - 20, p[0], svg); });
          MEP.lettre(415, y, c[2], svg);
        });
        liste(zone, 'ul', ['[EF] est un segment : le trait s’arrête à ses deux extrémités, E et F.', '[FE) est une demi-droite : le trait part de son origine F, passe par E et continue jusqu’au bout.', '(EF) est une droite : le trait ne s’arrête ni en E ni en F, on repasse toute la ligne.', 'Une petite lettre, comme x, indique une direction.']);
        zone.append(MEP.html('p', {}, 'Pour repasser, fais glisser le crayon d’un bout à l’autre, ou touche le départ puis l’arrivée. « Annuler » enlève le dernier trait.'));
      }
    }, exo);
    return moi;
  };

  /* ---------- Mesurer à la règle ---------- */

  // q : A, B (positions), cap, noms, mm (longueur en millimètres entiers), demi (un demi-millimètre de plus), distance
  g1.REGLE = { x: 130, y: 330, rotation: 0 };
  g1.segment = function (mm, demi, cap, ecart) { // segment à peu près centré sur la feuille
    const d = mm * 3 + (demi ? 1.5 : 0), O = MEP.polaire(360, 180, ecart - d / 2, cap);
    return { A: O, B: MEP.polaire(O[0], O[1], d, cap) };
  };
  g1.mesurer = function (exo) {
    const nombre = function (mm) { return MEP.decimal(mm, 1); };
    // exo.casse : règle cassée de 10 cm, graduée à partir de q.debut ; le segment ne dépasse pas 10 cm.
    const casse = function (debut) { return { debut: debut, longueur: 10, casse: true }; };
    // Lecture en face d'une extrémité, sans retrancher la graduation entière placée sur l'autre.
    const nonRetranche = function (q, valeur) {
      for (let k = q.debut; k * 10 + q.mm <= q.debut * 10 + 100; k++) if (valeur.egale(nombre(k * 10 + q.mm))) return true;
      return false;
    };
    const moi = Object.assign({
      essais: 2,
      modules: ['nombres', 'instruments', 'exercices/communs/6G1', 'exercices/communs/6G1plan'],
      styles: ['instruments'],
      remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ta réponse est mal écrite !' },
      messages: { unite: 'Attention à l’unité : la réponse est demandée en centimètres !', proche: 'Presque ! Pose bien le zéro de la règle sur une extrémité, puis lis au millimètre.', faux: 'Faux !' },
      tirer: function (numero, alea) {
        const mm = 5 + alea.entier(0, exo.casse ? 95 : exo.demi ? 139 : 144), cap = exo.oblique ? alea.entier(-22, 21) : 0;
        return Object.assign(exo.casse ? { debut: exo.casse(alea) } : {}, { numero: numero, mm: mm, demi: !!exo.demi, cap: cap, noms: numero <= 5 ? ['A', 'B'] : alea.lettres(2), distance: numero > 5 }, g1.segment(mm, exo.demi, cap, alea.entier(-40, 40)));
      },
      verifier: function (q, r) {
        const lu = MEP.lireNombre(r && r.texte || '');
        if (lu.code === 'vide') return 'vide';
        if (!lu.valeur) return 'ecriture';
        const ecart = lu.valeur.moins(MEP.decimal(q.mm * 10 + (q.demi ? 5 : 0), 2)), e = ecart.signe() < 0 ? ecart.oppose() : ecart; // en cm, exact
        if (q.demi ? e.compare('0,1') < 0 : e.signe() === 0) return 'juste';
        if (exo.casse && nonRetranche(q, lu.valeur)) return 'cassee';
        if (lu.valeur.egale(q.mm) || q.demi && lu.valeur.egale(q.mm + 1)) return 'unite';
        return e.compare('0,21') < 0 ? 'proche' : 'faux';
      },
      solution: function (q) { return MEP.saisi(nombre(q.mm)); },
      etapes: function (q) {
        const n = q.noms;
        if (exo.casse) return [{ texte: 'La graduation ' + q.debut + ' est sur ' + n[0] + ' et le bord suit le segment. En face de ' + n[1] + ', on lit ' + nombre(q.debut * 10 + q.mm).texte() + '. ' + moi.calcul(q) + '.',
          instruments: { regle: { x: q.A[0], y: q.A[1], rotation: q.cap } } }];
        return [{ texte: 'Le zéro de la règle est sur ' + n[0] + ' et le bord suit le segment. ' + (q.demi ? n[1] + ' est entre deux graduations : ' + nombre(q.mm).texte(1) + ' et ' + nombre(q.mm + 1).texte(1) + '.' : 'En face de ' + n[1] + ', on lit ' + nombre(q.mm).texte() + '.'),
          instruments: { regle: { x: q.A[0], y: q.A[1], rotation: q.cap } } }];
      },
      calcul: function (q) { return nombre(q.debut * 10 + q.mm).texte() + ' − ' + q.debut + ' = ' + nombre(q.mm).texte(); },
      explication: function (q) {
        const n = q.noms.join('');
        if (exo.casse) return 'On soustrait les deux graduations : ' + moi.calcul(q) + ', donc ' + n + ' = ' + nombre(q.mm).texte() + ' cm.';
        return q.demi ? 'L’extrémité est entre deux graduations : ' + nombre(q.mm).texte(1) + ' cm et ' + nombre(q.mm + 1).texte(1) + ' cm conviennent.' : n + ' = ' + nombre(q.mm).texte() + ' cm.';
      },
      consigne: function (q) {
        const n = q.noms.join('');
        return (q.distance ? 'Mesure la distance : ' + n + ' = {reponse} cm' : 'La longueur du segment [' + n + '] est : {reponse} cm') + (q.demi ? ' (réponse au millimètre près)' : ' (réponse au millimètre le plus proche)');
      },
      saisie: { type: 'champs', max: 5, touches: '1234567890'.split('').concat(',') },
      figure: function (q, zone) {
        const l = MEP.polaire(0, 0, 24, q.cap - 90);
        const plan = MEP.creerPlan(zone, { outils: ['regle'], actif: 'regle', regle: exo.casse ? casse(q.debut) : undefined, instruments: { regle: g1.REGLE }, objets: [{ type: 'segment', a: q.A, b: q.B },
          { type: 'point', p: q.A, nom: q.noms[0], lettre: l }, { type: 'point', p: q.B, nom: q.noms[1], lettre: l }] });
        return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      },
      aide: function (zone) {
        if (exo.casse) { // règle graduée à partir de 3 : E sur 4, F sur 8,6
          const s = g1.feuille(zone, 420, 125, 'Règle cassée posée le long du segment [EF] : E est en face de 4 et F en face de 8,6', 'schema');
          MEP.dessinerInstrument('regle', MEP.svg('g', { transform: 'translate(50 62)' }, s), casse(3));
          MEP.trait([80, 62], [218, 62], s);
          [['E', 80], ['F', 218]].forEach(function (p) { MEP.croix(p[1], 62, s); MEP.lettre(p[1], 36, p[0], s); });
          liste(zone, 'ol', ['La règle est cassée : elle n’a plus de zéro. Place une graduation entière sur une extrémité du segment : ici, 4 sur E.', 'Tourne la règle, si besoin, pour que son bord suive le segment.', 'Lis la graduation en face de l’autre extrémité : ici, 8,6 en face de F.', 'Soustrais les deux graduations : 8,6 − 4 = 4,6, donc EF = 4,6 cm.', 'Le bouton « Loupe » aide à bien lire.']);
          return;
        }
        const demi = exo.demi, fin = demi ? 235.5 : 222, svg = g1.feuille(zone, 520, 125, 'Règle posée le long du segment [EF], le zéro sur E', 'schema');
        MEP.dessinerInstrument('regle', MEP.svg('g', { transform: 'translate(35 62)' }, svg));
        MEP.trait([35, 62], [35 + fin, 62], svg);
        [['E', 35], ['F', 35 + fin]].forEach(function (p) { MEP.croix(p[1], 62, svg); MEP.lettre(p[1], 36, p[0], svg); });
        liste(zone, 'ol', ['Pose le zéro de la règle sur une extrémité du segment. Attention : le zéro n’est pas au bout de la règle.', 'Tourne la règle pour que son bord suive le segment.', demi
          ? 'Lis la graduation en face de l’autre extrémité. Ici, F est entre 7,8 et 7,9 : on peut répondre 7,8 cm ou 7,9 cm. Chaque réponse est juste au millimètre près.'
          : 'Lis la graduation en face de l’autre extrémité : ici, 7 cm et 4 mm, donc EF = 7,4 cm.', 'Le bouton « Loupe » aide à bien lire.']);
      }
    }, exo);
    return moi;
  };

  /* ---------- Comparer deux longueurs au compas ---------- */

  g1.COMPAS = { x: 110, y: 350, rotation: 0, ecart: 60 };
  g1.comparer = function (exo) {
    const moi = Object.assign({
      modules: ['instruments', 'exercices/communs/6G1', 'exercices/communs/6G1plan'],
      styles: ['instruments'],
      remarques: { vide: 'Compare les longueurs au compas, puis choisis ta réponse !' },
      messages: { AB: 'Non ! Ici, on a : AB > CD.', CD: 'Non ! Ici, on a : CD > AB.' },
      verifier: function (q, r) { const s = moi.solution(q); return !r || !r.texte ? 'vide' : r.texte === s ? 'juste' : s; },
      solution: function (q) { return g1.dist(q.A, q.B) > g1.dist(q.C, q.D) ? 'AB' : 'CD'; },
      etapes: function (q) {
        const geo = MEP.geo, d = geo.distance(q.A, q.B), plus = moi.solution(q) === 'AB';
        return [{ texte: 'La pointe est en A, la mine en B : le compas a l’écartement AB.', instruments: { compas: { x: q.A[0], y: q.A[1], ecart: d, rotation: geo.cap(q.A, q.B) } } },
          { texte: 'On garde l’écartement et on place la pointe en C. La mine ' + (plus ? 'dépasse D : AB > CD.' : 'n’atteint pas D : CD > AB.'), instruments: { compas: { x: q.C[0], y: q.C[1], ecart: d, rotation: geo.cap(q.C, q.D) } } }];
      },
      explication: function (q) { return moi.solution(q) === 'AB' ? 'L’écartement AB est plus grand que CD.' : 'L’écartement AB est plus petit que CD.'; },
      consigne: function () { return 'À l’aide du compas, compare les longueurs des segments [AB] et [CD], puis choisis ta réponse.'; },
      saisie: { type: 'choix', colonnes: 2, choix: [['AB', 'AB > CD'], ['CD', 'CD > AB']] },
      figure: function (q, zone) {
        const t = [{ a: q.A, b: q.B }, { a: q.C, b: q.D }], obstacles = t.slice(), objets = [{ type: 'segment', a: q.A, b: q.B }, { type: 'segment', a: q.C, b: q.D }];
        ['A', 'B', 'C', 'D'].forEach(function (n) { const p = q[n], m = g1.placer(g1.autour(p, 24), obstacles, [0, 0, 720, 420], 24); obstacles.push({ p: m }); objets.push({ type: 'point', p: p, nom: n, lettre: [m[0] - p[0], m[1] - p[1]] }); });
        const plan = MEP.creerPlan(zone, { outils: ['compas'], modes: [], actif: 'compas', instruments: { compas: g1.COMPAS }, objets: objets });
        return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      },
      aide: function (zone) {
        const svg = g1.feuille(zone, 520, 150, 'Compas ouvert de E à F, puis reporté sur le segment [GH] : la mine dépasse H', 'schema');
        [[30, 180, 'E', 'F', 150], [290, 420, 'G', 'H', 150]].forEach(function (s) {
          MEP.trait([s[0], 110], [s[1], 110], svg);
          MEP.croix(s[0], 110, svg); MEP.croix(s[1], 110, svg);
          MEP.lettre(s[0], 135, s[2], svg); MEP.lettre(s[1], 135, s[3], svg);
          MEP.svg('path', { d: 'M' + s[0] + ' 110L' + (s[0] + s[4] / 2) + ' 14L' + (s[0] + s[4]) + ' 110', fill: 'none', stroke: '#5d7389', 'stroke-width': 5, 'stroke-linejoin': 'round' }, svg);
        });
        liste(zone, 'ol', ['Place la pointe du compas sur une extrémité du premier segment et écarte-le jusqu’à l’autre extrémité.', 'Sans changer l’écartement, place la pointe sur une extrémité du deuxième segment et tourne la mine vers l’autre extrémité.', 'Si la mine dépasse, le premier segment est le plus long. Si elle n’atteint pas l’extrémité, il est le plus court. Ici, la mine dépasse H : EF > GH.']);
      }
    }, exo);
    return moi;
  };

  /* ---------- « Celui qui appartient au cercle de centre … passant par … » ---------- */

  // exo.compas : on cherche au compas (écarts d'au moins 20 unités), sinon à la règle (10 unités)
  g1.pointDuCercle = function (exo) {
    const moi = Object.assign({
      essais: 2,
      modules: ['nombres', 'instruments', 'exercices/communs/6G1', 'exercices/communs/6G1plan'],
      styles: ['instruments'],
      remarques: { vide: 'Il faut écrire une réponse !' },
      messages: { bleu: 'Ce point est en bleu : cherche parmi les autres !', faux: 'Faux ! Ce point n’est pas à la bonne distance du centre.' },
      // points : le centre, le point donné, le point cherché, puis cinq autres points
      tirer: function (numero, alea) {
        for (;;) {
          const r = 3 * alea.entier(32, 40), O = [alea.entier(180, 540), alea.entier(175, 245)], a = alea.entier(0, 359), l = [O];
          [a, a + alea.entier(60, 300)].forEach(function (d) { l.push(MEP.polaire(O[0], O[1], r, d).map(function (c) { return Math.round(c * 100) / 100; })); });
          for (let e = 0; l.length < 8 && e < 400; e++) {
            const p = [alea.entier(45, 675), alea.entier(45, 375)], d = g1.dist(p, O);
            if (Math.abs(d - r) >= (exo.compas ? 20 : 10) && d < 230 && l.every(function (o) { return g1.dist(o, p) >= 50; })) l.push(p);
          }
          if (l.length === 8) return { r: r, points: l, noms: alea.lettres(8) };
        }
      },
      verifier: function (q, r) {
        const t = r && r.texte;
        return !t ? 'vide' : t === q.noms[2] ? 'juste' : t === q.noms[0] || t === q.noms[1] ? 'bleu' : 'faux';
      },
      solution: function (q) { return q.noms[2]; },
      etapes: function (q) {
        const geo = MEP.geo, n = q.noms, p = q.points, c = [geo.cap(p[0], p[1]), geo.cap(p[0], p[2])], cm = MEP.decimal(q.r / 3, 1).texte();
        const cercle = { type: 'arc', centre: p[0], rayon: q.r, depart: c[1], balayage: 360 }, pose = function (cap) {
          return exo.compas ? { compas: { x: p[0][0], y: p[0][1], ecart: q.r, rotation: MEP.normaliser(cap) } } : { regle: { x: p[0][0], y: p[0][1], rotation: MEP.normaliser(cap) } };
        };
        return exo.compas ? [{ texte: 'La pointe est au centre ' + n[0] + ', la mine sur ' + n[1] + '.', instruments: pose(c[0]) }, { texte: 'On tourne sans changer l’écartement : la mine passe par ' + n[2] + '.', instruments: pose(c[1]), objets: [cercle] }]
          : [{ texte: 'Le zéro est sur ' + n[0] + ' : ' + n[1] + ' est à ' + cm + ' cm du centre.', instruments: pose(c[0]) }, { texte: 'On tourne la règle autour de ' + n[0] + ' : ' + n[2] + ' est aussi à ' + cm + ' cm. Voici le cercle.', instruments: pose(c[1]), objets: [cercle] }];
      },
      explication: function (q) { const n = q.noms; return n[0] + n[2] + ' = ' + n[0] + n[1] + ' : le point ' + n[2] + ' appartient au cercle.'; },
      consigne: function (q) { return 'Parmi les points qui ne sont pas en bleu, celui qui appartient au cercle de centre ' + q.noms[0] + ' passant par ' + q.noms[1] + ' est : {reponse}'; },
      saisie: { type: 'champs', max: 1, majuscules: true, touches: function (q) { return q.noms.slice().sort(); } },
      figure: function (q, zone) {
        const obstacles = q.points.map(function (p) { return { p: p }; });
        zone.append(MEP.html('style', {}, '.plan .bleu .trace{stroke:#0b5fd0;stroke-width:3.2}.plan .bleu .lettre{fill:#0b5fd0;text-decoration:underline}'));
        const ordre = [3, 0, 5, 2, 7, 1, 4, 6], plan = MEP.creerPlan(zone, { outils: [exo.compas ? 'compas' : 'regle'], modes: [], actif: exo.compas ? 'compas' : 'regle',
          instruments: exo.compas ? { compas: g1.COMPAS } : { regle: { x: 130, y: 355, rotation: 0 } },
          objets: ordre.map(function (i) {
            const p = q.points[i], l = g1.placer(g1.autour(p, 22), obstacles, [0, 0, 720, 420], 21);
            obstacles.push({ p: l });
            return { type: 'point', p: p, nom: q.noms[i], lettre: [l[0] - p[0], l[1] - p[1]], classe: i < 2 ? 'bleu' : '' };
          }) });
        return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      },
      aide: function (zone) {
        const svg = g1.feuille(zone, 460, 170, 'Cercle de centre E passant par F et par G ; H n’est pas sur le cercle', 'schema'), F = MEP.polaire(230, 85, 68, -20), G = MEP.polaire(230, 85, 68, 140);
        MEP.svg('circle', { cx: 230, cy: 85, r: 68, 'class': 'trait', 'stroke-dasharray': '5 5' }, svg);
        [F, G].forEach(function (p) { MEP.trait([230, 85], p, svg); });
        [[[230, 85], 'E', 0, -20], [F, 'F', 20, 0], [G, 'G', -20, 4], [[330, 135], 'H', 20, 0]].forEach(function (p) { MEP.croix(p[0][0], p[0][1], svg); MEP.lettre(p[0][0] + p[2], p[0][1] + p[3], p[1], svg); });
        zone.append(MEP.html('p', {}, 'Tous les points d’un cercle sont à la même distance du centre. Le cercle de centre E passant par F a pour rayon EF.'));
        liste(zone, 'ol', exo.compas ? ['Pose la pointe du compas sur le centre et écarte la mine jusqu’au point donné.', 'Garde cet écartement et fais tourner le compas autour du centre.', 'Le point par lequel passe la mine appartient au cercle. Ici, c’est G.']
          : ['Pose le zéro de la règle sur le centre et lis la distance jusqu’au point donné.', 'Tourne la règle autour du centre, en gardant le zéro dessus.', 'Cherche le point qui est à la même distance. Ici, EG = EF : le point G appartient au cercle, mais pas H.']);
      }
    }, exo);
    return moi;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
