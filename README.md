## Architecture des pages

Les routes suivent la structure de dossiers de Next.js App Router.
`[slug]` et `[id]` sont des segments dynamiques.

### Site public

| URL | Description |
|-----|-------------|
| `/` | Accueil |
| `/histoire` | Histoire de l'observatoire |
| `/equipe` | L'équipe |
| `/agenda` | Agenda des événements |
| `/ciel-du-mois` | Éphémérides (placeholder MVP) |
| `/galerie` | Galerie photos |
| `/articles` | Liste des articles |
| `/articles/[slug]` | Détail d'un article |
| `/venir` | Informations pratiques |
| `/contact` | Formulaire de contact |
| `/soutenir` | Faire un don |
| `/mentions-legales` | Mentions légales |
| `/cgu` | Conditions générales d'utilisation |
| `/politique-de-confidentialite` | Politique de confidentialité |

### Backoffice (accès restreint)

| URL | Description |
|-----|-------------|
| `/backoffice/login` | Connexion |
| `/backoffice/dashboard` | Tableau de bord |
| `/backoffice/articles` | Liste des articles |
| `/backoffice/articles/nouveau` | Créer un article |
| `/backoffice/articles/[slug]` | Éditer un article |
| `/backoffice/messages` | Messages reçus |
| `/backoffice/messages/[id]` | Détail d'un message |
| `/backoffice/profil` | Mon profil |
| `/backoffice/comptes` | Gestion des comptes (superadmin) |
| `/backoffice/comptes/nouveau` | Créer un compte |
| `/backoffice/comptes/[id]` | Éditer un compte |

### Navigation (labels sans URL propre)

Les entrées suivantes apparaissent dans le menu comme regroupements visuels
mais ne correspondent pas à une page :
- **Présentation** → regroupe Histoire et Équipe
- **Événements** → regroupe Agenda et Ciel du mois
- **Infos pratiques** → regroupe Venir, Contact, Soutenir
