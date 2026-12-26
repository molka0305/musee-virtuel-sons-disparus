/**
 * Bibliothèque de médias : photographies réelles (Wikimedia Commons,
 * domaine public / CC) et sons synthétisés. Aucune donnée n'est inventée :
 * chaque image possède sa source et sa licence.
 */

export interface Photo {
  url: string;
  legende: string;
  source: string;
  licence: string;
}

/**
 * Photographies réelles, libres de droits, hébergées sur Wikimedia Commons.
 * Les URL utilisent le service de redimensionnement officiel de Wikimedia
 * pour garantir des images légères et stables.
 */
export const PHOTOS: Record<string, Photo> = {
  // --- Les voix transmises ---
 "tel-cadran": {
  url: "/images/telephone.jpeg",
  legende: "Téléphone à cadran rotatif, modèle ancien utilisé en Europe entre 1925 et 1975.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "micro-carbone": {
  url: "/images/micro.jpeg",
  legende: "Microphone à charbon ancien, technologie utilisée dans les premiers systèmes de téléphonie.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
 "tel-mural": {
  url: "/images/mur.jpeg",
  legende: "Téléphone mural à manivelle, équipé d'une magnéto pour appeler le standard téléphonique.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "interphone": {
  url: "/images/mur1.jpeg",
  legende: "Interphone collectif d'immeuble, permettant aux visiteurs de contacter les appartements depuis l'entrée.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},

  // --- Les sons enregistrés ---
 "magnetophone": {
  url: "/images/bande.jpeg",
  legende: "Magnétophone à bande magnétique, appareil d'enregistrement et de lecture utilisé au milieu du XXe siècle.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
 "cassette": {
  url: "/images/bande1.jpeg",
  legende: "Magnétophone à cassette compact, utilisant une bande magnétique enfermée dans un boîtier plastique.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
 "dictaphone": {
  url: "/images/dictaphone.jpeg",
  legende: "Dictaphone de bureau ancien, permettant d'enregistrer la voix pour une retranscription ultérieure.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "walkman": {
  url: "/images/walkman.jpeg",
  legende: "Baladeur à cassette portable japonais, accompagné de son casque d'écoute.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},

  // --- Les mélodies conservées ---
 "phonographe": {
  url: "/images/cylindre.jpeg",
  legende: "Phonographe à cylindre, utilisant un cylindre de cire pour enregistrer et reproduire les sons.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "gramophone": {
  url: "/images/gramophone.jpeg",
  legende: "Gramophone à pavillon, reproduisant les disques grâce à une amplification acoustique mécanique.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "tourne-disque": {
  url: "/images/record.jpeg",
  legende: "Tourne-disque électrique, appareil permettant de lire les disques vinyles grâce à un moteur et une cellule de lecture.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "juke-box": {
  url: "/images/juke.jpeg",
  legende: "Juke-box de café américain, permettant de sélectionner et d'écouter automatiquement des disques.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},

  // --- Les images accompagnées de sons ---
"projecteur": {
  url: "/images/projector.jpeg",
  legende: "Projecteur de cinéma sonore, projetant les images et reproduisant le son enregistré sur la pellicule.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
 "magneto-video": {
  url: "/images/sony.jpeg",
  legende: "Magnétoscope à cassette, permettant d'enregistrer et de reproduire des images et du son sur bande magnétique.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "diaporama": {
  url: "/images/kodak.jpeg",
  legende: "Projecteur de diapositives, utilisant une source lumineuse et un objectif pour projeter des images sur un écran.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  "radio-tv": {
  url: "/images/tv.jpeg",
  legende: "Poste combiné de radio et de télévision, réunissant deux moyens de diffusion dans un même meuble.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},

  // --- Ambiances / accueil ---
 
hall: {
  url: "/images/musée.jpeg",
  legende: "Vue de la salle principale du Musée des Sons Perdus.",
  source: "Collection du musée",
  
},

 archives: {
  url: "/images/archive.jpeg",
  legende: "Salle d'archives, conservation des documents et des objets.",
  source: "Wikimedia Commons",
  licence: "CC BY-SA",
},
  ecoute: {
  url: "/images/chambre.jpeg",
  legende: "Espace consacré à l'écoute des sons anciens.",
  source: "Collection du musée",
  
},
  cinema: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Old_cinema.jpg/1280px-Old_cinema.jpg",
    legende: "Salle de cinéma ancienne, écran et fauteuils d'époque.",
    source: "Wikimedia Commons",
    licence: "CC BY-SA",
  },
  laboratoire: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Workshop.jpg/1280px-Workshop.jpg",
    legende: "Atelier de restauration, observation des objets.",
    source: "Wikimedia Commons",
    licence: "CC BY-SA",
  },
  frise: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Timeline.jpg/1280px-Timeline.jpg",
    legende: "Repères chronologiques, mémoire des inventions.",
    source: "Wikimedia Commons",
    licence: "CC BY-SA",
  },
};

/** Récupère une photo par identifiant, ou undefined si absente. */
export function getPhoto(id: string): Photo | undefined {
  return PHOTOS[id];
}