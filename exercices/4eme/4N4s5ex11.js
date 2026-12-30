/*
 * 4N4s5ex11.js — « Les tas de cailloux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const TAS = ['t1', 't2', 't3'], RANG = ['1er', '2e', '3e'];
  const ECRITURE = ['vide', 'ecriture', 'parenthese', 'signes', 'lettres'];
  const egal = function (t, attendu) { return MEP.comparerExpressions(t, String(attendu), { forme: 'libre' }).code === 'juste'; };
  const lettres = function (t) { return ['x', 'y', 'z'].filter(function (l) { return t.indexOf(l) >= 0; }); };
  const p = function (t) { return '(' + t + ')'; };
  // Écart de chaque tas avec le 3e, et les trois tas écrits avec la lettre u, donnée au tas de rang k.
  const ecarts = function (q) { return [q.a, -q.b, 0]; };
  const avec = function (q, u, k) { return ecarts(q).map(function (e, i) { const n = e - ecarts(q)[k]; return u + (n ? MEP.resultat4N4s5.plus(n) : ''); }); };
  const objet = function (l) { return { t1: l[0], t2: l[1], t3: l[2] }; };
  const liste = function (r) { return TAS.map(function (n) { return r[n]; }); };
  const total = function (q, l) { return egal(l.map(p).join('+'), q.c) && [[0, 2, q.a], [2, 1, q.b], [0, 1, q.a + q.b]].some(function (d) { return egal(p(l[d[0]]) + '−' + p(l[d[1]]), d[2]); }); };
  const differences = function (q, l) { return egal(p(l[0]) + '−' + p(l[2]), q.a) && egal(p(l[2]) + '−' + p(l[1]), q.b); };
  // Rang du tas que l'élève a nommé avec la lettre u, −1 s'il n'y en a pas.
  const rang = function (l, u) { return l.findIndex(function (t) { return egal(t, u); }); };
  // Cases vides ou mal écrites : code, ou ''.
  const defaut = function (l) {
    const vides = l.filter(function (t) { return !t; }).length;
    if (vides) return vides === l.length ? 'vide' : 'incomplet';
    return l.map(function (t) { return MEP.comparerExpressions(t, 'x', { forme: 'libre', lettres: ['x', 'y', 'z'] }).code; }).filter(function (c) { return ECRITURE.indexOf(c) >= 0; })[0] || '';
  };
  const nombre = function (reponses) { return lettres(liste(reponses[1]).join('')).length; };
  const equation = function (q, u, k) { return avec(q, u, k).join('+') + '=' + q.c; };
  // Équation du type 3x+12=157, et sa résolution.
  const resoudre = function (q, u, k) {
    const s = ecarts(q).reduce(function (t, e) { return t + e - ecarts(q)[k]; }, 0), R = MEP.resultat4N4s5, v = q.tas[k];
    return [avec(q, u, k).join('+') + '=' + q.c].concat(s ? ['3' + u + R.plus(s) + '=' + q.c] : [], '3' + u + '=' + 3 * v, u + '=' + v);
  };
  const tasEn = function (champ) { return TAS.map(function (n, i) { return MEP.html('p', {}, [RANG[i] + ' tas : ', champ(n)]); }); };
  const EXPRESSIONS = { type: 'expressions', lettres: ['x', 'y', 'z'], sans: ['²'], max: 12, champs: { t1: { etiquette: 'Premier tas' }, t2: { etiquette: 'Deuxième tas' }, t3: { etiquette: 'Troisième tas' } } };
  const NOMBRES = { type: 'champs', champs: { t1: { max: 3, etiquette: 'Premier tas' }, t2: { max: 3, etiquette: 'Deuxième tas' }, t3: { max: 3, etiquette: 'Troisième tas' } } };
  // Équation à une inconnue : la lettre employée et le tas qu'elle nomme.
  const inconnue = function (reponses) {
    const l = liste(reponses[1]);
    if (nombre(reponses) === 1) { const u = lettres(l.join(''))[0]; return { u: u, k: rang(l, u) }; }
    const v = nombre(reponses) === 2 ? lettres(liste(reponses[3]).join(''))[0] : reponses[6] ? lettres(reponses[6])[0] : l[2];
    return { u: v, k: rang(l, v) };
  };
  const jugerEquation = function (q, r, permises, l) {
    if (!r) return 'vide';
    const u = lettres(r), t = MEP.comparerEgalites(r, 'x=1', { mode: 'equivalente' }).code;
    if (['ecriture', 'parenthese', 'signes', 'relation'].indexOf(t) >= 0) return t;
    if (u.length !== 1) return 'uneLettre';
    if (permises.indexOf(u[0]) < 0) return 'lettres';
    if (/^([xyz]=[0-9]+|[0-9]+=[xyz])$/.test(r)) return 'valeur';
    return MEP.comparerEgalites(r, equation(q, u[0], rang(l, u[0])), { mode: 'equivalente' }).code === 'juste' ? 'juste' : 'faux';
  };
  // Deux égalités entre inconnues : code de chacune.
  const codesRelations = function (q, r, reponses) {
    const l = liste(reponses[1]);
    return [[r.e1, l[0], l[2], q.a], [r.e2, l[2], l[1], q.b]].map(function (e) { return MEP.comparerEgalites(e[0], e[1] + '=' + e[2] + '+' + e[3], { mode: 'equivalente', pieges: { inversion: e[2] + '=' + e[1] + '+' + e[3] } }).code; });
  };
  const jugerTas = function (q, r, autres) {
    const l = TAS.map(function (n, i) { return [r[n], q.tas[i]]; }).concat(autres), v = l.filter(function (t) { return !t[0]; }).length;
    return v ? (v === l.length ? 'vide' : 'incomplet') : l.every(function (t) { return Number(t[0]) === t[1]; }) ? 'juste' : 'faux';
  };
  const EQUATION = { type: 'expressions', lettres: ['x', 'y', 'z'], avec: ['='], sans: ['²'], max: 30, champs: { reponse: { etiquette: 'Équation' } } };
  const VALEUR = 'Écris l’équation qui traduit l’énoncé, pas une valeur de la lettre !';
  const exo = {
    id: '4N4s5ex11',
    titre: 'Les tas de cailloux',
    questions: 1,
    pointParTemps: true,
    essais: 2,
    modules: ['expressions', 'deroulement', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules', 'figures'],
    remarques: { vide: 'Il faut compléter les cases !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Une réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', relation: 'Il faut écrire une égalité, avec un signe = !',
      lettres: 'Emploie seulement les lettres que tu as choisies !', uneLettre: 'Il faut employer une seule lettre !', nom: 'C’est vrai, mais garde le nom que tu as donné à chaque tas au début !',
      total: 'C’est vrai, mais garde le nombre total de cailloux pour écrire l’équation. Emploie ici les écarts entre les tas !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const t = MEP.litteral.jusqua(function () { const a = alea.entier(5, 54), b = alea.entier(5, 54); return { a: a, b: b, x: b + 1 + alea.entier(0, 97) }; }, function (t) { return t.x + t.a > 25 && t.x - t.b > 25; });
      return { a: t.a, b: t.b, c: 3 * t.x + t.a - t.b, tas: [t.x + t.a, t.x - t.b, t.x] };
    },
    consigne: function (q) {
      return [MEP.html('p', {}, 'Voici trois tas de cailloux. Le 1er tas contient ' + q.a + ' cailloux de plus que le 3e. Le 2e tas contient ' + q.b + ' cailloux de moins que le 3e. Il y a ' + q.c + ' cailloux en tout.')];
    },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 620 170', role: 'img', style: 'width:100%;max-height:190px', 'aria-label': 'Trois tas de cailloux' }, zone);
      [[6, 110], [4, 320], [5, 510]].forEach(function (t, i) {
        for (let ligne = 0; ligne < t[0]; ligne++) for (let k = 0; k < t[0] - ligne; k++) {
          MEP.svg('ellipse', { cx: t[1] + (k - (t[0] - ligne - 1) / 2) * 28, cy: 122 - ligne * 18, rx: 14, ry: 10, style: 'fill:' + ['#cfd6dc', '#dcd3c4', '#bfc9c2'][(k + 2 * ligne + i) % 3] + ';stroke:#1c2733;stroke-width:1.5' }, svg);
        }
        MEP.svg('text', { x: t[1], y: 158, 'text-anchor': 'middle', style: 'font:bold 20px sans-serif;fill:#1c2733' }, svg).textContent = RANG[i] + ' tas';
      });
    },
    temps: function (q) {
      const R = MEP.resultat4N4s5, F = R.F;
      return [
        { titre: 'Chercher les trois nombres', essais: 5,
          consigne: function (q, champ) { return [R.p('Combien y a-t-il de cailloux dans chaque tas ? Tu as cinq essais.')].concat(tasEn(champ)); },
          saisie: NOMBRES,
          verifier: function (q, r) { const l = liste(r), v = l.filter(function (t) { return !t; }).length; return v ? (v === 3 ? 'vide' : 'incomplet') : l.every(function (t, i) { return Number(t) === q.tas[i]; }) ? 'juste' : 'faux'; },
          fautes: function () { return TAS; }, // les trois cases : montrer laquelle est juste donnerait un indice que l'original ne donnait pas
          messages: { faux: function (q, r) {
            const l = liste(r).map(Number), s = l[0] + l[1] + l[2], t = [];
            const dire = function (e) { return e ? Math.abs(e) + (e > 0 ? ' de plus' : ' de moins') : 'autant'; };
            if (s !== q.c) t.push('La somme des cailloux ne fait pas ' + q.c + ' mais ' + s + '.');
            if (l[0] - l[2] !== q.a) t.push('Le 1er tas n’a pas ' + q.a + ' cailloux de plus que le 3e, mais ' + dire(l[0] - l[2]) + '.');
            if (l[2] - l[1] !== q.b) t.push('Le 2e tas n’a pas ' + q.b + ' cailloux de moins que le 3e, mais ' + dire(l[1] - l[2]) + '.');
            return t.join(' ');
          } },
          solution: function (q) { return objet(q.tas.map(String)); },
          explication: function (q) { return [F(q.tas.join('+') + '=' + q.c), '. Tu vas voir comment trouver ces nombres avec une équation.']; },
          exemples: function (q) { return [[objet([String(q.tas[0] + 1), String(q.tas[1]), String(q.tas[2] - 1)]), 'faux'], [objet([String(q.tas[2]), '', '7']), 'incomplet'], [objet(['9', '9', '9']), 'faux']]; } },
        { titre: 'Choisir les inconnues',
          consigne: function (q, champ) { return [R.p('On ne connaît pas encore ces nombres. Choisis une, deux ou trois inconnues, nommées avec les lettres x, y et z. Écris le nombre de cailloux de chaque tas à l’aide de ces lettres.')].concat(tasEn(champ)); },
          saisie: EXPRESSIONS,
          remarques: { uneLettre: 'Il faut employer au moins une lettre !', nommer: 'C’est vrai, mais donne un nom d’une seule lettre à l’un des tas, puis exprime les autres !' },
          messages: { faux: 'Faux ! Relis les écarts entre les tas dans l’énoncé !' },
          verifier: function (q, r) {
            const l = liste(r), d = defaut(l), u = lettres(l.join(''));
            if (d) return d;
            if (!u.length) return 'uneLettre';
            const k = u.map(function (v) { return rang(l, v); });
            if (u.length === 1) return differences(q, l) ? (k[0] < 0 ? 'nommer' : 'juste') : total(q, l) ? 'total' : 'faux';
            if (k.indexOf(-1) >= 0) return 'faux';
            if (u.length === 3) return 'juste';
            const j = [0, 1, 2].filter(function (i) { return k.indexOf(i) < 0; })[0];
            if (egal(l[j], q.c + '−' + u[0] + '−' + u[1]) || u.some(function (v, i) { return egal(l[j], avec(q, v, k[i])[j]); })) return 'juste';
            return 'faux';
          },
          solution: function (q) { return objet(avec(q, 'x', 2)); },
          explication: function () { return ['On nomme ', F('x'), ' le nombre de cailloux du 3e tas, puis on exprime les deux autres avec les écarts de l’énoncé.']; },
          autresJustes: function (q) {
            return [objet(avec(q, 'x', 0)), objet(avec(q, 'y', 1)), objet(['x', 'y', 'z']), objet(['z', 'x', 'y']), objet(['x', 'y', q.c + '−x−y']), objet(['x', 'y', 'y+' + q.b]), objet([q.a + '+y', 'x', 'y'])];
          },
          exemples: function (q) {
            return [[objet(['x−' + q.a, 'x+' + q.b, 'x']), 'faux'], [objet(['x+' + q.a, 'x−' + q.b, 'x+x']), 'faux'], [objet(['1', '2', '3']), 'uneLettre'], [objet(['x', '', 'y']), 'incomplet'], [objet(['x+' + (q.a + 1), 'x+1−' + q.b, 'x+1']), 'nommer'],
              [objet(['x+' + q.a, q.c + '−2x−' + q.a, 'x']), 'total'], [objet(['x', 'x', 'y']), 'faux'], [objet(['x+', 'y', 'z']), 'ecriture']];
          } },
        // Une inconnue : l'équation.
        { titre: 'Écrire l’équation', si: function (q, reponses) { return nombre(reponses) === 1; },
          consigne: function (q, champ) { return [R.p('Écris l’équation qui traduit le nombre total de cailloux :'), R.p(champ('reponse'))]; },
          saisie: EQUATION, remarques: { valeur: VALEUR },
          verifier: function (q, r, reponses) { return jugerEquation(q, r, [inconnue(reponses).u], liste(reponses[1])); },
          solution: function (q, reponses) { const i = inconnue(reponses); return equation(q, i.u, i.k); },
          explication: 'On ajoute les trois tas : la somme est égale au nombre total de cailloux.',
          autresJustes: function (q, reponses) { const i = inconnue(reponses); return ['3' + i.u + '=' + 3 * q.tas[i.k], q.c + '=' + equation(q, i.u, i.k).split('=')[0]]; },
          exemples: function (q, reponses) { const i = inconnue(reponses); return [[i.u + '=' + q.tas[i.k], 'valeur'], [i.u + '+' + q.c, 'relation'], [equation(q, i.u, i.k) + '1', 'faux']]; } },
        // Deux inconnues : une seule lettre.
        { titre: 'Garder une seule inconnue', si: function (q, reponses) { return nombre(reponses) === 2; },
          consigne: function (q, champ) { return [R.p('Tu as choisi deux inconnues. Écris maintenant le nombre de cailloux de chaque tas avec une seule de ces deux lettres :')].concat(tasEn(champ)); },
          saisie: EXPRESSIONS,
          messages: { faux: 'Faux ! Relis les écarts entre les tas dans l’énoncé !' },
          verifier: function (q, r, reponses) {
            const l = liste(r), d = defaut(l), u = lettres(l.join('')), avant = liste(reponses[1]);
            if (d) return d;
            if (u.length !== 1) return 'uneLettre';
            if (lettres(avant.join('')).indexOf(u[0]) < 0) return 'lettres';
            if (differences(q, l)) return rang(l, u[0]) === rang(avant, u[0]) ? 'juste' : 'nom';
            return total(q, l) ? 'total' : 'faux';
          },
          solution: function (q, reponses) { const l = liste(reponses[1]), u = lettres(l.join(''))[0]; return objet(avec(q, u, rang(l, u))); },
          explication: 'On garde une lettre, puis on exprime les deux autres tas avec les écarts de l’énoncé.',
          autresJustes: function (q, reponses) { const l = liste(reponses[1]), u = lettres(l.join(''))[1]; return [objet(avec(q, u, rang(l, u)))]; },
          exemples: function (q, reponses) {
            const l = liste(reponses[1]), u = lettres(l.join('')), k = rang(l, u[0]);
            return [[objet(avec({ a: -q.a, b: -q.b }, u[0], k)), 'faux'], [objet(avec(q, u[0], (k + 1) % 3)), 'nom'], [objet([u[0], u[1], u[0]]), 'uneLettre']];
          } },
        // Trois inconnues : deux relations.
        { titre: 'Relier les inconnues', si: function (q, reponses) { return nombre(reponses) === 3; },
          consigne: function (q, champ, reponses) {
            const l = liste(reponses[1]);
            return [R.p('Tu as choisi trois inconnues. Traduis les deux écarts de l’énoncé par des égalités.'), R.p(['Égalité entre ', F(l[0]), ' et ', F(l[2]), ' (1er et 3e tas) : ', champ('e1')]), R.p(['Égalité entre ', F(l[1]), ' et ', F(l[2]), ' (2e et 3e tas) : ', champ('e2')])];
          },
          saisie: { type: 'expressions', lettres: ['x', 'y', 'z'], avec: ['='], sans: ['²'], max: 12, champs: { e1: { etiquette: 'Égalité entre le premier et le troisième tas' }, e2: { etiquette: 'Égalité entre le deuxième et le troisième tas' } } },
          verifier: function (q, r, reponses) {
            if (!r.e1 || !r.e2) return r.e1 || r.e2 ? 'incomplet' : 'vide';
            const c = codesRelations(q, r, reponses), g = c.filter(function (t) { return ['ecriture', 'parenthese', 'signes', 'relation'].indexOf(t) >= 0; })[0];
            return g || (c.every(function (t) { return t === 'juste'; }) ? 'juste' : c.every(function (t) { return t === 'juste' || t === 'inversion'; }) ? 'inversion' : 'faux');
          },
          fautes: function (q, r, reponses) { const c = codesRelations(q, r, reponses); return ['e1', 'e2'].filter(function (n, i) { return c[i] !== 'juste'; }); },
          messages: { inversion: 'Faux ! Cherche lequel des deux tas contient le plus de cailloux !' },
          solution: function (q, reponses) { const l = liste(reponses[1]); return { e1: l[0] + '=' + l[2] + '+' + q.a, e2: l[1] + '=' + l[2] + '−' + q.b }; },
          explication: 'On traduit chaque écart de l’énoncé par une égalité.',
          autresJustes: function (q, reponses) { const l = liste(reponses[1]); return [{ e1: l[0] + '−' + l[2] + '=' + q.a, e2: l[2] + '=' + l[1] + '+' + q.b }]; },
          exemples: function (q, reponses) {
            const l = liste(reponses[1]), s = { e1: l[0] + '=' + l[2] + '+' + q.a, e2: l[1] + '=' + l[2] + '−' + q.b };
            return [[{ e1: l[2] + '=' + l[0] + '+' + q.a, e2: s.e2 }, 'inversion'], [{ e1: s.e1, e2: l[0] + '=' + l[1] }, 'faux'], [{ e1: s.e1, e2: l[1] + '−' + l[2] }, 'relation']];
          } },
        // Une inconnue : la solution.
        { titre: 'Résoudre l’équation', si: function (q, reponses) { return nombre(reponses) === 1; },
          consigne: function (q, champ, reponses) { const i = inconnue(reponses); return [R.p(['Résous l’équation ', F(reponses[2]), '. Tu peux chercher sur une feuille.']), R.p([F(i.u), ' = ', champ('reponse')])]; },
          saisie: { type: 'champs', champs: { reponse: { max: 4, etiquette: 'Solution de l’équation' } } },
          verifier: function (q, r, reponses) { return !r ? 'vide' : Number(r) === q.tas[inconnue(reponses).k] ? 'juste' : 'faux'; },
          solution: function (q, reponses) { return String(q.tas[inconnue(reponses).k]); },
          explication: function (q, reponses) { const i = inconnue(reponses); return MEP.resultat4N4s5.equations(resoudre(q, i.u, i.k)); },
          exemples: function (q, reponses) { return [[String(q.tas[inconnue(reponses).k] + 1), 'faux']]; } },
        // Deux ou trois inconnues : l'équation avec une seule lettre.
        { titre: 'Écrire l’équation', si: function (q, reponses) { return nombre(reponses) > 1; },
          consigne: function (q, champ, reponses) {
            return [R.p(nombre(reponses) === 2 ? ['Écris l’équation qui traduit le nombre total de cailloux, avec la seule lettre ', F(inconnue(reponses).u), ' :'] : 'Écris l’équation qui traduit le nombre total de cailloux, avec une seule des trois lettres :'), R.p(champ('reponse'))];
          },
          saisie: EQUATION, remarques: { valeur: VALEUR },
          verifier: function (q, r, reponses) { const l = liste(reponses[1]); return jugerEquation(q, r, nombre(reponses) === 2 ? [inconnue(reponses).u] : l, l); },
          solution: function (q, reponses) { const i = inconnue(reponses.slice(0, 6)); return equation(q, i.u, i.k); },
          explication: 'On ajoute les trois tas, écrits avec la même lettre : la somme est égale au nombre total de cailloux.',
          autresJustes: function (q, reponses) { const l = liste(reponses[1]); return nombre(reponses) === 3 ? [equation(q, l[0], 0), equation(q, l[1], 1)] : []; },
          exemples: function (q, reponses) { const i = inconnue(reponses.slice(0, 6)); return [[i.u + '=' + q.tas[i.k], 'valeur'], ['x+y+z=' + q.c, 'uneLettre'], [equation(q, i.u, i.k) + '1', 'faux'], [i.u + '+1', 'relation']]; } },
        { titre: 'Répondre au problème', si: function (q, reponses) { return nombre(reponses) === 1; },
          consigne: function (q, champ, reponses) { const i = inconnue(reponses); return [R.p([F(i.u + '=' + reponses[5]), '. Calcule le nombre de cailloux de chaque tas :'])].concat(tasEn(champ)); },
          saisie: NOMBRES,
          verifier: function (q, r) { return jugerTas(q, r, []); },
          fautes: function (q, r) { return TAS.filter(function (n, i) { return Number(r[n]) !== q.tas[i]; }); },
          solution: function (q) { return objet(q.tas.map(String)); },
          explication: function (q) { return ['On remplace la lettre par sa valeur. On vérifie : ', F(q.tas.join('+') + '=' + q.c), '.']; },
          exemples: function (q) { return [[objet([String(q.tas[1]), String(q.tas[0]), String(q.tas[2])]), 'faux'], [objet([String(q.tas[0]), '', '']), 'incomplet']]; } },
        { titre: 'Résoudre et répondre au problème', si: function (q, reponses) { return nombre(reponses) > 1; },
          consigne: function (q, champ, reponses) { const i = inconnue(reponses); return [R.p(['Résous l’équation ', F(reponses[6]), ', puis calcule le nombre de cailloux de chaque tas.']), R.p([F(i.u), ' = ', champ('v')])].concat(tasEn(champ)); },
          saisie: { type: 'champs', champs: Object.assign({ v: { max: 3, etiquette: 'Solution de l’équation' } }, NOMBRES.champs) },
          verifier: function (q, r, reponses) { return jugerTas(q, r, [[r.v, q.tas[inconnue(reponses).k]]]); },
          fautes: function (q, r, reponses) { return TAS.filter(function (n, i) { return Number(r[n]) !== q.tas[i]; }).concat(Number(r.v) !== q.tas[inconnue(reponses).k] ? ['v'] : []); },
          solution: function (q, reponses) { return Object.assign({ v: String(q.tas[inconnue(reponses).k]) }, objet(q.tas.map(String))); },
          explication: function (q, reponses) { const i = inconnue(reponses); return [MEP.resultat4N4s5.equations(resoudre(q, i.u, i.k)), 'On vérifie : ', F(q.tas.join('+') + '=' + q.c), '.']; },
          exemples: function (q, reponses) { const v = String(q.tas[inconnue(reponses).k]); return [[Object.assign({ v: v }, objet([String(q.tas[1]), String(q.tas[0]), String(q.tas[2])])), 'faux'], [Object.assign({ v: '' }, objet(q.tas.map(String))), 'incomplet']]; } }
      ];
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Exemple : trois sacs contiennent 157 billes en tout. Le 1er sac contient 14 billes de plus que le 3e, le 2e en contient 31 de moins que le 3e.'),
        R.liste([
          'Essais : on choisit un nombre pour le 3e sac, on calcule les deux autres avec les écarts, puis on compare la somme à 157. On ajuste ensuite.',
          ['Une inconnue : le 3e sac contient ', F('z'), ' billes, le 1er ', F('z+14'), ' et le 2e ', F('z−31'), '.'],
          ['Deux inconnues : on nomme deux sacs, par exemple ', F('x'), ' pour le 1er et ', F('y'), ' pour le 2e ; le 3e contient ', F('157−x−y'), ' billes.'],
          ['Trois inconnues : ', F('x'), ', ', F('y'), ' et ', F('z'), ', avec ', F('x=z+14'), ' et ', F('y=z−31'), '.'],
          'Pour résoudre, il faut une équation avec une seule lettre.'
        ]),
        MEP.resultat4N4s5.equations(['z+14+z−31+z=157', '3z−17=157', '3z=174', 'z=58']),
        R.p('Le 3e sac contient 58 billes, le 1er 72 et le 2e 27. On vérifie : 72 + 27 + 58 = 157.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
