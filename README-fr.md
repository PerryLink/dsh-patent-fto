<div align="center">

# dsh-patent-fto

**Plugin BYOD hors ligne d'analyse préliminaire de brevets et FTO pour DSH : porte de confidentialité Art. 19, routage des 3 types de brevets chinois, matrice de caractéristiques techniques et citations X/Y**

> Conçu pour Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Fonctionnalités principales

- **Porte de confidentialité Art. 19** : `patent_fto_preflight_check` bloque toute requête externe non autorisée sur une invention non déposée et impose `offline-byod`.
- **Analyse BYOD hors ligne** : `patent_fto_analyze_byod` traite vos exports locaux CSV/JSON (PatSnap, IncoPat, Espacenet) sans quitter la machine.
- **Routage et matrice de caractéristiques** : Produit une matrice préliminaire littérale/équivalence et des pistes de citations X/Y.
- **Sous-chemin optionnel EPO OPS encadré** : `dsh-patent-fto/epo-ops` impose `ART19_CONFIDENTIALITY_BLOCK`, un plafond de `3.5 Go/semaine` et des requêtes CQL nettoyées.

## Démarrage rapide

Installez le plugin dans votre profil DSH :

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

Dans une session DSH, exécutez `patent_fto_preflight_check`, puis transmettez `technicalFeatures` et vos données CSV/JSON locales à `patent_fto_analyze_byod`.

## Liste des outils

| Outil | Périmètre | Description |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | Lecture seule locale | Vérifie l'état de revue de confidentialité et arbitre `offline-byod` vs `external-ops` |
| `patent_fto_analyze_byod` | Lecture seule locale | Analyse les exports JSON/CSV locaux pour générer la matrice de caractéristiques et les pistes X/Y |

## Configuration

Le mode BYOD par défaut est sans configuration (`config: {}` dans `cordis.patch.yml`), sans clé API ni requête réseau. Voir [docs/configuration.md](docs/configuration.md) pour les paramètres et en-têtes CSV.

## Sécurité et isolation

- **Par défaut `network:none` et `credentials:none`** : Le filtrage BYOD s'exécute entièrement hors ligne.
- **Garde-fou Art. 19 obligatoire** : Le pré-contrôle et l'adaptateur optionnel `epo-ops` appliquent le blocage de confidentialité.
- **Hors avis juridique** : Les sorties sont des aides internes préliminaires et **ne constituent pas un avis juridique FTO formel**.

## Documentation et licence

- Schémas et en-têtes CSV : [docs/configuration.md](docs/configuration.md)
- Textes de marché : [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Scénario de captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : [LICENSE](LICENSE)
