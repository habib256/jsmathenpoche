/*
 * 3N2s4etapes.js — développer, factoriser, puis calculer ou résoudre (3N2, série 6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// H.expression décrit une expression : { nom, depart, dev, fac, … }. Quatre questions possibles, de même présentation :
//   H.developper(x), H.factoriser(x), H.calculer(x, valeur, …), H.resoudre(x, solutions, …).
// Lignes de calcul : MEP.factoriser3N2 ; solutions : MEP.equations3N2.
(function (racine) {
  'use strict';
  const MEP = racine.MEP, MOINS = '−';
  const F = function () { return MEP.factoriser3N2; }, E = function () { return MEP.equations3N2; }, I = function () { return MEP.identites3N2; }, M = function () { return MEP.lignesLitterales; };
  const CALCUL = {
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ton nombre n’est pas terminé !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Tu ne peux pas diviser par 0 !', entier: 'La réponse peut s’écrire sous la forme d’un nombre entier !', non_simplifie: 'Simplifie ta réponse !', moins_un: 'Simplifie ta fraction par −1 !', denominateur: 'Modifie ta fraction afin d’obtenir un dénominateur positif !' },
    messages: { faux: 'Ta réponse est fausse !', signe: 'Attention au signe !', valeur_exacte: 'Tu as donné une valeur approchée !' }
  };
  const LIGNES = { remarques: ['un', 'zero', 'reduire', 'reduire_dev'], messages: ['faux', 'autre', 'partiel', 'moins', 'double', 'identite', 'carres', 'dev', 'autre_dev', 'dev_encore'] };
  const H = MEP.etapes3N2 = {
    nature: function (q) { return q.s ? 'resoudre' : q.valeur !== undefined ? 'calculer' : 'lignes'; },
    // Textes de tous les genres de questions : genres, parmi 'lignes', 'calculer' et 'resoudre' ; sauf : codes qui ne servent pas
    textes: function (quoi, genres, sauf) {
      const l = { lignes: F()[quoi](LIGNES[quoi]), calculer: CALCUL[quoi], resoudre: quoi === 'remarques' ? E().REMARQUES : E().MESSAGES }, o = {};
      genres.forEach(function (g) { Object.keys(l[g]).forEach(function (c) { o[c] = function (q, r) { const m = l[H.nature(q)][c]; return typeof m === 'function' ? m(q, r) : m; }; }); });
      (sauf || []).forEach(function (c) { delete o[c]; });
      return o;
    },

    /* ---------- Expressions ---------- */
    // genre 'somme' : U² + s × U × V, écrite U × V + U² si envers ; genre 'carres' : U² − c², écrite c² − U² si envers.
    // U et V : [a, b] pour ax + b
    expression: function (nom, genre, o) {
      const f = F(), m = M(), p = f.p, s = f.s, U = o.U, u = p(U[0], U[1]), terme = function (T) { return [[T[0], 'x'], [T[1], '']]; }, dev = function (A, B) { return m.S(m.dev(terme(A), terme(B))); }, r = { nom: nom, genre: genre, U: U, V: o.V, c: o.c };
      const carre = m.S([[U[0] * U[0], 'x²'], [2 * U[0] * U[1], 'x'], [U[1] * U[1], '']]), sansDouble = m.S([[U[0] * U[0], 'x²'], [U[1] * U[1], '']]), oppose = function (t) { return MEP.developper(MOINS + '(' + t + ')'); }, suite = function (t) { return t[0] === MOINS ? t : '+' + t; };
      if (genre === 'somme') {
        const V = o.V, v = p(V[0], V[1]), produit = dev(U, V), signe = o.s < 0 ? MOINS : '+', k = [U[0] + o.s * V[0], U[1] + o.s * V[1]], brut = u + '[' + u + signe + v + ']', change = o.s < 0 ? m.S([[-V[0], 'x'], [-V[1], '']]) : s(V[0], V[1]);
        r.depart = o.envers ? u + v + '+' + u + '²' : u + '²' + signe + u + v;
        r.dev = MEP.developper(r.depart);
        r.fac = k[1] ? u + p(k[0], k[1]) : m.mono([k[0], 'x']) + u; r.autreFac = k[1] ? p(k[0], k[1]) + u : u + '×' + m.par([k[0], 'x']);
        r.lignesDev = [o.envers ? '(' + produit + ')+(' + carre + ')' : '(' + carre + ')' + signe + '(' + produit + ')', r.dev];
        r.lignesFac = [o.envers ? u + '[' + v + '+' + u + ']' : brut, u + '[' + (o.envers ? s(V[0], V[1]) + suite(s(U[0], U[1])) : s(U[0], U[1]) + suite(change)) + ']', r.fac];
        r.pieges = { dev: [['double', o.envers ? produit + '+' + sansDouble : sansDouble + signe + '(' + produit + ')']], fac: [] };
        if (o.s < 0) { r.pieges.dev.push(['moins', carre + MOINS + produit]); r.pieges.fac.push(['moins', u + '(' + s(U[0], U[1]) + MOINS + s(V[0], V[1]) + ')']); }
        r.direFac = '$' + u + '$ est un facteur commun :';
        r.double = 'Tu as oublié le double produit dans le ' + (o.envers ? 'deuxième' : 'premier') + ' développement (développement du carré) !';
      } else {
        const c = o.c, cc = c * c, k = [U[1] - c, U[1] + c];
        r.depart = o.envers ? cc + MOINS + u + '²' : u + '²' + MOINS + cc;
        r.dev = MEP.developper(r.depart);
        const n1 = o.envers ? m.S([[-k[0], ''], [-U[0], 'x']]) : s(U[0], k[0]), n2 = o.envers ? m.S([[k[1], ''], [U[0], 'x']]) : s(U[0], k[1]);
        r.fac = '(' + n1 + ')(' + n2 + ')'; r.autreFac = '(' + n2 + ')(' + n1 + ')';
        r.lignesDev = [o.envers ? cc + MOINS + '(' + carre + ')' : carre + MOINS + cc, r.dev];
        r.lignesFac = o.envers ? [c + '²' + MOINS + u + '²', '[' + c + MOINS + u + '][' + c + '+' + u + ']', r.fac] : [u + '²' + MOINS + c + '²', '[' + u + MOINS + c + '][' + u + '+' + c + ']', r.fac];
        r.pieges = { dev: [['double', o.envers ? cc + MOINS + '(' + sansDouble + ')' : sansDouble + MOINS + cc]].concat(o.envers ? [['moins', cc + MOINS + carre]] : []), fac: [['identite', '(' + n1 + ')²']].concat(o.envers ? [['moins', '(' + c + MOINS + s(U[0], U[1]) + ')(' + n2 + ')']] : []) };
        r.direFac = 'On utilise $a²−b²=(a−b)(a+b)$ avec $a=' + (o.envers ? c : s(U[0], U[1])) + '$ et $b=' + (o.envers ? s(U[0], U[1]) : c) + '$ :';
        r.double = 'Tu as oublié le double produit (développement du carré) !';
      }
      return r;
    },

    /* ---------- Questions ---------- */
    developper: function (x, note) {
      return F().question(x.nom, x.depart, [{ n: 'r', genre: 'dev', sol: x.dev, attendue: x.dev, dire: 'Écris l’expression développée et réduite.', nom: 'Expression développée et réduite', faux: 'dev', autre: 'autre_dev', pieges: x.pieges.dev }], {
        phrase: 'Développe et réduis l’expression $' + x.nom + '$.' + F().BROUILLON, note: note || '', corriger: x.lignesDev, dire: 'On développe, puis on réduit :', textes: { double: x.double, autre_dev: 'Tu as factorisé l’expression ' + x.nom + ' ! Il faut la développer.' },
        essais: [[{ r: x.fac }, 'autre_dev'], [{ r: x.depart }, 'dev_encore']]
      });
    },
    // options.note : ce que l'élève sait déjà ; options.etapes : lignes de la correction ; options.reduire : texte quand il reste un facteur à réduire
    factoriser: function (x, options) {
      const o = options || {}, l = o.etapes || x.lignesFac, avant = l[l.length - 2], q = F().direct(x.nom, x.depart, x.fac, l, {
        phrase: 'Factorise l’expression $' + x.nom + '$.' + F().BROUILLON, note: o.note || 'Tu sais déjà que $' + x.nom + '=' + x.dev + '$.', dire: x.direFac, ligne: { pieges: x.pieges.fac }, justes: [{ r: x.autreFac }], essais: [[{ r: avant }, 'reduire'], [{ r: x.dev }, 'autre']],
        textes: Object.assign({ autre: 'L’expression ' + x.nom + ' n’est pas factorisée : écris un produit de facteurs !', identite: 'Attention ! a²−b² = (a−b)(a+b)' }, o.reduire ? { reduire: o.reduire } : {})
      });
      return q;
    },
    // Écriture d'un calcul quand on remplace x par la valeur v
    remplacer: function (e, v) {
      const seul = v[0] !== MOINS && v.indexOf('/') < 0, n = seul ? v : '(' + v + ')';
      return e.replace(/(\d)?x(²)?/g, function (t, c, carre) { return (c ? c + '×' : '') + (carre ? (seul && v.indexOf('√') < 0 ? n : '(' + v + ')') + '²' : n); }).replace(/\(\((−?\d+)\)(?=[+−])/g, '($1').replace(/^\((−\d+)\)(?=[+−])/, '$1');
    },
    // forme : 'depart', 'dev' ou 'fac', la plus commode ; milieu : lignes entre le remplacement et le résultat
    calculer: function (x, v, forme, milieu, racines) {
      const e = x[forme], valeur = MEP.reel(H.remplacer(x.dev, v)).texte(), nom = { depart: 'de départ', dev: 'développée', fac: 'factorisée' }[forme];
      return { nom: x.nom, valeur: valeur, x: v, racines: !!racines, formes: [x.depart, x.dev, x.fac], dire: 'Avec la forme ' + nom + (forme === 'fac' ? ', un des facteurs est égal à $0$ :' : ' :'), correction: [[x.nom, H.remplacer(e, v)]].concat((milieu || []).concat(valeur).map(function (l) { return ['', l]; })) };
    },
    resoudre: function (x, s, facteurs) { return { e: x.nom + ' = 0', formes: [x.depart, x.dev, x.fac], nom: x.nom, s: s, facteurs: facteurs, etapes: ['On utilise la forme factorisée : $' + x.nom + '=' + x.fac + '$.'] }; },

    /* ---------- Fonctions de l'exercice ---------- */
    comparer: function (q, r) {
      const v = typeof r === 'string' ? r : r && r.reponse || '';
      if (q.racines) { const c = MEP.comparerReels(v, q.valeur, { forme: 'simplifiee' }); return c === 'incomplet' ? 'ecriture' : c; }
      const c = E().nombre(v, q.valeur);
      return c === 'approche' ? 'valeur_exacte' : c === 'faux' && !MEP.reel(q.valeur).egale(MEP.reel('0')) && MEP.reel(v).egale(MEP.reel(MOINS + '(' + q.valeur + ')')) ? 'signe' : c;
    },
    verifier: function (q, r) { const n = H.nature(q); return n === 'calculer' ? H.comparer(q, r) : (n === 'resoudre' ? E() : F()).verifier(q, r); },
    fautes: function (q, r) { const n = H.nature(q); return n === 'calculer' ? (H.comparer(q, r) === 'juste' ? [] : ['reponse']) : (n === 'resoudre' ? E() : F()).fautes(q, r); },
    solution: function (q) { const n = H.nature(q); return n === 'calculer' ? q.valeur : (n === 'resoudre' ? E() : F()).solution(q); },
    autresJustes: function (q) { const n = H.nature(q); return n === 'calculer' ? [] : (n === 'resoudre' ? E() : F()).autresJustes(q); },
    exemples: function (q) {
      const n = H.nature(q), v = q.valeur;
      if (n !== 'calculer') return (n === 'resoudre' ? E() : F()).exemples(q);
      const l = [['', 'vide'], ['5,', 'ecriture'], ['01', 'zeros'], ['3/0', 'denominateur_nul'], ['1037', 'faux']], oppose = MEP.reel(MOINS + '(' + v + ')').texte();
      if (oppose !== v) l.push([oppose, 'signe']);
      if (q.racines) return l.concat([[v + '+0', 'non_simplifie']], /√/.test(v) ? [[MEP.saisi(MEP.reel(v).arrondi(2)), 'valeur_exacte']] : []);
      return l.concat([[E().double(v), 'entier'], [MEP.reel(v + '+0,01').texte(), 'valeur_exacte']]);
    },
    consigne: function (q, champ) {
      const n = H.nature(q), p = I().p;
      if (n === 'lignes') return I().consigne(q, champ);
      const connu = [p('Tu sais que :'), MEP.lignesFormules(q.formes.map(function (f, i) { return [i ? '' : q.nom, f, ['', 'forme développée', 'forme factorisée'][i]]; }))];
      if (n === 'calculer') return connu.concat(p('Calcule la valeur exacte de $' + q.nom + '$ pour $x=' + q.x + '$.'), MEP.html('p', {}, [MEP.formule(q.nom + ' = '), champ('reponse')]));
      return connu.concat(p('Résous l’équation $' + q.e + '$.'), p('Donne des valeurs exactes : un nombre entier, un nombre décimal ou une fraction simplifiée.'), champ('solutions'));
    },
    explication: function (q) { return (H.nature(q) === 'resoudre' ? E() : I()).explication(q); },
    saisie: function (q) {
      const n = H.nature(q);
      if (n === 'calculer') return { type: 'champs', touches: MEP.touchesReel(q.racines ? '√+−,/' : ',−/'), max: 12, curseur: true, montrer: function (t, p, j) { return MEP.montrerFormule(t, p, j); } };
      return n === 'resoudre' ? E().saisie(q) : I().saisie(q);
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
