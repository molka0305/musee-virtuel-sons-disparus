// Bibliothèque de médias du musée : photographies et vidéos.
// Les visuels sont générés en CSS/SVG (aucune dépendance externe) et
// les vidéos sont des séquences animées intégrées.

export interface Photo {
  id: string;
  title: string;
  caption: string;
  year: string;
  hue: string;
  /** Motif décoratif : "grain" | "vignette" | "sepia" | "blueprint" */
  motif: "grain" | "vignette" | "sepia" | "blueprint";
}

export interface Video {
  id: string;
  title: string;
  caption: string;
  duration: string;
  hue: string;
  /** Type d'animation de la séquence */
  scene: "projection" | "ondes" | "sillon" | "clavier";
}

export const PHOTOS: Photo[] = [
  {
    id: "p1",
    title: "Le salon d'écoute",
    caption:
      "Lumière naturelle traversant les vitraux, poussière en suspension au-dessus des pavillons de laiton.",
    year: "1901",
    hue: "#C6A66A",
    motif: "sepia",
  },
  {
    id: "p2",
    title: "Cabine de projection",
    caption:
      "L'opérateur veille sur la pellicule. Le faisceau traverse la salle et fait naître les images.",
    year: "1932",
    hue: "#49382E",
    motif: "vignette",
  },
  {
    id: "p3",
    title: "Atelier de réparation",
    caption:
      "Établi de bois ancien, outils de précision et pièces détachées soigneusement alignées.",
    year: "1948",
    hue: "#713C46",
    motif: "grain",
  },
  {
    id: "p4",
    title: "Plan des salles",
    caption:
      "Relevé architectural du musée, tracé à l'encre sur papier calque.",
    year: "1955",
    hue: "#A5AA91",
    motif: "blueprint",
  },
  {
    id: "p5",
    title: "Vitrine des archives",
    caption:
      "Objets conservés sous verre, étiquetés à la main par les conservateurs du musée.",
    year: "1963",
    hue: "#C6A66A",
    motif: "sepia",
  },
  {
    id: "p6",
    title: "Le grand pavillon",
    caption:
      "Détail du pavillon doré d'un gramophone, poli par des décennies d'écoute.",
    year: "1901",
    hue: "#713C46",
    motif: "vignette",
  },
];

export const VIDEOS: Video[] = [
  {
    id: "v1",
    title: "La traversée du seuil",
    caption:
      "Séquence d'ouverture : la lumière entre dans le musée et révèle les vitrines.",
    duration: "0:24",
    hue: "#713C46",
    scene: "projection",
  },
  {
    id: "v2",
    title: "Ondes et fréquences",
    caption:
      "Visualisation animée du signal sonore traversant les salles de la mémoire.",
    duration: "0:18",
    hue: "#C6A66A",
    scene: "ondes",
  },
  {
    id: "v3",
    title: "Le sillon du disque",
    caption:
      "L'aiguille suit la spirale gravée : chaque tour restitue un fragment de mémoire.",
    duration: "0:31",
    hue: "#A5AA91",
    scene: "sillon",
  },
  {
    id: "v4",
    title: "Le cliquetis des touches",
    caption:
      "Rythme de la frappe sur une machine à écrire, geste après geste.",
    duration: "0:15",
    hue: "#49382E",
    scene: "clavier",
  },
];

export function photoBackground(motif: Photo["motif"], hue: string): string {
  switch (motif) {
    case "sepia":
      return `radial-gradient(circle at 30% 25%, ${hue}66, transparent 60%), linear-gradient(135deg, #6b4a2f, #2f1d14)`;
    case "vignette":
      return `radial-gradient(circle at 50% 45%, ${hue}55, transparent 55%), radial-gradient(circle at 50% 50%, #3a2a22, #17100c)`;
    case "grain":
      return `repeating-linear-gradient(45deg, ${hue}22 0px, ${hue}22 2px, transparent 2px, transparent 5px), linear-gradient(160deg, #4a3527, #241812)`;
    case "blueprint":
      return `repeating-linear-gradient(0deg, ${hue}33 0px, ${hue}33 1px, transparent 1px, transparent 22px), repeating-linear-gradient(90deg, ${hue}33 0px, ${hue}33 1px, transparent 1px, transparent 22px), linear-gradient(135deg, #2c3a34, #16211d)`;
  }
}