# jsmathenpoche

Réécriture en JavaScript des exercices de **Mathenpoche**, le logiciel de mathématiques pour le collège publié en Flash par l'association [Sésamath](https://www.sesamath.net/) dans les années 2000 et devenu inutilisable avec la fin de Flash.

Projet indépendant : il n'est ni réalisé ni approuvé par Sésamath. Pour le service actuel de l'association, voir [mathenpoche.sesamath.net](https://mathenpoche.sesamath.net/).

## État

**En cours, niveau 6e.** Trois exercices du chapitre « Angles » sont disponibles, sur 370 à réécrire :

- Nommer un angle ;
- Mesurer un angle au degré près, avec un rapporteur à déplacer et à tourner au doigt ;
- Reconnaître un angle aigu, droit ou obtus d'après sa mesure.

Les tests ont été faits dans Chrome sur ordinateur, avec un tactile simulé. Aucun essai sur une vraie tablette n'a encore eu lieu.

## Lancer

Aucune installation ni compilation. Depuis la racine du dépôt :

```sh
python3 -m http.server 8792 --bind 127.0.0.1
```

puis ouvrir <http://127.0.0.1:8792/>. Tout fonctionne sans Internet.

Tests de logique : `node tests/logique.js`

## Principes

- HTML, CSS et JavaScript natifs, sans bibliothèque, légers et utilisables au doigt.
- Aucun compte, aucun suivi : rien n'est envoyé ni enregistré.
- Le code d'origine sert de référence. Les écarts et les erreurs corrigées sont notés dans [NOTES.md](NOTES.md).
- Les aides animées d'origine sont remplacées par des aides fixes.

## Licence et crédits

D'après Mathenpoche, © association Sésamath et ses auteurs, publié sous GNU GPL version 2 ou ultérieure. Les fichiers d'origine sont sur le [site d'archives de Sésamath](https://archives.mathenpoche.sesamath.net/).

Cette réécriture est distribuée sous [GNU GPL version 3](LICENSE) ou ultérieure.
