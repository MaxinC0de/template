/** Libellés UI du site (formulaire contact) */
export const siteUi = {
  formName: "Nom",
  formEmail: "Email",
  formMessage: "Message",
  formSubmit: "Envoyer",
  formSending: "Envoi...",
  formSuccess: "Message envoyé. Réponse sous 24 h.",
  formError: "Erreur d'envoi. Écrivez à",
  formPlaceholderName: "Votre nom",
  formPlaceholderEmail: "vous@exemple.fr",
  formPlaceholderMessage: "Décrivez votre projet...",
  formSubject: "Demande de devis",
  formspreeHint:
    "Ajoutez NEXT_PUBLIC_FORMSPREE_ID dans .env.local pour activer le formulaire.",
} as const;

export type SiteUiStrings = typeof siteUi;
