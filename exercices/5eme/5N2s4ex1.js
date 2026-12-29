/*
 * 5N2s4ex1.js — « Règle de multiplication »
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
    id: '5N2s4ex1',
    titre: 'Règle de multiplication',
    essais: 1,
    modules: ['quadrillage', 'champs', 'etiquettes', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut colorier des parts !', videFraction: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', videPhrase: 'Tu dois placer deux étiquettes !', incompletPhrase: 'La phrase est incomplète !' },
    messages: {
      faux: function (q, r) { const n = q.genre === 'etape1' || q.genre === 'etape2' ? MEP.lirePoints(r.parts).length : 0; return n ? 'Faux ! Tu as colorié ' + n + (n > 1 ? ' parts.' : ' part.') : 'Faux !'; },
      dehors: 'Faux ! Toutes les parts doivent être dans la bande déjà coloriée.', zero: 'Faux ! Il est interdit de diviser par 0 !'
    },
    // Trois calculs e/f × g/h, chacun sur trois questions.
    preparer: function (alea) {
      return [1, 2, 3].map(function () {
        const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 4), alea.entier(4, 8), alea.entier(2, 6), alea.entier(4, 12)]; }, function (c) {
          return 2 * c[0] <= c[1] && 2 * c[2] <= c[3] && c[0] * c[2] <= 20 && c[0] !== c[2] && c[1] !== c[3] && MEP.fractions.pgcd(c[0] * c[2], c[1] * c[3]) === 1;
        });
        return { e: t[0], f: t[1], g: t[2], h: t[3] };
      });
    },
    tirer: function (numero, alea, partie) {
      if (numero === 10) return { genre: 'phrase', ordre: alea.melange(Object.keys(MEP.fractions5.NOMS)) };
      return Object.assign({ genre: ['etape1', 'etape2', 'fraction'][(numero - 1) % 3], grille: numero === 8 }, partie.serie[Math.floor((numero - 1) / 3)]);
    },
    // Nombre de colonnes et de rangées du quadrillage à colorier.
    taille: function (q) { return q.genre === 'etape1' ? [1, q.h] : q.grille ? [q.f, q.h] : [q.f, 1]; },
    nombre: function (q) { return q.genre === 'etape1' ? q.g : q.grille ? q.e * q.g : q.e; },
    verifier: function (q, r) {
      if (q.genre === 'phrase') { const v = MEP.fractions5.verifierPhrase(r, exo.solution(q)); return v === 'faux' && r.x === 'den' && r.y === 'num' ? 'juste' : v; }
      if (q.genre === 'fraction') { const c = MEP.fractions5.fraction.verifier(r, q.e * q.g, q.f * q.h); return c === 'vide' ? 'videFraction' : c; }
      const l = MEP.lirePoints(r.parts);
      if (!l.length) return 'vide';
      if (l.length !== exo.nombre(q)) return 'faux';
      return q.grille && l.some(function (c) { return c[1] >= q.g; }) ? 'dehors' : 'juste';
    },
    fautes: function (q, r) {
      if (q.genre === 'phrase') return ['x', 'y'].filter(function (p) { return r[p] !== 'num' && r[p] !== 'den' || r.x === r.y && p === 'y'; });
      return q.genre === 'fraction' ? MEP.fractions5.fin({ num: Number(r.num), den: Number(r.den) }, 'num', 'den', q.e * q.g, q.f * q.h) : ['parts'];
    },
    solution: function (q) {
      if (q.genre === 'phrase') return { x: 'num', y: 'den' };
      if (q.genre === 'fraction') return { num: String(q.e * q.g), den: String(q.f * q.h) };
      const l = [], n = q.genre === 'etape1' ? [1, q.g] : [q.e, q.grille ? q.g : 1];
      for (let x = 0; x < n[0]; x++) for (let y = 0; y < n[1]; y++) l.push([x, y]);
      return { parts: MEP.ecrireCases(l) };
    },
    autresJustes: function (q) { return q.genre === 'phrase' ? [{ x: 'den', y: 'num' }] : []; },
    explication: function (q) {
      const F = MEP.fractions, tout = q.f * q.h;
      if (q.genre === 'phrase') return ['Exemple : ', F.ensemble([F.fr(3, 7), ' × ', F.fr(2, 5), ' = ', F.produits(3, 2, 7, 5), ' = ', F.fr(6, 35)]), '.'];
      if (q.genre === 'etape1') return ['Le rectangle est partagé en ' + q.h + ' rangées égales. Pour ', F.fr(q.g, q.h), ', on colorie ' + q.g + ' rangées, n’importe lesquelles.'];
      if (q.genre === 'fraction') return ['Il y a ' + q.g + ' rangées de ' + q.e + ' parts coloriées : ' + q.e + ' × ' + q.g + ' = ' + q.e * q.g + ' parts, sur ' + q.f + ' × ' + q.h + ' = ' + tout + '. ', F.ensemble([F.fr(q.e, q.f), ' × ', F.fr(q.g, q.h), ' = ', F.produits(q.e, q.g, q.f, q.h), ' = ', F.fr(q.e * q.g, tout)]), '.'];
      if (q.grille) return ['La bande compte ' + q.g + ' rangées de ' + q.f + ' parts. Pour en prendre les ', F.fr(q.e, q.f), ', on colorie ' + q.e + ' parts par rangée : ' + q.e + ' × ' + q.g + ' = ' + q.e * q.g + ' parts de la bande.'];
      return ['La bande est partagée en ' + q.f + ' parts égales. Pour ', F.fr(q.e, q.f), ', on colorie ' + q.e + ' parts, n’importe lesquelles.'];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, C = MEP.fractions5;
      if (q.genre === 'phrase') return [F.p('Complète la règle avec les étiquettes :'), MEP.html('p', { 'class': 'phrase' }, ['Pour multiplier deux fractions, on calcule le produit des ', champ('x'), ' et le produit des ', champ('y'), '.'])];
      const a = function () { return F.fr(q.e, q.f); }, b = function () { return F.fr(q.g, q.h); }, produit = F.ensemble([a(), ' × ', b()]);
      if (q.genre === 'etape1') return [F.p(['Calculer ', produit, ' revient à prendre les ', a(), ' de ', b(), '.']), F.p(['Commence par colorier ', b(), ' du rectangle.'])];
      if (q.genre === 'etape2') return [F.p(['On veut calculer ', produit, '. La bande claire représente ', b(), ' du rectangle.']), F.p(['Colorie maintenant ', a(), q.grille ? ' de cette bande, sans en sortir.' : ' de cette bande. Elle est partagée en parts égales.'])];
      return [F.p(['On a colorié les ', a(), ' des ', b(), ' du rectangle. Complète :']), C.ligne('', [a(), ' × ', b(), ' = ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: function (q) {
      if (q.genre === 'phrase') return MEP.fractions5.etiquettes(q.ordre, { x: true, y: true });
      if (q.genre === 'fraction') return MEP.fractions5.fraction.saisie;
      const t = exo.taille(q);
      return { type: 'quadrillage', colonnes: t[0], lignes: t[1], pasX: 480 / t[0], pasY: q.genre === 'etape1' || q.grille ? 40 : 80, champs: { parts: { genre: 'cases', etiquette: 'Parts coloriées' } },
        fond: q.genre === 'etape1' ? null : function (parent, place) {
          const a = place(0, 0), b = place(t[0], q.grille ? q.g : 1);
          MEP.svg('rect', { x: a[0], y: a[1], width: b[0] - a[0], height: b[1] - a[1], style: 'fill:#f3b84b;fill-opacity:.35;stroke:#8a4b00;stroke-width:4' }, parent);
        } };
    },
    dessin: function (zone, q, classe) {
      const l = 440 / q.f, svg = MEP.svg('svg', { viewBox: '0 0 450 ' + (q.h * 32 + 10), 'class': classe || '', role: 'img', 'aria-label': 'Rectangle partagé en ' + q.f + ' colonnes et ' + q.h + ' rangées ; ' + q.e + ' parts sont coloriées dans chacune des ' + q.g + ' premières rangées' }, zone);
      for (let x = 0; x < q.f; x++) for (let y = 0; y < q.h; y++) MEP.fractions5.part(svg, 5 + x * l, 5 + y * 32, l, 32, y >= q.g ? '' : x < q.e ? 'orange' : 'clair', '/');
    },
    figure: function (q, zone, champ) {
      zone.hidden = q.genre === 'phrase';
      if (q.genre === 'etape1' || q.genre === 'etape2') zone.append(champ('quadrillage'));
      if (q.genre === 'fraction') exo.dessin(zone, q);
    },
    exemples: function (q) {
      if (q.genre === 'phrase') return [[{ x: 'num', y: '' }, 'incompletPhrase'], [{ x: 'num', y: 'num' }, 'faux'], [{ x: 'den', y: 'num' }, 'juste']];
      return q.genre === 'fraction' ? MEP.fractions5.fraction.exemples(q.e * q.g, q.f * q.h) : [];
    },
    aide: function (zone) {
      const F = MEP.fractions, a = function () { return F.fr(4, 9); }, b = function () { return F.fr(2, 5); };
      zone.append(F.p(['Exemple : prendre les ', a(), ' des ', b(), ' d’un rectangle.']));
      exo.dessin(zone, { e: 4, f: 9, g: 2, h: 5 }, 'schema');
      zone.append(F.liste([['Pour ', b(), ', on partage en 5 rangées égales et on en garde 2 : c’est la bande.'], ['Pour les ', a(), ' de la bande, on partage en 9 colonnes égales et on garde 4 parts dans chaque rangée de la bande.'],
        'Pour compter toutes les parts du rectangle : 5 rangées de 9 parts, cela fait 45 parts.', 'Pour compter les parts coloriées : 2 rangées de 4 parts, cela fait 8 parts.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
