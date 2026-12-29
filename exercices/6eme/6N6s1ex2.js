/*
 * 6N6s1ex2.js — « Lire un graphique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const LETTRES = 'ABCDEFG';
  const MOIS = ['septembre', 'octobre', 'novembre', 'décembre', 'janvier', 'février'], JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  const de = function (m) { return (/^o/.test(m) ? 'd’' : 'de ') + m; };
  const rangs = function (n) { const l = []; for (let i = 1; i <= n; i++) l.push(i); return l; };
  const tous = function (n, pas, f) { const o = {}; for (let r = 0; r <= n; r += pas) o[r] = f(r); return o; }; // étiquettes d'un axe
  const cote = function (r) { return T(MEP.nb(r).divise(4)); };
  const degres = function (r) { return (r < 5 ? '−' : '') + Math.abs(r - 5) + ' °C'; };

  // Un graphique : points (x, y) en rangs du quadrillage ; nomX, nomY : ce qu'on lit sur chaque axe ; les questions partent de X ou de Y.
  const GRAPHIQUES = [
    { intro: 'Ce graphique présente les notes obtenues par un élève à sept contrôles.', trait: false,
      repere: { colonnes: 8, lignes: 20, pasX: 66, pasY: 16, x: tous(7, 1, function (r) { return r ? String(r) : ''; }), y: tous(20, 5, String), titreX: 'Numéro du contrôle', titreY: 'Note sur 20' },
      tirer: function (alea) { return { x: rangs(7), y: alea.parmi(7, rangs(16).slice(5)) }; },
      nomX: function (r) { return 'le contrôle n° ' + r; }, nomY: function (r) { return 'la note ' + r; },
      point: ['Quel point correspond au contrôle n° {x} ?', 'Quel point correspond à la note {y} ?'], x: String, y: String,
      nombre: ['Quelle note cet élève a-t-il obtenue au contrôle n° {x} ?', 'À quel contrôle cet élève a-t-il obtenu {y} sur 20 ?'], avant: ['', 'Contrôle n° '], apres: [' sur 20', ''], valeur: [Number, Number] },
    { intro: 'Ce graphique présente le périmètre d’un carré en fonction de la longueur de son côté.', trait: true,
      repere: { colonnes: 20, lignes: 20, pasX: 27, pasY: 16, x: tous(20, 4, function (r) { return String(r / 4); }), y: tous(20, 5, String), titreX: 'Côté du carré (cm)', titreY: 'Périmètre (cm)' },
      tirer: function (alea) {
        const l = MEP.fractions.jusqua(function () { return alea.parmi(6, rangs(20)).sort(function (a, b) { return a - b; }); }, function (v) { return v.every(function (r, i) { return !i || r - v[i - 1] >= 2; }); });
        return { x: l, y: l };
      },
      nomX: function (r) { return 'un côté de ' + cote(r) + ' cm'; }, nomY: function (r) { return 'un périmètre de ' + r + ' cm'; },
      point: ['Quel point permet de trouver le périmètre d’un carré de côté {x} cm ?', 'Quel point permet de trouver le côté d’un carré de périmètre {y} cm ?'], x: cote, y: String,
      nombre: ['Quel est le périmètre d’un carré de côté {x} cm ?', 'Quelle est la longueur du côté d’un carré de périmètre {y} cm ?'], avant: ['', ''], apres: [' cm', ' cm'], valeur: [Number, function (r) { return MEP.nb(r).divise(4); }],
      note: 'Sur l’axe horizontal, 1 cm est partagé en 4 : un carreau représente 0,25 cm.' },
    { intro: 'Ce graphique présente les ventes du journal du collège pendant six mois.', trait: true,
      repere: { colonnes: 7, lignes: 20, pasX: 76, pasY: 16, x: tous(6, 1, function (r) { return r ? ['sept.', 'oct.', 'nov.', 'déc.', 'janv.', 'févr.'][r - 1] : ''; }), y: tous(20, 5, function (r) { return String(10 * r); }), titreX: 'Mois', titreY: 'Nombre de journaux vendus' },
      tirer: function (alea) { return { x: rangs(6), y: [0].concat(alea.parmi(5, rangs(20))) }; },
      nomX: function (r) { return 'le mois ' + de(MOIS[r - 1]); }, nomY: function (r) { return 10 * r + ' journaux vendus'; },
      point: ['Quel point permet de trouver le nombre de journaux vendus au mois {x} ?', 'Quel point correspond au mois pendant lequel {y} journaux ont été vendus ?'], x: function (r) { return de(MOIS[r - 1]); }, y: function (r) { return String(10 * r); },
      nombre: ['Combien de journaux ont été vendus au mois {x} ?', 'Pendant quel mois a-t-on vendu {y} journaux ?'], avant: ['', ''], apres: [' journaux', ''], valeur: [function (r) { return 10 * r; }, null], choix: MOIS,
      note: 'Sur l’axe vertical, un carreau représente 10 journaux.' },
    { intro: 'Ce graphique présente l’évolution de la population d’une ville de 1900 à 2000.', trait: true,
      repere: { colonnes: 7, lignes: 20, pasX: 76, pasY: 16, x: tous(6, 1, function (r) { return r ? String(1880 + 20 * r) : ''; }), y: tous(20, 5, String), titreX: 'Année', titreY: 'Population (en milliers d’habitants)' },
      tirer: function (alea) { // d'une date à l'autre, au plus 8 000 habitants de différence
        return { x: rangs(6), y: MEP.fractions.jusqua(function () { return alea.parmi(6, rangs(20)); }, function (v) { return v.every(function (h, i) { return !i || Math.abs(h - v[i - 1]) <= 8; }); }) };
      },
      nomX: function (r) { return 'l’année ' + (1880 + 20 * r); }, nomY: function (r) { return T(1000 * r) + ' habitants'; },
      point: ['Quel point permet de trouver le nombre d’habitants en {x} ?', 'Quel point permet de trouver l’année où la ville comptait {y} habitants ?'], x: function (r) { return String(1880 + 20 * r); }, y: function (r) { return T(1000 * r); },
      nombre: ['Quel était le nombre d’habitants en {x} ?', 'En quelle année la ville comptait-elle {y} habitants ?'], avant: ['', 'En '], apres: [' habitants', ''], valeur: [function (r) { return 1000 * r; }, function (r) { return 1880 + 20 * r; }],
      note: 'L’axe vertical est gradué en milliers d’habitants : un carreau représente 1 000 habitants.' },
    { intro: 'Ce graphique présente la température extérieure relevée chaque jour à midi, pendant une semaine d’hiver.', trait: true, zero: 5,
      repere: { colonnes: 8, lignes: 10, pasX: 66, pasY: 30, x: tous(7, 1, function (r) { return r ? ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'][r - 1] : ''; }), y: tous(10, 1, function (r) { return (r < 5 ? '−' : '') + Math.abs(r - 5); }), titreX: 'Jour', titreY: 'Température (°C)' },
      tirer: function (alea) { return { x: rangs(7), y: alea.parmi(7, [0].concat(rangs(10))) }; },
      nomX: function (r) { return JOURS[r - 1]; }, nomY: function (r) { return 'la température ' + degres(r); },
      point: ['Quel point permet de trouver la température de {x} ?', 'Quel point correspond au jour où la température était de {y} ?'], x: function (r) { return JOURS[r - 1]; }, y: degres,
      nombre: ['Quelle était la température {x} ?', 'Quel jour la température était-elle de {y} ?'], avant: ['', ''], apres: [' °C', ''], valeur: [function (r) { return r - 5; }, null], choix: JOURS }
  ];
  const signe = function (n) { return n < 0 ? '−' + -n : String(n); };

  const exo = {
    id: '6N6s1ex2',
    titre: 'Lire un graphique',
    essais: 2,
    modules: ['nombres', 'champs', 'choix', 'quadrillage', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes'],
    remarques: { vide: 'Il faut répondre !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', annee: 'Une année s’écrit sans espace.' },
    messages: { faux: 'Faux !', milliers: 'Attention : l’axe vertical est gradué en milliers d’habitants !' },
    // q.g : graphique ; q.i : point ; q.sens : 0 si l'on part de l'axe horizontal, 1 de l'axe vertical
    tirer: function (numero, alea) {
      const g = (numero - 1) % 5, q = GRAPHIQUES[g].tirer(alea);
      q.g = g; q.lettre = numero <= 5; q.sens = alea.entier(0, 1);
      q.i = alea.entier(g === 2 && q.sens ? 1 : 0, q.x.length - 1); // aucun journal vendu en septembre
      return q;
    },
    genre: function (q) { const g = GRAPHIQUES[q.g]; return q.lettre ? 'lettre' : q.sens && g.choix ? 'nom' : q.g === 3 && q.sens ? 'annee' : q.g === 4 ? 'degres' : 'nombre'; },
    valeur: function (q) { return GRAPHIQUES[q.g].valeur[q.sens](q.sens ? q.x[q.i] : q.y[q.i]); },
    verifier: function (q, r) {
      const genre = exo.genre(q);
      if (!r || !r.trim()) return 'vide';
      if (genre === 'lettre' || genre === 'nom') return r === exo.solution(q) ? 'juste' : 'faux';
      const t = r.trim();
      if (genre === 'annee') return /^\d+$/.test(t) ? t === exo.solution(q) ? 'juste' : 'faux' : /^\d \d{3}$/.test(t) ? 'annee' : 'ecriture';
      if (genre === 'degres') {
        const n = t.replace(/-/, '−');
        return !/^[+−]?\d+$/.test(n) ? 'ecriture' : /^[+−]?0\d/.test(n) ? 'zeros' : n.replace(/^\+/, '').replace(/^−0$/, '0') === exo.solution(q) ? 'juste' : 'faux';
      }
      const code = MEP.fractions.verifierNombre(r, exo.valeur(q));
      return code === 'faux' && q.g === 3 && MEP.nb(t).egale(q.y[q.i]) ? 'milliers' : code;
    },
    solution: function (q) {
      const genre = exo.genre(q);
      return genre === 'lettre' ? LETTRES[q.i] : genre === 'nom' ? String(q.x[q.i]) : genre === 'annee' ? String(exo.valeur(q)) : genre === 'degres' ? signe(exo.valeur(q)) : MEP.saisi(exo.valeur(q));
    },
    exemples: function (q) {
      const genre = exo.genre(q), s = exo.solution(q);
      if (genre === 'lettre') return q.x.map(function (x, i) { return LETTRES[i]; }).filter(function (l) { return l !== s; }).map(function (l) { return [l, 'faux']; });
      if (genre === 'nom') return q.x.map(String).filter(function (n) { return n !== s; }).map(function (n) { return [n, 'faux']; });
      if (genre === 'annee') return [['1890', 'faux'], ['1 940', 'annee'], ['19,4', 'ecriture']];
      if (genre === 'degres') return [['8', 'faux'], [s === '0' ? '+1' : /^−/.test(s) ? s.slice(1) : '−' + s, 'faux'], ['1 2', 'ecriture'], ['03', 'zeros']];
      return MEP.fractions.exemplesNombre(exo.valeur(q)).concat(q.g === 3 ? [[String(q.y[q.i]), 'milliers']] : []);
    },
    autresJustes: function (q) { const s = exo.solution(q); return exo.genre(q) !== 'degres' ? [] : s === '0' ? ['−0', '+0'] : /^−/.test(s) ? [s.replace('−', '-')] : ['+' + s]; },
    explication: function (q) {
      const g = GRAPHIQUES[q.g], x = g.nomX(q.x[q.i]), y = g.nomY(q.y[q.i]), l = 'le point ' + LETTRES[q.i];
      const chemin = q.sens ? 'On part de l’axe vertical (' + y + ')' : 'On part de l’axe horizontal (' + x + ')', arrivee = q.sens ? x : y;
      return MEP.problemes6N5.blocs([chemin + ', et on suit les pointillés jusqu’au point' + (q.lettre ? ' : c’est ' + l + '.' : '. Puis on va jusqu’à l’autre axe : on lit ' + arrivee + '.')].concat(g.note && !q.lettre ? g.note : []));
    },
    consigne: function (q, champ) {
      const g = GRAPHIQUES[q.g], p = MEP.problemes6N5.p, t = (q.lettre ? g.point : g.nombre)[q.sens].replace('{x}', g.x(q.x[q.i])).replace('{y}', g.y(q.y[q.i]));
      if (q.lettre || exo.genre(q) === 'nom') return [p(g.intro), p(t), champ('reponse')];
      return [p(g.intro), p(t), p('Réponse : ' + g.avant[q.sens] + '{reponse}' + g.apres[q.sens], champ)];
    },
    saisie: function (q) {
      const genre = exo.genre(q), g = GRAPHIQUES[q.g];
      if (genre === 'lettre') return { type: 'choix', choix: q.x.map(function (x, i) { return [LETTRES[i], LETTRES[i]]; }), colonnes: 4 };
      if (genre === 'nom') return { type: 'choix', choix: g.choix.map(function (n, i) { return [String(i + 1), n]; }), colonnes: 2 };
      return { type: 'champs', touches: genre === 'degres' ? '1234567890+−'.split('') : MEP.TOUCHES.decimalEspaces, max: 7 };
    },
    figure: function (q, zone) {
      const g = GRAPHIQUES[q.g], points = q.x.map(function (x, i) { return [x, q.y[i]]; }), r = g.repere;
      const dessin = MEP.dessinerQuadrillage(zone, { colonnes: r.colonnes, lignes: r.lignes, pasX: r.pasX, pasY: r.pasY, repere: { x: r.x, y: r.y, titreX: r.titreX, titreY: r.titreY }, titre: 'Graphique. ' + g.intro,
        fond: function (parent, place) {
          if (g.zero) MEP.svg('path', { 'class': 'trait', d: 'M' + place(0, g.zero).join(' ') + 'L' + place(r.colonnes, g.zero).join(' ') }, parent);
          for (let k = 5; k < r.lignes; k += 5) MEP.svg('path', { 'class': 'carreaux fort', d: 'M' + place(0, k).join(' ') + 'L' + place(r.colonnes, k).join(' ') }, parent);
          if (g.trait) MEP.svg('path', { d: 'M' + (q.g === 1 ? [[0, 0], [20, 20]] : points).map(function (p) { return place(p[0], p[1]).join(' '); }).join('L'), style: 'fill:none;stroke:#5d7389;stroke-width:2' }, parent);
          MEP.formes(points.map(function (p) { return ['point', p]; }))(parent, place);
          if (q.lettre) points.forEach(function (p, i) { // la lettre se met du côté où la ligne ne passe pas
            const c = place(p[0], p[1]), avant = points[i - 1], apres = points[i + 1], creux = g.trait && q.g !== 1 && (avant && avant[1] > p[1] || apres && apres[1] > p[1]) && !(avant && avant[1] < p[1]) && !(apres && apres[1] < p[1]);
            const monte = q.g === 1 || g.trait && apres && apres[1] > p[1] && !creux;
            MEP.texteSvg(parent, c[0] + (monte ? -15 : creux ? 0 : 15), c[1] + (creux && p[1] * r.pasY >= 30 ? 20 : creux ? -30 : -16), LETTRES[i], 'lettre').setAttribute('data-ancre', c.join(' '));
          });
        } });
      const placer = function () { if (q.lettre) MEP.placerNoms(dessin.svg, { exclure: '.carreaux', dessus: MEP.svg('g', {}, dessin.svg) }); };
      placer();
      return { corriger: function () {
        const p = dessin.place(q.x[q.i], q.y[q.i]), o = dessin.place(0, 0);
        MEP.svg('path', { d: 'M' + p[0] + ' ' + o[1] + 'V' + p[1] + 'H' + o[0], style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, dessin.svg);
        placer();
      } };
    },
    aide: function (zone) {
      const p = MEP.problemes6N5.p;
      MEP.dessinerQuadrillage(zone, { colonnes: 5, lignes: 6, pasY: 26, pasX: 60, repere: { x: ['0', '1', '2', '3', '4', '5'], y: ['0', '5', '10', '15', '20', '25', '30'], titreX: 'Âge du chiot (mois)', titreY: 'Taille (cm)' }, titre: 'Exemple : à 3 mois, le chiot mesure 20 cm.',
        fond: function (parent, place) {
          const a = place(3, 0), b = place(3, 4), c = place(0, 4);
          MEP.svg('path', { d: 'M' + a.join(' ') + 'V' + b[1] + 'H' + c[0], style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, parent);
          MEP.formes([['point', [1, 2]], ['point', [2, 3]], ['point', [3, 4]], ['point', [4, 5]]])(parent, place);
        } });
      zone.append(p('Exemple : quelle est la taille du chiot à 3 mois ? On part de 3 sur l’axe horizontal, on monte jusqu’au point, puis on va jusqu’à l’axe vertical : on lit 20 cm.'),
        p('Pour trouver l’âge où il mesure 20 cm, on fait le chemin inverse : on part de l’axe vertical.'), p('Regarde ce que chaque axe représente, et ce que vaut un carreau.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
