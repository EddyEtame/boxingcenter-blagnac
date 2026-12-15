/* =====================================================================
   OFFRES DE NOËL 2026 — la seule source des faits pour ce site.

   L'offre est celle du réseau Boxing Center, vendue par la boutique
   officielle ; depuis Blagnac, le club le plus proche reste Toulouse
   Minimes (12 rue de Fenouillet, métro B Barrière de Paris).

   NOEL_FIN est l'unique date : le build ne pose rien après elle, et le
   script de tête éteint tout ce qui reste affiché si la page est ouverte
   après minuit le 31.
   ===================================================================== */
export const NOEL_FIN = "2026-12-31T23:59:59+01:00";
export const noelActif = (t = Date.now()) => t < Date.parse(NOEL_FIN);

export const lienNoel = (medium, contenu) =>
  `https://boutique.boxingcenter.fr/offre-noel?utm_source=boxingcenter-blagnac.fr&utm_medium=${medium}&utm_campaign=noel-2026${contenu ? `&utm_content=${contenu}` : ""}`;

/* Le numéro de vol EST le prix : on lit le tableau comme dans le hall de Blagnac. */
export const OFFRES_NOEL = [
  { vol: "BC 149", duree: "6 MOIS", prix: 149, avant: 250, lu: "6 mois à 149 euros au lieu de 250 euros" },
  { vol: "BC 099", duree: "3 MOIS", prix: 99, avant: 150, lu: "3 mois à 99 euros au lieu de 150 euros" },
];
export const BOUTON_NOEL = "JE PROFITE DES OFFRES DE NOËL";
export const INCLUS = "Badge et frais d’inscription inclus";
