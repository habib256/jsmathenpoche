/*
 * 5G6cylindres.js — cylindres cotés, aires latérales et volumes (5G6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres-reels », « solides » et « exercices/communs/numeration ».
// Les longueurs sont des textes (« 5,4 ») ; l'unité est un rang : 1 dam, 2 m, 3 dm, 4 cm.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const N = function (x) { return MEP.nb(x); };

  const C = MEP.cylindres5 = {
    UNITES: ['', 'dam', 'm', 'dm', 'cm'],
    p: function (contenu, classe) { return MEP.html('p', classe ? { 'class': classe } : {}, contenu); },
    t: function (n) { return N(n).texte(); },
    dixiemes: function (n) { return MEP.saisi(MEP.decimal(n, 1)); },
    centiemes: function (n) { return MEP.saisi(MEP.decimal(n, 2)); },
    // Nombre devant π : 2 × r × h (aire latérale) ou r × r × h (volume).
    coefficient: function (volume, r, h) { r = N(r); return volume ? r.fois(r).fois(N(h)) : r.fois(2).fois(N(h)); },
    convertir: function (n, de, vers) { return vers >= de ? N(n).fois(Math.pow(10, vers - de)) : N(n).fois(MEP.decimal(1, de - vers)); },
    pi: function (n) { return MEP.saisi(n) + 'π'; },
    // La valeur approchée au dixième ne doit pas être 0.
    visible: function (n) { return N(n).compare(MEP.decimal(4, 2)) >= 0; },
    diametre: function (r) { return N(r).fois(2); },

    /* ---------- Valeur approchée au dixième ---------- */

    // confusions : autres nombres placés devant π, { code: nombre }.
    verifierApprochee: function (reponse, n, tronquee, confusions) {
      const c = {}, bon = C.pi(n), v = MEP.reel(bon), juste = tronquee ? v.tronque(1) : v.arrondi(1);
      const autre = function (code, calcul) { const w = MEP.reel(calcul), x = tronquee ? w.tronque(1) : w.arrondi(1); if (!x.egale(juste)) c[code] = calcul; };
      Object.keys(confusions || {}).forEach(function (k) { autre(k, C.pi(confusions[k])); });
      autre('trois14', '3,14×' + MEP.saisi(n));
      const code = MEP.comparerReels(reponse, bon, { forme: tronquee ? 'tronquee' : 'arrondie', rang: 1, confusions: c, renommer: { tronque: 'confusion', arrondi: 'confusion', signe: 'ecriture', incomplet: 'ecriture', denominateur_nul: 'ecriture' } });
      return code === 'non_simplifie' ? 'approche' : code;
    },
    approchee: function (n, tronquee) { const v = MEP.reel(C.pi(n)); return MEP.saisi(tronquee ? v.tronque(1) : v.arrondi(1)); },
    exemplesApprochee: function (n, tronquee, confusions) {
      const bon = C.approchee(n, tronquee), l = [C.approchee(n, !tronquee), C.pi(n), MEP.saisi(MEP.reel(C.pi(n)).arrondi(3)), MEP.saisi(MEP.reel('3,14×' + MEP.saisi(n)).arrondi(1)), MEP.saisi(N(bon).fois(3)), MEP.saisi(N(bon).plus(20)), bon + ',', '0' + bon];
      Object.keys(confusions || {}).forEach(function (k) { l.push(C.approchee(confusions[k], tronquee)); });
      return l.map(function (x) { return [x, C.verifierApprochee(x, n, tronquee, confusions)]; }).filter(function (x) { return x[1] !== 'juste'; });
    },
    direApprochee: function (n, tronquee, unite) {
      const v = MEP.reel(C.pi(n)), bon = C.approchee(n, tronquee);
      return 'La calculatrice donne ' + C.t(n) + ' × π ≈ ' + v.tronque(3).texte(3) + '… ' + (tronquee ? 'Tronquer au dixième, c’est couper après le chiffre des dixièmes' : 'Arrondir au dixième, c’est prendre le dixième le plus proche') + ' : ' + C.t(bon) + ' ' + unite + '.';
    },

    /* ---------- Figures ---------- */

    // o : { rayon ou diametre: texte, hauteur: texte, forme: 0 à 5 (trois cylindres debout, trois couchés) }
    dessiner: function (zone, o, classe) {
      const f = [[2, 3.6], [2.6, 2.4], [1.6, 4.2], [1.7, 4.4], [2.1, 3.4], [1.4, 5]][o.forme || 0], couche = (o.forme || 0) > 2;
      const quoi = o.rayon ? 'rayon ' + o.rayon : 'diamètre ' + o.diametre;
      const svg = MEP.svg('svg', { viewBox: '0 0 420 330', 'class': classe || 'figure', role: 'img', 'aria-label': 'Cylindre de ' + quoi + ' et de hauteur ' + o.hauteur });
      zone.append(svg);
      const face = 'haut', points = { _O: face, _A: ['cercle', face, 0], _B: ['cercle', face, 180] };
      const h = couche ? [['cercle', 'base', -60], ['cercle', 'haut', -60]] : [['cercle', 'base', 0], ['cercle', 'haut', 0]];
      points._H = h[0]; points._K = h[1];
      MEP.dessinerSolide(svg, MEP.solide('cylindre', Object.assign({ rayon: f[0], hauteur: f[1] }, couche ? { axe: 'x' } : {})), {
        vue: couche ? [35, 18] : [0, 24], points: points,
        segments: [o.rayon ? ['_O', '_A'] : ['_B', '_A']],
        cotes: [o.rayon ? ['_O', '_A', o.rayon] : ['_B', '_A', o.diametre], ['_H', '_K', o.hauteur]]
      });
      return svg;
    },

    /* ---------- Aides ---------- */

    liste: function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, t); })); },
    aide: function (zone, volume, autres) {
      C.dessiner(zone, { rayon: '3 cm', hauteur: '11 cm', forme: 0 }, 'schema');
      if (!volume) {
        const svg = MEP.svg('svg', { viewBox: '0 0 420 230', 'class': 'schema', role: 'img', 'aria-label': 'Surface latérale dépliée : un rectangle de longueur 2 × π × 3 cm et de largeur 11 cm' });
        MEP.svg('rect', { x: 70, y: 16, width: 330, height: 130, style: 'fill:#eaf2fa;stroke:#1c2733;stroke-width:2.4' }, svg);
        [[34, 86, '11 cm'], [235, 172, '2 × π × 3 cm'], [235, 200, '(périmètre du disque de base)']].forEach(function (t) { MEP.svg('text', { x: t[0], y: t[1], style: 'font-size:18px;text-anchor:middle;fill:#1c2733' }, svg, t[2]); });
        zone.append(svg);
      }
      zone.append(C.liste((volume
        ? ['Volume d’un cylindre = aire du disque de base × hauteur = π × r × r × h.', 'Exemple : pour un rayon de 3 cm et une hauteur de 11 cm, 3 × 3 × 11 = 99. La valeur exacte est 99 × π cm³.']
        : ['La surface latérale d’un cylindre, dépliée, est un rectangle : un côté mesure le périmètre du disque de base, l’autre la hauteur.', 'Aire latérale = 2 × π × r × h.', 'Exemple : pour un rayon de 3 cm et une hauteur de 11 cm, 2 × 3 × 11 = 66. La valeur exacte est 66 × π cm².'])
        .concat(['Si le diamètre est donné, calcule d’abord le rayon : c’est la moitié du diamètre.'], autres || [], [
          'Pour une valeur approchée, utilise la touche π de la calculatrice. Exemple : 4 × π ≈ 12,566… Tronquer au dixième, c’est couper après les dixièmes : 12,5. Arrondir au dixième, c’est choisir le dixième le plus proche : 12,6.'])));
    },

    /* ---------- « Formule pour le cylindre » : valeur exacte, puis valeur approchée ---------- */

    deuxTemps: function (volume) {
      const cube = volume ? 'cm³' : 'cm²', nom = volume ? 'volume' : 'aire latérale', son = volume ? 'son volume' : 'son aire latérale';
      const n = function (q) { return C.coefficient(volume, q.r, q.h); };
      const pieges = function (q) {
        const r = { autre: C.coefficient(!volume, q.r, q.h) };
        if (q.diametre) r.diametre = C.coefficient(volume, C.diametre(q.r), q.h); else if (!volume) r.double = N(q.r).fois(N(q.h));
        return r;
      };
      const exact = function (q, r) {
        // Un nombre sans espace est accepté, avant et après la virgule (0,4489 comme 0,448 9).
        const lu = MEP.lireNombre(String(r || '').trim().replace(/^\d{4,}(?=,|$)/, function (x) { return MEP.numeration.espacer(x); }).replace(/,(\d{4,})$/, function (x, d) { return ',' + d.match(/\d{1,3}/g).join(' '); }));
        if (lu.code === 'vide') return 'vide';
        if (lu.code === 'zeros') return 'zeros';
        if (!lu.valeur || lu.code) return 'ecriture';
        if (lu.valeur.egale(n(q))) return 'juste';
        const p = pieges(q);
        return Object.keys(p).filter(function (k) { return lu.valeur.egale(p[k]); })[0] || (lu.valeur.egale(MEP.reel(C.pi(n(q))).arrondi(1)) ? 'approche' : 'faux');
      };
      return {
        consigne: function (q) {
          return [C.p('Un cylindre a pour hauteur ' + C.t(q.h) + ' cm et pour ' + (q.diametre ? 'diamètre ' + C.t(C.diametre(q.r)) : 'rayon ' + C.t(q.r)) + ' cm.')];
        },
        temps: function (q) {
          const mode = q.tronquee ? 'la valeur tronquée' : 'la valeur arrondie';
          return [
            { titre: 'Valeur exacte', consigne: function (a, champ) { return [C.p('Calcule la valeur exacte de ' + son + ' en fonction de π.'), C.p([(volume ? 'V = π × r × r × h = ' : 'A = 2 × π × r × h = '), champ('reponse'), ' × π ' + cube])]; },
              saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12, etiquette: 'Nombre devant π' },
              verifier: exact, solution: function (a) { return MEP.saisi(n(a)); },
              messages: { approche: 'Garde π dans le résultat : écris seulement le nombre placé devant π !' },
              exemples: function (a) {
                const p = pieges(a), bon = MEP.saisi(n(a)), l = [bon + ',', '0' + bon, MEP.saisi(n(a).fois(7)), MEP.saisi(MEP.reel(C.pi(n(a))).arrondi(1))];
                Object.keys(p).forEach(function (k) { l.push(MEP.saisi(p[k])); });
                return l.map(function (x) { return [x, exact(a, x)]; }).filter(function (x) { return x[1] !== 'juste'; });
              },
              explication: function (a) {
                return (a.diametre ? 'Le rayon est la moitié du diamètre : ' + C.t(C.diametre(a.r)) + ' ÷ 2 = ' + C.t(a.r) + ' cm. ' : '') +
                  (volume ? 'Volume = π × r × r × h : ' + C.t(a.r) + ' × ' + C.t(a.r) : 'Aire latérale = 2 × π × r × h : 2 × ' + C.t(a.r)) + ' × ' + C.t(a.h) + ' = ' + C.t(n(a)) + ', donc ' + C.t(n(a)) + ' × π ' + cube + '.';
              } },
            { titre: 'Valeur approchée', consigne: function (a, champ) { return [C.p('Donne ' + mode + ' de ce résultat au dixième.'), C.p(['Soit environ ', champ('reponse'), ' ' + cube])]; },
              saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 12, etiquette: 'Valeur approchée de ' + (volume ? 'ce ' : 'cette ') + nom },
              verifier: function (a, r) { return C.verifierApprochee(r, n(a), a.tronquee); },
              solution: function (a) { return C.approchee(n(a), a.tronquee); },
              exemples: function (a) { return C.exemplesApprochee(n(a), a.tronquee).filter(function (x) { return x[0].indexOf('π') < 0; }); },
              explication: function (a) { return C.direApprochee(n(a), a.tronquee, cube); } }
          ];
        },
        figure: function (q, zone) {
          if (!q.forme) { zone.hidden = true; return; }
          const o = { hauteur: C.t(q.h) + ' cm', forme: q.forme - 1 };
          o[q.diametre ? 'diametre' : 'rayon'] = C.t(q.diametre ? C.diametre(q.r) : q.r) + ' cm';
          C.dessiner(zone, o);
          zone.append(C.p('La figure n’est pas à l’échelle.', 'mode'));
        },
        aide: function (zone) { C.aide(zone, volume); }
      };
    },

    /* ---------- « Aire latérale », « Volume d’un cylindre » : une seule réponse, unités différentes ---------- */

    uneReponse: function (volume) {
      const p3 = volume ? '³' : '²', nom = volume ? 'son volume' : 'son aire latérale';
      const mesures = function (q) { return [C.convertir(q.r, q.ur, q.u), C.convertir(q.h, q.uh, q.u)]; };
      const n = function (q) { const m = mesures(q); return C.coefficient(volume, m[0], m[1]); };
      const pieges = function (q) {
        const m = mesures(q), r = { autre: C.coefficient(!volume, m[0], m[1]) };
        if (q.diametre) r.diametre = C.coefficient(volume, C.diametre(m[0]), m[1]);
        if (q.ur !== q.uh) r.unite = C.coefficient(volume, q.r, q.h);
        return r;
      };
      const exo = {
        verifier: function (q, r) {
          if (q.mode !== 'exacte') return C.verifierApprochee(r, n(q), q.mode === 'tronquee', pieges(q));
          const p = pieges(q), c = {};
          Object.keys(p).forEach(function (k) { if (!p[k].egale(n(q))) c[k] = C.pi(p[k]); });
          return MEP.comparerReels(r, C.pi(n(q)), { forme: 'exacte', confusions: c, renommer: { valeur_exacte: 'exacte', pi_oublie: 'exacte', signe: 'ecriture', incomplet: 'ecriture', denominateur_nul: 'ecriture' } });
        },
        solution: function (q) { return q.mode === 'exacte' ? C.pi(n(q)) : C.approchee(n(q), q.mode === 'tronquee'); },
        autresJustes: function (q) { const s = MEP.saisi(n(q)); return q.mode === 'exacte' ? [s + '×π', 'π×' + s, s.replace(/ /g, '') + 'π'] : []; },
        exemples: function (q) {
          if (q.mode !== 'exacte') return C.exemplesApprochee(n(q), q.mode === 'tronquee', pieges(q));
          const p = pieges(q), l = [MEP.saisi(n(q)), C.approchee(n(q), false), C.pi(n(q)) + ',', '0' + C.pi(n(q)), C.pi(n(q).fois(7)), MEP.saisi(n(q).fois('0,5')) + '×2×π'];
          Object.keys(p).forEach(function (k) { l.push(C.pi(p[k])); });
          return l.map(function (x) { return [x, exo.verifier(q, x)]; }).filter(function (x) { return x[1] !== 'juste'; });
        },
        explication: function (q) {
          const m = mesures(q), U = C.UNITES, u = U[q.u], v = C.t(n(q)), conv = [];
          if (q.ur !== q.u) conv.push('r = ' + C.t(q.r) + ' ' + U[q.ur] + ' = ' + C.t(m[0]) + ' ' + u);
          if (q.uh !== q.u) conv.push('h = ' + C.t(q.h) + ' ' + U[q.uh] + ' = ' + C.t(m[1]) + ' ' + u);
          return (q.diametre ? 'Le rayon est la moitié du diamètre : ' + C.t(C.diametre(q.r)) + ' ÷ 2 = ' + C.t(q.r) + ' ' + U[q.ur] + '. ' : '') + (conv.length ? 'On convertit : ' + conv.join(' et ') + '. ' : '') +
            (volume ? 'Volume = π × r × r × h = π × ' + C.t(m[0]) + ' × ' + C.t(m[0]) : 'Aire latérale = 2 × π × r × h = 2 × π × ' + C.t(m[0])) + ' × ' + C.t(m[1]) + ' = ' + v + ' × π. ' +
            (q.mode === 'exacte' ? 'La valeur exacte est ' + v + ' × π ' + u + p3 + '.' : C.direApprochee(n(q), q.mode === 'tronquee', u + p3));
        },
        consigne: function (q, champ) {
          const U = C.UNITES, u = U[q.u] + p3;
          return [C.p('Un cylindre a pour hauteur ' + C.t(q.h) + ' ' + U[q.uh] + ' et pour ' + (q.diametre ? 'diamètre ' + C.t(C.diametre(q.r)) : 'rayon ' + C.t(q.r)) + ' ' + U[q.ur] + '.'),
            C.p(['Calcule ', MEP.html('strong', {}, 'la valeur ' + (q.mode === 'tronquee' ? 'tronquée' : q.mode) + (q.mode === 'exacte' ? '' : ' au dixième')), ' de ' + nom + ', en ' + u + '.']), C.p([volume ? 'V ' : 'A ', q.mode === 'exacte' ? '= ' : '≈ ', champ('reponse'), ' ' + u])];
        },
        saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',×π '); }, max: 16 },
        figure: function (q, zone) {
          if (!q.forme) { zone.hidden = true; return; }
          const U = C.UNITES, o = { hauteur: C.t(q.h) + ' ' + U[q.uh], forme: q.forme - 1 };
          o[q.diametre ? 'diametre' : 'rayon'] = C.t(q.diametre ? C.diametre(q.r) : q.r) + ' ' + U[q.ur];
          C.dessiner(zone, o);
          zone.append(C.p('La figure n’est pas à l’échelle.', 'mode'));
        },
        aide: function (zone) {
          C.aide(zone, volume, ['Les longueurs doivent être dans la même unité. Exemple : pour un résultat en dm' + p3 + ', 5 cm = 0,5 dm.', 'Une valeur exacte s’écrit avec π : touche π du pavé. Une valeur arrondie ou tronquée s’écrit sans π.']);
        }
      };
      return exo;
    },
    // Formes des figures : une figure aux questions paires.
    tirerFormes: function (alea) {
      const a = alea.parmi(3, [1, 2, 3]), b = alea.parmi(3, [4, 5, 6]);
      return { 2: a[0], 4: b[0], 6: b[1], 8: a[1], 10: b[2] };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
