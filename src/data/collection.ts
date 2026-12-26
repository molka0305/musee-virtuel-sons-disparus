export type Era = "XIXe" | "1900-1930" | "1930-1960" | "1960-1990";
export type Category = "Communication" | "Musique" | "Cinéma" | "Écriture" | "Enregistrement" | "Quotidien";

export interface Artifact {
  id: string;
  name: string;
  category: Category;
  era: Era;
  year: string;
  inventor: string;
  material: string;
  sound: string;
  description: string;
  mechanism: string;
  legacy: string;
  hue: string;
}

export const ARTIFACTS: Artifact[] = [
  {
    id: "cadran",
    name: "Téléphone à cadran",
    category: "Communication",
    era: "1930-1960",
    year: "1930",
    inventor: "Ateliers Bell",
    material: "Bakélite, laiton",
    sound: "Sonnerie mécanique à deux timbres",
    description:
      "Posé sur les tables de chevet, il reliait les foyers au monde par un fil de cuivre. Chaque chiffre demandait un geste circulaire patient.",
    mechanism:
      "Le cadran interrompt un circuit électrique un nombre de fois égal au chiffre composé, transmettant une impulsion au central téléphonique.",
    legacy:
      "Il a façonné une grammaire du téléphone — composer, attendre, raccrocher — aujourd'hui remplacée par le toucher.",
    hue: "#713C46",
  },
  {
    id: "machine",
    name: "Machine à écrire",
    category: "Écriture",
    era: "1900-1930",
    year: "1902",
    inventor: "Remington",
    material: "Fonte, ruban encré",
    sound: "Cliquetis des touches et carillon de fin de ligne",
    description:
      "Le bureau des rédactions résonnait de son cliquetis. Chaque mot était un geste physique, chaque page un objet tangible.",
    mechanism:
      "Les touches actionnent des leviers qui frappent un ruban encré contre le papier, imprimant le caractère.",
    legacy:
      "Elle a inventé le rythme de la frappe, ancêtre direct du clavier moderne.",
    hue: "#49382E",
  },
  {
    id: "gramophone",
    name: "Gramophone",
    category: "Musique",
    era: "1900-1930",
    year: "1901",
    inventor: "Emile Berliner",
    material: "Bois, laiton, pavillon",
    sound: "Craquements et voix amplifiée par le pavillon",
    description:
      "Son grand pavillon doré projetait la musique dans les salons. Le disque plat remplaçait le cylindre, ouvrant l'ère de l'édition sonore.",
    mechanism:
      "Une aiguille suit les sillons du disque ; les vibrations sont amplifiées acoustiquement par le pavillon, sans électricité.",
    legacy:
      "Le disque plat devient le premier support musical de masse.",
    hue: "#C6A66A",
  },
  {
    id: "cassette",
    name: "Magnétophone à cassette",
    category: "Enregistrement",
    era: "1960-1990",
    year: "1963",
    inventor: "Philips",
    material: "Plastique, bande magnétique",
    sound: "Sifflement de bande et cliquetis des bobines",
    description:
      "Compacte et réenregistrable, elle a permis à chacun de composer ses propres compilations et de capturer sa voix.",
    mechanism:
      "Une tête magnétique polarise la bande selon le signal audio ; la lecture inverse le processus.",
    legacy:
      "Elle a démocratisé l'enregistrement personnel et donné naissance à la culture mixtape.",
    hue: "#A5AA91",
  },
  {
    id: "radio",
    name: "Radio ancienne",
    category: "Communication",
    era: "1930-1960",
    year: "1935",
    inventor: "Postes familiaux",
    material: "Bois verni, verre, laiton",
    sound: "Grésillements, ondes courtes, voix radiophoniques",
    description:
      "Meuble central du salon, elle réunissait la famille autour des grandes émissions et des informations du soir.",
    mechanism:
      "Un récepteur capte les ondes radioélectriques et les convertit en signal audio amplifié par des lampes.",
    legacy:
      "Elle a créé la première culture médiatique partagée à l'échelle nationale.",
    hue: "#713C46",
  },
  {
    id: "projecteur",
    name: "Projecteur de cinéma",
    category: "Cinéma",
    era: "1930-1960",
    year: "1932",
    inventor: "Gaumont",
    material: "Acier, verre, arc électrique",
    sound: "Ronronnement du moteur et crépitement de la pellicule",
    description:
      "Dans la cabine, l'opérateur veillait sur la pellicule. Le faisceau traversait la salle et faisait naître les images.",
    mechanism:
      "Un arc électrique projette la lumière à travers la pellicule défilante ; l'obturateur crée l'illusion du mouvement.",
    legacy:
      "Il a institué le cinéma comme art collectif et expérience de salle.",
    hue: "#49382E",
  },
  {
    id: "tournedisque",
    name: "Tourne-disque",
    category: "Musique",
    era: "1960-1990",
    year: "1965",
    inventor: "Studios hi-fi",
    material: "Bois, aluminium, cellule céramique",
    sound: "Craquement du vinyle et respiration de la cellule",
    description:
      "Poser l'aiguille était un rituel. Le vinyle tournait, et la musique prenait le temps d'une face entière.",
    mechanism:
      "Un moteur entraîne le disque à vitesse constante ; la cellule convertit les sillons en signal électrique.",
    legacy:
      "Il a fait du disque un objet de collection et de la pochette une œuvre graphique.",
    hue: "#C6A66A",
  },
  {
    id: "horloge",
    name: "Horloge mécanique",
    category: "Quotidien",
    era: "XIXe",
    year: "1880",
    inventor: "Horlogers européens",
    material: "Laiton, bois, verre",
    sound: "Tic-tac régulier et carillon des heures",
    description:
      "Dans chaque foyer, elle scandait les journées. Son tic-tac était la respiration du temps.",
    mechanism:
      "Un balancier régule la descente d'un poids ou d'un ressort, entraînant les aiguilles et le mécanisme de sonnerie.",
    legacy:
      "Elle a installé le temps mesuré au cœur de la vie quotidienne.",
    hue: "#A5AA91",
  },
];

export interface Room {
  id: string;
  name: string;
  subtitle: string;
  intro: string;
  hue: string;
  accent: string;
  artifacts: string[];
}

export const ROOMS: Room[] = [
  {
    id: "communications",
    name: "Salle des communications",
    subtitle: "Relier les voix",
    intro:
      "Ici résonnent les premières machines qui ont rapproché les distances : fils, ondes et sonneries.",
    hue: "#713C46",
    accent: "#C6A66A",
    artifacts: ["cadran", "radio"],
  },
  {
    id: "musique",
    name: "Salle de la musique",
    subtitle: "Faire entendre l'invisible",
    intro:
      "Des pavillons dorés aux sillons du vinyle, la musique devient un objet que l'on peut conserver.",
    hue: "#C6A66A",
    accent: "#713C46",
    artifacts: ["gramophone", "tournedisque"],
  },
  {
    id: "cinema",
    name: "Salle du cinéma",
    subtitle: "Projeter le mouvement",
    intro:
      "La lumière traverse la pellicule et fait naître des mondes entiers sur un écran blanc.",
    hue: "#49382E",
    accent: "#C6A66A",
    artifacts: ["projecteur"],
  },
  {
    id: "machines",
    name: "Salle des machines et de l'écriture",
    subtitle: "Graver les mots",
    intro:
      "Le cliquetis des touches a inventé un nouveau rapport physique à l'écriture.",
    hue: "#A5AA91",
    accent: "#49382E",
    artifacts: ["machine"],
  },
  {
    id: "enregistrements",
    name: "Salle des enregistrements",
    subtitle: "Capturer le temps",
    intro:
      "Conserver un son, c'est retenir un instant. La bande magnétique a rendu cela possible pour tous.",
    hue: "#713C46",
    accent: "#A5AA91",
    artifacts: ["cassette"],
  },
  {
    id: "quotidien",
    name: "Salle des sons du quotidien",
    subtitle: "Habiter le temps",
    intro:
      "Le tic-tac d'une horloge, le grincement d'une porte : les sons familiers qui ont structuré nos journées.",
    hue: "#49382E",
    accent: "#A5AA91",
    artifacts: ["horloge"],
  },
];

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  innovation: string;
  impact: string;
  hue: string;
}

export const TIMELINE: TimelineEvent[] = [
  {
    year: "1857",
    title: "Le phonautographe",
    description:
      "Édouard-Léon Scott de Martinville trace pour la première fois les vibrations de la voix sur du papier noirci.",
    innovation: "Première inscription visuelle du son.",
    impact: "Le son devient une trace que l'on peut observer et étudier.",
    hue: "#A5AA91",
  },
  {
    year: "1877",
    title: "Le phonographe d'Edison",
    description:
      "Thomas Edison grave et restitue la voix humaine sur un cylindre recouvert d'étain.",
    innovation: "Première reproduction sonore enregistrée.",
    impact: "La voix devient reproductible et transportable.",
    hue: "#C6A66A",
  },
  {
    year: "1887",
    title: "Le gramophone de Berliner",
    description:
      "Emile Berliner remplace le cylindre par un disque plat, plus facile à dupliquer.",
    innovation: "Le disque plat et la matrice de reproduction.",
    impact: "L'industrie du disque peut naître et se diffuser.",
    hue: "#713C46",
  },
  {
    year: "1920",
    title: "Les débuts de la radio",
    description:
      "Les premières stations radiophoniques diffusent musique et informations dans les foyers.",
    innovation: "Transmission sans fil à grande échelle.",
    impact: "Une culture médiatique partagée apparaît.",
    hue: "#49382E",
  },
  {
    year: "1948",
    title: "Le disque microsillon",
    description:
      "Columbia introduit le 33 tours en vinyle, plus long et plus fidèle.",
    innovation: "Le vinyle longue durée.",
    impact: "L'album devient l'unité de l'écoute musicale.",
    hue: "#C6A66A",
  },
  {
    year: "1963",
    title: "La cassette compacte",
    description:
      "Philips présente la cassette audio, support réenregistrable et portable.",
    innovation: "Enregistrement magnétique personnel.",
    impact: "Chacun peut composer et partager sa propre musique.",
    hue: "#A5AA91",
  },
  {
    year: "1982",
    title: "Le disque compact",
    description:
      "Le CD inaugure l'ère numérique et remplace progressivement le vinyle.",
    innovation: "Lecture optique numérique.",
    impact: "Le son devient données, sans usure mécanique.",
    hue: "#713C46",
  },
  {
    year: "1999",
    title: "Le partage en ligne",
    description:
      "La musique circule sur les réseaux, détachée de tout support physique.",
    innovation: "Distribution dématérialisée.",
    impact: "L'écoute devient immédiate, illimitée et nomade.",
    hue: "#49382E",
  },
];

export interface SoundTrack {
  id: string;
  title: string;
  origin: string;
  year: string;
  duration: string;
  frequency: string;
  texture: string;
  hue: string;
}

export const TRACKS: SoundTrack[] = [
  {
    id: "sonnerie",
    title: "Sonnerie de téléphone à cadran",
    origin: "Atelier Bell, 1930",
    year: "1930",
    duration: "0:42",
    frequency: "440 – 880 Hz",
    texture: "Deux timbres alternés, mécanique",
    hue: "#713C46",
  },
  {
    id: "cliquetis",
    title: "Cliquetis de machine à écrire",
    origin: "Salle de rédaction, 1902",
    year: "1902",
    duration: "1:05",
    frequency: "1 200 – 4 000 Hz",
    texture: "Impacts brefs, bois et métal",
    hue: "#49382E",
  },
  {
    id: "gramophone",
    title: "Craquement de gramophone",
    origin: "Salon bourgeois, 1901",
    year: "1901",
    duration: "0:58",
    frequency: "80 – 6 000 Hz",
    texture: "Souffle continu, aiguille sur sillon",
    hue: "#C6A66A",
  },
  {
    id: "onde",
    title: "Ondes courtes de radio",
    origin: "Poste familial, 1935",
    year: "1935",
    duration: "1:20",
    frequency: "300 – 3 000 Hz",
    texture: "Grésillement modulé, voix lointaine",
    hue: "#A5AA91",
  },
  {
    id: "projecteur",
    title: "Ronronnement de projecteur",
    origin: "Cabine de cinéma, 1932",
    year: "1932",
    duration: "0:50",
    frequency: "60 – 500 Hz",
    texture: "Basse continue, moteur et pellicule",
    hue: "#49382E",
  },
  {
    id: "horloge",
    title: "Tic-tac d'horloge mécanique",
    origin: "Foyer européen, 1880",
    year: "1880",
    duration: "1:00",
    frequency: "1 000 – 2 500 Hz",
    texture: "Pulsation régulière, balancier",
    hue: "#A5AA91",
  },
];