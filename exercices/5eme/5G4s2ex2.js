/*
 * 5G4s2ex2.js — « Triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const TROUS = ['n1', 'n2', 'n3', 'n4'];
  const segment = function (t) { const m = /^\[(A|B’|B|C|I)(A|B’|B|C|I)\]$/.exec(String(t).replace(/['ʼ]/g, '’').replace(/\s/g, '')); return m ? [m[1], m[2]].sort().join(' ') : ''; };

  const exo = {
    id: '5G4s2ex2',
    titre: 'Triangle',
    questions: 5,
    essais: 2,
    modules: ['instruments', 'champs', 'expressions', 'nombres', 'surface', 'figures', 'figure-dynamique', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires', 'exercices/communs/5G4decoupages'], styles: ['instruments'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', signes: 'Deux signes se suivent !', parenthese: 'Il manque une parenthèse !', implicite: 'Après « ÷ 2 », écris le signe × : sinon, on ne sait pas par quoi tu divises !', incomplet: 'Ta réponse est incomplète !', crochets: 'Un segment se note avec des crochets, comme [CI] !' },
    messages: { faux: 'Faux !' },
    // La même figure sert aux quatre premières questions. I : milieu de [AC] ; S : symétrique de B par rapport à I, noté B’.
    preparer: function (alea) {
      const e = alea.entier;
      let t;
      do {
        const b = e(80, 130), a = b + e(50, 100), l = e(270, 330), bas = e(290, 330), haut = e(100, 150);
        t = { A: [a, haut], B: [b, bas], C: [b + l, bas], S: [a + l, haut], I: [(a + b + l) / 2, (haut + bas) / 2] };
      } while (Math.hypot(t.S[0] - t.B[0], t.S[1] - t.B[1]) > 430);
      return t;
    },
    tirer: function (numero, alea, partie) {
      const q = Object.assign({ numero: numero }, partie.serie);
      if (numero === 5) do { q.long = alea.entier(2, 9); q.larg = 2 * alea.entier(1, 4); } while (q.larg >= q.long);
      return q;
    },
    temps: function (q) { return [Object.assign([exo.placer, exo.tourner, exo.justifier, exo.formule, exo.nombre][q.numero - 1](q), { exercice: exo })]; },

    /* ---------- 1 : placer le symétrique de B ---------- */

    placer: function () {
      return {
        consigne: [MEP.aires.p('I est le milieu du segment [AC].'), MEP.aires.p('Place le point B’, symétrique du point B par rapport au point I.')],
        saisie: [],
        figure: function (q, zone) {
          const nom = function (n, x, y) { return { type: 'point', p: q[n], nom: n, lettre: [x, y] }; };
          const plan = MEP.creerPlan(zone, { outils: ['crayon', 'gomme', 'regle', 'compas'], modes: ['point', 'demi-droite'], noms: ['B’'],
            objets: [{ type: 'segment', a: q.A, b: q.B }, { type: 'segment', a: q.B, b: q.C }, { type: 'segment', a: q.C, b: q.A }, nom('A', -14, -18), nom('B', -18, 14), nom('C', 18, 14), nom('I', 4, -24)] });
          return { lire: plan.lire, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
        },
        etapes: exo.etapes,
        verifier: function (q, r) {
          const geo = MEP.geo, o = r && r.gestes ? geo.pointNomme(r.objets, 'B’') : null;
          if (!o) return 'vide';
          return geo.distance(o.p, q.S) <= 5 ? 'juste' : geo.surDroite(o.p, q.B, q.I, 6) ? 'distance' : 'aligne';
        },
        remarques: { vide: 'Il faut placer le point B’ !' },
        messages: { distance: 'I doit être le milieu du segment [BB’] : vérifie les longueurs !', aligne: 'Les points B, I et B’ doivent être alignés !' },
        explication: 'Le point I est le milieu du segment [BB’] : B, I et B’ sont alignés et BI = IB’.',
        aide: function (zone) {
          const A = MEP.aires, s = A.feuille(zone, 420, 120, 'Le point N est le symétrique de M par rapport à K : K est le milieu de [MN]', 'schema');
          A.trait(s, [60, 85], [400, 25]);
          [['M', 60, 85], ['K', 201.7, 60], ['N', 343.3, 35]].forEach(function (p) { MEP.croix(p[1], p[2], s); MEP.lettre(p[1], p[2] + 26, p[0], s); });
          A.egal(s, [60, 85], [201.7, 60]); A.egal(s, [201.7, 60], [343.3, 35]);
          zone.append(A.p('Le symétrique d’un point M par rapport à un point K est le point N tel que K soit le milieu du segment [MN].'), A.liste(['Trace la demi-droite d’origine M qui passe par K.', 'Mesure MK avec la règle ou le compas, puis reporte cette longueur de l’autre côté de K. Exemple : si MK = 4,2 cm, alors MN = 8,4 cm.']));
        }
      };
    },
    etapes: function (q) {
      const geo = MEP.geo, c = geo.cap(q.B, q.I), d = geo.distance(q.B, q.I);
      return [{ texte: 'On trace la demi-droite [BI).', instruments: { regle: { x: q.B[0], y: q.B[1], rotation: c } }, objets: [{ type: 'demi-droite', a: q.B, b: q.I, bord: 'regle' }] },
        { texte: 'On prend la longueur BI avec le compas.', cacher: ['regle'], instruments: { compas: { x: q.I[0], y: q.I[1], rotation: c + 180, ecart: d } } },
        { texte: 'On reporte cette longueur de l’autre côté de I et on place B’.', instruments: { compas: { x: q.I[0], y: q.I[1], rotation: c, ecart: d } }, objets: [{ type: 'point', p: q.S, nom: 'B’' }] }];
    },

    /* ---------- 2 : faire tourner le triangle ---------- */

    debut: function (q) { return Math.round(Math.atan2(q.B[1] - q.I[1], q.B[0] - q.I[0]) * 180 / Math.PI); }, // le point bouge de degré en degré
    dessin: function (q) {
      const r = Math.PI / 180, a0 = exo.debut(q), fixe = function (n, nom) { return ['point', q[n][0], q[n][1], { nom: nom || n }]; };
      const tourne = function (n) { return ['calcul', function (g) {
        const p = g.point('P'); if (!p) return null;
        const t = Math.atan2(p[1] - q.I[1], p[0] - q.I[0]) - a0 * r, x = q[n][0] - q.I[0], y = q[n][1] - q.I[1];
        return [q.I[0] + x * Math.cos(t) - y * Math.sin(t), q.I[1] + x * Math.sin(t) + y * Math.cos(t)];
      }, { cache: true, inerte: true }]; };
      return { objets: { A: fixe('A'), B: fixe('B'), C: fixe('C'), S: fixe('S', 'B’'), I: fixe('I'), depart: ['polygone', 'A', 'B', 'C', { style: 'vide' }], but: ['polygone', 'A', 'S', 'C', { style: 'vide' }],
        rond: ['cercle', 'I', Math.round(Math.hypot(q.B[0] - q.I[0], q.B[1] - q.I[1]) * .55), { cache: true, inerte: true }], P: ['sur', 'rond', a0, { nom: '' }],
        A2: tourne('A'), B2: tourne('B'), C2: tourne('C'), triangle: ['polygone', 'A2', 'B2', 'C2', { style: '2' }] }, mobiles: ['P'], pas: 1, titre: 'Triangles ABC et AB’C', conseil: 'Tire le point qui est sur le triangle orange pour le faire tourner autour de I.' };
    },
    tour: function (q, r) { const p = MEP.figureDe(exo.dessin(q), r.figure).point('P'), c = function (x) { return Math.atan2(x[1] - q.I[1], x[0] - q.I[0]) * 180 / Math.PI; }; return ((c(p) - exo.debut(q)) % 360 + 360) % 360; },
    tourner: function (q) {
      return {
        consigne: 'Fais tourner le triangle ABC autour du point I pour qu’il coïncide avec le triangle AB’C.',
        saisie: Object.assign({ type: 'figure-dynamique' }, exo.dessin(q)),
        figure: function (q, zone, champ) { zone.append(champ('figure')); },
        verifier: function (q, r) { if (!r.figure) return 'vide'; const t = exo.tour(q, r); return Math.abs(t - 180) <= 3 ? 'juste' : Math.min(t, 360 - t) < 1.5 ? 'vide' : 'faux'; },
        solution: function (q) { return { figure: MEP.ecrireFigure(exo.dessin(q), { P: exo.dessin(q).objets.P[2] + (exo.dessin(q).objets.P[2] > 0 ? -180 : 180) }) }; },
        remarques: { vide: 'Il faut faire tourner le triangle ABC !' },
        explication: 'Après un demi-tour autour de I, A arrive en C, C arrive en A et B arrive en B’ : les triangles ABC et AB’C sont superposables, donc ils ont la même aire.',
        aide: function (zone) { zone.append(MEP.aires.p('Deux points symétriques par rapport à I se superposent quand on fait un demi-tour autour de I.'), MEP.aires.liste(['I est le milieu de [AC] : où arrive le point A après un demi-tour ? Et le point C ?', 'Continue à tourner jusqu’à ce que les trois sommets soient exactement à leur place.'])); }
      };
    },

    /* ---------- 3 : compléter la démonstration ---------- */

    analyser: function (r) { // code et champs faux
      const v = TROUS.map(function (n) { return String(r && r[n] || '').trim(); });
      if (v.every(function (t) { return !t; })) return { code: 'vide', fautes: [] };
      if (v.some(function (t) { return !t; })) return { code: 'incomplet', fautes: [] };
      if (v.slice(1).some(function (t) { return !segment(t) && segment('[' + t.replace(/[\[\]]/g, '') + ']'); })) return { code: 'crochets', fautes: [] };
      const s = v.map(segment), f = [], AC = 'A C', BB = 'B B’';
      if (v[0] !== 'I') f.push('n1');
      if (s[1] !== BB) f.push('n2');
      if (s[2] !== AC && s[2] !== BB) f.push('n3');
      if (s[3] !== AC && s[3] !== BB || s[3] === s[2]) f.push('n4');
      return { code: !f.length ? 'juste' : f.join() === 'n1' ? 'milieu' : f.indexOf('n1') < 0 && f.indexOf('n2') < 0 ? 'diagonales' : 'faux', fautes: f };
    },
    justifier: function () {
      const champs = {};
      TROUS.forEach(function (n, i) { champs[n] = { max: i ? 6 : 2, etiquette: i ? 'Segment à nommer avec des crochets' : 'Point' }; });
      return {
        consigne: function (q, champ) { return [MEP.aires.p('Complète la démonstration.'), MEP.aires.p(['B et B’ sont symétriques par rapport à I, donc le point ', champ('n1'), ' est le milieu du segment ', champ('n2'), '.']), MEP.aires.p(['Les diagonales ', champ('n3'), ' et ', champ('n4'), ' du quadrilatère AB’CB se coupent en leur milieu, donc c’est un parallélogramme.'])]; },
        saisie: { type: 'champs', touches: ['[', ']', 'A', 'B', 'C', 'I', '’'], champs: champs },
        figure: function (q, zone) { exo.dessiner(zone, q); },
        verifier: function (q, r) { return exo.analyser(r).code; },
        fautes: function (q, r) { return exo.analyser(r).fautes; },
        solution: function () { return { n1: 'I', n2: '[BB’]', n3: '[BB’]', n4: '[AC]' }; },
        autresJustes: function () { return [{ n1: 'I', n2: '[B’B]', n3: '[CA]', n4: '[B’B]' }, { n1: 'I', n2: '[BB’]', n3: '[AC]', n4: '[BB’]' }]; },
        exemples: function () {
          const b = '[BB’]', c = '[AC]';
          return [[{ n1: 'I', n2: '', n3: '', n4: '' }, 'incomplet'], [{ n1: 'I', n2: 'BB’', n3: b, n4: c }, 'crochets'], [{ n1: 'A', n2: b, n3: b, n4: c }, 'milieu'], [{ n1: 'I', n2: b, n3: b, n4: b }, 'diagonales'], [{ n1: 'I', n2: b, n3: '[AB]', n4: c }, 'diagonales'], [{ n1: 'I', n2: c, n3: b, n4: c }, 'faux']];
        },
        messages: { milieu: 'De quel point parle la phrase « symétriques par rapport à… » ?', diagonales: 'Les diagonales joignent deux sommets opposés du quadrilatère !' },
        explication: 'Le point I est le milieu de [BB’]. C’est aussi le milieu de [AC]. Les diagonales [BB’] et [AC] ont donc le même milieu.',
        aide: function (zone) { zone.append(MEP.aires.p('Dire que deux points M et N sont symétriques par rapport à K, c’est dire que K est le milieu du segment [MN].'), MEP.aires.liste(['Un segment se note avec des crochets : [MN].', 'Les diagonales d’un quadrilatère MPNR joignent les sommets opposés : ce sont [MN] et [PR].', 'Si les diagonales d’un quadrilatère se coupent en leur milieu, alors ce quadrilatère est un parallélogramme.'])); }
      };
    },
    dessiner: function (zone, q) {
      const c = MEP.decoupages5.cm([q.B, q.C, q.S, q.A, q.I]);
      MEP.aires5.feuille(zone, 'Quadrilatère AB’CB, ses diagonales et leur point commun I', { contour: c.slice(0, 4), noms: ['B', 'C', 'B’', 'A'], traits: [{ a: c[3], b: c[1] }, { a: c[0], b: c[2] }], egaux: [] });
      const svg = zone.querySelector('svg'), t = svg.querySelectorAll('[data-ancre]'), p = function (e) { return e.getAttribute('data-ancre').split(' ').map(Number); }, a = p(t[0]), b = p(t[2]);
      MEP.lettre((a[0] + b[0]) / 2 + 6, (a[1] + b[1]) / 2 - 24, 'I', svg);
    },

    /* ---------- 4 et 5 : la formule, puis un calcul ---------- */

    formule: function () {
      return MEP.decoupages5.formule({
        consigne: 'L’aire du parallélogramme obtenu est b × h. Donc l’aire du triangle ABC est :', attendue: 'b×h÷2', justes: ['h×b÷2', 'bh÷2', 'hb÷2', 'b÷2×h', 'h÷2×b'], pieges: { moitie: 'b×h', somme: ['b+h', '(b+h)÷2'] },
        messages: { moitie: 'b × h est l’aire du parallélogramme entier !', somme: 'Pour une aire, on ne fait pas une somme de longueurs !' }, exemples: [['b×h', 'moitie'], ['b+h', 'somme']],
        explication: 'Les triangles ABC et AB’C sont superposables : l’aire du triangle ABC est la moitié de celle du parallélogramme, soit b × h ÷ 2.',
        figure: function (q, zone) {
          const c = MEP.decoupages5.cm([q.B, q.C, q.S, q.A]);
          MEP.aires5.feuille(zone, 'Parallélogramme AB’CB partagé en deux triangles par la diagonale [AC], base b et hauteur h', { contour: c, noms: ['B', 'C', 'B’', 'A'], traits: [{ a: c[3], b: c[1] }], hauteurs: [{ s: c[3], u: c[0], v: c[1], texte: 'h' }], cotes: [{ a: c[0], b: c[1], texte: 'b' }] });
        },
        aide: exo.aideAire
      });
    },
    nombre: function () {
      return MEP.decoupages5.nombre({
        consigne: 'Calcule l’aire de ce triangle.', aire: function (q) { return q.long * q.larg / 2; }, pieges: function (q) { return [[q.long * q.larg, 'moitie'], [q.long + q.larg, 'somme']]; },
        messages: { moitie: 'As-tu divisé par 2 ?', somme: 'Pour une aire, on ne fait pas une somme de longueurs !' },
        explication: function (q) { return 'Aire du triangle = b × h ÷ 2 = ' + q.long + ' × ' + q.larg + ' ÷ 2 = ' + q.long * q.larg + ' ÷ 2 = ' + q.long * q.larg / 2 + ', donc ' + q.long * q.larg / 2 + ' cm².'; },
        figure: function (q, zone) {
          const c = [[0, q.larg], [q.long, q.larg], [q.long * .32, 0]];
          MEP.aires5.feuille(zone, 'Triangle, une base et la hauteur relative', { contour: c, hauteurs: [{ s: c[2], u: c[0], v: c[1], texte: q.larg + ' cm' }], cotes: [{ a: c[0], b: c[1], texte: q.long + ' cm' }] });
        },
        aide: exo.aideAire
      });
    },
    aideAire: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Deux triangles superposables, bien placés, forment un parallélogramme. Il a la même base et la même hauteur que le triangle.'));
      MEP.aires5.schema(zone, 'Triangle de base b et de hauteur h, moitié d’un parallélogramme', { contour: [[0, 4], [9, 4], [12, 0], [3, 0]], traits: [{ a: [3, 0], b: [9, 4] }], hauteurs: [{ s: [3, 0], u: [0, 4], v: [9, 4], texte: 'h' }], cotes: [{ a: [0, 4], b: [9, 4], texte: 'b' }] });
      zone.append(A.liste(['Que représente le triangle dans ce parallélogramme ?', 'Exemple avec des nombres : b = 11 cm et h = 3 cm. Le parallélogramme a une aire de 33 cm², et le triangle de 16,5 cm².']));
    },
    aide: function (zone) { exo.aideAire(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
