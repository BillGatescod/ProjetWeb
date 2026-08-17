# Spécification du projet — Système de gestion des établissements scolaires (ERP)

> Document de contexte technique complet, à fournir à un assistant IA de codage (VS Code) pour générer l'application. Toutes les décisions ci-dessous ont été validées au cours de la conception du projet.

## 1. Contexte

Application web de type **ERP scolaire** pour les établissements secondaires camerounais (collèges et lycées), développée dans le cadre d'un stage académique DTS (Génie Logiciel) à l'Ocean Innovation Center. L'application doit s'adapter au profil de chaque établissement : **Général**, **Technique**, ou **Mixte**.

## 2. Stack technique imposée

| Composant | Technologie |
|---|---|
| Front-end | React.js (Vite), Single Page Application |
| Back-end / API | Python — framework à trancher (Django REST Framework, Flask ou FastAPI) |
| Base de données | PostgreSQL (unique et partagée entre tous les modules — logique ERP) |
| Authentification | JWT (JSON Web Token) |
| Paiement en ligne | Passerelle locale (CinetPay, MonetBil...) — Mobile Money et carte bancaire |
| Génération de documents | Librairie Python PDF (WeasyPrint ou ReportLab) pour bulletins/reçus |

## 3. Principe d'adaptabilité ERP

- L'établissement a un attribut `typeEtablissement` (Général / Technique / Mixte) et `estCentreExamen` (booléen).
- Une entité **Filière** (distincte du niveau de classe) représente les séries générales (A, C, D...) et les filières techniques (F1-F10, G1-G3...). Les matières et coefficients sont configurables par filière.
- Chaque établissement peut **activer ou désactiver certains modules** selon ses besoins, via une entité `Module` (avec un flag `obligatoire`, pour les modules "cœur" non désactivables) et une classe associative `ConfigurationModule` (Établissement × Module → actif: booléen).

## 4. Acteurs du système

Hiérarchie d'acteurs avec un acteur mère abstrait `Utilisateur` (id, nom, prénom, email, motDePasseHash, dateCreation, actif, role, photoProfil) dont héritent :

| Acteur | Nature | Attributions |
|---|---|---|
| **Administrateur** | Technique uniquement | Maintenance de la plateforme, comptes système, sécurité, paramètres techniques. **N'intervient pas** dans la vie scolaire. |
| **PersonnelAdministratif** | Acteur métier (mère) | Regroupe toutes les fonctions métier. La distinction fine se fait via l'attribut `role` hérité de `Utilisateur`, **traitée côté code** (permissions), pas par des sous-classes séparées dans le modèle de données. |
| **TuteurParent** | Agit au nom de l'enfant | Consulte notes/absences/emploi du temps de son/ses enfant(s), effectue les paiements, soumet une préinscription en ligne. |

**Rôles concrets prévus pour `PersonnelAdministratif`** (liste extensible, gérée dans un registre de rôles côté code) :
- **Proviseur** : quasi-omnipotent sur le plan métier — supervision, validation des décisions soumises par les autres membres du personnel, **gère les comptes utilisateurs** (et non l'Administrateur), discipline, paiements, inscriptions, affectations, examens officiels.
- **Censeur** : vie pédagogique, emplois du temps, affectations enseignants.
- **Surveillant général** : discipline, gestion des absences (consolidation).
- **Intendant** : gère les inscriptions (rôle qui remplace pour l'instant "Secrétaire" — à séparer plus tard si besoin).
- **Enseignant** : consulte ses classes/matières affectées, saisit les notes, signale les absences en cours, dépose des supports de cours.

**Élève : n'est PAS un acteur du système.** Aucun compte, aucune connexion — entité de données pure (id, nom, prénom, matricule, dateNaissance), gérée par les autres acteurs.

## 5. Modules fonctionnels

### 5.1 Comptes & sécurité
S'authentifier (JWT), gérer les comptes utilisateurs (**Proviseur**), paramètres système et sécurité de la plateforme (**Administrateur**).

### 5.2 Établissement & filières
Configuration du type d'établissement, des filières, activation/désactivation des modules.

### 5.3 Pédagogie
Élèves (inscriptions/dossiers), enseignants et affectations (classes/matières), emplois du temps (avec détection de conflits), notes et évaluations, génération automatique des bulletins (moyenne pondérée par coefficient).

### 5.4 Vie scolaire & discipline
- **Signalement des absences par l'enseignant** : à chaque créneau de cours, interface "faire l'appel" (liste des élèves de la classe, cases Présent/Retard/Absent), validation rapide.
- **Consolidation par le Surveillant général** : vue agrégée des absences, traitement des justificatifs.
- **Notification aux parents à double déclenchement** :
  - Automatique : récapitulatif **hebdomadaire** planifié (toutes les absences de la semaine, en un seul message).
  - Manuel : le Surveillant général peut notifier un parent **à tout moment** pour un cas urgent.
- Gestion de la discipline : sanctions, convocations au conseil de discipline.

### 5.5 Finances
Frais de scolarité (par classe/filière, plusieurs tranches), suivi des paiements, génération de reçus. **Paiement en ligne** : entité `Transaction` distincte de `Paiement` (traçabilité technique — référence externe, statut en attente/réussie/échouée, canal, fournisseur, callback de la passerelle).

### 5.6 Communication & documents
Messagerie interne, annonces/circulaires (avec public cible), dépôt et téléchargement de documents (catégorisés : administratif/pédagogique/financier), droits d'accès par rôle et type de document.

### 5.7 Examens officiels
Gestion des candidatures BEPC / Probatoire / Baccalauréat, **filtrées automatiquement selon les filières de l'établissement** (Général vs Technique). Entité `Examen` (type, session) reliée à `Filiere`. Classe associative `CandidatureExamen` (Élève × Examen × Établissement-centre, avec numéro de candidat et statut inscrit/admis/ajourné). Un établissement peut ne pas être centre d'examen — ses candidats sont alors rattachés à un centre externe.

### 5.8 Préinscription en ligne
Le **parent**, depuis son téléphone, remplit un formulaire de préinscription (infos de l'enfant, classe souhaitée) et **photographie les pièces requises** directement avec l'appareil. La demande part en file d'attente vers l'Intendant, qui vérifie et complète le dossier, puis la validation finale (génération du matricule, affectation à la classe) est effectuée. Entité `Preinscription` (statut : soumise / en vérification / validée / rejetée).

### 5.9 Validation
Le **Proviseur** approuve ou refuse les demandes soumises par le personnel administratif (inscriptions, dérogations de frais, modifications d'emploi du temps, sanctions...), avec historique des décisions.

## 6. Modèle de données — points clés

- Relations qualifiées précisément : **association simple**, **agrégation** (losange vide), **composition** (losange plein), selon la dépendance réelle de cycle de vie entre entités.
- Visibilités UML : `#` protégé (attributs hérités par les sous-classes), `-` privé, `+` public (méthodes).
- Classes associatives identifiées explicitement : `Affectation` (Enseignant×Matière×Classe), `Inscription` (Élève×Classe×AnnéeScolaire), `CandidatureExamen`, `ConfigurationModule`.
- Entités principales : `Utilisateur`, `Administrateur`, `PersonnelAdministratif`, `TuteurParent`, `Etablissement`, `AnneeScolaire`, `Classe`, `Matiere`, `Filiere`, `Affectation`, `Inscription`, `EmploiDuTemps`, `Evaluation`, `Note`, `Bulletin`, `Eleve`, `Absence`, `Sanction`, `FraisScolarite`, `Paiement`, `Recu`, `Transaction`, `Message`, `Annonce`, `Document`, `Notification`, `Examen`, `CandidatureExamen`, `Module`, `ConfigurationModule`, `Preinscription`.

## 7. Design system (déjà défini, à respecter dans le code)

### Couleurs
```
Primaire       #2563EB
Secondaire     #0F172A
Succès         #22C55E
Avertissement  #F59E0B
Erreur         #EF4444
Information    #06B6D4
Fond           #F8FAFC
Texte          #1E293B
Texte secondaire #64748B
Bordure        #E2E8F0
```

### Typographie
Police **Inter**. H1 32px/Bold, H2 24px/SemiBold, H3 20px/Medium, Corps 16px/Regular, Petit texte 14px/Regular, Légende 12px/Medium. Police mono (**IBM Plex Mono**) pour les données chiffrées (notes, montants).

### Espacements
Grille de base **8px**. Desktop : marges 80px, gouttières 24px. Tablette : marges 40px, gouttières 20px. Mobile : marges 16px, gouttières 12px.

### Ombres
Échelle de 7 niveaux (`shadow-xs` à `shadow-xl` + `shadow-focus`), intensité proportionnelle à la profondeur de l'élément (cartes plates < menus déroulants < modales).

### Bordures
Épaisseur 1px par défaut. Rayons : `radius-sm` 6px (badges), `radius-md` 8px (boutons/champs), `radius-lg` 12px (cartes/modales), `radius-full` 999px (avatars).

### Boutons
Tailles sm(32px)/md(40px)/lg(48px)/icon(36×36px). Variantes Primaire/Secondaire/Succès/Danger/Ghost, avec états repos/hover/focus/disabled définis (voir détail : anneau de focus `shadow-focus`, transition 150-200ms).

### Champs de saisie
Hauteur 40px, padding 12px horizontal, bordure 1px, rayon 8px. États repos/hover/focus/erreur/succès/désactivé. Variantes : texte, recherche (icône loupe), sélection (dropdown), date, textarea, checkbox, radio.

### Style visuel retenu : Glassmorphisme
Panneaux semi-transparents avec flou d'arrière-plan (`backdrop-filter: blur`), fond en dégradé coloré, bordures fines translucides. Classes utilitaires : `.glass` (clair, contenu), `.glass-dark` (sombre, sidebar/topbar), `.glass-background` (fond dégradé de page). ⚠️ Le glassmorphisme réduit le contraste — à réserver aux écrans d'accueil/dashboards, éviter sur les tableaux de données très denses.

### Disposition générale
Sidebar fixe 260px, groupée par catégorie fonctionnelle (pas une liste plate de modules). Topbar 64px (recherche + notifications + profil). Densité d'information élevée (type ERP professionnel) : cartes KPI compactes, tableaux avec tri/filtre, fiches à onglets envisageables pour les entités (à confirmer/adapter selon template Figma personnel de l'utilisateur, qui prime sur les mockups générés précédemment).

## 8. Architecture front-end (dossiers déjà scaffoldés)

```
src/
├── styles/                 # tokens.css, glass.css, globals.css
├── components/
│   ├── ui/                  # Button, Input, Select, DatePicker, Checkbox, Card, Table, Badge, Modal, Toast, Avatar
│   └── layout/                # Sidebar, Topbar, DashboardShell
├── core/
│   ├── modules/                 # modulesRegistry.js, useActiveModules.js, ModuleGate.jsx
│   ├── roles/                    # rolesRegistry.js, permissions.js, RoleGate.jsx
│   └── etablissement/              # EtablissementContext.jsx (type, centre d'examen, modules actifs)
├── features/                        # un dossier par module métier :
│   ├── auth/, dashboard/, comptes-utilisateurs/, administration-systeme/,
│   │   eleves/, enseignants/, classes/, emploiDuTemps/, notes/, absences/,
│   │   discipline/, paiements/, examens/, validation/, preinscription/,
│   │   messagerie/, annonces/, notifications/, documents/, statistiques/,
│   │   importExport/, rapports/, parametres/, profil/
├── routes/                           # AppRouter.jsx, routes générées depuis modulesRegistry + permissions
├── hooks/, services/, utils/
├── App.jsx, main.jsx
```

**Principes** :
- `RoleGate` / `permissions.js` : gèrent l'accès aux routes/actions selon le `role` de l'utilisateur connecté (pas de classes séparées par rôle dans le modèle).
- `ModuleGate` / `modulesRegistry.js` : masquent un module (route + entrée sidebar) s'il est désactivé pour l'établissement courant, sauf s'il est marqué `obligatoire`.
- Un module = un dossier dans `features/`, potentiellement consulté par plusieurs rôles avec des droits différents (éviter la duplication par rôle).

## 9. Dashboards (pattern spécifique)

Le **Proviseur** dispose de **deux dashboards distincts** :
- **Administratif** : effectif, frais impayés, inscriptions en attente, personnel, candidats examens (vue inscription) — KPI 5 cartes (203×110px sur grille 1440px), panels répartition frais / suivi dossiers / circulaires.
- **Pédagogique** : taux de réussite, absentéisme, classes en difficulté, cas disciplinaires, résultats examens (vue admis/ajournés) — panels moyennes par niveau / résultats examens / affectations enseignants.

Chaque rôle a son propre dashboard adapté à son métier (Enseignant : ses classes + saisie notes ; Parent : vue multi-enfants + paiements ; Surveillant : discipline + absences ; Intendant : inscriptions + paiements).

## 10. État d'avancement du code (au moment de ce document)

Étape 1 terminée : ossature du projet React/Vite, arborescence complète des dossiers, `tokens.css` et `glass.css` en place. Package.json avec `react-router-dom` et `axios` en dépendances (non encore installées/utilisées).

**Prochaines étapes prévues** : routing (React Router) + page de connexion → `core/roles` (registre + permissions) → `core/modules` (activation par établissement) → premiers composants UI avec glassmorphisme → premier dashboard connecté (Proviseur).

## 11. Points encore ouverts / à trancher

- Framework Python définitif (Django REST Framework / Flask / FastAPI).
- Attributions exactes si `Secrétaire` est réintroduit séparément de `Intendant`.
- Détail des sous-processus de Discipline et d'Inscription (cas d'utilisation zoomés, évoqués mais pas encore formalisés).






