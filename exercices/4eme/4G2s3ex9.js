/*
 * 4G2s3ex9.js — « Problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PROPS = ['est-parallele-alternes', 'est-parallele-correspondants'];
  const exo = {
    id: '4G2s3ex9',
    titre: 'Problèmes complexes',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'figures', 'nombres', 'nombres-reels', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    outils: ['calculatrice'],
    remarques: {
      vide: 'Il faut compléter la réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Le nombre est mal écrit !', approche: 'Tu y es presque : ici, le résultat est exact, écris-le !',
      accent: 'Il manque un accent !', singulier: 'Il manque un « s » à « parallèles » !'
    },
    messages: { faux: 'Faux !', propriete: 'Faux ! Ce n’est pas la bonne propriété !', deux: 'Faux ! Les deux réponses sont fausses !' },
    // Deux problèmes s'étendent sur deux questions : 2 et 3, puis 4 et 5.
    preparer: function (alea) {
      const T = MEP.t4, G = MEP.g3, r = {};
      // 1 : (57) et (24) ; roles S sommet, B D C sur la grande parallèle, E G F sur la petite
      let l;
      do l = [alea.entier(18, 22), alea.entier(28, 32), alea.entier(38, 45)]; while (Math.abs(l[2] - 2 * l[0]) < 3);
      const n1 = alea.parmi(7, 'ABCDEFGHK'.split(''));
      r.un = { l: l, n: { S: n1[0], B: n1[1], D: n1[2], C: n1[3], E: n1[4], G: n1[5], F: n1[6] }, sx: alea.entier(-30, 60) };
      // 2 et 3 : longueurs AI, AJ, JC ; AB = AI × AC ÷ AJ
      for (;;) {
        const ac = alea.entier(50, 74), aj = Math.round(ac * alea.entier(28, 40) / 100), ai = alea.entier(12, 32), ab = ai * ac / aj, bc = alea.entier(45, 90);
        if (ab < 42 || ab > 85 || Math.abs(ab - ac) < 6 || Math.abs(bc - ac) < 5 || Math.abs(bc - ab) < 5 || ai === aj || ai === ac - aj) continue;
        const m = Math.max(ab, ac, bc);
        if (2 * m * m > 1.1 * (ab * ab + ac * ac + bc * bc)) continue;
        const P = T.triangle(alea, ab, ac, bc, [0, 0, 330, 250]);
        P.I = T.arrondi(T.sur(P.A, P.B, aj / ac)); P.J = T.arrondi(T.sur(P.A, P.C, aj / ac));
        r.deux = { l: [ai, aj, ac - aj], P: P, n: T.lettres(alea, ['I', 'J']) };
        break;
      }
      // 4 et 5 : triangle rectangle en S, S B C et la parallèle (D E) ; SE, EC, SB
      let k;
      do k = [alea.entier(13, 17), alea.entier(28, 34), alea.entier(38, 45)]; while (Math.abs(k[2] - k[0] - k[1]) < 3);
      const n3 = alea.parmi(5, 'ABCDEFGH'.split(''));
      r.trois = { l: k, n: { S: n3[0], B: n3[1], C: n3[2], D: n3[3], E: n3[4] }, sens: alea.signe() };
      return r;
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[numero === 1 ? 'un' : numero < 4 ? 'deux' : 'trois']); },
    nom: function (q, t) { return t.split('').map(function (r) { return q.n[r]; }).join(''); },
    // Valeur exacte, en dixièmes de centimètre : quotient (questions 1, 3 et 4).
    valeur: function (q) { const l = q.l; return q.numero === 1 ? MEP.quotient(l[1] * l[2], 10 * l[0]) : q.numero === 3 ? MEP.quotient(l[0] * (l[1] + l[2]), 10 * l[1]) : MEP.quotient(l[0] * l[2], 10 * (l[0] + l[1])); },
    perimetre: function (q) { const v = function (x) { return MEP.saisi(MEP.decimal(x, 1)); }, a = q.l[0], b = q.l[1], c = q.l[2], ad = '(' + v(c) + '×' + v(a) + '/' + v(a + b) + ')'; return '(' + v(c) + '−' + ad + ')+' + v(b) + '+√(' + ad + '²+' + v(a) + '²)+√(' + v(c) + '²+' + v(a + b) + '²)'; },
    solution: function (q) { return q.numero === 2 ? { p: PROPS[1], m: 'parallèles' } : { r: q.numero === 5 ? MEP.saisi(MEP.arrondiReel(exo.perimetre(q), 1)) : MEP.saisi(MEP.t4.arrondir(exo.valeur(q), 1)) }; },
    mot: function (r) { return MEP.comparerMot(r.m, ['parallèle']) === 'faux' ? MEP.comparerMot(r.m, ['parallèles']) : 'singulier'; },
    fautes: function (q, r) { return q.numero === 2 ? [r.p !== PROPS[1] ? 'p' : '', exo.mot(r) === 'faux' ? 'm' : ''].filter(Boolean) : ['r']; },
    verifier: function (q, r) {
      if (q.numero === 2) {
        if (!r.p || !r.m) return r.p || r.m ? 'incomplet' : 'vide';
        const f = exo.fautes(q, r);
        return f.length > 1 ? 'deux' : f.length ? (f[0] === 'p' ? 'propriete' : 'faux') : exo.mot(r);
      }
      if (!r.r) return 'vide';
      const T = MEP.t4, l = MEP.lireNombre(r.r);
      if (!l.valeur) return 'ecriture';
      if (q.numero === 5) return MEP.comparerReels(r.r, exo.perimetre(q), { tolerance: '0,3' }) === 'juste' ? 'juste' : 'faux';
      const v = exo.valeur(q), proche = T.proche(l.valeur, v, 1);
      return !proche ? 'faux' : T.tombeJuste(v, 1) && !l.valeur.egale(T.arrondir(v, 1)) ? 'approche' : 'juste';
    },
    exemples: function (q) {
      const s = exo.solution(q);
      if (q.numero === 2) return [[{ p: PROPS[0], m: 'parallèles' }, 'propriete'], [{ p: PROPS[1], m: 'sécantes' }, 'faux'], [{ p: PROPS[0], m: 'égales' }, 'deux'], [{ p: PROPS[1], m: 'parallele' }, 'singulier'], [{ p: PROPS[1], m: 'paralleles' }, 'accent'], [{ p: '', m: 'parallèles' }, 'incomplet']];
      const v = MEP.lireNombre(s.r).valeur, plus = function (n, d) { return { r: MEP.saisi(v.plus(MEP.decimal(n, d))) }; };
      return [[plus(q.numero === 5 ? 5 : 2, 1), 'faux'], [plus(3, 0), 'faux'], [{ r: ',' }, 'ecriture']].concat(q.numero < 5 ? [[plus(4, 2), MEP.t4.tombeJuste(exo.valeur(q), 1) ? 'approche' : MEP.t4.proche(v.plus(MEP.decimal(4, 2)), exo.valeur(q), 1) ? 'juste' : 'faux']] : []);
    },
    // La tolérance de l'énoncé admet aussi ces écritures voisines.
    autresJustes: function (q) {
      if (q.numero === 2) return [];
      const s = exo.solution(q), dernier = s.r.replace(/\d(?=\D*$)/, function (c) { return String((Number(c) + 1) % 10); });
      return [dernier, s.r + '7'].map(function (r) { return { r: r }; }).filter(function (r) { return exo.verifier(q, r) === 'juste'; });
    },
    signe: function (q) { return MEP.t4.tombeJuste(exo.valeur(q), 1) ? '=' : '≈'; },
    explication: function (q) {
      const T = MEP.t4, h = MEP.html, f = MEP.fraction, n = function (r) { return exo.nom(q, r); }, v = function (x) { return MEP.decimal(x, 1).texte(); }, l = q.l, k = q.numero, p = function (x) { return h('p', {}, x); }, cm = String.fromCharCode(160) + 'cm';
      if (k === 2) return 'La droite (' + n('AC') + ') coupe (' + n('IJ') + ') et (' + n('BC') + '). Les deux angles égaux sont du même côté de cette sécante, un seul est entre les deux droites : ils sont correspondants.';
      if (k === 1) return h('div', {}, [p('On applique deux fois la propriété de Thalès, dans les triangles ' + n('SBD') + ' et ' + n('SDC') + '.'), p([f(n('EG'), n('BD')), ' = ', f(n('SG'), n('SD')), ' et ', f(n('GF'), n('DC')), ' = ', f(n('SG'), n('SD')), ', donc ', f(n('EG'), n('BD')), ' = ', f(n('GF'), n('DC')), '.']), p([n('DC') + ' = ', f(v(l[2]) + ' × ' + v(l[1]), v(l[0])), ' ' + T.valeur(exo.valeur(q), 1) + cm + '.'])]);
      if (k === 3) return h('div', {}, [p(['D’après la propriété de Thalès : ', f(n('AI'), n('AB')), ' = ', f(n('AJ'), n('AC')), ' = ', f(n('IJ'), n('BC')), '.']), p([n('AB') + ' = ', f(v(l[0]) + ' × (' + v(l[1]) + ' + ' + v(l[2]) + ')', v(l[1])), ' ' + T.valeur(exo.valeur(q), 1) + cm + '.'])]);
      if (k === 4) return h('div', {}, [p('(' + n('DE') + ') et (' + n('BC') + ') sont les côtés parallèles du trapèze.'), p(['D’après la propriété de Thalès : ', f(n('SD'), n('SB')), ' = ', f(n('SE'), n('SC')), ' = ', f(n('DE'), n('BC')), '.']), p([n('SD') + ' = ', f(v(l[0]) + ' × ' + v(l[2]), v(l[0] + l[1])), ' ' + T.valeur(exo.valeur(q), 1) + cm + '.'])]);
      const r = function (x) { return MEP.arrondiReel(x, 1).texte(); }, w = function (x) { return MEP.saisi(MEP.decimal(x, 1)); }, ad = '(' + w(l[2]) + '×' + w(l[0]) + '/' + w(l[0] + l[1]) + ')';
      return h('div', {}, [p(n('DB') + ' = ' + n('SB') + ' − ' + n('SD') + ' ≈ ' + r(w(l[2]) + '−' + ad) + cm + '.'), p('Avec le théorème de Pythagore dans le triangle ' + n('SDE') + ' rectangle en ' + n('S') + ' : ' + n('DE') + ' ≈ ' + r('√(' + ad + '²+' + w(l[0]) + '²)') + cm + '.'), p('Avec le théorème de Pythagore dans le triangle ' + n('SBC') + ', ou avec la propriété de Thalès : ' + n('BC') + ' ≈ ' + r('√(' + w(l[2]) + '²+' + w(l[0] + l[1]) + '²)') + cm + '.'), p('On ajoute ' + n('DB') + ', ' + n('BC') + ', ' + n('EC') + ' et ' + n('DE') + ' : le périmètre est environ ' + r(exo.perimetre(q)) + cm + '. (Selon les arrondis des calculs intermédiaires, on peut trouver un ou deux dixièmes de différence.)')]);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return exo.nom(q, r); }, v = function (x) { return T.mesure(x, 1); }, l = q.l, k = q.numero, h = MEP.html;
      const ligne = function (nom, signe) { return h('p', {}, [nom + ' ' + signe + ' ', T.unite(champ('r')), '.']); }, arrondi = T.p('Donne une valeur approchée à 0,1 près.');
      if (k === 1) return [T.p('Les droites (' + n('EF') + ') et (' + n('BC') + ') sont parallèles. ' + n('G') + ' est sur [' + n('EF') + '] et sur [' + n('SD') + '], ' + n('D') + ' est sur [' + n('BC') + '].'), T.p(T.egal(n('EG'), v(l[0])) + ', ' + T.egal(n('GF'), v(l[1])) + ' et ' + T.egal(n('BD'), v(l[2])) + '. Calcule ' + n('DC') + '.'), ligne(n('DC'), exo.signe(q))].concat(exo.signe(q) === '≈' ? arrondi : []);
      const deux = [T.p(['Données : ' + n('I') + ' est sur [' + n('AB') + '] et ' + n('J') + ' est sur [' + n('AC') + ']. ' + T.egal(n('AI'), v(l[0])) + ', ' + T.egal(n('AJ'), v(l[1])) + ', ' + T.egal(n('JC'), v(l[2])) + ' et ', h('span', { style: 'white-space:nowrap' }, [MEP.chapeau(n('AJI')), ' = ', MEP.chapeau(n('ACB'))]), '.'])];
      if (k === 2) return deux.concat(T.p('Que peut-on dire des droites (' + n('IJ') + ') et (' + n('BC') + ') ?'), MEP.redaction([['On sait que', [MEP.chapeau(n('AJI')), ' = ', MEP.chapeau(n('ACB'))]], ['Propriété', '{p}'], ['Donc', ['les droites (' + n('IJ') + ') et (' + n('BC') + ') sont ', champ('m'), '.']]], champ, { etroit: true }));
      if (k === 3) return deux.concat(T.p('Les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles. Calcule ' + n('AB') + '.'), ligne(n('AB'), exo.signe(q)), exo.signe(q) === '≈' ? arrondi : []);
      const trois = T.p(n('SBC') + ' est un triangle rectangle en ' + n('S') + '. ' + n('D') + ' est sur [' + n('SB') + '], ' + n('E') + ' est sur [' + n('SC') + '] et ' + n('DBCE') + ' est un trapèze de bases [' + n('BC') + '] et [' + n('DE') + ']. ' + T.egal(n('SE'), v(l[0])) + ', ' + T.egal(n('EC'), v(l[1])) + ' et ' + T.egal(n('SB'), v(l[2])) + '.');
      if (k === 4) return [trois, T.p('Calcule ' + n('SD') + '.'), ligne(n('SD'), exo.signe(q))].concat(exo.signe(q) === '≈' ? arrondi : []);
      return [trois, T.p('On a trouvé ' + n('SD') + ' ' + T.valeur(exo.valeur(q), 1) + String.fromCharCode(160) + 'cm. Calcule le périmètre du trapèze ' + n('DBCE') + '.'), ligne('Périmètre', '≈'), T.p('Donne une valeur approchée au dixième. Un petit écart dû aux arrondis de tes calculs est accepté.')];
    },
    saisie: function (q) {
      if (q.numero !== 2) return { type: 'champs', touches: MEP.t4.DECIMAL, max: 7, champs: { r: { etiquette: 'Longueur en centimètres' } } };
      return [{ type: 'champs', touches: function () { return MEP.TOUCHES.lettres; }, champs: { m: { max: 16, classe: 'mot-libre', etiquette: 'Mot à écrire' } } }, { type: 'demonstration:propriete', nom: 'p', proprietes: PROPS }];
    },
    figure: function (q, zone) {
      const T = MEP.t4, D = MEP.preuves4G2, l = q.l, k = q.numero, n = function (r) { return exo.nom(q, r); }, v = function (x) { return T.mesure(x, 1); }, m = {}, P = {};
      if (k === 1) {
        const u = 4.2, a = l[0] / l[2], S = [q.sx + l[2] * u * 0.7, -230], dc = l[1] / a, R = { S: S, B: [0, 0], D: [l[2] * u, 0], C: [(l[2] + dc) * u, 0] };
        ['EB', 'GD', 'FC'].forEach(function (x) { R[x[0]] = T.sur(S, R[x[1]], a); });
        const cadre = 400 / R.C[0];
        Object.keys(R).forEach(function (r) { P[q.n[r]] = [R[r][0] * cadre, R[r][1] * cadre]; });
        m[n('EG')] = v(l[0]); m[n('GF')] = v(l[1]); m[n('BD')] = v(l[2]);
        D.figure(zone, { points: P, segments: ['SB', 'SD', 'SC', 'EF', 'BC'].map(n), mesures: m, centre: T.sur(P[q.n.S], P[q.n.D], a - 0.2), lettres: (function () { const o = {}; o[q.n.G] = [R.S[0] > R.G[0] ? -16 : 16, -17]; return o; })(), titre: 'Triangle ' + n('SBC') + ' coupé par (' + n('EF') + ')' });
        return;
      }
      if (k < 4) {
        const a = {};
        a[n('AJI')] = { traits: 1 }; a[n('ACB')] = { traits: 1 };
        D.figure(zone, { points: T.renommer(q, q.P), segments: ['AB', 'BC', 'CA'].map(n), droites: [n('IJ')], depasse: 28, angles: a, titre: 'Triangle ' + n('ABC') + ' coupé par la droite (' + n('IJ') + ')' });
        return;
      }
      const u = 6.4, t = l[0] / (l[0] + l[1]), R = { S: [0, 0], C: [q.sens * (l[0] + l[1]) * u, 0], B: [0, -l[2] * u] };
      R.E = T.sur(R.S, R.C, t); R.D = T.sur(R.S, R.B, t);
      Object.keys(R).forEach(function (r) { P[q.n[r]] = R[r]; });
      m[n('SE')] = v(l[0]); m[n('EC')] = v(l[1]);
      D.figure(zone, { points: P, segments: ['SB', 'BC', 'CS', 'DE'].map(n), droits: [n('BSC')], titre: 'Triangle ' + n('SBC') + ' rectangle en ' + n('S') });
    },
    aide: function (zone) {
      const T = MEP.t4, f = MEP.fraction;
      MEP.preuves4G2.figure(zone, { points: { R: [150, 0], S: [0, 150], T: [330, 165], U: [90, 60], V: [222, 66] }, segments: ['RS', 'ST', 'TR'], droites: ['UV'], depasse: 26, classe: 'schema', titre: 'Triangle RST coupé par la droite (UV)' });
      zone.append(T.p(['Si (UV) et (ST) sont parallèles, alors ', f('RU', 'RS'), ' = ', f('RV', 'RT'), ' = ', f('UV', 'ST'), '. On peut l’utiliser dans plusieurs triangles de la même figure : un quotient commun permet de passer de l’un à l’autre.']),
        T.p('Angles alternes-internes : entre les deux droites, de part et d’autre de la sécante. Angles correspondants : du même côté de la sécante, un seul des deux est entre les deux droites.'),
        T.p('Dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés. Exemple : côtés 3 cm et 4 cm, 3² + 4² = 25, hypoténuse 5 cm.'),
        T.p('Le périmètre d’un quadrilatère est la somme des longueurs de ses quatre côtés : cherche d’abord celles qui manquent, et garde plusieurs chiffres après la virgule dans tes calculs.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
