/*
 * 3G3s1calculs.js — longueurs, aires et volumes avec π : valeur exacte ou arrondie (3G3s1ex3, 3G3s2ex6 à 3G3s2ex8)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const TEXTES = {
    vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !',
    denominateur_nul: 'On ne divise pas par zéro !', non_simplifie: 'Effectue le calcul !',
    faux: 'Faux !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', non_decimal: 'La valeur exacte n’est pas un nombre décimal multiplié par π !',
    arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', approche: 'On ne demande pas la valeur exacte !',
    diametre: 'As-tu confondu le rayon et le diamètre ?', tiers: 'As-tu bien divisé par 3 ?', moitie: 'As-tu pris la moitié de la boule ou de la sphère ?', autre: 'As-tu confondu l’aire et le volume ?', cercle: 'As-tu confondu la longueur et l’aire ?', entier: 'As-tu calculé pour le disque ou le cercle entier ?'
  };
  // « Fraction avec π » dont le numérateur peut être un nombre décimal.
  const PI_QUOTIENT = { id: 'pi-quotient', titre: 'Fraction avec π', champs: { num: { touches: '1234567890'.split('').concat(','), max: 10, etiquette: 'Nombre devant π, au numérateur, facultatif', passe: { '/': 'den' }, vide: true }, den: { touches: '1234567890'.split('').concat(','), max: 7, etiquette: 'Dénominateur' } },
    dessin: function (c) { return [MEP.fraction([c('num'), ' π'], c('den'))]; }, texte: function (v) { return '(' + v.num + 'π)/' + v.den; }, motif: /^\(?([\d ]*(?:,[\d ]+)?)π\)?\/([\d ]+(?:,[\d ]+)?)$/ };
  const RANGS = ['à l’unité', 'au dixième', 'au centième', 'au millième'];

  // Une grandeur c : { coef : calcul sans π, exact, rang (si elle est arrondie), unite, erreurs : { code: calcul sans π } }
  const K = MEP.ronds3G3 = {
    RANGS: RANGS,
    p: function (t) { return MEP.html('p', {}, t); },
    textes: function (codes) { const l = {}; codes.split(' ').forEach(function (c) { l[c] = TEXTES[c]; }); return l; },
    nombre: function (n) { return MEP.saisi(n).replace(/\s/g, ''); },
    dix: function (n) { return K.nombre(MEP.decimal(n, 1)); },            // n dixièmes, pour un calcul
    joli: function (t) { return MEP.nb(t).texte(); },                      // pour lire
    calcul: function (c) { return '(' + c.coef + ')×π'; },
    decimal: function (c) { return !!MEP.reel(c.coef).nombre(); },
    ambigu: function (c) { return !MEP.loinDuMilieu(K.calcul(c), c.rang); },
    arrondi: function (c) { return MEP.arrondiReel(K.calcul(c), c.rang); },
    // L'original n'écrit que des tiers : le coefficient exact est un décimal ou un décimal divisé par 3.
    solution: function (c) {
      if (!c.exact) return K.nombre(K.arrondi(c));
      if (K.decimal(c)) return K.nombre(MEP.reel(c.coef).nombre()) + 'π';
      return '(' + K.nombre(MEP.reel('3×(' + c.coef + ')').nombre()) + 'π)/3';
    },
    pourLire: function (c) { return K.solution(c).replace(/\d+(,\d+)?/g, function (n) { return MEP.saisi(MEP.nb(n)); }); },
    verifier: function (c, r) {
      if (!r) return 'vide';
      if (MEP.incomplet && MEP.incomplet(r)) return 'incomplet';
      const pi = r.indexOf('π') >= 0, forme = c.exact ? { forme: 'exacte', renommer: { valeur_exacte: 'pi', pi_oublie: 'pi', signe: 'faux', denominateur: 'ecriture' } } : { forme: 'arrondie', rang: c.rang, renommer: { tronque: 'arrondi', signe: 'faux' } };
      const code = MEP.comparerReels(r, K.calcul(c), forme);
      if (code !== 'faux') return code;
      const e = c.erreurs || {}, trouve = Object.keys(e).filter(function (n) { return MEP.comparerReels(r, '(' + e[n] + ')×π', c.exact ? {} : { forme: 'arrondie', rang: c.rang }) === 'juste'; })[0];
      if (trouve) return trouve;
      if (c.exact) return !pi ? 'pi' : !K.decimal(c) && r.indexOf('/') < 0 ? 'non_decimal' : 'faux';
      const lu = MEP.lireNombre(r).valeur, v = MEP.reel(K.arrondi(c)), pas = MEP.quotient(1, Math.pow(10, c.rang));
      return lu && (MEP.reel(lu).egale(v.plus(pas)) || MEP.reel(lu).egale(v.moins(pas))) ? 'arrondi' : 'faux';
    },
    autresJustes: function (c) {
      if (!c.exact) return c.rang && K.solution(c).indexOf(',') < 0 ? [K.solution(c) + ',0'] : [];
      return K.decimal(c) ? [] : ['(' + K.nombre(MEP.reel('6×(' + c.coef + ')').nombre()) + 'π)/6'];
    },
    // Réponses fausses pour les tests ; formes : la fraction peut s'écrire.
    exemples: function (c, formes) {
      const l = [], bonne = K.solution(c), e = c.erreurs || {}, faux = function (x) { return Object.assign({}, c, { coef: x }); };
      Object.keys(e).forEach(function (n) { if (formes || K.decimal(faux(e[n])) || !c.exact) l.push([K.solution(faux(e[n])), n]); });
      if (c.exact) l.push(['1π', K.decimal(c) ? 'faux' : 'non_decimal'], [K.nombre(MEP.arrondiReel(K.calcul(c), 1)), 'pi'], ['2,,5π', 'ecriture'], ['025π', 'zeros'], ['1π' + bonne.replace('π', ''), 'non_simplifie']);
      else {
        const v = K.arrondi(c), exact = MEP.reel(c.coef).nombre();
        l.push([K.nombre(v.plus(MEP.decimal(1, c.rang))), 'arrondi'], [K.nombre(MEP.arrondiReel(K.calcul(c), c.rang + 1)), 'rang'], ['1234567', 'faux'], ['2,,5', 'ecriture'], ['025', 'zeros']);
        if (exact) l.push([K.nombre(exact) + 'π', 'approche']);
      }
      if (c.exact && formes) l.push(['(1π)/7', 'faux'], ['(5π)/…', 'incomplet'], ['(5π)/0', 'denominateur_nul']);
      return l.filter(function (x) { return !(formes && x[1] === 'non_simplifie') && x[0] !== bonne && K.verifier(c, x[0]) === x[1]; });
    },
    champ: function (max, etiquette) { return { type: 'champs', touches: function () { return MEP.touchesReel(',π'); }, max: max || 10, etiquette: etiquette || 'Ta réponse' }; },
    // Écriture au choix : décimale ou fractionnaire, avec ou sans π.
    formes: function (c, lettre) {
      return { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Écriture décimale' }, { id: 'quotient', titre: 'Écriture fractionnaire' }, 'pi', PI_QUOTIENT], avant: lettre + ' =', unite: c.unite, invite: 'Choisis l’écriture de ta réponse :', touches: '1234567890'.split('').concat(',') };
    },
    // Sphère et boule : n = rayon (texte d'un calcul) ; demi : la moitié seulement.
    aire: function (rayon, demi) { return (demi ? '2' : '4') + '×(' + rayon + ')²'; },
    volume: function (rayon, demi) { return (demi ? '2' : '4') + '×(' + rayon + ')³/3'; },
    // Lignes d'explication : formule, calcul, valeur exacte, arrondi.
    explication: function (c, lettre, rayon, demi, avant) {
      const v = lettre === 'V', r = K.joli(rayon), t = v ? '(' + (demi ? 2 : 4) + '×π×' + r + '³)/3' : (demi ? 2 : 4) + '×π×' + r + '²', exact = Object.assign({}, c, { exact: true });
      const l = (avant || []).concat([v ? demi ? 'Le volume d’une demi-boule est la moitié de celui d’une boule.' : 'Volume d’une boule de rayon R :' : demi ? 'L’aire d’une demi-sphère est la moitié de celle d’une sphère.' : 'Aire d’une sphère de rayon R :', MEP.formule(v ? demi ? 'V = (2×π×R³)/3' : 'V = (4×π×R³)/3' : demi ? 'A = 2×π×R²' : 'A = 4×π×R²'), MEP.formule(lettre + ' = ' + t + ' = ' + K.pourLire(exact))]);
      const valeur = MEP.reel(c.coef).nombre();
      l.push(c.exact ? 'Valeur exacte, en ' + c.unite + (valeur ? '.' : ' : la division par 3 ne tombe pas juste, on garde la fraction.') : lettre + ' ≈ ' + MEP.arrondiReel(K.calcul(c), c.rang + 2).texte() + ' ' + c.unite + '. L’arrondi ' + RANGS[c.rang] + ' est ' + K.arrondi(c).texte(c.rang) + ' ' + c.unite + '.');
      return l.map(function (x) { return MEP.html('div', { style: 'margin:.3em 0' }, x); });
    },
    // Boule ou sphère, avec son rayon ou son diamètre écrit.
    boule: function (zone, texte, diametre, nom, taille, demi) {
      const svg = MEP.svg('svg', { viewBox: '0 0 400 ' + (demi ? 260 : 380), 'class': 'figure', role: 'img', 'aria-label': (nom || 'Sphère') + (texte ? ', ' + (diametre ? 'diamètre ' : 'rayon ') + texte : '') });
      zone.append(svg);
      const t = taille || 300, b = ['cercle', 'base', 0], c = ['cercle', 'base', 180], o = demi ? { _A: b, _B: c } : { _A: [1, 0, 1], _B: [-1, 0, 1] };
      if (!diametre) o.O = demi ? 'base' : 'centre'; // le nom du centre gênerait la mesure du diamètre
      MEP.dessinerSolide(svg, MEP.solide(demi ? 'demi-boule' : 'sphere', { rayon: 1 }), { vue: [0, 18], cadre: [(400 - t) / 2, demi ? 30 : (380 - t) / 2, t, demi ? 200 : t], points: o, segments: [diametre ? ['_B', '_A'] : ['O', '_A']], cotes: texte ? [[diametre ? '_B' : 'O', '_A', texte, 'fin', 'haut']] : [] });
      return svg;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
