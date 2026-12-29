# jsmathenpoche

Réécriture en JavaScript des exercices de **Mathenpoche**, le logiciel de mathématiques pour le collège publié en Flash par l'association [Sésamath](https://www.sesamath.net/) dans les années 2000 et devenu inutilisable avec la fin de Flash.

Projet indépendant : il n'est ni réalisé ni approuvé par Sésamath. Pour le service actuel de l'association, voir [mathenpoche.sesamath.net](https://mathenpoche.sesamath.net/).

## État

Les niveaux **6e et 5e sont complets** : 755 exercices réécrits. La 4e, la 3e et la 2nde sont en cours de réécriture.

**Niveau 6e** (370 exercices) :

- prise en main de l'interface (5) ;
- les instruments de géométrie : crayon, règle, équerre, rapporteur, règle-équerre et compas, à manipuler au doigt (6) ;
- droites, segments, demi-droites et cercles (29, chapitre complet) ;
- droites parallèles et perpendiculaires (22, chapitre complet) ;
- triangles et quadrilatères (35, chapitre complet) ;
- les angles (24, chapitre complet) ;
- symétrie axiale (23, chapitre complet) ;
- axes de symétrie, médiatrices et bissectrices (20, chapitre complet) ;
- pavés droits, patrons et volumes (17, chapitre complet) ;
- aires et périmètres (26, chapitre complet) ;
- les nombres entiers et décimaux (35, chapitre complet) ;
- opérations sur les entiers et divisibilité (38, chapitre complet) ;
- opérations sur les décimaux (34, chapitre complet) ;
- les fractions et les pourcentages (31, chapitre complet) ;
- proportionnalité (18, chapitre complet) ;
- tableaux et graphiques (7, chapitre complet).

**Niveau 5e** (385 exercices) :

- prise en main de l'interface et des instruments (11) ;
- symétrie centrale (28) ;
- triangles (29) ;
- parallélogrammes (43) ;
- aires et périmètres (30) ;
- angles (22) ;
- prismes et cylindres (27) ;
- priorités, distributivité (23) ;
- nombres fractionnaires (33) ;
- nombres relatifs (51) ;
- calcul littéral (36) ;
- proportionnalité (30) ;
- statistiques (22).

L'accueil liste tous les exercices, niveau par niveau.

Les tests ont été faits dans Chrome sur ordinateur, avec un tactile simulé. Aucun essai sur une vraie tablette n'a encore eu lieu.

## Lancer

Aucune installation ni compilation. Depuis la racine du dépôt :

```sh
python3 -m http.server 8792 --bind 127.0.0.1
```

puis ouvrir <http://127.0.0.1:8792/>. Tout fonctionne sans Internet.

Tests : `node tests/logique.js` (Node) et `node tests/navigateur.mjs` (Chrome sans fenêtre).

Pour écrire un exercice : [GUIDE.md](GUIDE.md) et [GUIDE-INSTRUMENTS.md](GUIDE-INSTRUMENTS.md) ; les composants plus récents (repère, solides, expressions, démonstrations…) sont décrits dans [guide-composants/](guide-composants/). Les scripts de `outils/` lisent les fichiers Flash d'origine, qui ne sont pas dans ce dépôt.

## Principes

- HTML, CSS et JavaScript natifs, sans bibliothèque, légers et utilisables au doigt.
- Aucun compte, aucun suivi : rien n'est envoyé ni enregistré.
- Le code d'origine sert de référence. Les écarts et les erreurs corrigées sont notés dans [LISEZMOI.md](LISEZMOI.md) et, exercice par exercice, dans [ecarts/](ecarts/).
- Les aides animées d'origine sont remplacées par des aides fixes.

## Licence et crédits

D'après Mathenpoche, © association Sésamath et ses auteurs, publié sous GNU GPL version 2 ou ultérieure. Les fichiers d'origine sont sur le [site d'archives de Sésamath](https://archives.mathenpoche.sesamath.net/).

Cette réécriture est distribuée sous [GNU GPL version 3](LICENSE) ou ultérieure.
