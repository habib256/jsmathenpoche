/*
 * 5N3echelle.js — étages d’un immeuble et thermomètres (5N3s1, exercices 1 à 4 ; 5N3s4, exercices 1 et 2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « zones ». Un niveau est écrit comme dans « zones-echelle » : '-2.5'.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const suite = function (min, max) { const l = []; for (let i = min; i <= max; i++) l.push(i); return l; };
  // Les trois thermomètres : valeur d'une petite graduation en dixièmes, écart entre deux grandes graduations.
  const THERMO = [{ d: 10, min: -20, max: 24, pas: '1', petit: '1', grand: '10' }, { d: 5, min: -15, max: 7, pas: '0.5', petit: '0,5', grand: '5' }, { d: 1, min: -3, max: '1.4', pas: '0.1', petit: '0,1', grand: '1' }];

  const E = MEP.echelles5 = {
    ETAGES: { habit: 'etages', min: -16, max: 9 },
    tirage: function (alea, nombre, min, max) { return alea.parmi(nombre, suite(min, max)); }, // sans répétition
    partie: function (numero) { return numero < 5 ? 0 : numero < 8 ? 1 : 2; },               // graduations de 1, de 0,5, de 0,1
    machine: function (rang, partie) { return MEP.decimal(rang * THERMO[partie].d, 1).texte(0, false).replace(',', '.').replace('−', '-'); },
    nombre: function (v) { return MEP.nb(v.replace('.', ',').replace('-', '−')); },
    ecrire: function (v, plus) { return MEP.ecrireNiveau(v, plus); },
    thermometre: function (partie) { const t = THERMO[partie]; return { min: t.min, max: t.max, pas: t.pas, unite: '°C' }; },
    svg: function (zone, etiquette, hauteur) { return MEP.svg('svg', { viewBox: '0 0 420 ' + (hauteur || 560), role: 'img', 'aria-label': etiquette }, zone); },

    /* ---------- Explications ---------- */

    expliquerEtage: function (v) {
      const n = Math.abs(Number(v)), t = E.ecrire(v, true);
      if (!n) return 'Le nombre 0 correspond au rez-de-chaussée.';
      return 'Le rez-de-chaussée correspond à 0. En ' + (v[0] === '-' ? 'descendant' : 'montant') + ' de ' + n + (n > 1 ? ' niveaux' : ' niveau') + ', on arrive au niveau ' + t + (v[0] === '-' ? '.' : ' (ou ' + n + ').');
    },
    expliquerTemperature: function (v, rang, partie) {
      const t = THERMO[partie], n = Math.abs(rang), debut = 'Entre deux grandes graduations, il y a ' + t.grand + ' °C et 10 petits intervalles : chacun vaut ' + t.petit + ' °C. ';
      if (!n) return debut + 'La graduation 0 correspond à 0 °C.';
      return debut + 'À ' + n + (n > 1 ? ' petites graduations ' : ' petite graduation ') + (rang < 0 ? 'au-dessous' : 'au-dessus') + ' de 0, on lit ' + E.ecrire(v, true) + ' °C.';
    },

    /* ---------- Aides ---------- */

    // v : le nombre de la question ; l'exemple en prend un autre.
    aideEtages: function (zone, v) {
      const h = MEP.html, quatre = v === '5', onze = v === '-12', haut = quatre ? '4' : '5', bas = onze ? '11' : '12', svg = E.svg(zone, 'Immeuble : les niveaux +' + haut + ' et −' + bas + ' sont repérés.');
      MEP.dessinerEchelle(svg, Object.assign({ reperes: [{ valeur: haut, nom: '+' + haut }, { valeur: '-' + bas, nom: '−' + bas }] }, E.ETAGES));
      svg.setAttribute('class', 'schema');
      zone.append(h('ul', {}, [
        'Le rez-de-chaussée correspond au nombre 0.',
        'Au-dessus du sol, les nombres sont positifs. En montant à partir du rez-de-chaussée, on compte : +1, +2, +3, +4' + (quatre ? '. Le quatrième' : ', +5. Le cinquième') + ' niveau au-dessus est +' + haut + ', ou ' + haut + '.',
        'Au-dessous du sol, les nombres sont négatifs. En descendant à partir du rez-de-chaussée, on compte : −1, −2, −3… Le ' + (onze ? 'onzième' : 'douzième') + ' niveau au-dessous est −' + bas + '.'
      ].map(function (t) { return h('li', {}, t); })));
    },
    aideTemperature: function (zone, v) {
      const h = MEP.html, a = v === '11' ? '12' : '11', trois = v === '-3.5', b = trois ? '−3' : '−3,5', svg = E.svg(zone, 'Deux thermomètres : l’un indique +' + a + ', l’autre ' + b + '.');
      MEP.dessinerEchelle(svg, Object.assign({}, E.thermometre(0), { niveau: a, x: 90 }));
      MEP.dessinerEchelle(svg, Object.assign({}, E.thermometre(1), { niveau: trois ? '-3' : '-3.5', x: 300 }));
      svg.setAttribute('class', 'schema');
      zone.append(h('p', {}, 'Cherche d’abord ce que vaut une petite graduation. Il y a 10 petits intervalles entre deux grandes graduations.'), h('ul', {}, [
        'À gauche, il y a 10 °C entre deux grandes graduations : une petite graduation vaut 1 °C. La graduation est au-dessus de 0, le nombre est positif. On compte après +10 : ' + (a === '12' ? '+11 ; +12. C’est +12' : 'c’est +11') + ' °C.',
        'À droite, il y a 5 °C entre deux grandes graduations : une petite graduation vaut 0,5 °C. La graduation est au-dessous de 0, le nombre est négatif. On compte en descendant : −0,5 ; −1 ; −1,5 ; −2 ; −2,5 ; −3' + (trois ? '' : ' ; −3,5') + '. C’est ' + b + ' °C.',
        'S’il y a 1 °C entre deux grandes graduations, une petite graduation vaut 0,1 °C.'
      ].map(function (t) { return h('li', {}, t); })));
    },

    /* ---------- Deux températures à comparer ; question { v1, v2, n1, n2 } ---------- */

    preparerDeux: function (alea, min, max) { return { a: E.tirage(alea, 5, min, max), b: E.tirage(alea, 5, min, max) }; },
    tirerDeux: function (numero, partie, sorte) {
      const v = [partie.serie.a, partie.serie.b].map(function (l) { return E.machine(l[numero - 1], sorte); });
      return { v1: v[0], v2: v[1], n1: E.ecrire(v[0], true), n2: E.ecrire(v[1], true) };
    },
    deux: function (zone, q, options) {
      const svg = E.svg(zone, 'Deux thermomètres. À gauche, ' + q.n1 + ' °C. À droite, ' + q.n2 + ' °C.', 596);
      [q.v1, q.v2].forEach(function (v, i) {
        const x = i ? 300 : 90;
        MEP.dessinerEchelle(svg, Object.assign({}, options, { niveau: v, x: x }));
        MEP.texteSvg(svg, x, 584, i ? q.n2 : q.n1, 'lettre');
      });
      return svg;
    },
    expliquerDeux: function (q) {
      const s = MEP.comparer5.signe(q);
      if (s === '=') return 'Les deux températures sont égales : ' + q.n1 + ' = ' + q.n2 + '.';
      return 'Le liquide monte plus haut pour ' + (s === '<' ? q.n2 : q.n1) + ' °C que pour ' + (s === '<' ? q.n1 : q.n2) + ' °C. La température la plus élevée correspond au plus grand nombre : ' + q.n1 + '\xa0' + s + '\xa0' + q.n2 + '.';
    },
    aideDeux: function (zone, ex, options) {
      const h = MEP.html;
      E.deux(zone, ex, options).setAttribute('class', 'schema');
      zone.append(h('p', {}, 'Chaque nombre correspond à la température affichée au-dessus. Pour comparer les deux nombres, il suffit de comparer les hauteurs du liquide.'),
        h('p', {}, 'La température la plus élevée correspond au nombre le plus grand. Exemple : ' + ex.n2 + ' est plus grand que ' + ex.n1 + ', donc ' + ex.n1 + ' < ' + ex.n2 + '.'),
        h('p', {}, 'Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
