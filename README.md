# DropCours — dashboards reliés (v3)

Ouvrir `index.html` dans un navigateur (connexion internet requise pour Tailwind, Lucide et Chart.js).

## Comptes de démonstration
| Rôle | E-mail | Mot de passe |
|---|---|---|
| Formateur | marc-antoine.dubois@dropcours.demo | formateur123 |
| Administrateur | thomas.girard@dropcours.demo | admin123 |
| Super Admin | claire.lefevre@dropcours.demo | superadmin123 |

## Fonctionnalités
- **Workflow de validation** : brouillon → vérifié (Admin) → publié (Super Admin), avec motifs, historique et notifications.
- **Contenu des cours** (Formateur) : modules, leçons vidéo / PDF / texte / quiz, réorganisation par glisser-déposer ou flèches, aperçu étudiant avec liste de contrôle avant publication. Le contenu est verrouillé pendant la validation et après publication.
- **Quiz** : éditeur de questions, correction automatique, statistiques (moyenne, taux de réussite, répartition des notes, questions les plus difficiles).
- **Suivi des étudiants** : progression, dernière activité, alertes « en difficulté » / « inactif », rappels. Un formateur ne voit que les étudiants de ses cours.
- **Recherche, filtres, tri et export CSV** dans les listes de cours, étudiants, quiz, utilisateurs et journal.
- **Journal d'activité** (Super Admin ; Admin en lecture seule si le droit est accordé).
- **Rôles et permissions** : le Super Admin accorde ou retire 6 droits précis à chaque administrateur ; l'administrateur est notifié et la modification est journalisée.

## Fichiers
- `shared.js` : noyau (comptes, session, données, workflow, notifications, interface commune, droits)
- `data.js` : données de démonstration (contenu, étudiants, quiz, annuaire, journal) et actions de contenu
- `studio.js` : contenu des cours, éditeur de quiz, aperçu
- `insights.js` : suivi des étudiants, résultats de quiz, annuaire
- `admin.js` : journal d'activité, rôles et permissions
- `shared.css` : styles communs
- `index.html` / `script.js` / `style.css` : page de connexion

## Limites de cette version
- Tout est simulé dans le navigateur (localStorage). Les droits et l'authentification ne remplacent pas un contrôle serveur.
- Les fichiers vidéo/PDF ne sont pas téléversés : seul leur nom est conservé ; utilisez un lien d'hébergement.
- Les étudiants et leurs tentatives de quiz sont des données de démonstration : il n'existe pas encore d'espace étudiant.
- Réinitialiser les données : supprimer la clé `dropcours_platform_state` du localStorage.
