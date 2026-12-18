/* =========================================================
   M.RYHA PARFUMS — CONFIGURATION
   👉 C'est le SEUL fichier à modifier pour changer
      ton numéro WhatsApp et tes produits.
   ========================================================= */

const CONFIG = {
  // Ton numéro WhatsApp au format international, SANS "+" ni espaces
  // Exemple : +212 6 12 34 56 78  →  "212612345678"
  whatsapp: "212600000000",

  devise: "DH",
  livraison: "Livraison gratuite partout au Maroc",
};

/*  Pour chaque produit :
    - id        : identifiant unique (sans espaces)
    - categorie : "homme" ou "femme"
    - nom, description, notes
    - prix      : prix actuel (nombre)
    - ancienPrix: prix barré (mettre null si pas de promo)
    - volume    : ex. "50 ml"
    - image     : chemin de ta photo, ex. "assets/produits/oud-noir.jpg"
                  (laisser "" → un flacon élégant est dessiné automatiquement)
    - couleur   : couleur du flacon dessiné (si pas de photo)
    - badge     : petit label, ex. "Best-seller", "Nouveau" (ou "")
*/
const PRODUITS = [
  // ---------- HOMME ----------
  {
    id: "oud-noir", categorie: "homme",
    nom: "Oud Noir", volume: "50 ml",
    description: "Un oud profond et fumé, réchauffé par l'ambre et le cuir.",
    notes: "Oud · Ambre · Cuir",
    prix: 249, ancienPrix: 299,
    image: "", couleur: "#2b1a14", badge: "Best-seller",
  },
  {
    id: "bleu-atlas", categorie: "homme",
    nom: "Bleu Atlas", volume: "50 ml",
    description: "Fraîcheur marine et agrumes, signée par un fond boisé.",
    notes: "Bergamote · Notes marines · Cèdre",
    prix: 219, ancienPrix: null,
    image: "", couleur: "#1d3557", badge: "",
  },
  {
    id: "santal-royal", categorie: "homme",
    nom: "Santal Royal", volume: "50 ml",
    description: "Un bois crémeux et élégant pour un sillage raffiné.",
    notes: "Santal · Vétiver · Musc",
    prix: 229, ancienPrix: 269,
    image: "", couleur: "#7a5230", badge: "",
  },

  // ---------- FEMME ----------
  {
    id: "rose-de-fes", categorie: "femme",
    nom: "Rose de Fès", volume: "50 ml",
    description: "Une rose lumineuse et poudrée, sublimée par la vanille.",
    notes: "Rose · Pivoine · Vanille",
    prix: 239, ancienPrix: 289,
    image: "", couleur: "#b5536f", badge: "Best-seller",
  },
  {
    id: "musc-blanc", categorie: "femme",
    nom: "Musc Blanc", volume: "50 ml",
    description: "Doux, propre et enveloppant comme une seconde peau.",
    notes: "Musc blanc · Fleur de coton · Iris",
    prix: 199, ancienPrix: null,
    image: "", couleur: "#d8c3c9", badge: "Nouveau",
  },
  {
    id: "jasmin-nuit", categorie: "femme",
    nom: "Jasmin de Nuit", volume: "50 ml",
    description: "Un floral solaire et sensuel qui s'épanouit le soir.",
    notes: "Jasmin · Fleur d'oranger · Ambre",
    prix: 229, ancienPrix: 259,
    image: "", couleur: "#c9a24a", badge: "",
  },
];
