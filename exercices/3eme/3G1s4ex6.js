/*
 * 3G1s4ex6.js — « Synthèse dans l’espace »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: '3G1s4ex6',
    titre: 'Synthèse dans l’espace',
    questions: 5,
    essais: 2,
    modules: ['choix', 'nombres-reels', 'nombres', 'figures', 'champs', 'solides', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs', 'exercices/communs/3G1s3espace'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut saisir une réponse !', choisir: 'Il faut choisir une réponse !', ecriture: 'Ce nombre est mal écrit !', pi: 'Utilise la touche π de la calculatrice : ta valeur de π n’est pas assez précise.' },
    messages: {
      faux: 'Faux ! Vérifie tes calculs.', thales: 'Faux ! Vérifie l’égalité des rapports, puis tes calculs.', pythagore: 'Faux ! Applique la propriété de Pythagore dans un triangle rectangle.', angle: 'Faux ! Vérifie le rapport trigonométrique choisi.',
      parallele: 'Faux ! Compare les deux rapports.', grand: 'Faux ! C’est le volume du grand solide : il faut retirer le petit.'
    },
    // Pyramides ou cônes pour les cinq questions. La même figure sert aux questions 1 à 3.
    preparer: function (alea) {
      const E = MEP.espace3G1s3, cone = alea.entier(0, 1) === 1, a = E.tirer(alea, cone ? 4 : 5, 0);
      const autre = function (numero) {
        const c = alea.entier(12, 45), k = alea.un([3, 4, 6, 7]), L = {}, met = function (g, p, n) { L[g] = n * c * 10; L[p] = n * c * k; };
        let h, r;
        if (cone) {
          let l;
          do { h = alea.entier(3, 7); l = alea.entier(5, 9); r = numero === 5 ? alea.entier(2, 5) : Math.sqrt(l * l - h * h); } while (!(r >= 0.5 * h && r <= 1.25 * h) || l < h + 1);
          met('SK', 'SI', h); met('SA', 'SB', l); met('AK', 'BI', Math.round(r));
        } else {
          const n = alea.entier(3, 6);
          h = n + alea.entier(1, 3); r = n / 1.45;
          const m = alea.entier(4, 7);
          met('AB', 'EF', n); met('OR', 'OS', h); met('OA', 'OE', m); met('OB', 'OF', m + 2);
        }
        return { type: cone ? 7 : 6, cas: 0, k: k, n: E.lettres(alea, cone ? 7 : 6), u: alea.un(['cm', 'dm', 'mm', 'm']), L: L, forme: { h: h, r: r } };
      };
      const b = autre(4), c = autre(5);
      b.paralleles = alea.entier(0, 1) === 1;
      if (!b.paralleles) b.L[cone ? 'SB' : 'OE'] += 10; // un dixième de trop
      return { cone: cone, a: a, b: b, c: c };
    },
    tirer: function (numero, alea, partie) {
      const s = partie.serie, q = Object.assign({ numero: numero, cone: s.cone, choix: numero === 1 || numero === 3 ? alea.entier(0, 3) : alea.entier(0, 1) }, numero < 4 ? s.a : numero === 4 ? s.b : s.c);
      return q;
    },
    // Rôles : [grande hauteur, petite hauteur, grande arête, petite arête, grand rayon, petit rayon]
    roles: function (q) { return q.cone ? ['SK', 'SI', 'SA', 'SB', 'AK', 'BI'] : ['OR', 'OS', 'OB', 'OH', 'RB', 'SH']; },
    // Configuration de Thalès de la question 1.
    thales: function (q) {
      const r = exo.roles(q);
      return { al: q.cone ? ['BSA', 'ISK'] : ['HOB', 'SOR'], par: q.cone ? ['BI', 'AK'] : ['SH', 'RB'], r: [[r[1], r[0]], [r[3], r[2]]], c: [r[2], r[3], r[0], r[1]][q.choix] };
    },
    nombre: function (q, r) { return MEP.saisi(MEP.decimal(q.L[r], 2)); },
    volumes: function (q) { // [grand, tronc]
      const v = function (r) { return exo.nombre(q, r); }, pi = q.cone ? 'π×' : '', s = q.cone ? ['AK', 'SK', 'BI', 'SI'] : ['AB', 'OR', 'EF', 'OS'];
      const g = v(s[0]) + '²×' + v(s[1]), p = v(s[2]) + '²×' + v(s[3]);
      return [pi + g + '/3', pi + '(' + g + '−' + p + ')/3'];
    },
    // { c: calcul exact, rang, tolerance }
    calcul: function (q) {
      const r = exo.roles(q), v = function (x) { return exo.nombre(q, x); }, p = q.choix === 1;
      if (q.numero === 1) return { c: v(exo.thales(q).c), rang: 2, tolerance: null };
      if (q.numero === 2) return { c: '√(' + v(r[p ? 3 : 2]) + '²−' + v(r[p ? 1 : 0]) + '²)', rang: 2, tolerance: '0,01' };
      if (q.numero === 3) return { c: (q.choix % 2 ? 'acos(' : 'asin(') + v(r[q.choix < 2 ? 0 : 1]) + '/' + v(r[q.choix < 2 ? 2 : 3]) + ')', rang: 0, tolerance: '1' };
      return { c: exo.volumes(q)[1], rang: 1, tolerance: '0,1' };
    },
    exact: function (q) { const o = exo.calcul(q), n = MEP.reel(o.c); return n.egale(MEP.reel(MEP.saisi(n.arrondi(o.rang)))); },
    nomAngle: function (q) { return MEP.t4.nom(q, (q.cone ? ['SAK', 'KSA', 'SBI', 'ISB'] : ['OBR', 'ROB', 'OHS', 'SOH'])[q.choix]); },
    solution: function (q) { if (q.numero === 4) return q.paralleles ? 'oui' : 'non'; const o = exo.calcul(q); return exo.net(MEP.arrondiReel(o.c, o.rang)); },
    net: function (n) { return MEP.saisi(n).replace(/\s/g, ''); }, // sans espace entre les milliers, comme au pavé
    verifier: function (q, r) {
      if (q.numero === 4) return !r ? 'choisir' : r === exo.solution(q) ? 'juste' : 'parallele';
      if (!r) return 'vide';
      const l = MEP.lireNombre(r).valeur;
      if (!l) return 'ecriture';
      const o = exo.calcul(q), t = MEP.saisi(l), pres = function (c) { return MEP.comparerReels(t, c, o.tolerance && !(q.numero === 2 && exo.exact(q)) ? { tolerance: o.tolerance } : {}) === 'juste'; };
      if (pres(o.c)) return 'juste';
      if (q.numero < 5) return ['', 'thales', 'pythagore', 'angle'][q.numero];
      if (q.cone && ['3,14', '3,1416', '3,142', '3,1415', '3,14159'].some(function (p) { return pres(o.c.replace('π', p)); })) return 'pi';
      return pres(exo.volumes(q)[0]) ? 'grand' : 'faux';
    },
    exemples: function (q) {
      if (q.numero === 4) return [['', 'choisir'], [q.paralleles ? 'non' : 'oui', 'parallele']];
      const o = exo.calcul(q), b = MEP.arrondiReel(o.c, o.rang), m = ['', 'thales', 'pythagore', 'angle', '', 'faux'][q.numero], l = [['', 'vide'], [',', 'ecriture'], [exo.net(b.plus(3)), m], [exo.net(b.plus(7)), m]];
      if (q.numero === 5) {
        l.push([exo.net(MEP.arrondiReel(exo.volumes(q)[0], 1)), 'grand']);
        const p = q.cone ? exo.net(MEP.arrondiReel(o.c.replace('π', '3,14'), 1)) : '';
        if (q.cone && MEP.comparerReels(p, o.c, { tolerance: '0,1' }) !== 'juste') l.push([p, 'pi']);
      }
      return l;
    },
    // Valeurs approchées voisines, encore dans la tolérance.
    autresJustes: function (q) { return q.numero === 1 || q.numero === 4 ? [] : MEP.espace3G1s3.voisines(exo.solution(q)).filter(function (x) { return exo.verifier(q, x) === 'juste'; }); },
    consigne: function (q, champ) {
      const E = MEP.espace3G1s3, K = MEP.thales3G1s3, n = function (r) { return MEP.t4.nom(q, r); }, r = exo.roles(q), p = K.p;
      const signe = q.numero !== 4 && exo.exact(q) ? '=' : '≈', note = signe === '=' ? [] : [p('(On donnera une valeur approchée ' + ['', '', 'à 0,01 près', 'au degré près', '', 'à 0,1 près'][q.numero] + '.)')];
      if (q.numero < 4) {
        const l = q.numero > 1 ? r.slice(0, 4) : r.slice(0, 4).filter(function (x) { return x !== exo.thales(q).c; }), nom = q.numero === 1 ? n(exo.thales(q).c) : q.numero === 2 ? n(r[q.choix ? 5 : 4]) : MEP.chapeau(exo.nomAngle(q));
        return E.solide(q).map(p).concat([p(E.donnees(q, l)), p(['On obtient alors : ', K.serre([nom, ' ' + signe + ' ', champ('reponse'), q.numero === 3 ? '°.' : ' ' + q.u + '.'])])], note);
      }
      if (q.numero === 4) return q.cone ? [p('Dans le cône de révolution de rayon [' + n('KA') + '], on place les points ' + n('I') + ' et ' + n('B') + ' respectivement sur [' + n('SK') + '] et [' + n('SA') + '].'), p(E.donnees(q, ['SK', 'SI', 'SA', 'SB'])), p('Les droites (' + n('IB') + ') et (' + n('KA') + ') sont-elles parallèles ?')]
        : [p(n('OABCD') + ' est une pyramide non régulière à base carrée. ' + n('E') + ' et ' + n('F') + ' sont deux points placés respectivement sur les segments [' + n('OA') + '] et [' + n('OB') + '].'), p(E.donnees(q, ['OA', 'OB', 'OE', 'OF'])), p('Les droites (' + n('EF') + ') et (' + n('AB') + ') sont-elles parallèles ?')];
      const fin = p(['Le volume du tronc ' + (q.cone ? 'restant, quand on retire le petit cône,' : n('ABCDEFGH')) + ' est ' + (signe === '=' ? '' : 'environ ') + 'égal à : ', K.serre([champ('reponse'), ' ' + q.u + '³.'])]);
      return (q.cone ? [p('On coupe le cône de révolution de rayon [' + n('KA') + '] par un plan parallèle à sa base. On obtient un nouveau cône de hauteur [' + n('SI') + '].'), p(E.donnees(q, ['SK', 'AK', 'SI', 'BI']))]
        : [p(n('OABCD') + ' est une pyramide non régulière à base carrée, de hauteur [' + n('OR') + ']. Une section plane, parallèle à la base de cette pyramide, donne une pyramide ' + n('OEFGH') + ' de hauteur [' + n('OS') + '].'), p(E.donnees(q, ['OR', 'OS', 'AB', 'EF']))]).concat([fin], note,
        [p(q.cone ? 'Rappel : le volume d’un cône est π × r² × h ÷ 3, où r est le rayon du disque de base et h la hauteur.' : 'Rappel : le volume d’une pyramide est b × h ÷ 3, où b est l’aire de la base et h la hauteur.')]);
    },
    saisie: function (q) { return q.numero === 4 ? { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 } : { type: 'champs', touches: '1234567890'.split('').concat(q.numero === 3 ? [] : ','), max: q.numero === 5 ? 9 : 6, etiquette: 'Réponse' }; },
    explication: function (q) {
      const E = MEP.espace3G1s3, K = MEP.thales3G1s3, n = function (x) { return MEP.t4.nom(q, x); }, v = function (x) { return E.val(q, x); }, r = exo.roles(q), p = K.p;
      if (q.numero === 1) return E.thales(q, exo.thales(q));
      if (q.numero === 4) {
        const s = q.cone ? [['SI', 'SK'], ['SB', 'SA'], 'SIK', 'SBA', 'IB', 'KA'] : [['OE', 'OA'], ['OF', 'OB'], 'OEA', 'OFB', 'EF', 'AB'], x = function (a, b) { return n(a) + ' × ' + n(b) + ' = ' + v(a) + ' × ' + v(b) + ' = ' + MEP.decimal(q.L[a], 2).fois(MEP.decimal(q.L[b], 2)).texte(); };
        const f = function (l) { return MEP.fraction(n(l[0]), n(l[1])); }, a = 'Les points ' + n(s[2]).split('').join(', ') + ' et ' + n(s[3]).split('').join(', ') + ' sont alignés dans le même ordre', c = '(' + n(s[4]) + ') et (' + n(s[5]) + ')';
        return [p('Produits en croix : ' + x(s[0][0], s[1][1]) + ' et ' + x(s[1][0], s[0][1]) + '.'), q.paralleles ? p([a + ' et ', K.serre([f(s[0]), ' = ', f(s[1])]), ' : d’après la réciproque de la propriété de Thalès, les droites ' + c + ' sont parallèles.'])
          : p(['Donc ', K.serre([f(s[0]), ' ≠ ', f(s[1])]), '. Si les droites ' + c + ' étaient parallèles, ces rapports seraient égaux, d’après la propriété de Thalès. Elles ne sont donc pas parallèles.'])];
      }
      const o = exo.calcul(q), fin = (exo.exact(q) ? ' = ' : ' ≈ ') + MEP.arrondiReel(o.c, o.rang).texte();
      if (q.numero === 2) {
        const i = q.choix, t = q.cone ? ['SKA', 'SIB'][i] : ['ORB', 'OSH'][i];
        return [p('Le triangle ' + n(t) + ' est rectangle en ' + n(t[1]) + '. D’après la propriété de Pythagore, ' + n(r[2 + i]) + '² = ' + n(r[i]) + '² + ' + n(r[4 + i]) + '².'), p('Donc ' + n(r[4 + i]) + '² = ' + v(r[2 + i]) + '² − ' + v(r[i]) + '² et ' + n(r[4 + i]) + fin + ' ' + q.u + '.')];
      }
      if (q.numero === 3) {
        const g = q.choix < 2 ? 0 : 1, sinus = q.choix % 2 === 0, t = q.cone ? ['SKA', 'SIB'][g] : ['ORB', 'OSH'][g];
        return [p(['Dans le triangle ' + n(t) + ' rectangle en ' + n(t[1]) + ', ', K.serre([sinus ? 'sin ' : 'cos ', MEP.chapeau(exo.nomAngle(q)), ' = ', MEP.fraction(n(r[g]), n(r[2 + g])), ' = ', MEP.fraction(v(r[g]), v(r[2 + g]))]), ', donc ', K.serre([MEP.chapeau(exo.nomAngle(q)), fin + '°.'])])];
      }
      const s = q.cone ? ['AK', 'SK', 'BI', 'SI'] : ['AB', 'OR', 'EF', 'OS'], pi = q.cone ? 'π × ' : '', un = function (a, h) { return pi + v(a) + '² × ' + v(h) + ' ÷ 3'; };
      return [p('Grand volume : ' + un(s[0], s[1]) + '. Petit volume : ' + un(s[2], s[3]) + '.'), p('Volume du tronc : ' + un(s[0], s[1]) + ' − ' + un(s[2], s[3]) + fin + ' ' + q.u + '³.')];
    },
    figure: function (q, zone) { MEP.espace3G1s3.figure(q, zone, q.numero > 3 ? 'La figure n’est pas à l’échelle.' : ''); },
    aide: function (zone) {
      const K = MEP.thales3G1s3, p = K.p;
      MEP.espace3G1s3.aide(zone);
      zone.append(p('Pour savoir si deux droites sont parallèles, compare les deux rapports, par exemple avec les produits en croix.'),
        p('La hauteur du solide est perpendiculaire à la base : on obtient des triangles rectangles. Exemple : si l’hypoténuse mesure 7 cm et un côté 4 cm, l’autre côté mesure √(7² − 4²) = √33 ≈ 5,74 cm.'),
        p(['Pour un angle aigu d’un triangle rectangle : ', K.serre(['cosinus = ', MEP.fraction('côté adjacent', 'hypoténuse')]), ', ', K.serre(['sinus = ', MEP.fraction('côté opposé', 'hypoténuse')]), '. Exemple : si le sinus vaut 0,4, la touche sin⁻¹ donne environ 24°.']),
        p('Le tronc est ce qui reste du grand solide quand on enlève le petit : on soustrait les deux volumes. N’arrondis qu’à la fin.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
