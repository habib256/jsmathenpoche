/*
 * 5G5s1ex6.js — « Perpendiculaires à une droite (ter) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2codages', 'exercices/communs/6G2proprietes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    // Propriété 2 (deux perpendiculaires à une même droite) puis 3 (une perpendiculaire à l'une de deux parallèles), et les figures possibles, de 4 à 6 droites.
    const QUESTIONS = [[2, ['maison', 'quadrilatere']], [2, ['poutre', 'cadre']], [3, ['parallelogramme', 'trapeze']], [3, ['equerre', 'triangle']], [3, ['drapeau', 'grandL']]];
    const SONT = { par: ' sont parallèles', perp: ' sont perpendiculaires' }, SIGNES = { par: ' // ', perp: ' ⟂ ' };
    const cles = function (t) { return t.map(MEP.g2.cleFait); };
    const lire = function (texte) { const m = texte.split(':'), p = m[1].split('-').map(Number); return [m[0], p[0], p[1]]; };

    const exo = {
      id: '5G5s1ex6',
      titre: 'Perpendiculaires à une droite (ter)',
      questions: 5,
      essais: 2,
      modules: MODULES,
      remarques: { vide: 'Code la figure avant de valider !', incomplet: 'Ta réponse est incomplète ! Il faut deux données, puis la conclusion.' },
      messages: { conclusion: 'Tes données sont justes ! Mais ce n’est pas la conclusion que donne la propriété.', echange: 'Une de tes données n’est pas dans l’énoncé : c’est la conclusion !', faux: 'Tes données ne sont pas celles de l’énoncé !' },
      tirer: function (numero, alea) {
        const g2 = MEP.g2, s = QUESTIONS[numero - 1], q = { figure: g2.codee(alea.un(s[1]), s[0], g2.variante(alea), { L: g2.LONGUEUR, H: g2.HAUTEUR, marge: 62 }) };
        q.lettres = g2.lettrer(alea, q.figure);
        q.faits = alea.un(g2.deductions(q.figure));
        q.enonce = q.faits.slice(0, 2).map(function (f) { return alea.melange([f[1], f[2]]).map(function (d) { return g2.nomDe(alea, q, d); }); });
        return q;
      },
      solution: function (q) { const c = cles(q.faits); return { donnees: c.slice(0, 2).sort().join(' '), conclusion: c[2] }; },
      verifier: function (q, r) {
        const s = exo.solution(q), d = r.donnees ? r.donnees.split(' ') : [];
        if (!d.length && !r.conclusion) return 'vide';
        if (d.length < 2 || !r.conclusion) return 'incomplet';
        if (r.donnees === s.donnees) return r.conclusion === s.conclusion ? 'juste' : 'conclusion';
        return d.indexOf(s.conclusion) >= 0 ? 'echange' : 'faux';
      },
      exemples: function (q) {
        const s = exo.solution(q), d = s.donnees.split(' '), f = q.faits[2];
        const n = q.figure.propriete === 1 ? '0-3' : MEP.g2.cle(q.figure.propriete === 2 ? 0 : 1 - q.figure.droit, 2), autre = q.figure.propriete === 1 ? 'par:' + n : q.figure.propriete === 2 ? 'par:0-2' : 'par:' + n;
        return [[{ donnees: s.donnees, conclusion: '' }, 'incomplet'], [{ donnees: s.donnees, conclusion: autre }, 'conclusion'],
          [{ donnees: [d[0], s.conclusion].sort().join(' '), conclusion: d[1] }, 'echange'], [{ donnees: [d[0], autre].sort().join(' '), conclusion: s.conclusion }, 'faux']];
      },
      consigne: function (q) {
        const h = MEP.html, e = q.enonce, f = q.faits;
        return [h('p', {}, h('strong', {}, 'Énoncé')), h('p', {}, f[0][0] === f[1][0] && f[0][0] === 'perp'
          ? 'Les droites ' + e[0][0] + ' et ' + e[0][1] + SONT.perp + ', ainsi que les droites ' + e[1][0] + ' et ' + e[1][1] + '.'
          : f.slice(0, 2).map(function (x, i) { return 'Les droites ' + e[i][0] + ' et ' + e[i][1] + SONT[x[0]] + '.'; }).join(' ')),
        MEP.g2.encadre(q.figure.propriete), h('p', {}, 'Code sur la figure les deux données de l’énoncé, puis la conclusion que donne la propriété.')];
      },
      explication: function (q) { return MEP.g2.demonstration(q); },
      saisie: [],
      figure: function (q, zone) {
        const g2 = MEP.g2, h = MEP.html, droites = q.figure.droites, places = ['', '', ''], NOMS = ['Donnée 1', 'Donnée 2', 'Conclusion'];
        let outil = 'par', premiere = -1, bloque = false;
        const nom = function (i) { return g2.nomSimple(q, i); };
        const outils = ['par', 'perp'].map(function (n) {
          return g2.bouton(g2.riche(n === 'par' ? '//  parallèles' : '⟂  perpendiculaires'), function () { if (!bloque) { outil = n; premiere = -1; afficher(''); } }, { 'data-outil': n });
        });
        const cases = places.map(function (x, i) {
          const b = g2.bouton('', function () { if (!bloque && places[i]) { places[i] = ''; premiere = -1; afficher(''); } }, { 'data-place': i });
          b.removeAttribute('aria-pressed');
          b.style.minHeight = '52px';
          return b;
        });
        const etat = h('p', { 'class': 'mode', role: 'status', style: 'margin:4px 8px;min-height:1.35em' }, '');
        const grille = function (n, l) { return h('div', { role: 'group', style: 'display:grid;grid-template-columns:repeat(' + n + ',1fr);grid-gap:6px;padding:4px' }, l); };
        zone.append(grille(2, outils), etat);
        const svg = g2.feuille(zone, g2.HAUTEUR, 'Figure à coder : ' + droites.length + ' droites'), dessin = MEP.svg('g', {}, svg);
        zone.append(grille(3, cases));
        const reponse = function () { return { donnees: places.slice(0, 2).filter(Boolean).sort().join(' '), conclusion: places[2] }; };
        const elements = g2.toucher(svg, droites, function (i) { return 'Droite ' + nom(i); }, function (i) {
          if (bloque) return;
          let texte = '';
          if (premiere < 0) premiere = i;
          else if (premiere === i) premiere = -1;
          else {
            const c = outil + ':' + g2.cle(premiere, i), p = g2.croisement(droites[premiere], droites[i]), libre = places.indexOf('');
            if (places.indexOf(c) >= 0) texte = 'Ce codage est déjà fait.';
            else if (outil === 'perp' && (!p || g2.loin(p, droites[premiere]) > 1 || g2.loin(p, droites[i]) > 1)) texte = 'Ces deux droites ne se coupent pas sur la figure : impossible de coder un angle droit.';
            else if (libre < 0) texte = 'Pour changer un codage, touche-le d’abord sous la figure : il s’efface.';
            else places[libre] = c;
            premiere = -1;
          }
          afficher(texte);
        });
        const afficher = function (texte) {
          const faits = places.filter(Boolean).map(lire), familles = [];
          faits.filter(function (f) { return f[0] === 'par'; }).forEach(function (f) {
            const t = familles.filter(function (x) { return x.indexOf(f[1]) >= 0 || x.indexOf(f[2]) >= 0; });
            const tout = t.reduce(function (l, x) { familles.splice(familles.indexOf(x), 1); return l.concat(x); }, []).concat([f[1], f[2]]);
            familles.push(tout.filter(function (d, i) { return tout.indexOf(d) === i; }));
          });
          outils.forEach(function (b) { b.setAttribute('aria-pressed', String(!bloque && b.getAttribute('data-outil') === outil)); });
          MEP.vider(dessin);
          if (premiere >= 0) MEP.trait(droites[premiere].a, droites[premiere].b, dessin).setAttribute('style', 'stroke:#f3b84b;stroke-width:13');
          g2.dessiner(null, droites, { svg: dessin, points: q.figure.points, lettres: q.lettres, familles: familles, droits: faits.filter(function (f) { return f[0] === 'perp'; }).map(function (f) { return [f[1], f[2]]; }), pastilles: function () { return true; } });
          cases.forEach(function (b, i) {
            const f = places[i] && lire(places[i]);
            MEP.vider(b);
            b.append(h('span', { style: 'font-size:15px;line-height:1.3' }, [h('strong', {}, NOMS[i]), h('br', {})].concat(f ? g2.riche(nom(f[1]) + SIGNES[f[0]] + nom(f[2])) : '…')));
            b.setAttribute('aria-label', NOMS[i] + ' : ' + (f ? nom(f[1]) + ' et ' + nom(f[2]) + SONT[f[0]] + '. Toucher pour effacer.' : 'à coder'));
          });
          elements.forEach(function (e, i) { e.setAttribute('aria-label', 'Droite ' + nom(i) + (i === premiere ? ', choisie' : '')); });
          const n = places.indexOf('');
          etat.textContent = texte || (bloque ? '' : premiere >= 0 ? 'Droite ' + nom(premiere) + ' choisie. Touche la seconde.' : n < 0 ? 'Tu peux valider.' : NOMS[n] + ' : choisis le codage, puis touche les deux droites.');
          svg.setAttribute('data-codes', JSON.stringify(reponse()));
        };
        afficher('');
        return {
          lire: reponse,
          corriger: function () { cles(q.faits).forEach(function (c, i) { places[i] = c; }); premiere = -1; afficher(''); },
          bloquer: function () { bloque = true; premiere = -1; afficher(''); }
        };
      },
      aide: function (zone) {
        const h = MEP.html, g2 = MEP.g2;
        zone.append(h('p', {}, 'Les données sont dans l’énoncé. Pour chacune, choisis le codage « parallèles » ou « perpendiculaires », puis touche les deux droites.'),
          h('p', {}, 'La conclusion n’est pas dans l’énoncé : c’est la propriété qui la donne, après « alors ».'), h('p', {}, 'Pour enlever un codage, touche-le sous la figure.'));
        g2.aideProprietes(zone, [2, 3]);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
