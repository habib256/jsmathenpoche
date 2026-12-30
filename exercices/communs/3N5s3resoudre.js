/*
 * 3N5s3resoudre.js — résoudre une inéquation, puis conclure (3N5s3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chaque fonction renvoie un temps (deroulement). r = { e: inéquation du premier degré, x: lettre, ordre: les quatre signes mélangés, de: énoncé d'origine s'il est différent }.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const reduit = function (t) { return MEP.lireFormule(t).code ? 'ecriture' : MEP.comparerExpressions(t, MEP.developper(t), { forme: 'reduite' }).code; };
  const produit = function (a, b) { return a.num * b.den === b.num * a.den; };

  const R = MEP.resoudre3N5 = {
    LETTRES: ['a', 'b', 'c', 'x', 'y', 'z'],
    MODULES: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations', 'exercices/communs/3N5s3resoudre'],
    // Un temps à partir d'une question de 3N5s1inequations
    question: function (s, plus) {
      const t = {};
      I().FONCTIONS.forEach(function (nom) { t[nom] = function (q, a) { return I()[nom](s, a); }; });
      t.saisie = I().saisie(s);
      return Object.assign(t, plus);
    },
    /* ---------- Résolution pas à pas ---------- */
    pas: function (r, avant) {
      return {
        consigne: function () { return (avant || []).concat(['Résous l’inéquation $' + r.e + '$. Choisis une opération à faire sur les deux membres, écris l’inéquation obtenue, et recommence jusqu’à isoler $' + r.x + '$.']).map(function (b) { return I().bloc(b); }); },
        saisie: { type: 'equations:pas', equation: r.e, controle: true },
        remarques: { vide: 'Il faut écrire au moins une ligne !', ecriture: 'Une ligne est mal écrite !', inacheve: 'C’est juste, mais ce n’est pas terminé : isole l’inconnue et simplifie le résultat !' },
        messages: { non_equivalente: 'Faux ! Une ligne n’a pas les mêmes solutions que l’inéquation.', sens: 'Faux ! Regarde bien le sens de l’inégalité !' },
        verifier: function (q, a) { return MEP.verifierPas(a, r.e).code; }, fautes: function (q, a) { return MEP.fautesPas(a, r.e); },
        solution: function () { return { pas: MEP.solutionPas(r.e) }; }, explication: 'On fait la même opération sur les deux membres. Le sens de l’inégalité change seulement quand on multiplie ou divise par un nombre strictement négatif.', // la résolution détaillée est montrée par le composant
        autresJustes: function () { const s = MEP.resoudre(r.e); return [{ pas: r.x + ' ' + s.signe + ' ' + s.valeur }, { pas: s.valeur + ' ' + I().contraire(s.signe) + ' ' + r.x }]; },
        exemples: function () { const s = MEP.resoudre(r.e); return [[{ pas: r.x + ' ' + I().contraire(s.signe) + ' ' + s.valeur }, 'sens'], [{ pas: r.x + ' ' + s.signe + ' 777' }, 'non_equivalente'], [{ pas: r.x + ' ' + s.signe }, 'ecriture'], [{ pas: r.e }, 'inacheve']]; }
      };
    },
    /* ---------- Conclusion : une phrase, puis l'axe ---------- */
    conclusion: function (r) {
      const s = MEP.resoudre(r.e), i = I(), diag = {}, de = r.de || r.e, but = i.intervalle(s.signe, s.valeur), conclu = '$' + r.x + ' ' + s.signe + ' ' + s.valeur + '$';
      r.ordre.forEach(function (k) { diag[k] = /[<≤]/.test(k) === /[<≤]/.test(s.signe) ? 'large' : 'sens'; });
      return [
        R.question({ bas: ['L’inéquation $' + de + '$ donne ' + conclu + '.', 'Les solutions de cette inéquation sont donc les nombres qui sont…'], choix: r.ordre.map(function (k) { return [k, i.phrase(k, s.valeur)]; }), bon: s.signe, diag: diag, corr: ['Les solutions sont les nombres ' + i.phrase(s.signe, s.valeur) + '.'] },
          { remarques: { vide: 'Il faut choisir une réponse !' }, messages: { sens: 'Faux ! Regarde bien le sens de l’inégalité !', large: 'Faux ! Distingue bien « strictement » et « ou égal » !' } }),
        { consigne: 'Représente les solutions sur l’axe : colorie la bonne partie et choisis le sens du crochet.', saisie: { type: 'equations:axe', bornes: [s.valeur] },
          remarques: { vide: 'Il faut compléter le graphique !', incomplet: 'Il manque le crochet ou la partie à colorier !' }, messages: { cote: 'Faux ! Ce n’est pas la bonne partie de l’axe !', crochets: 'Faux ! Regarde bien le sens du crochet !' },
          verifier: function (q, a) { const c = MEP.comparerIntervalles(a.axe, but); return c === 'faux' ? 'cote' : c; }, solution: { axe: but }, // 'faux' : tout l'axe est colorié
          exemples: function () { const v = i.machine(s.valeur); return [[']-∞;' + v + '[', '<'], [']-∞;' + v + ']', '≤'], [']' + v + ';+∞[', '>'], ['[' + v + ';+∞[', '≥']].filter(function (c) { return c[1] !== s.signe; }).map(function (c) { return [{ axe: c[0] }, /[<≤]/.test(c[1]) === /[<≤]/.test(s.signe) ? 'crochets' : 'cote']; }); },
          explication: function () { return (/[≤≥]/.test(s.signe) ? s.valeur + ' est une solution : le crochet est tourné vers la partie coloriée.' : s.valeur + ' n’est pas une solution : le crochet tourne le dos à la partie coloriée.').replace(/^(−?\d+)\/(\d+)/, 'La fraction $1/$2'); } }];
    },
    /* ---------- Mettre au même dénominateur ---------- */
    // f = { bas, forme: '({n1})/{d1} < ({n2})/{d2}', parts: [{ e: valeur exacte, n: numérateur, d: dénominateur }], commun: true si tous les dénominateurs doivent être égaux, x, corr }
    fractions: function (f) {
      const noms = f.parts.reduce(function (l, p, i) { return l.concat('n' + (i + 1), 'd' + (i + 1)); }, []), champs = {};
      noms.forEach(function (n) { champs[n] = n[0] === 'n' ? { max: 12, etiquette: 'Numérateur ' + n[1] } : { max: 3, etiquette: 'Dénominateur ' + n[1] }; });
      const solution = function (k) { return f.parts.reduce(function (o, p, i) { o['n' + (i + 1)] = k === 1 ? p.n : MEP.developper(k + '(' + p.n + ')'); o['d' + (i + 1)] = String(k * p.d); return o; }, {}); };
      const juger = function (a) {
        const lu = function (n) { return (a[n] || '').trim(); }, pleins = noms.filter(lu), sortie = function (code, fautes) { return { code: code, fautes: fautes || [] }; };
        if (pleins.length < noms.length) return sortie(pleins.length ? 'incomplet' : 'vide');
        const mal = noms.filter(function (n) { return n[0] === 'd' ? !/^−?\d+$/.test(lu(n)) : reduit(lu(n)) === 'ecriture'; });
        if (mal.length) return sortie('ecriture', mal);
        const den = noms.filter(function (n) { return n[0] === 'd'; }), nuls = den.filter(function (n) { return !/^[1-9]/.test(lu(n)); });
        if (nuls.length) return sortie('denominateur', nuls);
        if (f.commun && den.some(function (n) { return lu(n) !== lu('d1'); })) return sortie('denominateurs', den);
        const large = noms.filter(function (n) { return n[0] === 'n' && reduit(lu(n)) !== 'juste'; });
        if (large.length) return sortie('non_reduite', large);
        const faux = f.parts.map(function (p, i) { const e = MEP.polynome('(' + lu('n' + (i + 1)) + ')/' + lu('d' + (i + 1))).moins(p.e); return e.estNul() ? 0 : i + 1; }).filter(Boolean);
        return faux.length ? sortie('faux', faux.reduce(function (l, i) { return l.concat('n' + i, 'd' + i); }, [])) : sortie('juste');
      };
      return {
        consigne: function (q, champ) { return f.bas.concat(['$' + f.forme + '$']).map(function (b) { return MEP.html('p', {}, I().texte(b, champ)); }); },
        saisie: { type: 'expressions', lettres: [f.x], sans: ['²', '×', '(', ')', ','], champs: champs },
        remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Écriture incorrecte !', denominateur: 'Un dénominateur doit être un nombre entier strictement positif !', denominateurs: 'Tous les dénominateurs doivent être égaux !', non_reduite: 'Développe et réduis chaque numérateur !' },
        messages: { faux: 'Faux !' },
        verifier: function (q, a) { return juger(a).code; }, fautes: function (q, a) { return juger(a).fautes; },
        solution: function () { return solution(1); }, autresJustes: function () { return [solution(2), solution(3)]; }, explication: function () { return f.corr.map(function (b) { return I().bloc(b); }); },
        exemples: function () {
          const s = solution(1), avec = function (n, v) { const o = Object.assign({}, s); o[n] = v; return o; };
          const l = [[avec('n1', ''), 'incomplet'], [avec('n1', '777'), 'faux'], [avec('n2', '777'), 'faux'], [avec('n1', s.n1 + '+1−1'), 'non_reduite'], [avec('n1', s.n1 + '−'), 'ecriture'], [avec('d2', '0'), 'denominateur']];
          return f.commun ? l.concat([[avec('d2', '777'), 'denominateurs']]) : l;
        }
      };
    },
    /* ---------- Écrire l'inéquation sans fraction ---------- */
    // r : l'inéquation simplifiée ; bas, corr : blocs. Toute inéquation réduite de mêmes solutions, avec le signe écrit, est acceptée.
    simplifiee: function (r, bas, corr, justes) {
      const m = r.e.split(/ [<>≤≥] /), s = / ([<>≤≥]) /.exec(r.e)[1], but = MEP.polynome(m[0]).moins(m[1]);
      const juger = function (a) {
        const g = (a.g || '').trim(), d = (a.d || '').trim(), sortie = function (code, fautes) { return { code: code, fautes: fautes || [] }; };
        if (!g || !d) return sortie(g || d ? 'incomplet' : 'vide');
        const codes = { g: reduit(g), d: reduit(d) }, avec = function (c) { return ['g', 'd'].filter(function (n) { return codes[n] === c; }); };
        if (avec('ecriture').length) return sortie('ecriture', avec('ecriture'));
        const e = MEP.polynome(g).moins(d), k = e.terme(r.x), c = e.terme(''), K = but.terme(r.x), C = but.terme('');
        if (!k.num || !produit({ num: k.num * C.num, den: k.den * C.den }, { num: c.num * K.num, den: c.den * K.den })) return sortie('faux', ['g', 'd']);
        if (codes.g !== 'juste' || codes.d !== 'juste') return sortie('non_reduite', ['g', 'd'].filter(function (n) { return codes[n] !== 'juste'; }));
        return (k.num > 0) === (K.num > 0) ? sortie('juste') : sortie('sens', ['g', 'd']);
      };
      return {
        consigne: function (q, champ) { return bas.concat(['${g} ' + s + ' {d}$']).map(function (b) { return MEP.html('p', {}, I().texte(b, champ)); }); },
        saisie: { type: 'expressions', lettres: [r.x], sans: ['²', '×', '(', ')', ','], champs: { g: { max: 12, etiquette: 'Membre de gauche' }, d: { max: 12, etiquette: 'Membre de droite' } } },
        remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter les deux zones de saisie !', ecriture: 'Écriture incorrecte !', non_reduite: 'Développe et réduis chaque membre !' },
        messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens de l’inégalité !' },
        verifier: function (q, a) { return juger(a).code; }, fautes: function (q, a) { return juger(a).fautes; }, solution: { g: m[0], d: m[1] }, explication: function () { return corr.map(function (b) { return I().bloc(b); }); },
        autresJustes: function () { return [{ g: MEP.developper('2(' + m[0] + ')'), d: MEP.developper('2(' + m[1] + ')') }].concat(justes || []); },
        exemples: function () { return [[{ g: '', d: m[1] }, 'incomplet'], [{ g: m[0], d: '777' }, 'faux'], [{ g: m[1], d: m[0] }, 'sens'], [{ g: m[0] + '+1−1', d: m[1] }, 'non_reduite'], [{ g: m[0], d: m[1] + '−' }, 'ecriture']]; }
      };
    },
    aide: function (zone, l) {
      I().aide(zone, (l || []).concat(['On garde les mêmes solutions quand on ajoute ou soustrait un même nombre aux deux membres, ou quand on les multiplie ou divise par un même nombre strictement positif.', 'Si on multiplie ou divise les deux membres par un nombre strictement négatif, il faut changer le sens de l’inégalité.',
        'Exemple :', { pas: '−3t+5 < 26' }, 'Les solutions sont les nombres strictement supérieurs à −7 :', { axe: ']-7;+∞[' }, 'Avec ≤ ou ≥, la valeur limite est une solution : le crochet est tourné vers la partie coloriée.']));
    }
  };
  if (typeof module !== 'undefined') module.exports = R;
})(typeof window !== 'undefined' ? window : global);
