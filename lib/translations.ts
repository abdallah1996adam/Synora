export type Locale = "fr" | "en";

// English source copy is the lookup key. New copy stays in English until it is
// added here, which keeps the English version identical to the source text.
const french: Record<string, string> = {
  "Early access": "Accès anticipé",
  "for whatever you're building": "pour tout ce que vous construisez",
  "Turn your ideas into production-ready work with a workspace built for momentum, clarity, and collaboration.":
    "Transformez vos idées en projets prêts pour la production grâce à un espace conçu pour avancer, gagner en clarté et collaborer.",
  "Start building free": "Commencez gratuitement",
  "See how it works": "Découvrez comment ça marche",
  "Built for": "Conçu pour",
  "Product teams": "Équipes produit",
  Founders: "Fondateurs",
  "Solo builders": "Créateurs indépendants",
  Agencies: "Agences",
  Consultants: "Consultants",
  "How it works": "Comment ça marche",
  "From a sentence to a shared workspace":
    "D'une phrase à un espace de travail partagé",
  "Three simple steps turn a rough idea into work your whole team can shape.":
    "Trois étapes simples transforment une idée en un projet que toute votre équipe peut façonner.",
  "Describe it": "Décrivez votre idée",
  "Tell the agent what you're building in plain language.":
    "Expliquez simplement à l'agent ce que vous voulez créer.",
  "Watch the agent draw": "Regardez l'agent dessiner",
  "See diagrams, specs, and project boards take shape in real time.":
    "Voyez les diagrammes, spécifications et tableaux de projet prendre forme en temps réel.",
  "Keep creating together": "Continuez à créer ensemble",
  "Invite your team to edit, discuss, and move the work forward.":
    "Invitez votre équipe à modifier le projet, à en discuter et à le faire avancer.",
  "Three surfaces. One agent.": "Trois espaces. Un agent.",
  "One agent, one workspace, your whole team":
    "Un agent, un espace de travail, toute votre équipe",
  "Move from an idea to a shared plan without switching tools or losing context.":
    "Passez de l'idée au plan partagé sans changer d'outil ni perdre le fil.",
  Canvas: "Tableau blanc",
  "An infinite whiteboard where the agent draws flowcharts, ERDs, architecture diagrams, and org charts shape by shape, then edits them in place when you ask.":
    "Un tableau blanc infini où l'agent crée des organigrammes, des diagrammes de bases de données, d'architecture et d'organisation, puis les modifie sur demande.",
  "Draw and revise diagrams in place": "Créez et modifiez vos diagrammes",
  "Keep every idea connected on an infinite board":
    "Reliez vos idées sur un tableau infini",
  "Turn visual thinking into a shared plan":
    "Transformez vos idées visuelles en plan partagé",
  Docs: "Documents",
  "A block editor where the agent turns a diagram into a written spec, and rewrites or summarizes sections on command.":
    "Un éditeur par blocs où l'agent transforme un diagramme en spécification écrite, puis réécrit ou résume des sections à la demande.",
  "Generate specs from diagrams": "Générez des spécifications à partir de diagrammes",
  "Rewrite, shorten, or summarize any section":
    "Réécrivez, raccourcissez ou résumez chaque section",
  "Keep prose connected to the source work":
    "Gardez le texte lié au travail d'origine",
  "Team board": "Tableau d'équipe",
  "A kanban board of every workspace in your org, with live cursors so teammates can jump in together.":
    "Un tableau kanban de tous les espaces de votre organisation, avec des curseurs en direct pour collaborer ensemble.",
  "See work across every workspace": "Suivez le travail dans chaque espace",
  "Move projects forward with live collaboration":
    "Faites avancer vos projets en collaborant en direct",
  "Jump into a teammate's context instantly":
    "Rejoignez instantanément l'espace de travail d'un collègue",
  Pricing: "Tarifs",
  "Simple pricing, coming soon": "Des tarifs simples, bientôt disponibles",
  "We're shaping plans for solo builders, growing teams, and organizations.":
    "Nous préparons des offres pour les créateurs indépendants, les équipes en croissance et les organisations.",
  "Pricing placeholder": "Tarifs à venir",
  "Details will be announced soon.": "Les détails seront annoncés bientôt.",
  Personal: "Individuel",
  Team: "Équipe",
  "Ready to build what comes next?": "Prêt à construire la suite ?",
  "Bring your ideas, your team, and your next big thing into one workspace.":
    "Rassemblez vos idées, votre équipe et votre prochain grand projet dans un seul espace.",
  "Made with love by Adam": "Fait avec soin par Adam",
  "Synora product demo": "Démonstration du produit Synora",
  "Flowchart": "Diagramme de flux",
  ERD: "Modèle entité-association",
  Architecture: "Architecture",
  "Org chart": "Organigramme d'équipe",
  "Agent drawing": "L'agent dessine",
  "Editing in place": "Modification en cours",
  "Add a validation step": "Ajouter une étape de validation",
  Agent: "Agent",
  "User request": "Demande utilisateur",
  Validate: "Valider",
  Workspace: "Espace de travail",
  "Agent summary": "Résumé de l'agent",
  "Product workspace": "Espace produit",
  "3 live": "3 en ligne",
  Backlog: "À faire",
  "In progress": "En cours",
  Review: "À vérifier",
  "Map onboarding": "Cartographier l'intégration",
  "Review API spec": "Vérifier la spécification API",
  "Build workspace": "Créer l'espace de travail",
  "Finalize launch": "Finaliser le lancement",
  "Update docs": "Mettre à jour la documentation",
  "QA mobile flow": "Tester le parcours mobile",
  Dashboard: "Tableau de bord",
  "Sign in": "Se connecter",
  "Get started": "Commencer",
  Product: "Produit",
  "What are we planning today?": "Que planifions-nous aujourd'hui ?",
  "Describe it, and the agent drafts the doc and the canvas for you.":
    "Décrivez votre idée et l'agent préparera le document et le tableau pour vous.",
  "e.g. Design the database for a food delivery app and document it":
    "Ex. : concevoir et documenter la base de données d'une application de livraison",
  "Shift + Enter for a new line": "Maj + Entrée pour un retour à la ligne",
  "Create workspace": "Créer un espace de travail",
  "Design a blog database and document each table":
    "Concevoir la base de données d'un blog et documenter chaque table",
  "Map out a user onboarding flow": "Cartographier le parcours d'intégration",
  "Plan the architecture for a chat app": "Planifier l'architecture d'une application de messagerie",
  "Workspace created!": "Espace de travail créé !",
  "Recent workspaces": "Espaces de travail récents",
  "View board": "Voir le tableau",
  "New workspace": "Nouvel espace de travail",
  "No workspaces yet. Describe what you want to plan above to start one.":
    "Aucun espace pour le moment. Décrivez ci-dessus ce que vous souhaitez planifier pour en créer un.",
  "All workspaces": "Tous les espaces de travail",
  "No workspaces yet. Start one from the dashboard or with New workspace.":
    "Aucun espace pour le moment. Créez-en un depuis le tableau de bord ou avec « Nouvel espace de travail ».",
  "Edit workspace": "Modifier l'espace de travail",
  "Create a workspace": "Créer un espace de travail",
  Name: "Nom",
  Description: "Description",
  optional: "facultatif",
  "What's this workspace for?": "À quoi sert cet espace de travail ?",
  "Saving...": "Enregistrement...",
  Save: "Enregistrer",
  Create: "Créer",
  "Workspace options": "Options de l'espace de travail",
  Edit: "Modifier",
  Delete: "Supprimer",
  Cancel: "Annuler",
  "Deleting...": "Suppression...",
  "Workspace deleted.": "Espace de travail supprimé.",
  "Couldn't delete workspace": "Impossible de supprimer l'espace de travail",
  "Couldn't move workspace": "Impossible de déplacer l'espace de travail",
  "This permanently deletes the workspace, including its doc and canvas. It can't be undone.":
    "Cette action supprimera définitivement l'espace, son document et son tableau. Elle est irréversible.",
  "Ask the agent to draw a diagram, write or edit the doc, or both. Say \"in the doc\" or \"on the canvas\" to keep it to one side.":
    "Demandez à l'agent de dessiner un diagramme, de rédiger ou modifier le document, ou les deux. Précisez « dans le document » ou « sur le tableau » pour limiter son action à un seul espace.",
  "Ask the agent...": "Demandez à l'agent...",
  "Ask Agent": "Demander à l'agent",
  Close: "Fermer",
  "Agent reasoning": "Raisonnement de l'agent",
  "Thinking...": "Réflexion...",
  "You're out of agent prompts this month.":
    "Vous avez atteint votre limite mensuelle de demandes à l'agent.",
  Upgrade: "Changer d'offre",
  "Something went wrong. Try sending that again.":
    "Une erreur s'est produite. Réessayez d'envoyer votre demande.",
  "Public link": "Lien public",
  "Anyone in your organization can already open this workspace.":
    "Les membres de votre organisation peuvent déjà ouvrir cet espace.",
  "Anyone with the link can view the doc and canvas, without signing in.":
    "Toute personne disposant du lien peut consulter le document et le tableau sans se connecter.",
  "Link copied": "Lien copié",
  "Copy link": "Copier le lien",
  "Reset link": "Réinitialiser le lien",
  "Reset link (the old link stops working)":
    "Réinitialiser le lien (l'ancien lien cessera de fonctionner)",
  Share: "Partager",
  "Share {workspace}": "Partager {workspace}",
  "Export as PDF": "Exporter en PDF",
  "Exporting...": "Exportation...",
  Doc: "Document",
  Document: "Document",
  canvas: "tableau blanc",
  both: "les deux",
  "the doc": "le document",
  "the canvas": "le tableau",
  "Switch to the Both view to export {surface}.":
    "Passez à la vue « les deux » pour exporter {surface}.",
  "Send message": "Envoyer le message",
  "Couldn't export the doc": "Impossible d'exporter le document",
  "Couldn't export the canvas": "Impossible d'exporter le tableau",
  "The canvas is empty": "Le tableau est vide",
  "Loading document...": "Chargement du document...",
  "Read-only public link": "Lien public en lecture seule",
  "Back to dashboard": "Retour au tableau de bord",
  "Go to home page": "Aller à l'accueil",
  "Personal workspace": "Espace personnel",
  "Planning": "À planifier",
  "In review": "À vérifier",
  Done: "Terminé",
  "No description": "Aucune description",
  "Unknown": "Inconnu",
  "Workspace name": "Nom de l'espace de travail",
  "Q1 Marketing Launch": "Lancement marketing T1",
  "Delete {workspace}?": "Supprimer « {workspace} » ?",
  "French": "Français",
  "Free": "Gratuit",
  "You're out of agent prompts": "Vous avez épuisé vos demandes à l'agent",
  "Get more agent prompts": "Obtenir plus de demandes à l'agent",
  "You've used {used} of {limit} prompts this month. Upgrade for more.":
    "Vous avez utilisé {used} demandes sur {limit} ce mois-ci. Passez à une offre supérieure pour en obtenir davantage.",
  "{used} of {limit} agent prompts used this month":
    "{used} demandes à l'agent utilisées sur {limit} ce mois-ci",
  "Upgrade your plan": "Passez à une offre supérieure",
  "Get more agent prompts, unlimited workspaces, share links and PDF export.":
    "Obtenez plus de demandes à l'agent, des espaces illimités, des liens de partage et l'export PDF.",
  "This workspace's plan has used all its prompts for this month. Upgrade for more.":
    "L'offre de cet espace a épuisé toutes ses demandes pour ce mois-ci. Passez à une offre supérieure pour en obtenir davantage.",
  "You've reached 3 workspaces": "Vous avez atteint la limite de 3 espaces de travail",
  "The free plan includes 3 workspaces. Upgrade for unlimited workspaces.":
    "L'offre gratuite comprend 3 espaces de travail. Passez à une offre supérieure pour en créer sans limite.",
  "Public links are a paid feature": "Les liens publics sont réservés aux offres payantes",
  "Upgrade to share a read-only link to this workspace with anyone.":
    "Passez à une offre supérieure pour partager un lien en lecture seule avec tout le monde.",
  "PDF export is a paid feature": "L'export PDF est réservé aux offres payantes",
  "Upgrade to export this workspace's doc and canvas as PDFs.":
    "Passez à une offre supérieure pour exporter le document et le tableau en PDF.",
  "Couldn't export": "Impossible d'exporter",
  "Stop dictation": "Arrêter la dictée",
  Dictate: "Dicter",
  "Speech dictation isn't supported by this browser.":
    "La dictée vocale n'est pas prise en charge par ce navigateur.",
  "Microphone permission was denied. Allow microphone access in your browser settings.":
    "L'accès au microphone a été refusé. Autorisez-le dans les paramètres de votre navigateur.",
  "No microphone was found. Connect a microphone and try again.":
    "Aucun microphone détecté. Branchez-en un, puis réessayez.",
  "Speech recognition is unavailable right now. Please try again.":
    "La reconnaissance vocale est indisponible. Veuillez réessayer.",
  "No speech was detected. Please try again.":
    "Aucune parole détectée. Veuillez réessayer.",
  "Speech recognition requires a secure HTTPS or localhost connection.":
    "La reconnaissance vocale nécessite une connexion HTTPS sécurisée ou localhost.",
  "Microphone access isn't available in this browser.":
    "L'accès au microphone n'est pas disponible dans ce navigateur.",
  "Microphone access could not be started. Check your microphone and try again.":
    "L'accès au microphone n'a pas pu démarrer. Vérifiez votre microphone, puis réessayez.",
  English: "English",
  "Switch to English": "Passer en anglais",
  "Switch to French": "Passer en français",
  "Sign in to continue": "Connectez-vous pour continuer",
  "Something went wrong": "Une erreur s'est produite",
  "A shared workspace for turning ideas into plans with an AI agent.":
    "Un espace de travail partagé pour transformer vos idées en projets avec un agent IA.",
  "Not signed in": "Vous n'êtes pas connecté",
  "Workspace not found": "Espace de travail introuvable",
  "Workspace name is required": "Le nom de l'espace de travail est obligatoire",
  "Only the creator or an org admin can delete this workspace":
    "Seul le créateur ou un administrateur de l'organisation peut supprimer cet espace.",
  "This user is not a member of the organization":
    "Cet utilisateur n'est pas membre de l'organisation.",
  "The workspace could not be updated": "Impossible de mettre à jour l'espace de travail",
  "Unable to save workspace": "Impossible d'enregistrer l'espace de travail",
  "The document": "Le document",
  "A workspace": "Un espace de travail",
  "Add table": "Ajouter une table",
  column_name: "nom_colonne",
  type: "type",
  "Done editing row": "Terminer la modification de la ligne",
  "Remove row": "Supprimer la ligne",
  "Toggle primary key": "Basculer la clé primaire",
  "Toggle foreign key": "Basculer la clé étrangère",
  "unnamed column": "colonne sans nom",
  "Add row": "Ajouter une ligne",
  "Edit workspace name": "Modifier le nom de l'espace de travail",
  "Invalid move": "Déplacement invalide",
};

export function translate(locale: Locale, text: string) {
  return locale === "fr" ? (french[text] ?? text) : text;
}
