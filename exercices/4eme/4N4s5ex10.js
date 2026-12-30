/*
 * 4N4s5ex10.js — « Le problème de l'élastique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // AB = 10,5 cm ; AC + CB = 14,7 cm et l'angle en A est droit : AC = 3,6 cm et BC = 11,1 cm. 30 unités = 1 cm.
  const A = [180, 330], B = [495, 330], C = [180, 222];
  const M = function (g, n) { return g.mesure(n); };
  // Longueur affichée, en millimètres : la somme des deux mesures arrondies.
  const intact = function (g) { return Math.round(g.distance('A', 'C') / 3) + Math.round(g.distance('B', 'C') / 3) <= 147; };
  const droit = function (g) { return M(g, 'angle').egale(90); }, tendu = function (g) { return M(g, 'longueur').egale(MEP.nb('14,7')); };
  const FIGURE = function () {
    return {
      objets: {
        A: ['point', A[0], A[1]], B: ['point', B[0], B[1]], C: ['point', 369, 330],
        base: ['segment', 'A', 'B', { style: 'tirets' }],
        s1: ['segment', 'A', 'C', { style: '1', si: intact }], s2: ['segment', 'C', 'B', { style: '1', si: intact }],
        a: ['angle', 'C', 'A', 'B', { mesure: 'angle' }], casse: ['texte', 360, 30, 'L’élastique est cassé !', { si: function (g) { return !intact(g); } }],
        reussi: ['texte', 360, 30, 'Bravo ! L’élastique est bien placé.', { si: function (g) { return intact(g) && droit(g) && tendu(g); } }],
        mou: ['texte', 360, 30, 'L’angle est correct, mais l’élastique n’est pas assez tendu.', { si: function (g) { return droit(g) && !tendu(g) && intact(g); } }],
        deux: ['texte', 360, 30, 'L’élastique n’est pas assez tendu et l’angle est incorrect.', { si: function (g) { return intact(g) && !tendu(g) && !droit(g); } }],
        penche: ['texte', 360, 30, 'L’élastique est bien tendu, mais l’angle est incorrect.', { si: function (g) { return intact(g) && tendu(g) && !droit(g); } }]
      },
      mobiles: ['C'], pas: 3,
      mesures: [
        { nom: 'AC', valeur: function (g) { return g.distance('A', 'C'); }, unite: 'cm' }, { nom: 'BC', valeur: function (g) { return g.distance('B', 'C'); }, unite: 'cm' },
        { nom: 'longueur', calcul: function (v) { return v.AC.plus(v.BC); }, unite: 'cm' }, { nom: 'angle', valeur: function (g) { return g.angle('C', 'A', 'B'); }, unite: '°', arrondi: 1 }
      ]
    };
  };
  const nombre = function (t) { return MEP.lireNombre(t || '').valeur; };
  // À moins de 0,2 cm de la longueur exacte.
  const proche = function (n, b) { const e = n.moins(MEP.nb(b)); return e.compare(MEP.nb('0,2')) < 0 && e.compare(MEP.nb('−0,2')) > 0; };
  const vides = function (r) { const l = Object.keys(r), v = l.filter(function (n) { return !r[n]; }).length; return v ? (v === l.length ? 'vide' : 'incomplet') : ''; };
  const egal = function (t, a) { return MEP.comparerExpressions(t, a, { forme: 'libre' }).code === 'juste'; };
  const PIEGES = ['ecriture', 'parenthese', 'signes', 'lettres', 'relation'];
  // Écriture de AC et de BC selon le nom choisi : reponses[3].
  const noms = function (reponses) { return reponses[3].AC === 'x' ? { AC: 'x', BC: '14,7−x', x: '3,6' } : { AC: '14,7−x', BC: 'x', x: '11,1' }; };
  const carre = function (t) { return t === 'x' ? 'x²' : '(' + t + ')²'; };
  const pythagore = function (n) { return carre(n.AC) + '+10,5²=' + carre(n.BC); };
  // Triangle à l'échelle, avec les textes donnés sur [AC], [BC] et [AB].
  const triangle = function (zone, textes) {
    const svg = MEP.svg('svg', { viewBox: '60 120 520 260', role: 'img', style: 'width:100%;max-height:300px', 'aria-label': 'Triangle ABC rectangle en A' }, zone);
    MEP.svg('path', { d: 'M' + [A, B, C].map(function (p) { return p.join(' '); }).join('L') + 'Z', style: 'fill:#dbe9f7;stroke:#1c2733;stroke-width:2.5' }, svg);
    MEP.svg('path', { d: 'M196 330V314H180', style: 'fill:none;stroke:#1c2733;stroke-width:1.8' }, svg);
    MEP.lettre(166, 342, 'A', svg); MEP.lettre(512, 342, 'B', svg); MEP.lettre(174, 204, 'C', svg);
    [[textes[0], 168, 282, 'fin'], [textes[1], 345, 262, 'debut'], [textes[2], 337, 362, 'milieu']].forEach(function (t) { if (t[0]) svg.append(MEP.formuleSvg(t[0], { x: t[1], y: t[2], taille: 24, ancre: t[3], gras: true, couleur: '#0b4f9e' })); });
  };
  const ENONCE = ['Les extrémités A et B d’un élastique sont distantes de 10,5 cm.', 'On tire sur l’élastique en un point C, de façon à le tendre au maximum en formant un triangle ABC rectangle en A.', 'L’élastique se casse quand sa longueur dépasse 14,7 cm.'];
  const exo = {
    id: '4N4s5ex10',
    titre: 'Le problème de l’élastique',
    questions: 1,
    pointParTemps: true,
    essais: 2,
    large: true,
    modules: ['rapporteur', 'instruments', 'figure-dynamique', 'expressions', 'deroulement', 'nombres', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules', 'figures'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Une réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', lettres: 'Tu as employé une lettre qui ne convient pas !', relation: 'Il faut écrire une égalité, avec un signe = !' },
    messages: { faux: 'Faux !' },
    tirer: function () { return { probleme: 1 }; },
    consigne: function () { return ENONCE.map(function (t) { return MEP.html('p', {}, t); }); },
    temps: function () {
      const R = MEP.resultat4N4s5, F = R.F;
      return [
        // Placement non noté, comme dans l'original, mais à réussir pour continuer. Après trois « Suite » refusés, la bonne place est montrée.
        { titre: 'Tendre l’élastique', observer: true, reussir: true,
          consigne: [R.p('Déplace le point C pour que l’élastique, dessiné en trait plein, soit dans la position décrite : angle droit en A et longueur de 14,7 cm. Un texte t’annonce quand c’est réussi.'), R.p('Cette étape n’est pas notée, mais il faut la réussir. Ensuite, touche « Suite ».')],
          saisie: Object.assign({ type: 'figure-dynamique' }, FIGURE()),
          remarques: { vide: 'Déplace d’abord le point C !', casse: 'L’élastique est cassé : rapproche le point C du segment [AB] !', tension: 'L’élastique n’est pas assez tendu !', angle: 'L’angle en A n’est pas droit !', deux: 'L’élastique n’est pas assez tendu et l’angle en A n’est pas droit !' },
          verifier: function (q, r) {
            if (!r || !r.figure) return 'vide';
            const g = MEP.figureDe(FIGURE(), r.figure), d = droit(g), t = tendu(g);
            return !intact(g) ? 'casse' : d && t ? 'juste' : d ? 'tension' : t ? 'angle' : 'deux';
          },
          solution: function () { return { figure: MEP.ecrireFigure(FIGURE(), { C: C }) }; },
          figure: function (q, zone, champ) {
            zone.append(champ('figure'));
            let montree = false;
            return { refuser: function (fois) {
              if (fois < 3 || montree) return;
              montree = true;
              const g = MEP.svg('g', { style: 'pointer-events:none' }, zone.querySelector('svg'));
              MEP.svg('circle', { cx: C[0], cy: C[1], r: 16, fill: 'none', stroke: '#1d6b32', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g);
              MEP.svg('text', { x: C[0] - 26, y: C[1], dy: '.35em', style: 'font-size:18px;fill:#1d6b32;text-anchor:end' }, g, 'place de C');
              zone.append(R.p('Tu peux t’aider : la place du point C est entourée en pointillés. Amène le point C au centre de ce cercle.'));
            } };
          } },
        { titre: 'Mesurer',
          consigne: function (q, champ) { return [R.p('Mesure les longueurs AC et BC avec la règle graduée, en centimètres :'), R.p(['AC ≈ ', champ('AC'), ' cm']), R.p(['BC ≈ ', champ('BC'), ' cm'])]; },
          saisie: { type: 'champs', touches: '1234567890,'.split(''), champs: { AC: { max: 5, etiquette: 'Longueur AC en centimètres' }, BC: { max: 5, etiquette: 'Longueur BC en centimètres' } } },
          figure: function (q, zone) {
            const plan = MEP.creerPlan(zone, { outils: ['regle'], modes: [], objets: [{ type: 'segment', a: A, b: B }, { type: 'segment', a: A, b: C }, { type: 'segment', a: C, b: B }, { type: 'libre', points: [[196, 330], [196, 314], [180, 314]] },
              { type: 'point', p: A, nom: 'A', lettre: [-20, 24] }, { type: 'point', p: B, nom: 'B', lettre: [18, 24] }, { type: 'point', p: C, nom: 'C', lettre: [-16, -20] }] });
            return { bloquer: plan.bloquer };
          },
          messages: { faux: 'Tes mesures sont trop imprécises !' },
          verifier: function (q, r) {
            const v = vides(r), n = [nombre(r.AC), nombre(r.BC)];
            return v || (!n[0] || !n[1] ? 'ecriture' : proche(n[0], '3,6') && proche(n[1], '11,1') ? 'juste' : 'faux');
          },
          fautes: function (q, r) { return [['AC', '3,6'], ['BC', '11,1']].filter(function (t) { const n = nombre(r[t[0]]); return !n || !proche(n, t[1]); }).map(function (t) { return t[0]; }); },
          solution: function () { return { AC: '3,6', BC: '11,1' }; },
          explication: 'On place le zéro de la règle sur une extrémité du segment et on lit la graduation de l’autre extrémité.',
          autresJustes: function () { return [{ AC: '3,7', BC: '11,1' }, { AC: '3,6', BC: '11,2' }, { AC: '3,67', BC: '11,1' }, { AC: '3,6', BC: '11,17' }, { AC: '3,5', BC: '11' }]; },
          exemples: function () { return [[{ AC: '3,8', BC: '11,1' }, 'faux'], [{ AC: '11,1', BC: '3,6' }, 'faux'], [{ AC: '3,6', BC: '' }, 'incomplet']]; } },
        { titre: 'Traduire la longueur de l’élastique',
          consigne: function (q, champ) { return [R.p('Ces mesures sont peut-être approchées. On cherche maintenant les valeurs exactes par le calcul.'), R.p('L’élastique est tendu au maximum. Écris l’égalité entre sa longueur, exprimée avec deux longueurs de la figure, et sa valeur en centimètres :'), R.p(champ('reponse'))]; },
          saisie: { type: 'expressions', lettres: ['A', 'B', 'C'], avec: ['=', ','], sans: ['²'], max: 16, champs: { reponse: { etiquette: 'Égalité' } } },
          figure: function (q, zone) { triangle(zone, ['', '', '10,5']); },
          messages: { faux: 'Faux ! Quels segments l’élastique forme-t-il ?' },
          verifier: function (q, r) {
            if (!r) return 'vide';
            const c = MEP.comparerLongueurs(r, 'AC+CB=14,7', { mode: 'equivalente' }).code;
            return c === 'juste' || PIEGES.indexOf(c) >= 0 ? c : 'faux';
          },
          solution: 'AC+CB=14,7', explication: 'L’élastique va de A à C, puis de C à B. Sa longueur maximale est 14,7 cm.',
          autresJustes: function () { return ['14,7=BC+CA', 'BC+AC=14,7', 'AC=14,7−CB']; },
          exemples: function () { return [['AB+BC=14,7', 'faux'], ['AC+CB=10,5', 'faux'], ['AC+CB', 'relation'], ['AC+=14,7', 'ecriture']]; } },
        { titre: 'Choisir l’inconnue',
          consigne: function (q, champ) { return [R.p(['Nomme ', F('x'), ' l’une des deux longueurs AC ou BC, puis exprime l’autre en fonction de ', F('x'), ' :']), R.p(['AC = ', champ('AC')]), R.p(['BC = ', champ('BC')])]; },
          saisie: { type: 'expressions', lettres: ['x'], avec: [','], sans: ['²'], max: 10, champs: { AC: { etiquette: 'Longueur AC' }, BC: { etiquette: 'Longueur BC' } } },
          messages: { nom: 'L’une des deux longueurs AC ou BC doit être nommée x !', BC: 'L’expression de BC en fonction de x est fausse !', AC: 'L’expression de AC en fonction de x est fausse !' },
          verifier: function (q, r) {
            const v = vides(r);
            if (v) return v;
            const g = [r.AC, r.BC].map(function (t) { return MEP.comparerExpressions(t, 'x', { forme: 'libre', lettres: ['x'] }).code; }).filter(function (c) { return PIEGES.indexOf(c) >= 0; })[0];
            if (g) return g;
            const a = egal(r.AC, 'x'), b = egal(r.BC, 'x');
            return !a && !b ? 'nom' : a ? (egal(r.BC, '14,7−x') ? 'juste' : 'BC') : egal(r.AC, '14,7−x') ? 'juste' : 'AC';
          },
          fautes: function (q, r) { const c = this.verifier(q, r); return c === 'nom' ? ['AC', 'BC'] : c === 'juste' ? [] : [c]; },
          solution: { AC: 'x', BC: '14,7−x' }, explication: ['Comme AC + CB = 14,7, l’autre longueur est ', F('14,7−x'), '.'],
          autresJustes: function () { return [{ AC: '14,7−x', BC: 'x' }]; },
          exemples: function () { return [[{ AC: 'x', BC: 'x+14,7' }, 'BC'], [{ AC: '10,5−x', BC: 'x' }, 'AC'], [{ AC: '3,6', BC: '11,1' }, 'nom'], [{ AC: 'x', BC: '' }, 'incomplet']]; } },
        { titre: 'Mettre en équation',
          consigne: function (q, champ) { return [R.p(['Le triangle ABC est rectangle en A. Écris une équation d’inconnue ', F('x'), ' :']), R.p(champ('reponse'))]; },
          saisie: { type: 'expressions', lettres: ['x'], avec: [',', '='], max: 34, champs: { reponse: { etiquette: 'Équation' } } },
          figure: function (q, zone, champ, reponses) { const n = noms(reponses); triangle(zone, [n.AC, n.BC, '10,5']); },
          remarques: { valeur: 'Écris une équation, pas une valeur de x !' },
          messages: { faux: 'Faux ! Quelle propriété relie les longueurs des côtés d’un triangle rectangle ?', hypotenuse: 'Faux ! L’hypoténuse est le côté opposé à l’angle droit !' },
          verifier: function (q, r, reponses) {
            if (!r) return 'vide';
            const n = noms(reponses), c = MEP.comparerEgalites(r, pythagore(n), { mode: 'equivalente', lettres: ['x'], pieges: { hypotenuse: 'x²+(14,7−x)²=10,5²' } }).code;
            return /^(x=[0-9,]+|[0-9,]+=x)$/.test(r) ? 'valeur' : ['juste', 'hypotenuse'].concat(PIEGES).indexOf(c) >= 0 ? c : 'faux';
          },
          solution: function (q, reponses) { return pythagore(noms(reponses)); },
          explication: function (q, reponses) { return ['D’après le théorème de Pythagore, ', F('AC²+AB²=BC²'), ', donc ', F(pythagore(noms(reponses))), '.']; },
          autresJustes: function (q, reponses) { const n = noms(reponses); return [carre(n.BC) + '=110,25+' + carre(n.AC), carre(n.BC) + '−' + carre(n.AC) + '=10,5²', '10,5²=' + carre(n.BC) + '−' + carre(n.AC), '−10,5²=' + carre(n.AC) + '−' + carre(n.BC)]; },
          exemples: function (q, reponses) { const n = noms(reponses); return [['x²+(14,7−x)²=10,5²', 'hypotenuse'], [n.AC + '+10,5=' + n.BC, 'faux'], ['x=' + n.x, 'valeur'], ['x²+10,5²', 'relation']]; } },
        { titre: 'Résoudre',
          consigne: function (q, champ, reponses) {
            return [R.p('Résous cette équation, puis donne les deux longueurs. Tu peux chercher sur une feuille.'), R.p(F(pythagore(noms(reponses)))), R.p(['Rappel : ', F('(14,7−x)² = (14,7−x)(14,7−x)'), '.']), R.p([F('x'), ' = ', champ('x')]), R.p(['AC = ', champ('AC'), ' cm']), R.p(['BC = ', champ('BC'), ' cm'])];
          },
          saisie: { type: 'champs', touches: '1234567890,'.split(''), champs: { x: { max: 6, etiquette: 'Valeur de x' }, AC: { max: 6, etiquette: 'Longueur AC en centimètres' }, BC: { max: 6, etiquette: 'Longueur BC en centimètres' } } },
          verifier: function (q, r, reponses) {
            const v = vides(r);
            if (v) return v;
            if (!nombre(r.x) || !nombre(r.AC) || !nombre(r.BC)) return 'ecriture';
            return this.fautes(q, r, reponses).length ? 'faux' : 'juste';
          },
          fautes: function (q, r, reponses) { const s = this.solution(q, reponses); return ['x', 'AC', 'BC'].filter(function (c) { const n = nombre(r[c]); return !n || !n.egale(nombre(s[c])); }); },
          solution: function (q, reponses) { return { x: noms(reponses).x, AC: '3,6', BC: '11,1' }; },
          explication: function (q, reponses) {
            const n = noms(reponses), a = n.AC === 'x';
            return ['On développe ', F('(14,7−x)²'), ' et on réduit :', MEP.resultat4N4s5.equations((a ? ['x²+110,25=216,09−29,4x+x²', '29,4x=216,09−110,25', '29,4x=105,84', 'x=105,84÷29,4', 'x=3,6'] : ['216,09−29,4x+x²+110,25=x²', '29,4x=216,09+110,25', '29,4x=326,34', 'x=326,34÷29,4', 'x=11,1'])),
              'L’autre longueur est ' + (a ? '14,7 − 3,6 = 11,1' : '14,7 − 11,1 = 3,6') + ' cm.'];
          },
          exemples: function (q, reponses) { const x = noms(reponses).x; return [[{ x: x, AC: '11,1', BC: '3,6' }, 'faux'], [{ x: x === '3,6' ? '11,1' : '3,6', AC: '3,6', BC: '11,1' }, 'faux'], [{ x: x, AC: '3,6', BC: '' }, 'incomplet']]; } }
      ];
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Exemple avec d’autres nombres : un triangle EFG est rectangle en E, EF = 4 cm et EG + GF = 8 cm. On cherche EG et GF.'),
        R.liste([
          ['On choisit l’inconnue : EG = ', F('k'), ', donc GF = ', F('8−k'), '.'],
          ['On écrit l’égalité de Pythagore. L’hypoténuse est [GF], le côté opposé à l’angle droit : ', F('k²+4² = (8−k)²'), '.'],
          'On développe, puis on résout :'
        ]),
        MEP.resultat4N4s5.equations(['k²+16=(8−k)(8−k)', 'k²+16=64−8k−8k+k²', '16k=64−16', '16k=48', 'k=3']),
        R.p('Donc EG = 3 cm et GF = 8 − 3 = 5 cm.'),
        R.p('Pour déplacer le point C, fais-le glisser ou emploie les flèches. La longueur de l’élastique et l’angle sont affichés au-dessus de la figure.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
