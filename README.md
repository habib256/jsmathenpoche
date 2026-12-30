# jsmathenpoche

**1 777 exercices interactifs de mathématiques, de la 6e à la 2nde, à utiliser directement dans le navigateur.**

## [Ouvrir les exercices](https://habib256.github.io/jsmathenpoche/)

On choisit son niveau, puis un chapitre, puis un exercice. Sans compte et sans installation, sur ordinateur ou tablette. Aucune réponse n'est envoyée ni enregistrée.

| Niveau | Exercices | Chapitres |
|---|---:|---|
| [6e](https://habib256.github.io/jsmathenpoche/?niveau=6eme) | 370 | entiers et décimaux, entiers et opérations, décimaux et opérations, fractions, proportionnalité, statistiques ; éléments de géométrie, droites, triangles, quadrilatères, angles, symétrie axiale, axes de symétrie, espace, aires et périmètres |
| [5e](https://habib256.github.io/jsmathenpoche/?niveau=5eme) | 385 | priorités, distributivité, nombres fractionnaires, nombres relatifs, calcul littéral, proportionnalité, statistiques ; symétrie centrale, triangles, parallélogrammes, aires et périmètres, angles, prismes et cylindres |
| [4e](https://habib256.github.io/jsmathenpoche/?niveau=4eme) | 469 | relatifs, fractions, puissances, calcul littéral, équations, ordre, proportionnalité, statistiques ; triangle rectangle, triangles et parallèles, distances et tangentes, cosinus, pyramides et cônes, compléments |
| [3e](https://habib256.github.io/jsmathenpoche/?niveau=3eme) | 383 | arithmétique, calcul littéral, équations, racines carrées, systèmes d'équations, inégalités, inéquations, puissances, grandeurs, notion de fonction, fonctions affines, statistiques ; théorème de Thalès, trigonométrie, espace, angles, polygones |
| [2nde](https://habib256.github.io/jsmathenpoche/?niveau=2nde) | 170 | fonctions (découverte), fonctions (généralités) ; triangles, vecteurs, repérage, configurations du plan |

La 6e, la 5e, la 4e et la 3e commencent aussi par un didacticiel : l'interface et les instruments de géométrie.

## D'où viennent ces exercices

C'est une réécriture en JavaScript de **Mathenpoche**, le logiciel publié en Flash par l'association [Sésamath](https://www.sesamath.net/) dans les années 2000, devenu inutilisable avec la fin de Flash.

Projet indépendant : il n'est ni réalisé ni approuvé par Sésamath. Pour le service actuel de l'association, voir [mathenpoche.sesamath.net](https://mathenpoche.sesamath.net/).

Le programme d'origine sert de référence. Les erreurs corrigées et les différences sont notées dans [LISEZMOI.md](LISEZMOI.md) et, chapitre par chapitre, dans [ecarts/](ecarts/). Les aides animées sont remplacées par des aides fixes. Les énoncés suivent les programmes scolaires des années 2000, pas les programmes actuels.

## Donner un lien aux élèves

- Un niveau : `https://habib256.github.io/jsmathenpoche/?niveau=4eme` (`6eme`, `5eme`, `4eme`, `3eme`, `2nde`)
- Un exercice : `https://habib256.github.io/jsmathenpoche/exercice.html?id=4N1s1ex1`
- Le même tirage pour toute la classe : ajouter `&graine=12` (n'importe quel nombre)

## Utiliser sans Internet

Télécharger le dépôt, puis, depuis son dossier :

```sh
python3 -m http.server 8792 --bind 127.0.0.1
```

et ouvrir <http://127.0.0.1:8792/>. Rien n'est chargé depuis Internet.

## Ce qui a été testé

Chaque exercice passe un contrôle automatique de ses questions et de ses réponses, et s'ouvre sans erreur dans Chrome. Des parties entières ont été jouées automatiquement pour une partie des exercices, dans toutes les séries, avec un toucher simulé. **Aucun essai n'a encore eu lieu sur une vraie tablette ni en classe.** Une erreur ? [La signaler](https://github.com/habib256/jsmathenpoche/issues).

## Pour les développeurs

HTML, CSS et JavaScript natifs, sans bibliothèque ni compilation.

- `exercices/<niveau>/<id>.js` : un fichier par exercice ; `exercices/communs/` : code partagé.
- `moteur.js` et les autres fichiers de la racine : le moteur et ses composants (géométrie, formules, repères, solides…).
- [GUIDE.md](GUIDE.md) et [GUIDE-INSTRUMENTS.md](GUIDE-INSTRUMENTS.md) : écrire un exercice ; [guide-composants/](guide-composants/) : chaque composant.
- `node tests/logique.js` et `node tests/navigateur.mjs` (Chrome sans fenêtre) : les tests, avec des identifiants d'exercices si l'on veut.
- `outils/` lit les fichiers Flash d'origine, qui ne sont pas dans ce dépôt.

## Licence et crédits

D'après Mathenpoche, © association Sésamath et ses auteurs, publié sous GNU GPL version 2 ou ultérieure. Les fichiers d'origine sont sur le [site d'archives de Sésamath](https://archives.mathenpoche.sesamath.net/).

Cette réécriture est distribuée sous [GNU GPL version 3](LICENSE) ou ultérieure.
