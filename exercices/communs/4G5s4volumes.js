/*
 * 4G5s4volumes.js — volumes de pyramides et de cônes : tirages, réponses, figures (4G5s4ex3 à 4G5s6ex2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const UNITES = ['', 'mL', 'cL', 'dL', 'L', 'daL', 'hL'];
  const NOMS = ['', 'millilitre', 'centilitre', 'décilitre', 'litre', 'décalitre', 'hectolitre'];
  const NB = String.fromCharCode(160);
  const TEXTES = {
    vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !',
    denominateur_nul: 'On ne divise pas par zéro !', non_simplifie: 'Effectue le calcul !',
    faux: 'Faux !', non_decimal: 'La valeur exacte n’est pas un nombre décimal !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !',
    arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', approche: 'On ne demande pas la valeur exacte !',
    tiers: 'As-tu bien divisé par 3 ?', unites: 'Attention aux unités de longueur !'
  };
  // Pyramides inscrites dans un pavé droit ABCDEFGH : E au-dessus de A, F de B, G de C, H de D.
  const CENTRE = ['sur', 'E', 'G', .5];
  const M = function (a, b) { return ['milieu', a, b]; };
  const PYRAMIDES = {
    1: { nom: 'EABCD', base: 'ABCD', cotes: ['AB', 'AD'], hauteur: 'AE', nature: 'La base ABCD est un rectangle.', demi: false },
    2: { nom: 'IABCD', base: 'ABCD', cotes: ['AB', 'AD'], hauteur: 'AE', points: { I: CENTRE }, precise: 'Le point I est le centre du rectangle EFGH.', nature: 'La base ABCD est un rectangle.', parallele: true },
    4: { nom: 'IJKLM', base: 'JKLM', cotes: ['AB', 'AD'], hauteur: 'AE', points: { I: CENTRE, J: M('A', 'B'), K: M('B', 'C'), L: M('C', 'D'), M: M('D', 'A') }, precise: 'Le point I est le centre du rectangle EFGH. Les points J, K, L et M sont les milieux des arêtes [AB], [BC], [CD] et [DA].', nature: 'La base JKLM est un losange dont les diagonales mesurent autant que AB et AD.', demi: true, parallele: true },
    5: { nom: 'EABD', base: 'ABD', cotes: ['AB', 'AD'], hauteur: 'AE', nature: 'La base ABD est un triangle rectangle en A.', demi: true },
    6: { nom: 'IAEH', base: 'AEH', cotes: ['AE', 'AD'], hauteur: 'AB', points: { I: M('E', 'F') }, precise: 'Le point I est le milieu de l’arête [EF].', nature: 'La base AEH est un triangle rectangle en E, et EH = AD.', demi: true, moitie: true },
    8: { nom: 'FADH', base: 'ADH', cotes: ['AE', 'AD'], hauteur: 'AB', nature: 'La base ADH est un triangle rectangle en D, et DH = AE.', demi: true, egale: 'EF' }
  };
  const nombre = function (n) { return MEP.saisi(n).replace(/\s/g, ''); }; // le pavé n'a pas d'espace
  const DECIMALE = [{ id: 'decimal', titre: 'Écriture décimale' }, { id: 'quotient', titre: 'Écriture fractionnaire' }];
  const dix = function (n) { return MEP.saisi(MEP.decimal(n, 1)); };
  const joli = function (t) { return MEP.nb(t).texte(); };

  const V = MEP.volumes4G5 = {
    UNITES: UNITES, NOMS: NOMS, PYRAMIDES: PYRAMIDES, nombre: nombre, dix: dix, joli: joli,
    textes: function (codes) { const l = {}; codes.split(' ').forEach(function (c) { l[c] = TEXTES[c]; }); return l; },
    p: function (t, classe) { return MEP.html('p', classe ? { 'class': classe } : {}, t); },

    blocs: function (l) { return l.map(function (x) { return MEP.html('div', { style: 'margin:.3em 0' }, x); }); }, // une phrase ou un calcul par ligne
    espace: function (t) { return t.replace(/\d+(,\d+)?/g, function (n) { return MEP.saisi(MEP.nb(n)); }); }, // pour lire : 32 805π

    // q : { coef : volume sans π, en unite³ ; pi ; unite ; mode : 'exact', 'unite', 'capacite' ; u, a : rangs de l'unité et de l'arrondi }
    exposant: function (q) { return (q.unite === 'cm' ? 1 : 4) - q.u; },
    rang: function (q) { return q.mode === 'capacite' ? q.u - q.a : 0; },
    coef: function (q) { const e = q.mode === 'capacite' ? V.exposant(q) : 0; return '(' + q.coef + ')' + (e > 0 ? '×' + Math.pow(10, e) : e < 0 ? '/' + Math.pow(10, -e) : ''); },
    calcul: function (q) { return V.coef(q) + (q.pi ? '×π' : ''); },
    decimal: function (q) { return !!MEP.reel(q.coef).nombre(); },
    symbole: function (q) { return q.mode === 'capacite' ? UNITES[q.u] : q.unite + '³'; },
    // Unités de capacité et d'arrondi de l'original ; jamais d'arrondi nul ni de cas ambigu.
    tirerCapacite: function (alea, q, choisir) {
      q.mode = 'capacite';
      let n = 0;
      do { const c = choisir(alea, q.unite); q.u = c[0]; q.a = c[1]; n++; } while (n < 400 && (!MEP.loinDuMilieu(V.calcul(q), V.rang(q)) || MEP.arrondiReel(V.calcul(q), V.rang(q)).egale(0)));
      return n < 400;
    },
    capacites: function (alea, unite) { // 4G5s4ex5 à 4G5s4ex8
      const u = unite === 'cm' ? alea.entier(1, 5) : alea.entier(2, 6);
      return [u, unite === 'cm' || u < 4 ? alea.entier(1, u) : alea.entier(u - 2, u)];
    },
    ambigu: function (q) { return q.mode === 'exact' ? false : !MEP.loinDuMilieu(V.calcul(q), V.rang(q)); },

    verifier: function (q, r) {
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      const calcul = V.calcul(q), a = r.indexOf('π') >= 0;
      if (q.mode === 'exact') {
        const c = MEP.comparerReels(r, calcul, { forme: 'exacte', renommer: { valeur_exacte: 'faux', pi_oublie: 'faux', signe: 'faux', denominateur: 'ecriture' } });
        if (c !== 'faux') return c;
        if (q.pi && !a) return 'pi';
        if (!q.sansTiers && MEP.comparerReels(r, '3×' + calcul) === 'juste') return 'tiers';
        return !V.decimal(q) && r.indexOf('/') < 0 ? 'non_decimal' : 'faux';
      }
      const n = V.rang(q), c = MEP.comparerReels(r, calcul, { forme: 'arrondie', rang: n, renommer: { tronque: 'arrondi', signe: 'faux' } });
      if (c !== 'faux') return c;
      const v = MEP.arrondiReel(calcul, n), pas = MEP.quotient(1, Math.pow(10, n)), lu = MEP.lireNombre(r).valeur;
      if (!a && lu && (MEP.reel(lu).egale(MEP.reel(v).plus(pas)) || MEP.reel(lu).egale(MEP.reel(v).moins(pas)))) return 'arrondi';
      if (MEP.comparerReels(r, '3×' + calcul, { forme: 'arrondie', rang: n }) === 'juste') return 'tiers';
      return 'faux';
    },
    solution: function (q) {
      if (q.mode !== 'exact') return nombre(MEP.arrondiReel(V.calcul(q), V.rang(q)));
      if (V.decimal(q)) return nombre(MEP.reel(q.coef).nombre()) + (q.pi ? 'π' : '');
      const n = nombre(MEP.reel('3×(' + q.coef + ')').nombre());
      return q.pi ? '(' + n + 'π)/3' : n + '/3';
    },
    autresJustes: function (q) {
      if (q.mode !== 'exact') return V.rang(q) > 0 && V.solution(q).indexOf(',') < 0 ? [V.solution(q) + ',0'] : [];
      const n = nombre(MEP.reel('6×(' + q.coef + ')').nombre());
      return [q.pi ? '(' + n + 'π)/6' : n + '/6'];
    },
    exemples: function (q) {
      const l = [], v = V.solution(q), n = V.rang(q), a = q.pi ? 'π' : '';
      if (q.mode === 'exact') {
        const t = nombre(MEP.reel('3×(' + q.coef + ')').nombre());
        if (q.simple) l.push(['1' + a, 'faux'], [t + a, 'tiers'], [nombre(MEP.reel(q.coef).nombre()) + 'π', 'faux']);
        else l.push(['1' + a, V.decimal(q) ? 'faux' : 'non_decimal'], [t + a, 'tiers'], [q.pi ? '(1π)/7' : '1/7', 'faux'], [q.pi ? '(' + t + 'π)/…' : t + '/…', 'incomplet'], [q.pi ? '(' + t + 'π)/0' : t + '/0', 'denominateur_nul']);
        if (q.pi) l.push([nombre(MEP.arrondiReel(V.calcul(q), 1)), 'pi']);
      } else {
        const r = MEP.reel(V.calcul(q)), s = MEP.arrondiReel(V.calcul(q), n), pas = MEP.decimal(1, n);
        l.push([nombre(s.plus(pas)), 'arrondi'], [nombre(r.arrondi(n + 1)), 'rang'], [nombre(MEP.arrondiReel('3×' + V.calcul(q), n)), 'tiers'], ['1234567', 'faux']);
        if (q.pi && MEP.reel(V.coef(q)).nombre()) l.push([nombre(MEP.reel(V.coef(q)).nombre()) + 'π', 'approche']);
      }
      l.push(['2,,5', 'ecriture'], ['025' + (q.mode === 'exact' ? a : ''), 'zeros']);
      return l.filter(function (e) { return e[0] !== v && V.verifier(q, e[0]) === e[1]; });
    },
    saisie: function (q) {
      if (q.mode === 'exact') return { type: 'deroulement:forme', formes: DECIMALE.concat(q.pi ? ['pi', 'pi-fraction'] : []), avant: 'V =', unite: q.unite + '³', invite: 'Choisis l’écriture de ta réponse :', touches: '1234567890'.split('').concat(',') };
      return { type: 'champs', touches: function () { return MEP.touchesReel(q.pi ? ',π' : ','); }, max: 11, etiquette: 'Volume, en ' + V.symbole(q) };
    },
    // Volume exact décimal, un seul champ : q.simple. La touche π est toujours là : c'est à l'élève de voir si elle sert.
    saisieSimple: { type: 'champs', touches: function () { return MEP.touchesReel(',π'); }, max: 13, etiquette: 'Volume exact' },
    // « Calcule… » : nom = « cette pyramide », « ce cône »
    demande: function (q, nom) {
      if (q.mode === 'exact') return 'Calcule la valeur exacte, en ' + q.unite + '³, du volume de ' + nom + '.';
      if (q.mode === 'unite') return 'Calcule le volume de ' + nom + ' en ' + q.unite + '³. Tu donneras l’arrondi à l’unité.';
      return 'Calcule le volume de ' + nom + ' en ' + NOMS[q.u] + 's (' + UNITES[q.u] + '). Tu donneras l’arrondi au ' + NOMS[q.a] + ' (' + UNITES[q.a] + ').';
    },
    champ: function (q, champ) { return q.mode === 'exact' ? champ('reponse') : V.p(['V ≈ ', champ('reponse'), ' ' + V.symbole(q)]); },
    // produit : écriture du calcul, par exemple « (36π×8)/3 » ; avant : phrases déjà écrites
    explication: function (q, produit, avant) {
      const l = (avant || []).slice(), c = q.coef + (q.pi ? '×π' : ''), s = V.solution(q);
      if (q.mode === 'exact') return l.concat([MEP.formule('V = ' + produit + ' = ' + V.espace(s)), 'Le volume exact s’écrit ' + (V.decimal(q) ? 'sous forme décimale.' : 'avec une fraction : la division par 3 ne tombe pas juste.')]);
      const valeur = function (calcul, n) { const v = MEP.arrondiReel(calcul, n); return (MEP.reel(calcul).egale(v) ? '= ' : '≈ ') + v.texte(); };
      if (q.mode === 'unite') return l.concat([MEP.formule('V = ' + produit), 'V ' + valeur(c, 2) + ' ' + q.unite + '³. L’arrondi à l’unité est ' + joli(s) + ' ' + q.unite + '³.']);
      const e = V.exposant(q), unite = q.unite === 'cm' ? '1 cm³ = 1 mL' : '1 dm³ = 1 L', n = Math.max(2, V.rang(q) + 2 + e);
      l.push(MEP.formule('V = ' + produit), 'V ' + valeur(c, Math.min(n, 5)) + ' ' + q.unite + '³');
      l.push(unite + (e ? ', donc V ' + valeur(V.calcul(q), V.rang(q) + 2) + ' ' + UNITES[q.u] : '') + '.');
      l.push('L’arrondi au ' + NOMS[q.a] + ' est ' + MEP.arrondiReel(V.calcul(q), V.rang(q)).texte(V.rang(q)) + ' ' + UNITES[q.u] + '.');
      return l;
    },

    // ---- Cône : rayon entier, hauteur en dixièmes, dans la même unité
    coefCone: function (q) { return q.r + '²×' + dix(q.h) + '/3'; },
    autre: function (u) { return u === 'cm' ? 'dm' : 'cm'; },
    convertie: function (n, unite) { return MEP.saisi(unite === 'cm' ? MEP.decimal(n, 2) : MEP.decimal(10 * n, 1)); }, // n dixièmes de « unite », écrits dans l'autre unité
    longueur: function (n, q, autre) { return autre ? joli(V.convertie(n, q.unite)) + NB + V.autre(q.unite) : joli(dix(n)) + NB + q.unite; },
    phraseConversion: function (n, q) { return 'On utilise la même unité partout : ' + V.longueur(n, q, true) + ' = ' + V.longueur(n, q) + '.'; },
    dessinerCone: function (zone, r, h, cotes, o) {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 380', 'class': 'figure', role: 'img', 'aria-label': 'Cône de révolution en perspective' });
      zone.append(svg);
      return MEP.dessinerSolide(svg, MEP.solide('cone', { rayon: r, hauteur: h }), Object.assign({ points: { S: 'sommet', O: 'base', A: ['cercle', 'base', 0] }, segments: ['SO', 'OA'], droits: ['SOA'], cotes: cotes }, o || {}));
    },

    // ---- Pyramide inscrite : q.cas, q.AB, q.AD, q.AE en dixièmes de q.unite ; q.autre : arête donnée dans l'autre unité
    coefAire: function (q) { const d = PYRAMIDES[q.cas]; return dix(q[d.cotes[0]]) + '×' + dix(q[d.cotes[1]]) + (d.demi ? '/2' : ''); },
    coefHauteur: function (q) { const d = PYRAMIDES[q.cas]; return dix(q[d.hauteur]) + (d.moitie ? '/2' : ''); },
    coefPyramide: function (q) { return V.coefAire(q) + '×(' + V.coefHauteur(q) + ')/3'; },
    tirerPyramide: function (numero, alea, cas) { // numero de 1 à 5 : exact décimal, exact non décimal, arrondi, deux unités, capacité
      let q, bon;
      do {
        q = { cas: cas, unite: alea.un(['cm', 'dm']), AB: alea.entier(60, 110), AD: alea.entier(60, 110), AE: alea.entier(60, 110), pi: false, mode: numero < 3 ? 'exact' : 'unite' };
        q.coef = V.coefPyramide(q);
        const n = q.AB * q.AD * q.AE;
        bon = numero === 1 ? n % 3 === 0 : numero === 2 ? n % 3 !== 0 && (cas !== 6 || (q.AB % 2 === 0 && q.AD * q.AE % 2 === 0)) : true;
        if (numero === 4) q.autre = PYRAMIDES[cas].hauteur;
        if (bon && numero === 5) bon = V.tirerCapacite(alea, q, V.capacites);
      } while (!bon || V.ambigu(q));
      return q;
    },
    donnees: function (q) { return ['AB', 'AD', 'AE'].map(function (n) { return n + ' = ' + V.longueur(q[n], q, q.autre === n); }).join(' ; '); },
    enoncePyramide: function (q) {
      const d = PYRAMIDES[q.cas], l = [V.p('Le solide ' + d.nom + ' est une pyramide inscrite dans le pavé droit ABCDEFGH. Dimensions du pavé : ' + V.donnees(q) + '.')];
      if (d.precise) l.push(V.p(d.precise));
      return l;
    },
    aire: function (q) { return nombre(MEP.reel(V.coefAire(q)).nombre()); },
    hauteur: function (q) { return nombre(MEP.reel(V.coefHauteur(q)).nombre()); },
    phraseHauteur: function (q) {
      const d = PYRAMIDES[q.cas], h = joli(V.hauteur(q)) + ' ' + q.unite + '.';
      if (d.moitie) return 'La hauteur est EI, moitié de EF : ' + h;
      if (d.egale) return 'La hauteur issue de F est FE, et FE = AB = ' + h;
      return d.parallele ? 'La hauteur issue de I est égale à AE : ' + h : 'La hauteur est AE = ' + h;
    },
    explicationAire: function (q) { const d = PYRAMIDES[q.cas]; return [d.nature, MEP.formule('"Aire"' + '(' + d.base + ') = ' + (d.demi ? '(' + dix(q[d.cotes[0]]) + '×' + dix(q[d.cotes[1]]) + ')/2' : V.coefAire(q)) + ' = ' + V.aire(q)), 'L’aire est ' + joli(V.aire(q)) + ' ' + q.unite + '².']; },
    explicationPyramide: function (q, sansAire) {
      const avant = q.autre ? [V.phraseConversion(q[q.autre], q)] : [];
      return V.explication(q, '(' + V.aire(q) + '×' + V.hauteur(q) + ')/3', avant.concat(sansAire ? [] : V.explicationAire(q), [V.phraseHauteur(q)]));
    },
    dessinerInscrite: function (zone, q, o) {
      const d = PYRAMIDES[q.cas], points = d.points || {}, L = ['pave', { longueur: q.AB / 10, largeur: q.AD / 10, hauteur: q.AE / 10, noms: 'ABCDEFGH' }];
      zone.append(V.p('Tu peux faire tourner le solide. Les arêtes de la pyramide sont en trait épais.', 'mode'));
      return MEP.creerSolideTournant(zone, Object.assign({ solide: L, vue: [30, 20], dessin: { dedans: d.nom.split(''), points: points } }, o || {}));
    },
    corrigerInscrite: function (t, q) { // la hauteur apparaît
      const d = PYRAMIDES[q.cas], pied = { 2: M('A', 'C'), 4: M('A', 'C') }[q.cas], points = Object.assign({}, d.points || {});
      if (pied) points.O = pied;
      t.changer({ points: points, segments: [[{ 1: 'E', 2: 'I', 4: 'I', 5: 'E', 6: 'I', 8: 'F' }[q.cas], { 1: 'A', 2: 'O', 4: 'O', 5: 'A', 6: 'E', 8: 'E' }[q.cas], 'correction']] });
    },

    // ---- Questions en deux temps : aire de la base (un seul essai), puis volume. L'original compte le point sur le volume seul.
    REMARQUES: 'vide incomplet ecriture zeros denominateur_nul non_simplifie',
    tirerCone: function (numero, alea) { // 4G5s4ex5, 4G5s4ex7
      let q, bon;
      do {
        q = { r: alea.entier(6, 15), h: numero === 4 ? alea.entier(80, 220) : 10 * alea.entier(8, 22), unite: alea.un(['cm', 'dm']), pi: true, mode: numero < 3 ? 'exact' : 'unite', autre: numero === 4 };
        q.coef = V.coefCone(q);
        const n = q.r * q.h / 10;
        bon = numero === 1 ? n % 3 === 0 : numero === 2 ? n % 3 !== 0 : true;
        if (bon && numero === 5) bon = V.tirerCapacite(alea, q, V.capacites);
      } while (!bon || V.ambigu(q));
      return q;
    },
    enonceCone: function (q) { return V.p('Ce cône a un rayon [OA] de ' + q.r + ' ' + q.unite + '. Sa hauteur [SO] mesure ' + V.longueur(q.h, q, q.autre) + '.'); },
    figureCone: function (q, zone) { V.dessinerCone(zone, q.r, q.h / 10, [['S', 'O', V.longueur(q.h, q, q.autre)], ['O', 'A', q.r + ' ' + q.unite]]); },
    explicationAireCone: function (q) { return ['La base est un disque.', MEP.formule('"Aire" = π×' + q.r + '² = ' + q.r * q.r + 'π'), 'L’aire est ' + q.r * q.r + 'π ' + q.unite + '².']; },
    explicationCone: function (q, avant) { return V.explication(q, '(' + q.r * q.r + 'π×' + V.dix(q.h) + ')/3', (q.autre ? [V.phraseConversion(q.h, q)] : []).concat(avant || [])); },
    // Aire exacte : attendu = « 36π » ou « 45,5 »
    tempsAire: function (o) {
      const pi = o.attendu.indexOf('π') >= 0;
      return {
        titre: o.titre || 'Aire de la base', essais: 1,
        consigne: function (q, champ) { return [V.p([(o.avant || 'Aire exacte de la base :') + ' ', champ('reponse'), ' ' + q.unite + '²']), V.p('Tu n’as droit qu’à un seul essai pour cette première partie.', 'mode')]; },
        saisie: { type: 'champs', touches: function () { return MEP.touchesReel(pi ? ',π' : ','); }, max: 9, etiquette: 'Aire de la base' },
        verifier: function (q, r) {
          if (!r) return 'vide';
          const c = MEP.comparerReels(r, o.attendu, { forme: 'exacte', renommer: { valeur_exacte: 'faux', pi_oublie: 'faux', signe: 'faux' } });
          return c === 'faux' && pi && r.indexOf('π') < 0 ? 'pi' : c;
        },
        solution: function () { return o.attendu; },
        exemples: function () { return (pi ? [[o.attendu.replace('π', ''), 'pi'], ['1π', 'faux'], ['2,,5π', 'ecriture']] : [['1', 'faux'], ['2,,5', 'ecriture']]).concat([['012', 'zeros']]); },
        messages: pi ? V.textes('faux pi') : V.textes('faux'), remarques: V.textes('vide ecriture zeros'),
        explication: function () { return V.blocs(o.explication); }
      };
    },
    tempsVolume: function (o) {
      return {
        titre: 'Volume', essais: function (q, reponses, etat) { return etat.echecs ? 1 : 2; },
        consigne: function (q, champ) { return [V.p(V.demande(q, o.nom)), V.champ(q, champ)]; },
        saisie: V.saisie(o.q), verifier: V.verifier, solution: V.solution, autresJustes: V.autresJustes, exemples: V.exemples,
        messages: V.messagesVolume(o.q), remarques: V.textes('vide incomplet ecriture zeros denominateur_nul'),
        explication: function () { return V.blocs(o.explication); }
      };
    },
    messagesVolume: function (q) { return V.textes('faux tiers ' + (q.mode === 'exact' ? 'non_decimal' + (q.pi ? ' pi' : '') : 'arrondi rang' + (q.pi ? ' approche' : ''))); },

    // Un nombre à trouver : o = { titre, question, avant, unite, calcul, rang (absent : valeur exacte), premier, touches, explication }
    ecritNombre: function (o) { return o.rang === undefined ? nombre(MEP.reel(o.calcul).nombre()) : nombre(MEP.arrondiReel(o.calcul, o.rang)); },
    tempsNombre: function (o) {
      const arrondi = o.rang !== undefined, bon = V.ecritNombre(o);
      const t = {
        titre: o.titre, essais: o.premier ? 1 : function (q, reponses, etat) { return etat.echecs ? 1 : 2; },
        consigne: function (q, champ) {
          const l = [V.p(o.question), V.p([o.avant + (arrondi ? ' ≈ ' : ' = '), champ('reponse'), ' ' + o.unite])];
          return o.premier ? l.concat([V.p('Tu n’as droit qu’à un seul essai pour cette première partie.', 'mode')]) : l;
        },
        saisie: { type: 'champs', touches: function () { return MEP.touchesReel(o.touches || ','); }, max: 9, etiquette: o.titre },
        verifier: function (q, r) {
          if (!r) return 'vide';
          const renommer = { tronque: 'arrondi', signe: 'faux', valeur_exacte: 'faux', pi_oublie: 'faux' };
          if (o.premier) renommer.approche = 'juste';
          return MEP.comparerReels(r, o.calcul, arrondi ? { forme: 'arrondie', rang: o.rang, renommer: renommer } : { forme: 'exacte', renommer: renommer });
        },
        solution: function () { return bon; },
        messages: V.textes(arrondi ? 'faux arrondi rang' : 'faux'), remarques: V.textes('vide ecriture zeros'),
        explication: function () { return V.blocs(o.explication); }
      };
      t.exemples = function (q) {
        const l = [['99999', 'faux'], ['2,,5', 'ecriture'], ['012', 'zeros']];
        if (arrondi) l.push([nombre(MEP.arrondiReel(o.calcul, o.rang + 1)), 'rang'], [nombre(MEP.reel(o.calcul).tronque(o.rang)), 'arrondi']);
        return l.filter(function (e) { return e[0] !== bon && t.verifier(q, e[0]) === e[1]; });
      };
      return t;
    },

    aideVolume: function (zone, nom) {
      const svg = MEP.svg('svg', { viewBox: '0 0 420 260', 'class': 'figure' });
      const cone = nom === 'cone';
      zone.append(V.p('Volume = aire de la base × hauteur ÷ 3. La hauteur est perpendiculaire à la base.'));
      if (nom !== 'pyramide') zone.append(V.p('Pour un cône, la base est un disque : son aire est π × rayon × rayon.'));
      zone.append(svg);
      MEP.dessinerSolide(svg, cone ? MEP.solide('cone', { rayon: 4, hauteur: 5 }) : MEP.solide('pyramide', { cotes: 4, cote: 3, hauteur: 5, noms: 'KLMNS' }), cone
        ? { points: { S: 'sommet', O: 'base', A: ['cercle', 'base', 0] }, segments: ['SO', 'OA'], droits: ['SOA'], cotes: [['S', 'O', '5 cm'], ['O', 'A', '4 cm']] }
        : { points: { O: 'pied' }, segments: ['SO'], cotes: [['S', 'O', '5 cm'], ['K', 'L', '3 cm']] });
      if (cone) zone.append(V.p('Exemple : aire de la base = π × 4² = 16π cm². Volume exact :'), MEP.formule('V = (16π×5)/3 = (80π)/3'), V.p('La division 80 ÷ 3 ne tombe pas juste : on garde la fraction. Valeur arrondie à l’unité : 84 cm³.'));
      else zone.append(V.p('Exemple : pyramide à base carrée. Aire de la base = 3 × 3 = 9 cm². Volume = 9 × 5 ÷ 3 = 15 cm³.'), V.p('Si la division par 3 ne tombe pas juste, la valeur exacte s’écrit avec une fraction : 20 ÷ 3 = 20/3.'));
      zone.append(V.p('Toutes les longueurs doivent être dans la même unité. 1 dm³ = 1 L et 1 cm³ = 1 mL. 1 hL = 100 L ; 1 daL = 10 L ; 1 L = 10 dL = 100 cL = 1 000 mL.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = V;
})(typeof window !== 'undefined' ? window : global);
