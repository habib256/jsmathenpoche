/*
 * 6G4s3ex4.js — « Reconnaître la nature d’un angle avec l’équerre (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NOMS = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10'];
  let montrer = null; // change de figure ; posé par figure(), appelé par les boutons de la consigne

  const exo = {
    id: '6G4s3ex4',
    titre: 'Reconnaître la nature d’un angle avec l’équerre (bis)',
    questions: 1,
    total: 10, // une seule validation, un point par figure
    essais: 1,
    modules: ['rapporteur', 'instruments', 'choix', 'exercices/communs/6G4equerre'],
    styles: ['instruments'],
    remarques: {
      vide: 'Choisis une réponse pour chacune des dix figures !',
      incomplet: function (q, r) { return 'Ta réponse est incomplète ! Il manque : ' + NOMS.filter(function (n) { return !r[n]; }).map(function (n) { return 'figure ' + n.slice(1); }).join(', ') + '.'; }
    },
    messages: { code: 'Un petit carré code un angle droit !', faux: 'Il y a des erreurs.' },
    tirer: function (numero, alea) {
      const angles = [];
      while (angles.length < 10) angles.push({ cote: alea.signe() * alea.entier(5, 175), sens: alea.signe(), mesure: MEP.angleEquerre.tirerMesure(alea) });
      return { angles: angles };
    },
    points: function (q, r) { return 10 - MEP.angleEquerre.fautes(q, r, NOMS).length; },
    verifier: function (q, r) { return MEP.angleEquerre.verifier(q, r, NOMS); },
    solution: function (q) { return MEP.angleEquerre.solution(q, NOMS); },
    exemples: function (q) { return MEP.angleEquerre.exemples(q, NOMS); },
    etapes: function (q, rang) {
      const E = MEP.angleEquerre, i = rang || 0, a = q.angles[i];
      return [{ texte: 'Figure ' + (i + 1) + ' : l’angle ' + E.phrase(a.mesure) + '.', instruments: { equerre: E.pose(a, E.SOMMET) } }];
    },
    explication: function () { return 'Touche les numéros marqués d’une croix pour revoir ces figures avec l’équerre.'; },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Pour chacune des dix figures, coche la nature de l’angle représenté (tu peux utiliser l’équerre).'),
        h('div', { 'class': 'numeros', role: 'group', 'aria-label': 'Choisir une figure', style: 'display:grid;grid-template-columns:repeat(5,1fr);grid-gap:6px;margin-bottom:10px' }, NOMS.map(function (n, i) {
          return h('button', { type: 'button', 'class': 'touche', 'data-figure': i, 'aria-label': 'Figure ' + (i + 1), clic: function () { if (montrer) montrer(i); } }, String(i + 1));
        }))].concat(NOMS.map(function (n, i) {
        return h('div', { 'class': 'fiche', hidden: i > 0 }, [h('strong', {}, 'Figure ' + (i + 1) + ' : l’angle est'), champ(n)]);
      }), h('button', { type: 'button', 'class': 'touche suivante', style: 'margin-top:8px;padding:0 14px', clic: function () { if (montrer) montrer(-1); } }, 'Figure suivante →'));
    },
    saisie: {
      type: 'choix', colonnes: 3, choix: [['aigu', 'aigu'], ['droit', 'droit'], ['obtus', 'obtus']],
      groupes: function () { return NOMS.reduce(function (g, n, i) { g[n] = { etiquette: 'Figure ' + (i + 1) }; return g; }, {}); }
    },
    figure: function (q, zone) {
      const E = MEP.angleEquerre, tous = function (s) { return [].slice.call(document.querySelectorAll('.consigne ' + s)); };
      const boutons = tous('[data-figure]'), fiches = tous('.fiche');
      let plan = null, rang = 0, fini = false, fautes = [];
      const marquer = function () { // figure montrée : cadre épais ; figure déjà remplie : un point ; faute : une croix
        boutons.forEach(function (b, i) {
          const rempli = fiches[i].querySelector('input:checked'), faute = fautes.indexOf(NOMS[i]) >= 0;
          b.textContent = i + 1 + (fini ? (faute ? ' ✗' : ' ✓') : rempli ? ' •' : '');
          b.style.boxShadow = i === rang ? '0 0 0 3px #1f4e79' : '';
          b.style.color = fini ? (faute ? '#7f0a0d' : '#1d6b32') : '';
          if (i === rang) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
          fiches[i].hidden = i !== rang;
        });
      };
      const dessiner = function () {
        const pose = plan && plan.lire().instruments.equerre; // l'équerre reste où l'élève l'a laissée
        MEP.vider(zone);
        zone.append(MEP.html('strong', { style: 'display:block;text-align:center' }, 'Figure ' + (rang + 1) + ' sur 10'));
        plan = E.plan(zone, q.angles[rang], true, pose);
      };
      montrer = function (i) {
        rang = i < 0 ? (rang + 1) % 10 : i;
        dessiner();
        marquer();
        if (fini) { plan.animer(exo.etapes(q, rang), true); plan.bloquer(); }
      };
      fiches.forEach(function (f) { f.addEventListener('change', marquer); });
      montrer(0);
      return {
        lire: function (r) { fautes = E.fautes(q, r, NOMS); return Object.assign({ plan: plan.lire() }, r); },
        corriger: function () { fini = true; montrer(NOMS.indexOf(fautes[0])); },
        bloquer: function () { fini = true; marquer(); plan.bloquer(); }
      };
    },
    aide: function (zone) { MEP.angleEquerre.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
