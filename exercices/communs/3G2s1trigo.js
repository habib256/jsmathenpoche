/*
 * exercices/communs/3G2s1trigo.js — cosinus, sinus et tangente, chapitre 3G2, séries 1 à 3
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Familles d'exercices : T.vocabulaire, T.relation, T.angle, T.calculette, T.calcul. Chaque fonction reçoit l'exercice dans « this »
// (this.fonction : 'cos', 'sin' ou 'tan') ; l'exercice y renvoie les siennes.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.trigo3G2 = MEP.trigo3G2 || {};
  const RAD = Math.PI / 180;

  // Quotient de chaque fonction : côté du numérateur, côté du dénominateur.
  T.HAUT = { cos: 'adjacent', sin: 'oppose', tan: 'oppose' };
  T.BAS = { cos: 'hypotenuse', sin: 'hypotenuse', tan: 'adjacent' };
  T.LE = { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' };
  T.DU = { adjacent: 'du côté adjacent à cet angle', oppose: 'du côté opposé à cet angle', hypotenuse: 'de l’hypoténuse' };
  T.COTE = { adjacent: 'le côté adjacent', oppose: 'le côté opposé', hypotenuse: 'l’hypoténuse' };

  const h = function (b, c) { return MEP.html(b, {}, c); };
  const p = function () { return h('p', [].slice.call(arguments)); };
  // Le signe ° est ajouté à sin(35) ; asin(0,5), affiché sin⁻¹(0,5), reste tel quel.
  const f = T.f = function (t, champ) { return MEP.formule(t.replace(/(a?)(cos|sin|tan)\((\d+(?:,\d+)?)\)/g, function (m, a, n, x) { return a ? m : n + '(' + x + '"°")'; }), champ); };
  T.definition = function (fn) {
    return 'Dans un triangle rectangle, ' + T.LE[fn] + ' d’un angle aigu est ' + (fn === 'tan' ? 'égale' : 'égal') + ' au quotient de la longueur ' + T.DU[T.HAUT[fn]] + ' par ' + (T.BAS[fn] === 'hypotenuse' ? 'la longueur de l’hypoténuse' : 'celle ' + T.DU[T.BAS[fn]]) + '.';
  };

  /* ---------- Nommer un côté : 3G2s1ex1 à 3 ---------- */

  const nomCote = function (q, role) { const G = MEP.g44; return role === 'hypotenuse' ? G.hypotenuse(q) : role === 'adjacent' ? G.adjacent(q) : G.oppose(q); };
  T.nomCote = nomCote;
  T.phraseCote = function (role, angle) { return role === 'hypotenuse' ? 'l’hypoténuse' : T.COTE[role] + ' à l’angle ^' + angle + '^'; };
  // Côté nommé avec deux lettres ; q.cherche : le rôle demandé.
  T.jugerCote = function (q, r) {
    const m = MEP.g3.memesLettres;
    if (!r) return 'vide';
    if (!/^[A-Z]{2}$/.test(r)) return 'ecriture';
    if (r[0] === r[1]) return 'double';
    if (m(r, nomCote(q, q.cherche))) return 'juste';
    if (r.split('').some(function (n) { return q.l.indexOf(n) < 0; })) return 'faux';
    return q.cherche === 'hypotenuse' ? 'droit' : m(r, nomCote(q, 'hypotenuse')) ? 'hyp' : q.cherche === 'adjacent' ? 'oppose' : 'adjacent';
  };
  T.messagesCote = {
    hyp: function (q) { return !q ? 'Faux ! C’est l’hypoténuse.' : 'Faux ! C’est l’hypoténuse, pas ' + T.COTE[q.cherche || 'adjacent'] + '.'; }, droit: 'Faux ! C’est un côté de l’angle droit.',
    oppose: 'Faux ! C’est le côté opposé à cet angle.', adjacent: 'Faux ! C’est le côté adjacent à cet angle.', faux: 'Faux !'
  };
  T.expliquerCote = function (q) {
    const G = MEP.g44, k = function (r) { return '[' + nomCote(q, r) + ']'; }, debut = 'L’angle droit a pour sommet ' + q.l[q.droit] + ' : l’hypoténuse est le côté opposé à cet angle droit, ' + k('hypotenuse') + '.', a = '^' + G.nomAngle(q) + '^';
    return MEP.g3.phrase(q.cherche === 'hypotenuse' ? debut : q.cherche === 'adjacent' ? debut + ' Les côtés de l’angle ' + a + ' sont ' + k('hypotenuse') + ' et ' + k('adjacent') + ' : le côté adjacent est donc ' + k('adjacent') + '.'
      : 'L’angle ' + a + ' a pour sommet ' + q.l[q.sommet] + ' : le côté opposé est celui qui n’a pas ' + q.l[q.sommet] + ' pour extrémité, ' + k('oppose') + '.');
  };
  T.aideCotes = function (zone) {
    const G = MEP.g44;
    G.schema(zone);
    zone.append(G.texte('Exemple : KLM est un triangle rectangle en L.'));
    const l = ['L’hypoténuse est le côté opposé à l’angle droit : c’est [KM], le seul côté qui ne contient pas L.',
      'L’angle ^LMK^ a pour sommet M. Le côté opposé à cet angle est celui qui ne contient pas M : c’est [KL].',
      'Le côté adjacent à l’angle ^LMK^ est le côté de cet angle qui n’est pas l’hypoténuse : c’est [LM].'];
    zone.append(h('ul', l.map(function (t) { const li = h('li', []), x = G.texte(t); while (x.firstChild) li.append(x.firstChild); return li; })));
  };
  T.vocabulaire = {
    // Dans l'ordre d'origine : côté opposé, côté adjacent, hypoténuse, et ainsi de suite.
    tirer: function (numero, alea) {
      const droit = alea.entier(0, 2), aigus = [0, 1, 2].filter(function (i) { return i !== droit; });
      return { l: MEP.g3.lettres(alea, 3, 3), droit: droit, sommet: alea.un(aigus), points: MEP.g41.triangleRectangle(alea, droit), cherche: ['hypotenuse', 'oppose', 'adjacent'][numero % 3] };
    },
    verifier: function (q, r) { return T.jugerCote(q, r); },
    solution: function (q) { return nomCote(q, q.cherche); },
    autresJustes: function (q) { return [MEP.g3.retourne(nomCote(q, q.cherche))]; },
    exemples: function (q) {
      const l = [[q.l[0], 'ecriture'], [q.l[0] + q.l[0], 'double']], c = function (r, code) { l.push([nomCote(q, r), code]); };
      if (q.cherche === 'hypotenuse') { c('adjacent', 'droit'); c('oppose', 'droit'); } else { c('hypotenuse', 'hyp'); if (q.cherche === 'adjacent') c('oppose', 'oppose'); else c('adjacent', 'adjacent'); }
      return l;
    },
    explication: function (q) { return T.expliquerCote(q); },
    aide: function (zone) { T.aideCotes(zone); }
  };

  /* ---------- Écrire la relation : exercice 2 des séries 2 et 3 ---------- */

  const angleDe = function (q) { return MEP.g44.nomAngle(q); };
  T.relation = {
    tirer: function (numero, alea) { return Object.assign(MEP.g44.tirer(numero, alea, numero % 2 === 1), { cotes: numero < 6 }); }, // questions 1 à 5 : les deux côtés sont nommés d'abord
    solution: function (q) { const a = nomCote(q, T.HAUT[this.fonction]), b = nomCote(q, T.BAS[this.fonction]); return Object.assign(q.cotes ? { c1: a, c2: b } : {}, { num: a, den: b }); },
    verifier: function (q, r) {
      const s = this.solution(q), noms = Object.keys(s), m = MEP.g3.memesLettres, G = MEP.g44, vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const e = noms.map(function (n) { return G.ecritureLongueur(r[n]); }).filter(Boolean)[0];
      if (e) return e;
      if (q.cotes && !(m(r.c1, s.c1) && m(r.c2, s.c2))) return m(r.c1, s.c2) && m(r.c2, s.c1) ? 'echange' : 'cotes';
      const j = G.jugerRapport(r.num, r.den, s.num, s.den);
      return j === 'faux' && q.cotes ? 'quotient' : j;
    },
    autresJustes: function (q) { const s = this.solution(q), o = {}, r = MEP.g3.retourne; Object.keys(s).forEach(function (n) { o[n] = r(s[n]); }); return [o, Object.assign({}, s, { num: o.num }), Object.assign({}, s, { den: o.den })]; },
    exemples: function (q) {
      const s = this.solution(q), autre = nomCote(q, T.BAS[this.fonction] === 'hypotenuse' ? 'adjacent' : 'hypotenuse'), avec = function (v) { return Object.assign({}, s, v); };
      const l = [[avec({ num: s.den, den: s.num }), 'inverse'], [avec({ num: autre }), q.cotes ? 'quotient' : 'faux'], [avec({ den: autre }), q.cotes ? 'quotient' : 'faux'], [avec({ den: '' }), 'incomplet'], [avec({ num: s.num[0] }), 'ecriture'], [avec({ num: s.num[0] + s.num[0] }), 'double']];
      return q.cotes ? l.concat([[avec({ c1: s.c2, c2: s.c1 }), 'echange'], [avec({ c1: autre }), 'cotes'], [avec({ c2: autre }), 'cotes']]) : l;
    },
    consigne: function (q, champ) {
      const g = MEP.g3.phrase, l = [g('Le triangle ' + MEP.g44.triangle(q) + ' est rectangle en ' + q.l[q.droit] + (q.cotes ? '. Complète.' : ', donc :'))];
      if (q.cotes && this.fonction === 'tan') l.push(g('Pour l’angle ^' + angleDe(q) + '^, le côté opposé est [ {c1} ] et le côté adjacent est [ {c2} ].', champ));
      else if (q.cotes) l.push(g('Le côté opposé à l’angle ^' + angleDe(q) + '^ est le côté [ {c1} ] et l’hypoténuse est le côté [ {c2} ].', champ));
      if (q.cotes) l.push(p('Donc :'));
      return l.concat(p(f(this.fonction + '(ang(' + angleDe(q) + ')) = {num}/{den}', champ)));
    },
    saisie: function (q) {
      const c = {};
      if (q.cotes) { c.c1 = { max: 2, etiquette: 'Côté opposé' }; c.c2 = { max: 2, etiquette: this.fonction === 'tan' ? 'Côté adjacent' : 'Hypoténuse' }; }
      c.num = { max: 2, etiquette: 'Numérateur' }; c.den = { max: 2, etiquette: 'Dénominateur' };
      return { type: 'champs', touches: q.l.slice().sort(), majuscules: true, champs: c };
    },
    figure: function (q, zone) { MEP.g44.dessiner(zone, q); },
    explication: function (q) {
      const s = this.solution(q), fn = this.fonction;
      return [MEP.g3.phrase('Pour l’angle ^' + angleDe(q) + '^, le côté opposé est [' + nomCote(q, 'oppose') + ']' + (fn === 'tan' ? ' et le côté adjacent est [' : ' ; l’hypoténuse est [') + s.den + '].'), p('Donc ', f(fn + '(ang(' + angleDe(q) + ')) = ' + s.num + '/' + s.den), '.')];
    },
    aide: function (zone) {
      const G = MEP.g44, fn = this.fonction;
      zone.append(G.texte(T.definition(fn)));
      G.schema(zone);
      zone.append(G.texte('Exemple : le triangle KLM est rectangle en L. Le côté opposé à l’angle ^LMK^ est [KL], qui n’a pas M pour extrémité ; ' + (fn === 'tan' ? 'le côté adjacent est [LM].' : 'l’hypoténuse est [KM].')), p('Donc ', f(fn + '(ang(LMK)) = KL/' + (fn === 'tan' ? 'LM' : 'KM')), '.'));
    }
  };
  T.remarquesRelation = { vide: 'Il faut saisir les réponses !', incomplet: 'Il faut saisir toutes les réponses !', ecriture: 'Ta réponse est mal écrite !', double: 'Tu as écrit deux fois le même point !', crochets: 'Écris seulement les deux lettres !' };
  T.messagesRelation = { inverse: 'Faux ! Ton quotient est à l’envers.', echange: 'Faux ! Tu as échangé les deux côtés.', cotes: 'Faux ! Vérifie les deux côtés nommés.', quotient: 'Faux ! Les deux côtés sont bien nommés, mais pas le quotient.', faux: 'Faux !' };

  /* ---------- Retrouver l'angle : exercice 3 des séries 2 et 3 ---------- */

  const CAS = [{ t: '134', s: '1' }, { t: '134', s: '4' }, { t: '123', s: '1' }, { t: '123', s: '3' }]; // t : triangle, angle droit au milieu ; s : sommet de l'angle
  const dire = function (q, n) { return n.split('').map(function (c) { return q.l[c - 1]; }).join(''); };
  const bout = function (q) { return q.c.t.replace(q.c.t[1], '').replace(q.c.s, ''); };
  const coteDe = function (q, role) { return dire(q, role === 'oppose' ? q.c.t[1] + bout(q) : role === 'adjacent' ? q.c.s + q.c.t[1] : q.c.s + bout(q)); };
  T.angle = {
    tirer: function (numero, alea) {
      if (numero < 4) return { cachee: numero === 3, c: { t: '123', s: '1' }, l: MEP.g3.lettres(alea, 3, 3), points: MEP.g41.triangleRectangle(alea, 1) };
      return { scene: numero === 4 ? 'voile' : 'fanion', c: CAS[alea.entier(0, 3)], l: MEP.g3.lettres(alea, 4, 4) };
    },
    noms: function (q) { const a = dire(q, q.c.t[1] + q.c.s + bout(q)); return [a, MEP.g3.retourne(a), dire(q, q.c.s)]; },
    solution: function (q) { return T.angle.noms(q)[0]; },
    autresJustes: function (q) { return T.angle.noms(q).slice(1); },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (!/^([A-Z])(?!\1)([A-Z])(?!\1|\2)[A-Z]$|^[A-Z]$/.test(r)) return 'ecriture';
      const s = r.length === 1 ? r : r[1];
      return T.angle.noms(q).indexOf(r) >= 0 ? 'juste' : s === dire(q, q.c.s) ? 'faux' : s === dire(q, q.c.t[1]) ? 'droit' : 'sommet';
    },
    exemples: function (q) {
      const s = dire(q, q.c.s), d = dire(q, q.c.t[1]), b = dire(q, bout(q)), l = [[s + d + b, 'droit'], [s + b + d, 'sommet'], [d, 'droit'], [b, 'sommet'], [s + d, 'ecriture'], [s + d + s, 'ecriture']];
      q.l.forEach(function (x) { if (x !== s && x !== d && x !== b) l.push([x + s + d, 'faux'], [x + s + b, 'faux']); });
      return l;
    },
    consigne: function (q, champ) {
      const fn = this.fonction, l = [p('Dans le triangle ' + dire(q, q.c.t.split('').sort().join('')) + ', rectangle en ' + dire(q, q.c.t[1]) + ', de quel angle ce quotient est-il ' + T.LE[fn] + ' ?'),
        MEP.html('p', { 'class': 'phrase' }, [f(coteDe(q, T.HAUT[fn]) + '/' + coteDe(q, T.BAS[fn])), ' est ' + T.LE[fn] + ' de l’angle ', champ('reponse'), '.'])];
      return q.cachee ? l.concat(MEP.html('p', { 'class': 'mode' }, 'La figure apparaîtra après ta réponse.')) : l;
    },
    figure: function (q, zone) {
      const dessiner = function () { if (q.scene) MEP.g44.dessinerScene(zone, q.scene, q.l); else MEP.g44.dessiner(zone, { l: q.l, points: q.points, droit: 1 }); };
      if (!q.cachee) { dessiner(); return; }
      zone.hidden = true;
      return { bloquer: function () { if (!zone.hidden) return; zone.hidden = false; dessiner(); } };
    },
    explication: function (q) {
      const s = dire(q, q.c.s), d = dire(q, q.c.t[1]), fin = ' : c’est ' + s + '. L’angle est donc ^' + T.angle.noms(q)[0] + '^.';
      return MEP.g3.phrase(this.fonction === 'tan' ? 'Le côté opposé à l’angle est [' + coteDe(q, 'oppose') + '], le côté adjacent est [' + coteDe(q, 'adjacent') + ']. Le sommet de l’angle est l’extrémité du côté adjacent qui n’est pas ' + d + ', sommet de l’angle droit' + fin
        : 'Le côté opposé à l’angle est [' + coteDe(q, 'oppose') + '], l’hypoténuse est [' + coteDe(q, 'hypotenuse') + ']. Le sommet de l’angle est l’extrémité de l’hypoténuse qui n’appartient pas au côté opposé' + fin);
    },
    aide: function (zone) {
      const G = MEP.g44, t = G.texte, tan = this.fonction === 'tan';
      zone.append(t(T.definition(this.fonction)));
      G.schema(zone);
      zone.append(p('Exemple : dans le triangle KLM rectangle en L, on cherche l’angle dont ' + T.LE[this.fonction] + ' est ', f(tan ? 'KL/LM' : 'KL/KM'), '.'),
        t(tan ? '[KL] est le côté opposé à l’angle et [LM] est son côté adjacent. Le sommet de l’angle appartient au côté adjacent, mais pas au côté opposé : c’est M.' : '[KL] est le côté opposé à l’angle et [KM] est l’hypoténuse. Le sommet de l’angle appartient à l’hypoténuse, mais pas au côté opposé : c’est M.'),
        t('On place cette lettre au milieu : l’angle s’appelle ^LMK^ ou ^KML^.'));
    }
  };
  T.remarquesAngle = { vide: 'Il faut saisir une réponse !', ecriture: 'Un angle se nomme avec trois lettres différentes !' };
  T.messagesAngle = { droit: 'Faux ! C’est l’angle droit.', sommet: 'Faux ! Ce n’est pas le bon sommet.', faux: 'Faux ! Le sommet est bon, mais ce n’est pas un angle de ce triangle.' };

  /* ---------- Utiliser la calculatrice : exercice 4 des séries 2 et 3 ---------- */

  const EXACTS = [30, 45, 60]; // angles écartés : l'un de leurs quotients est un nombre décimal
  T.calculette = {
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, fn = this.fonction, direct = numero < 3 || numero > 4 && alea.entier(0, 1) === 1;
      return K.nouveau(partie, function () {
        let v, rang, calcul;
        do {
          rang = direct ? alea.entier(1, 2) : alea.entier(0, 2);
          v = direct ? String(alea.entier(1, 81)) : fn === 'tan' ? String(alea.entier(2, 100)) : MEP.saisi(MEP.decimal(alea.entier(1, 999), 3));
          calcul = (direct ? '' : 'a') + fn + '(' + v + ')';
        } while (direct && EXACTS.indexOf(Number(v)) >= 0 || ['0,5', '0,453', '61', '7'].indexOf(v) >= 0 || !K.net(calcul, rang) || MEP.arrondiReel(calcul, rang).signe() === 0);
        return { cle: v, direct: direct, v: v, rang: rang, n: {}, att: { x: K.resultat(calcul, rang, direct ? 'Valeur' : 'Mesure de l’angle') } };
      });
    },
    // Résultat obtenu avec l'autre touche, sin au lieu de sin⁻¹ ou l'inverse ; '' s'il n'existe pas ou s'il est juste.
    confondu: function (q) {
      if (this.fonction === 'sin' ? q.direct : !q.direct && Number(q.v) >= 90) return ''; // sin⁻¹(35) n'existe pas ; tan(90°) non plus, et tan(95°) est négatif
      const x = MEP.saisi(MEP.arrondiReel((q.direct ? 'a' : '') + this.fonction + '(' + q.v + ')', q.rang));
      return x === MEP.cos4G4.solution(q).x ? '' : x;
    },
    verifier: function (q, r) { const c = MEP.cos4G4.verifier(q, r), x = this.confondu(q); return c !== 'juste' && x && r && r.x === x ? 'confusion' : c; },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    exemples: function (q) { const x = this.confondu(q); return (x ? [[{ x: x }, 'confusion']] : []).concat(MEP.cos4G4.exemples(q).filter(function (e) { return e[0].x !== x; })); },
    saisie: function (q) { const s = MEP.cos4G4.saisie; return Object.assign({}, s, { champs: s.champs(q) }); },
    consigne: function (q, champ) {
      const K = MEP.cos4G4, fn = this.fonction;
      if (q.direct) return [p('Avec la calculatrice, réglée en degrés, donne la valeur arrondie ' + (fn === 'tan' ? 'de cette tangente.' : 'de ce sinus.')), p(f(fn + '(' + q.v + ') ≈ {x}', champ), K.arrondi(q.rang))];
      return [p('Avec la calculatrice, réglée en degrés, donne la valeur arrondie de la mesure de l’angle aigu a.'), p('Si ', f(fn + '(a) = ' + q.v), ', alors ', f('a ≈ {x}"°"', champ), K.arrondi(q.rang))];
    },
    explication: function (q) {
      const K = MEP.cos4G4, fn = this.fonction, x = K.solution(q).x;
      if (q.direct) return [f(fn + '(' + q.v + ') ≈ ' + MEP.saisi(MEP.reel(fn + '(' + q.v + ')').tronque(7)) + '…'), ' ; valeur arrondie ' + K.RANGS[q.rang] + ' : ' + x + '.'];
      return [f('a' + fn + '(' + q.v + ') ≈ ' + MEP.saisi(MEP.reel('a' + fn + '(' + q.v + ')').tronque(5)) + '…'), ' ; mesure arrondie ' + K.RANGS[q.rang] + ' : ' + x + '°.'];
    },
    aide: function (zone) {
      const K = MEP.cos4G4, fn = this.fonction, tan = fn === 'tan', v = tan ? '7' : '0,453', a = function (c, r) { return MEP.saisi(MEP.arrondiReel(c, r)); };
      zone.append(p('Demande-toi d’abord ce que tu connais.'));
      K.liste(zone, [
        ['Tu connais l’angle et tu cherches ' + (tan ? 'sa tangente' : 'son sinus') + ' : touche ' + fn + '. Exemple : ', f(fn + '(61) ≈ ' + a(fn + '(61)', 3)), ' au millième. ' + (tan ? 'La tangente d’un angle aigu est un nombre positif, qui peut dépasser 1.' : 'Le sinus d’un angle aigu est un nombre entre 0 et 1.')],
        ['Tu connais ' + (tan ? 'la tangente' : 'le sinus') + ' et tu cherches l’angle : touche ' + fn + '⁻¹. Exemple : si ', f(fn + '(b) = ' + v), ', alors ', f('b ≈ ' + a('a' + fn + '(' + v + ')', 0) + '"°"'), ' à l’unité.']]);
    }
  };
  T.remarquesCalculette = { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' };
  T.messagesCalculette = function (fn) { return { faux: 'Faux !', tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !', confusion: 'Faux ! Tu confonds ' + fn + ' et ' + fn + '⁻¹ !' }; };

  /* ---------- Rédiger un calcul : 3G2s1ex5, exercices 5 et 6 des séries 2 et 3 ---------- */

  // q.t : les trois lettres ; la première est au bout de l'hypoténuse, la deuxième au sommet de l'angle, la troisième à l'angle droit.
  const nom = function (q, role) { return role === 'hypotenuse' ? q.t[0] + q.t[1] : role === 'adjacent' ? q.t[2] + q.t[1] : q.t[2] + q.t[0]; };
  // q.haut et q.bas : longueurs connues ; calcul et rang du résultat.
  T.calculDe = function (fn, q) { return q.cherche === 'angle' ? 'a' + fn + '(' + q.haut + '/' + q.bas + ')' : q.cherche === T.HAUT[fn] ? q.bas + '×' + fn + '(' + q.m + ')' : q.haut + '/' + fn + '(' + q.m + ')'; };
  T.calcul = {
    // this.cas(numero, alea) : 'angle', 'adjacent', 'oppose' ou 'hypotenuse'
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, fn = this.fonction, cherche = this.cas(numero, alea), t = MEP.g3.lettres(alea, 3, 3).join('');
      return K.nouveau(partie, function () {
        let v, m;
        do {
          if (cherche === 'angle') {
            v = { haut: alea.entier(2, 22), bas: alea.entier(3, 42) };
            m = MEP.reel(fn !== 'tan' && v.bas <= v.haut ? '0' : 'a' + fn + '(' + v.haut + '/' + v.bas + ')').tronque(0); m = Number(m.texte());
          } else { v = { m: alea.entier(20, 70) }; m = v.m; if (cherche === T.HAUT[fn]) v.bas = alea.entier(2, 22); else v.haut = alea.entier(2, 82); }
          v.cherche = cherche;
        } while (m < 20 || m > 70 || m === 29 || EXACTS.indexOf(m) >= 0 || cherche === 'angle' && (K.pgcd(v.haut, v.bas) !== 1 || [7, 11, 13].indexOf(v.haut) >= 0 && [13, 15].indexOf(v.bas) >= 0) || !K.net(T.calculDe(fn, v), cherche === 'angle' ? 0 : 1));
        v.cle = cherche + ':' + (cherche === 'angle' ? v.haut : v.haut || v.bas);
        return K.pose(Object.assign({ rang: numero, t: t, ordre: alea.melange([0, 1, 2, 3]) }, v), alea);
      });
    },
    modele: function (q) {
      const fn = this.fonction, v = {};
      if (q.haut) v[nom(q, T.HAUT[fn])] = String(q.haut);
      if (q.bas) v[nom(q, T.BAS[fn])] = String(q.bas);
      return MEP.modeleTrigo({ triangle: q.t, droit: q.t[2], angle: q.t[1], fonction: fn, cherche: q.cherche, mesure: q.m ? String(q.m) : undefined, valeurs: v, ordre: q.ordre }, { lignes: ['lettres', 'nombres', 'calcul', 'resultat'] });
    },
    verifier: function (q, r) { const a = this.modele(q).analyser(r); return a.code === 'faux' && a.nombre === 1 && (a.detail.r === 'tronque' || a.detail.r === 'rang') ? a.detail.r : a.code; },
    fautes: function (q, r) { return this.modele(q).analyser(r).fautes; },
    solution: function (q) { return this.modele(q).solution; },
    autresJustes: function (q) {
      const s = this.solution(q), l = [];
      ['n', 'd'].forEach(function (k) { const o = {}; o[k] = s[k][1] + s[k][0]; l.push(Object.assign({}, s, o)); });
      return l.concat([Object.assign({}, s, { g: s.g[2] + s.g[1] + s.g[0] })]);
    },
    exemples: function (q) {
      const s = this.solution(q), rang = q.cherche === 'angle' ? 0 : 1, v = MEP.reel(T.calculDe(this.fonction, q)), avec = function (o) { return Object.assign({}, s, o); }, l = [[avec({ n: s.d }), 'faux'], [avec({ n: s.d, d: s.n }), 'faux'], [avec({ r: s.r + ',' }), 'ecriture'], [avec({ r: '' }), 'incomplet']];
      ['c0', 'c1', 'c2', 'c3'].forEach(function (k) { if (k !== s.k) l.push([avec({ k: k }), 'faux']); });
      if (!v.tronque(rang).egale(v.arrondi(rang))) l.push([avec({ r: MEP.saisi(v.tronque(rang)) }), 'tronque']);
      if (!v.arrondi(rang + 1).egale(v.arrondi(rang)) && !v.arrondi(rang + 1).egale(v.tronque(rang + 1))) l.push([avec({ r: MEP.saisi(v.arrondi(rang + 1)) }), 'rang']);
      return l;
    },
    consigne: function (q, champ) {
      const fn = this.fonction, t = q.t, c = q.cherche, long = function (role, v) { return nom(q, role) + ' = ' + v + ' cm'; };
      const but = c === 'angle' ? ['Trouve la mesure de l’angle ', MEP.chapeau(t), ', au degré près.'] : c === 'hypotenuse' ? ['Trouve la longueur de l’hypoténuse [' + nom(q, c) + '], au millimètre près.']
        : this.neutre && this.neutre(q) ? ['Trouve la longueur du côté [' + nom(q, c) + '], au millimètre près.'] : ['Trouve la longueur du côté [' + nom(q, c) + '], ' + (c === 'oppose' ? 'opposé' : 'adjacent') + ' à l’angle ', MEP.chapeau(t), ', au millimètre près.'];
      const donnees = c === 'angle' ? [long(T.BAS[fn], q.bas) + ' et ' + long(T.HAUT[fn], q.haut) + '.'] : [f('ang(' + t + ') = ' + q.m + '"°"'), ' et ' + (q.haut ? long(T.HAUT[fn], q.haut) : long(T.BAS[fn], q.bas)) + '.'];
      return [p.apply(null, but), p.apply(null, ['Le triangle ' + t + ' est rectangle en ' + t[2] + '. On donne '].concat(donnees)), this.cachee && this.cachee(q) ? p('Fais un dessin pour t’aider.') : null, this.modele(q).dessin(champ)].filter(Boolean);
    },
    saisie: function (q) { return this.modele(q).saisie; },
    explication: function (q) {
      const fn = this.fonction, c = q.cherche, ang = 'ang(' + q.t + ')', H = nom(q, T.HAUT[fn]), B = nom(q, T.BAS[fn]), r = this.solution(q).r;
      const l = [['Dans le triangle ' + q.t + ' rectangle en ' + q.t[2] + ' : ', f(fn + '(' + ang + ') = ' + H + '/' + B + (c === 'angle' ? ' = ' + q.haut + '/' + q.bas : '')), '.']];
      if (c === 'angle') l.push(['Donc ', f(ang + ' = a' + fn + '(' + q.haut + '/' + q.bas + ') ≈ ' + r + '"°"'), '.']);
      else if (c === T.HAUT[fn]) l.push(['Donc ', f(H + ' = ' + B + '×' + fn + '(' + q.m + ') = ' + q.bas + '×' + fn + '(' + q.m + ') ≈ ' + r), '.']);
      else l.push(['Donc ', f(B + ' = ' + H + '/' + fn + '(' + q.m + ') = ' + q.haut + '/' + fn + '(' + q.m + ') ≈ ' + r), '.']);
      return MEP.cos4G4.lignes(l);
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, fn = this.fonction, x = q.haut / q.bas, m = q.m || (fn === 'cos' ? Math.acos(x) : fn === 'sin' ? Math.asin(x) : Math.atan(x)) / RAD, cache = !!(this.cachee && this.cachee(q)), roles = { adjacent: ['BC', 'A'], oppose: ['AC', 'B'], hypotenuse: ['AB', 'C'] };
      const dit = function (role, v) { return v || q.cherche === role ? [[roles[role][0], v ? K.cm(v) : '?', roles[role][1]]] : []; };
      K.figure(zone, { n: { A: q.t[0], B: q.t[1], C: q.t[2] } }, { titre: 'Triangle ' + q.t + ' rectangle en ' + q.t[2], points: K.rectangle(m, 10), polygones: ['ABC'], droits: ['ACB'], tour: q.tour, cote: q.cote,
        angles: [['ABC', q.m ? q.m + '°' : '?']], mesures: dit(T.HAUT[fn], q.haut).concat(dit(T.BAS[fn], q.bas)) });
      zone.hidden = cache;
      return { corriger: function () { zone.hidden = false; }, bloquer: function () {} };
    },
    regles: function (zone) { zone.append(p('Complète la première ligne avec les lettres de la figure, puis la deuxième avec les données. Choisis ensuite le calcul à faire à la calculatrice et écris le résultat.')); },
    // Un exemple par grandeur cherchée : triangle DFG rectangle en D, angle de sommet F.
    aide: function (zone, c) {
      const K = MEP.cos4G4, fn = this.fonction, cherche = c && c.question && c.question.cherche || this.cas(1, { un: function (l) { return l[0]; } }), N = { adjacent: 'FD', oppose: 'DG', hypotenuse: 'FG' }, V = { adjacent: 13, oppose: 7, hypotenuse: 15 };
      const H = T.HAUT[fn], B = T.BAS[fn], a = fn === 'cos' ? 11 : V[H], b = fn === 'cos' ? 13 : V[B], arr = function (x, r) { return MEP.saisi(MEP.arrondiReel(x, r)); }, long = {}, dit = {};
      if (cherche === 'angle') { long[H] = a; long[B] = b; } else { const k = cherche === H ? B : H; long[k] = V[k]; long[cherche] = '?'; }
      Object.keys(long).forEach(function (k) { dit[N[k]] = typeof long[k] === 'number' ? long[k] + ' cm' : '?'; });
      zone.append(MEP.g3.phrase(T.definition(fn)));
      K.exemple(zone, dit, { DFG: cherche === 'angle' ? '?' : '29°' });
      const l = [['Pour l’angle de sommet F : ', f(fn + '(ang(GFD)) = ' + N[H] + '/' + N[B]), '.']];
      if (cherche === 'angle') l.push(['On remplace : ', f(fn + '(ang(GFD)) = ' + a + '/' + b), '.'], ['On connaît ' + T.LE[fn] + ' : la touche ' + fn + '⁻¹ donne l’angle. ', f('ang(GFD) = a' + fn + '(' + a + '/' + b + ') ≈ ' + arr('a' + fn + '(' + a + '/' + b + ')', 0) + '"°"'), ' au degré près.']);
      else if (cherche === H) l.push(['On remplace : ', f(fn + '(29) = ' + N[H] + '/' + V[B]), '.'], ['On multiplie par ' + V[B] + ' : ', f(N[H] + ' = ' + V[B] + '×' + fn + '(29) ≈ ' + arr(V[B] + '×' + fn + '(29)', 1)), ' au millimètre près.']);
      else l.push(['On remplace : ', f(fn + '(29) = ' + V[H] + '/' + N[B]), '.'], ['L’inconnue est au dénominateur : ', f(N[B] + ' = ' + V[H] + '/' + fn + '(29) ≈ ' + arr(V[H] + '/' + fn + '(29)', 1)), ' au millimètre près.']);
      zone.append(p('Exemple : le triangle DFG est rectangle en D.'));
      K.liste(zone, l);
    }
  };
  T.remarquesCalcul = { vide: 'Il faut tout compléter !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Une réponse est mal écrite !' };
  T.messagesCalcul = function (exo) { return { faux: function (q, r) { return MEP.direFautes(exo.modele(q).analyser(r).nombre); }, tronque: 'Une erreur ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Une erreur ! Regarde bien l’arrondi demandé !' }; };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
