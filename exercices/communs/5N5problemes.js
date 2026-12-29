/*
 * 5N5problemes.js — problèmes de proportionnalité : réponses en 5e, tableau facultatif (5N5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « 6N4fractions » et « 6N5problemes » (et « tableaux » si un problème a un tableau).
// Mêmes problèmes que MEP.problemes6N5 (texte, reponses, dire, pieges, figure, choix…), avec trois différences :
//   - un nombre entier de quatre chiffres ou plus écrit sans aucun espace (1200) est accepté, comme en 5e dans l'original ;
//   - tableau(q) facultatif -> { lignes: [grandeur 1, grandeur 2], colonnes: [[a, b], …], cherche: ['b2'], prix: 'a' ou 'b' } (cherche : cases inconnues) :
//     un tableau que l'élève peut remplir pour s'aider, dans l'ordre de colonnes qu'il veut ; il n'est pas noté. Champs ta1, tb1, ta2…
//   - fautes(q, r) : noms des réponses fausses.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const P = function () { return MEP.problemes6N5; };

  // Toutes les façons de ranger n colonnes.
  const ordres = function (n) {
    let l = [[]];
    for (let i = 0; i < n; i++) l = l.reduce(function (s, o) { for (let j = 0; j < n; j++) if (o.indexOf(j) < 0) s.push(o.concat(j)); return s; }, []);
    return l;
  };

  const G = MEP.grandeurs = {
    // 1200 -> « 1 200 », 1200,5 -> « 1 200,5 » ; tout autre texte est rendu tel quel.
    espacer: function (t) {
      const m = /^(\d{4,})(,\d*)?$/.exec(t.trim());
      return m ? m[1].replace(/\B(?=(\d{3})+$)/g, ' ') + (m[2] || '') : t;
    },
    lisser: function (r) {
      const s = {};
      Object.keys(typeof r === 'string' ? { reponse: r } : r).forEach(function (n) { s[n] = G.espacer(typeof r === 'string' ? r : r[n]); });
      return s;
    },

    /* ---------- Tableau facultatif ---------- */

    cases: function (t) { return t.colonnes.reduce(function (l, c, i) { return l.concat('a' + (i + 1), 'b' + (i + 1)); }, []); },
    // État du tableau : vide, faux, bien (tout est juste), place (les nombres de l'énoncé sont bien placés), incomplet.
    etat: function (t, r) {
      const F = MEP.fractions, cases = G.cases(t), lus = {}, pleines = cases.filter(function (c) { return (r['t' + c] || '').trim(); });
      if (!pleines.length) return 'vide';
      if (pleines.some(function (c) { lus[c] = F.lire(G.espacer(r['t' + c])).valeur; return !lus[c]; })) return 'faux';
      const possibles = ordres(t.colonnes.length).filter(function (o) {
        return pleines.every(function (c) { return lus[c].egale(t.colonnes[o[c[1] - 1]][c[0] === 'a' ? 0 : 1]); });
      });
      if (!possibles.length) return 'faux';
      if (pleines.length === cases.length) return 'bien';
      return possibles.some(function (o) {
        return cases.every(function (c) { return lus[c] || t.cherche.indexOf(c[0] + (o[c[1] - 1] + 1)) >= 0; });
      }) ? 'place' : 'incomplet';
    },
    remplir: function (t, ordre, sans) { // réponses du tableau ; sans : cases laissées vides (rangs d'origine)
      const s = {};
      G.cases(t).forEach(function (c) {
        const j = ordre ? ordre[c[1] - 1] : c[1] - 1, ligne = c[0];
        s['t' + c] = (sans || []).indexOf(ligne + (j + 1)) >= 0 ? '' : (t.prix === ligne ? MEP.fractions.saisirPrix : MEP.saisi)(t.colonnes[j][ligne === 'a' ? 0 : 1]);
      });
      return s;
    },
    dessiner: function (t, champ) {
      return MEP.tableauDonnees(['a', 'b'].map(function (l, i) { return [t.lignes[i]].concat(t.colonnes.map(function (c, j) { return champ('t' + l + (j + 1)); })); }), { entetes: 'colonne' });
    },
    // Le même tableau rempli, pour une correction ou une aide. valeurs : textes ou nombres.
    montrer: function (lignes) {
      return MEP.tableauDonnees(lignes.map(function (l) { return l.map(function (v) { return typeof v === 'string' ? v : MEP.nb(v).texte(); }); }), { entetes: 'colonne' });
    },

    /* ---------- Fonctions de l'exercice ---------- */

    tirer: function (exo, rang, alea, partie) { return P().tirer(exo, rang, alea, partie); },
    consigne: function (exo, q, champ) {
      const pb = P().de(exo, q), c = P().consigne(exo, q, champ);
      return pb.tableau ? c.concat(P().p('Tu peux utiliser ce tableau, mais ' + (Object.keys(pb.reponses(q)).length > 1 ? 'seules tes réponses seront contrôlées.' : 'seule ta réponse sera contrôlée.')), G.dessiner(pb.tableau(q), champ)) : c;
    },
    explication: function (exo, q) { return P().explication(exo, q); },
    figure: function (exo, q, zone, champ) { return P().figure(exo, q, zone, champ); },
    saisie: function (exo, q) {
      const pb = P().de(exo, q), s = P().saisie(exo, q);
      if (pb.tableau) {
        const t = pb.tableau(q);
        G.cases(t).forEach(function (c) { s.champs['t' + c] = { max: 8, facultatif: true, etiquette: 'Tableau, ' + t.lignes[c[0] === 'a' ? 0 : 1] + ', colonne ' + c[1] }; });
      }
      return s;
    },
    solution: function (exo, q) {
      const pb = P().de(exo, q), s = P().solution(exo, q);
      return pb.tableau ? Object.assign(typeof s === 'string' ? { reponse: s } : s, G.remplir(pb.tableau(q))) : s;
    },
    comparer: function (exo, q, r) { return P().comparer(P().de(exo, q).reponses(q), G.lisser(r)); },
    // Codes : ceux de MEP.problemes6N5 ; pour un tableau et une seule réponse fausse, tBien, tPlace, tIncomplet, tVide ou tFaux.
    verifier: function (exo, q, r) {
      const pb = P().de(exo, q);
      if (pb.choix) return P().verifier(exo, q, r);
      const rep = pb.reponses(q), noms = Object.keys(rep), avis = G.comparer(exo, q, r), code = avis.code, lu = G.lisser(r);
      if (exo.messages.inverse && avis.fautes.length && avis.inverses.length === avis.fautes.length) return 'inverse';
      if (!/^e\d$/.test(code)) return code;
      const jugement = pb.juger ? pb.juger(q, lu) : null; // erreur ou remarque propre au problème ; r : textes des réponses, bien écrites
      if (jugement) return jugement;
      const memes = function (x) {
        const s = G.lisser(x);
        return Object.keys(s).every(function (n) { return !lu[n] || !s[n] ? lu[n] === s[n] || n[0] === 't' : MEP.nb(lu[n]).egale(s[n]); });
      };
      const piege = pb.pieges ? pb.pieges(q).filter(function (x) { return memes(x[0]); })[0] : null;
      if (piege) return piege[1];
      if (noms.length > 1) return code;
      if (!pb.tableau) return 'faux';
      const e = G.etat(pb.tableau(q), r);
      return 't' + e[0].toUpperCase() + e.slice(1);
    },
    fautes: function (exo, q, r) {
      const pb = P().de(exo, q);
      if (pb.choix) return [];
      const rep = pb.reponses(q);
      return G.comparer(exo, q, r).fautes.reduce(function (l, n) { return l.concat(rep[n][2] === 'fraction' ? [n + 'n', n + 'd'] : n); }, []);
    },
    // Cas de test : une réponse par code.
    exemples: function (exo, q) {
      const pb = P().de(exo, q);
      if (pb.choix) return P().exemples(exo, q);
      const s = G.solution(exo, q), rep = pb.reponses(q), noms = Object.keys(rep), t = pb.tableau && pb.tableau(q), pieges = pb.pieges ? pb.pieges(q) : [];
      const objet = typeof s === 'string' ? { reponse: s } : s;
      const rendre = function (o) { return typeof s === 'string' ? o.reponse : o; };
      const avec = function (o) { return rendre(Object.assign({}, objet, o)); };
      const champs = noms.map(function (n) { return rep[n][2] === 'fraction' ? n + 'n' : n; }), l = [], tout = {};
      const un = champs[0], texte = objet[un], plus = function (c) { // un nombre faux qui n'est pas une erreur reconnue
        for (let k = 1; ; k++) {
          const o = {}; o[c] = MEP.saisi(MEP.nb(objet[c]).plus(k));
          if (!/^(juste|inverse)$/.test(G.verifier(exo, q, avec(o))) && !pieges.some(function (x) { return G.verifier(exo, q, avec(o)) === x[1]; })) return o[c];
        }
      };
      champs.forEach(function (c, i) { tout[c] = plus(c); l.push([avec(tout), noms.length > 1 ? 'e' + (i + 1) : t ? 'tBien' : 'faux']); });
      const o = function (v) { const x = {}; x[un] = v; return avec(x); };
      l.push([o('1 23'), 'ecriture'], [o((/^\d{3}( |,|$)/.test(texte) ? '0 ' : '0') + texte), 'zeros']);
      if (/^\d+( \d{3})+$/.test(texte)) l.push([o(texte.replace(/ /g, '')), 'juste']);
      if (champs.length > 1) l.push([o(''), 'incomplet']);
      if (t) {
        const suite = noms.length > 1 ? null : { reponse: plus('reponse') }, cas = function (x) { return avec(Object.assign({}, suite || {}, x)); };
        const vide = {}, faux = {}, moitie = {}; let j = 0;
        G.cases(t).forEach(function (c) { vide['t' + c] = ''; moitie['t' + c] = c === 'a1' ? objet.ta1 : ''; });
        faux.ta1 = MEP.saisi(MEP.nb(objet.ta1).plus(1));
        while (G.etat(t, Object.assign({}, objet, faux)) !== 'faux') faux.ta1 = MEP.saisi(MEP.nb(objet.ta1).plus(2 + j++));
        l.push([cas(vide), suite ? 'tVide' : 'juste'], [cas(faux), suite ? 'tFaux' : 'juste'], [cas(moitie), suite ? 'tIncomplet' : 'juste'], [cas(G.remplir(t, null, t.cherche)), suite ? 'tPlace' : 'juste']);
        ordres(t.colonnes.length).slice(1).forEach(function (ordre) { l.push([cas(G.remplir(t, ordre)), suite ? 'tBien' : 'juste']); });
      }
      return l.concat(pieges.map(function (x) { return [typeof x[0] === 'string' ? avec({ reponse: x[0] }) : avec(x[0]), x[1]]; }));
    },

    /* ---------- Aide ---------- */

    regles: function (zone, prix) { MEP.fractions.regles(zone, prix); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
