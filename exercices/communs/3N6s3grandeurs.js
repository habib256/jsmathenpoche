/*
 * 3N6s3grandeurs.js — réponses en écriture scientifique ou décimale, durées, schémas (3N6, série 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres-reels », « deroulement » et « exercices/communs/6N5problemes ».
// Les schémas demandent seulement « figures » : MEP.schemas3N6.
// L'exercice donne sa liste de problèmes (exo.liste) : { tirer(alea, partie), texte(q), reponses(q), dire(q), exemples(q) }
//   texte et dire : liste de paragraphes, textes où {nom} devient un champ et $…$ une formule, ou nœuds
//   reponses : { nom: { genre, v, etiquette, … } }
//     'sci'    v = [mantisse, exposant], écriture scientifique exigée          -> '3,6×10^(7)'
//     'libre'  v = [mantisse, exposant], écriture scientifique ou décimale, au choix
//     'nombre' v = texte ou nombre exact                                       -> '12 000'
//     'duree'  v = nombre entier de secondes, formes = [['s'], ['min', 's']]   -> '8 min 20 s'
//     'choix'  v = code, choix(q) = [[code, écriture], …]
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const h = function (b, a, c) { return MEP.html(b, a, c); };
  // Écriture scientifique, comme une forme du paquet deroulement.
  const forme = function () {
    return { id: 'scientifique', titre: 'Écriture scientifique',
      champs: { m: { touches: MEP.TOUCHES.decimal, max: 10, etiquette: 'Nombre décimal', classe: 'nombre' }, e: { touches: MEP.TOUCHES.entier.concat('−'), max: 3, etiquette: 'Exposant de 10', classe: 'nombre' } },
      dessin: function (c) { return [c('m'), ' × 10', h('sup', { 'class': 'place-exposant' }, c('e'))]; },
      texte: function (v) { return v.m + '×10^(' + v.e + ')'; },
      lire: function (t) { const m = /^(.*)×10\^\((.*)\)$/.exec(t); return m && [m[1], m[2]]; } };
  };
  const decimale = function () { return { id: 'decimal', titre: 'Écriture décimale', champs: { n: { touches: MEP.TOUCHES.decimalEspaces, max: 17, etiquette: 'Nombre décimal', classe: 'nombre' } } }; };
  const seul = function (rep) { const n = Object.keys(rep); return n.length === 1 && n[0] === 'reponse'; };
  const GENE = ['vide', 'incomplet', 'ecriture', 'zeros'];

  const G = MEP.astronomie3N6 = {
    REMARQUES: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    MESSAGES: { faux: 'Faux !', mantisse: 'Ton nombre est bon, mais ce n’est pas une écriture scientifique !', soixante: 'Ta réponse est mal écrite : 60 s font 1 min et 60 min font 1 h !' },
    // Même schéma qu'en 4e : textes avec {nom} et $…$.
    contenu: function (t, champ) {
      return MEP.problemes6N5.coller(t).split(/(\{\w+\}|\$[^$]+\$)/).filter(Boolean).map(function (x) {
        return x[0] === '{' ? champ(x.slice(1, -1)) : x[0] === '$' ? h('span', { style: 'white-space:nowrap' }, [MEP.formule(x.slice(1, -1))]) : x;
      });
    },
    p: function (t, champ) { return typeof t === 'string' ? h('p', {}, G.contenu(t, champ)) : t; },
    ul: function (l) { return h('ul', {}, l.map(function (t) { return h('li', {}, G.contenu(t)); })); },
    sci: function (v) { return v[0] + '×10^(' + (v[1] < 0 ? '−' : '') + Math.abs(v[1]) + ')'; },
    decimal: function (v) { return MEP.foisDix(v[0], v[1]); },
    T: function (n) { return MEP.nb(n).texte(); },

    de: function (exo, q) { return exo.liste[q.rang]; },
    tirer: function (exo, numero, alea, partie) { return Object.assign({ rang: numero - 1 }, exo.liste[numero - 1].tirer(alea, partie)); },
    consigne: function (exo, q, champ) { return G.de(exo, q).texte(q).map(function (t) { return G.p(t, champ); }); },
    explication: function (exo, q) { return G.de(exo, q).dire(q).map(function (t) { return G.p(t); }); },
    un: function (x, r) { // code d'une réponse
      if (!r) return 'vide';
      if (x.genre === 'choix') return r === x.v ? 'juste' : 'faux';
      if (MEP.incomplet(r)) return 'incomplet';
      if (x.genre === 'duree') { const d = MEP.comparerDuree(r, x.v); return /^(juste|soixante|ecriture|incomplet)$/.test(d) ? d : 'faux'; }
      if (x.genre === 'nombre' || !/×/.test(r)) {
        const v = x.genre === 'nombre' ? MEP.nb(x.v) : G.decimal(x.v), lu = MEP.lireNombre(r);
        if (lu.code === 'colle') return /^0\d|,\d*0$/.test(r.trim()) ? 'zeros' : lu.valeur.egale(v) ? 'juste' : 'faux'; // 126000000 est accepté, comme dans l'original
        return MEP.fractions.verifierNombre(r, v);
      }
      const c = MEP.comparerReels(r, G.sci(x.v), { forme: 'scientifique' });
      return /^(juste|mantisse|ecriture|zeros|incomplet|vide)$/.test(c) ? c : 'faux';
    },
    lire: function (rep, r) { return seul(rep) && typeof r === 'string' ? { reponse: r } : r; },
    codes: function (exo, q, r) { const rep = G.de(exo, q).reponses(q), lu = G.lire(rep, r); return Object.keys(rep).map(function (n) { return [n, G.un(rep[n], lu[n])]; }); },
    verifier: function (exo, q, r) {
      const c = G.codes(exo, q, r).map(function (x) { return x[1]; });
      if (c.every(function (x) { return x === 'vide'; })) return 'vide';
      const gene = GENE.filter(function (x) { return c.indexOf(x) >= 0; })[0];
      if (gene) return gene === 'vide' ? 'incomplet' : gene;
      const faux = c.filter(function (x) { return x !== 'juste'; });
      if (!faux.length) return 'juste';
      const rep = G.de(exo, q).reponses(q), pieges = G.de(exo, q).pieges, p = pieges && seul(rep) ? pieges(q).filter(function (x) { return x[0] === G.lire(rep, r).reponse; })[0] : null;
      return p ? p[1] : faux.every(function (x) { return x === faux[0]; }) ? faux[0] : 'faux';
    },
    fautes: function (exo, q, r) { return G.codes(exo, q, r).filter(function (x) { return x[1] !== 'juste'; }).map(function (x) { return x[0]; }); },
    ecrire: function (x) { return x.genre === 'choix' ? x.v : x.genre === 'duree' ? MEP.ecrireDuree(x.v, x.formes[x.formes.length - 1]) : x.genre === 'nombre' ? MEP.saisi(MEP.nb(x.v)) : G.sci([x.v[0].replace(/ /g, ''), x.v[1]]); }, // la case de la mantisse n’a pas de touche « espace »
    solution: function (exo, q) {
      const rep = G.de(exo, q).reponses(q), s = Object.keys(rep).reduce(function (o, n) { o[n] = G.ecrire(rep[n]); return o; }, {});
      return seul(rep) ? s.reponse : s;
    },
    saisie: function (exo, q) {
      const rep = G.de(exo, q).reponses(q), champs = {}, l = [];
      Object.keys(rep).forEach(function (n) {
        const x = rep[n], commun = { nom: n, etiquette: x.etiquette || 'Ta réponse', egal: function (a) { return G.un(x, a) === 'juste'; } };
        if (x.genre === 'nombre') champs[n] = { max: 9, etiquette: commun.etiquette };
        else if (x.genre === 'choix') l.push({ type: 'choix', choix: x.choix(q).map(function (c) { return [c[0], MEP.formule(c[1])]; }) });
        else if (x.genre === 'duree') l.push(Object.assign(commun, { type: 'deroulement:duree', formes: x.formes }));
        else l.push(Object.assign(commun, { type: 'deroulement:forme', formes: x.genre === 'sci' ? [forme()] : [forme(), decimale()], unite: x.unite }));
      });
      return l.concat(Object.keys(champs).length ? { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs } : []);
    },
    // [[réponse, code]] pour une seule réponse ; la première est fausse
    casDe: function (x) {
      if (x.genre === 'choix') return [];
      if (x.genre === 'nombre') return MEP.fractions.exemplesNombre(MEP.nb(x.v));
      if (x.genre === 'duree') {
        const f = x.formes[x.formes.length - 1], d = MEP.ecrireDuree(x.v, f);
        return [[MEP.ecrireDuree(x.v + 1, f), 'faux'], [d.replace(/\d+(?= s$)/, '…'), 'incomplet']].concat(f.length > 1 && x.v % 60 < 40 ? [[MEP.ecrireDuree(x.v - 60, f).replace(/\d+(?= s$)/, String(x.v % 60 + 60)), 'soixante']] : []);
      }
      const v = x.v, un = MEP.saisi(MEP.foisDix(v[0], 1)), l = [[G.sci([v[0], v[1] + 1]), 'faux'], [G.sci([un, v[1] - 1]), 'mantisse'], ['…×10^(' + v[1] + ')', 'incomplet'], ['0' + G.sci(v), 'zeros'], [G.sci(['2,', v[1]]), 'ecriture']];
      return x.genre === 'sci' ? l : l.concat([[MEP.saisi(G.decimal([v[0], v[1] - 1])), 'faux'], [MEP.saisi(G.decimal(v)).replace(/ /g, ''), 'juste'], ['0' + MEP.saisi(G.decimal(v)).replace(/ /g, ''), 'zeros'], [MEP.saisi(G.decimal(v)) + ' 0', 'ecriture']]);
    },
    exemples: function (exo, q) {
      const pb = G.de(exo, q), rep = pb.reponses(q), s = G.solution(exo, q), noms = Object.keys(rep), l = pb.pieges ? pb.pieges(q) : [];
      if (seul(rep)) return l.concat(G.casDe(rep.reponse).filter(function (x) { return l.every(function (y) { return y[0] !== x[0]; }); }));
      return noms.reduce(function (t, n) { return t.concat(G.casDe(rep[n]).concat([['', 'incomplet']]).map(function (c) { const o = {}; o[n] = c[0]; return [Object.assign({}, s, o), c[1]]; })); }, l);
    },
    autresJustes: function (exo, q) {
      const rep = G.de(exo, q).reponses(q), s = G.solution(exo, q), l = [];
      Object.keys(rep).forEach(function (n) {
        const x = rep[n], t = x.genre === 'libre' ? [MEP.saisi(G.decimal(x.v))] : x.genre === 'duree' ? x.formes.slice(0, -1).map(function (f) { return MEP.ecrireDuree(x.v, f); }) : [];
        t.forEach(function (v) { const o = {}; o[n] = v; l.push(seul(rep) ? v : Object.assign({}, s, o)); });
      });
      return l;
    },
    LUMIERE: 'La vitesse de la lumière est environ 300 000 km/s, soit $3×10^(5)$ km/s.',
    // Distances au Soleil de l'original, en millions de kilomètres.
    PLANETES: [['Mercure', 57], ['Vénus', 108], ['la Terre', 150], ['Mars', 228], ['Jupiter', 777], ['Saturne', 1425], ['Uranus', 2886], ['Neptune', 4512], ['Pluton', 5901]],
    tableau: function () {
      const P = G.PLANETES, nom = function (x) { return x[0].replace('la ', ''); }, c = function (i) { return P[i] ? [nom(P[i]), G.T(P[i][1])] : ['', '']; };
      return MEP.tableauDonnees([['Astre', 'Distance', 'Astre', 'Distance']].concat([0, 1, 2, 3, 4].map(function (i) { return c(i).concat(c(i + 5)); })), { titre: 'Distances moyennes au Soleil, en millions de km', entetes: 'ligne' });
    },
    aideVitesse: function (zone) {
      zone.append(G.p('La vitesse v, la distance d et la durée t sont liées : $v = d/t$, $d = v×t$ et $t = d/v$.'), G.p('Les unités doivent aller ensemble : avec des km/s, la distance est en kilomètres et la durée en secondes.'),
        G.p('1 min = 60 s ; 1 h = 3 600 s ; 1 jour = 24 h.'));
    },
    aideScientifique: function (zone) {
      zone.append(G.p('Écriture scientifique : $a×10^(n)$, où a s’écrit avec un seul chiffre, différent de 0, avant la virgule, et où n est un entier relatif.'),
        G.p('Exemple : $2×10^(3)×70×10^(4) = 140×10^(7) = 1,4×10^(2)×10^(7) = 1,4×10^(9)$.'));
    }
  };

  /* ---------- Schémas des aides : villes, trains, tunnel ---------- */

  const dessin = function (titre, hauteur) {
    const s = MEP.svg('svg', { viewBox: '0 0 640 ' + hauteur, role: 'img', 'aria-label': titre, style: 'display:block;width:100%;max-width:640px;height:auto;margin:8px auto' });
    return s;
  };
  const texte = function (s, x, y, t, ancre) { MEP.svg('text', { x: x, y: y, 'text-anchor': ancre || 'middle', 'font-size': 20, fill: '#1c2733' }, s, t); };
  const ligne = function (s, a, b, y, o) { MEP.svg('line', Object.assign({ x1: a, y1: y, x2: b, y2: y, stroke: '#1c2733', 'stroke-width': 2 }, o), s); };
  const fleche = function (s, a, b, y) { const k = b > a ? -1 : 1; ligne(s, a, b, y); MEP.svg('path', { d: 'M' + b + ' ' + y + 'l' + 12 * k + ' -7v14z', fill: '#1c2733' }, s); };
  const cote = function (s, a, b, y, t) { ligne(s, a, b, y); [a, b].forEach(function (x) { MEP.svg('line', { x1: x, y1: y - 8, x2: x, y2: y + 8, stroke: '#1c2733', 'stroke-width': 2 }, s); }); texte(s, (a + b) / 2, y + 24, t); };
  const boite = function (s, x, y, l, h2, t, fond) { MEP.svg('rect', { x: x, y: y, width: l, height: h2, rx: 6, fill: fond || '#dce9f7', stroke: '#1c2733', 'stroke-width': 2 }, s); if (t) texte(s, x + l / 2, y + h2 / 2 + 7, t); };

  MEP.schemas3N6 = {
    villes: function () {
      const s = dessin('Une voiture part de la ville A et une autre de la ville B ; elles roulent l’une vers l’autre et se croisent.', 120);
      ligne(s, 50, 590, 60); texte(s, 30, 67, 'A'); texte(s, 610, 67, 'B');
      fleche(s, 60, 190, 34); texte(s, 125, 22, 'vitesse v₁'); fleche(s, 580, 480, 34); texte(s, 530, 22, 'vitesse v₂');
      MEP.svg('path', { d: 'M350 50l16 20m0-20l-16 20', stroke: '#1c2733', 'stroke-width': 3 }, s); texte(s, 358, 38, 'croisement'); cote(s, 50, 590, 88, 'distance k');
      return s;
    },
    trains: function () {
      const s = dessin('Deux trains de longueurs L₁ et L₂ roulent l’un vers l’autre. Leurs avants se touchent. A est l’arrière du premier, B l’arrière du second.', 160);
      boite(s, 60, 40, 240, 34, 'train 1 →'); boite(s, 304, 78, 270, 34, '← train 2', '#fbe8c8');
      texte(s, 40, 64, 'A'); texte(s, 596, 102, 'B'); cote(s, 60, 300, 20, ''); texte(s, 330, 26, 'L₁', 'start'); cote(s, 304, 574, 124, 'L₂');
      return s;
    },
    tunnel: function () {
      const s = dessin('Le train sort du tunnel. L’avant a parcouru la longueur du tunnel, puis celle du train.', 130);
      boite(s, 60, 14, 330, 50, 'tunnel', '#e3e6ea'); boite(s, 392, 30, 180, 34, 'train →');
      cote(s, 60, 572, 84, 'distance parcourue par l’avant du train');
      return s;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
