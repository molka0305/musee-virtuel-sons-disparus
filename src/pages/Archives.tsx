import { useState } from "react";
import { Ornement } from "@/components/Ornement";
import { PhotoFrame } from "@/components/PhotoFrame";

interface Objet {
  id: string;
  nom: string;
  date: string;
  origine: string;
  fonctionnement: string;
  anecdote: string;
  numero: string;
}

interface Collection {
  id: string;
  titre: string;
  sousTitre: string;
  intro: string;
  objets: Objet[];
  disposition: "grille" | "liste" | "duo" | "bandeau";
}

const COLLECTIONS: Collection[] = [
  {
    id: "voix",
    titre: "Les voix transmises",
    sousTitre: "Téléphones, microphones et appareils de communication",
    intro:
      "Avant de conserver la voix, il fallait d'abord la transporter. Ces appareils ont fait voyager la parole d'un lieu à un autre, d'une main à une oreille.",
    disposition: "grille",
    objets: [
      {
        id: "tel-cadran",
        nom: "Téléphone à cadran",
        date: "1925 — 1975",
        origine: "Europe de l'Ouest",
        fonctionnement:
          "Le cadran interrompt un courant électrique selon un rythme précis. Chaque chiffre correspond à un nombre d'impulsions, interprété par le central téléphonique.",
        anecdote:
          "Le cadran était si lent que les usagers apprenaient à le tourner d'un doigt exercé, sans jamais se tromper : une erreur obligeait à tout recommencer.",
        numero: "INV. 1925.01",
      },
      {
        id: "micro-carbone",
        nom: "Microphone à charbon",
        date: "1890 — 1930",
        origine: "États-Unis",
        fonctionnement:
          "Les vibrations de la voix compriment des grains de charbon, modifiant la résistance électrique. Ce signal variable est ensuite transmis par le fil.",
        anecdote:
          "Ces microphones étaient si sensibles qu'un souffle pouvait couper la communication. On conseillait de parler « à voix de conversation, sans respirer fort ».",
        numero: "INV. 1890.04",
      },
      {
        id: "tel-mural",
        nom: "Téléphone mural à manivelle",
        date: "1910 — 1940",
        origine: "France",
        fonctionnement:
          "Une manivelle actionne une magnéto qui envoie un signal au standard. L'opératrice connecte ensuite physiquement les deux lignes.",
        anecdote:
          "Les opératrices connaissaient les habitudes de leurs abonnés : certaines familles leur demandaient de ne pas passer les appels après 21 heures.",
        numero: "INV. 1910.07",
      },
      {
        id: "interphone",
        nom: "Interphone d'immeuble",
        date: "1955 — 1985",
        origine: "Europe",
        fonctionnement:
          "Un simple circuit à deux fils relie la porte d'entrée à chaque appartement. Une sonnerie, un bouton, une voix : le visiteur annonce sa présence.",
        anecdote:
          "L'interphone a transformé la vie des immeubles : on ne descendait plus ouvrir la porte, on parlait d'abord. Certains voisins ne se sont jamais vus autrement.",
        numero: "INV. 1955.12",
      },
    ],
  },
  {
    id: "enregistres",
    titre: "Les sons enregistrés",
    sousTitre: "Magnétophones, bandes magnétiques et cassettes",
    intro:
      "Conserver un son, c'est le fixer sur un support. Ces machines ont permis à la voix de survivre à l'instant où elle a été prononcée.",
    disposition: "liste",
    objets: [
      {
        id: "magnetophone",
        nom: "Magnétophone à bande",
        date: "1950 — 1975",
        origine: "Allemagne",
        fonctionnement:
          "Une tête magnétique aimante une bande plastique recouverte d'oxyde de fer. À la lecture, la même tête reconvertit ces aimantations en signal électrique.",
        anecdote:
          "Les premiers magnétophones étaient si volumineux qu'ils occupaient une pièce entière. Les journalistes les appelaient « la valise ».",
        numero: "INV. 1950.22",
      },
      {
        id: "cassette",
        nom: "Magnétophone à cassette",
        date: "1963 — 1995",
        origine: "Pays-Bas",
        fonctionnement:
          "Deux bobines minuscules enfermées dans un boîtier plastique. La bande défile devant une tête fixe, à une vitesse constante de 4,76 cm/s.",
        anecdote:
          "La cassette a permis à chacun de fabriquer sa propre compilation. Les « mixtapes » sont devenues un langage affectif : on offrait une cassette comme on offre une lettre.",
        numero: "INV. 1963.31",
      },
      {
        id: "dictaphone",
        nom: "Dictaphone de bureau",
        date: "1940 — 1970",
        origine: "États-Unis",
        fonctionnement:
          "Un micro relié à un cylindre ou une bande permet d'enregistrer la voix sans technicien. La secrétaire retranscrit ensuite à la machine.",
        anecdote:
          "Beaucoup de patrons dictaient en marchant dans leur bureau. Les secrétaires reconnaissaient leur humeur au rythme de la dictée.",
        numero: "INV. 1940.18",
      },
      {
        id: "walkman",
        nom: "Baladeur à cassette",
        date: "1979 — 2000",
        origine: "Japon",
        fonctionnement:
          "Un moteur miniature, une tête de lecture et un casque léger. L'appareil tient dans une poche et fonctionne sur piles.",
        anecdote:
          "Le baladeur a changé la ville : pour la première fois, on pouvait traverser une foule en écoutant sa propre musique. Le monde extérieur devenait un décor.",
        numero: "INV. 1979.44",
      },
    ],
  },
  {
    id: "melodies",
    titre: "Les mélodies conservées",
    sousTitre: "Gramophones, phonographes et disques",
    intro:
      "Avant la bande magnétique, la musique se gravait dans la matière. Ces machines ont fait entrer la musique dans les foyers.",
    disposition: "duo",
    objets: [
      {
        id: "phonographe",
        nom: "Phonographe à cylindre",
        date: "1877 — 1910",
        origine: "États-Unis",
        fonctionnement:
          "Une aiguille grave un sillon dans un cylindre de cire. À la lecture, la même aiguille suit ce sillon et transmet les vibrations à un pavillon.",
        anecdote:
          "Les cylindres étaient fragiles : un phonographe mal rangé pouvait effacer une chanson entière. On conservait donc plusieurs copies de la même œuvre.",
        numero: "INV. 1877.02",
      },
      {
        id: "gramophone",
        nom: "Gramophone à pavillon",
        date: "1900 — 1935",
        origine: "Europe",
        fonctionnement:
          "Un disque plat tourne sous une aiguille. Les vibrations sont amplifiées mécaniquement par un pavillon en forme de corolle, sans électricité.",
        anecdote:
          "Le pavillon était souvent en cuivre poli : il servait autant à amplifier le son qu'à décorer le salon. Certains modèles étaient de véritables meubles.",
        numero: "INV. 1900.09",
      },
      {
        id: "tourne-disque",
        nom: "Tourne-disque électrique",
        date: "1955 — 1985",
        origine: "Europe",
        fonctionnement:
          "Un moteur électrique entraîne le plateau. Une cellule piézoélectrique convertit les vibrations de l'aiguille en signal, amplifié par un haut-parleur.",
        anecdote:
          "Le passage du mécanique à l'électrique a changé le volume : on pouvait enfin danser dans toute la maison, et pas seulement devant l'appareil.",
        numero: "INV. 1955.27",
      },
      {
        id: "juke-box",
        nom: "Juke-box de café",
        date: "1950 — 1975",
        origine: "États-Unis",
        fonctionnement:
          "Un mécanisme sélectionne un disque parmi une pile, le pose sur le plateau, puis le range après lecture. Le tout en quelques secondes.",
        anecdote:
          "Les juke-box ont fait entrer la musique dans les lieux publics. On choisissait une chanson pour marquer un moment : une rencontre, une rupture, une fête.",
        numero: "INV. 1950.35",
      },
    ],
  },
  {
    id: "images",
    titre: "Les images accompagnées de sons",
    sousTitre: "Projecteurs sonores et technologies audiovisuelles",
    intro:
      "Le son a rejoint l'image au début du XXe siècle. Ces appareils ont synchronisé deux mondes qui, jusque-là, vivaient séparément.",
    disposition: "bandeau",
    objets: [
      {
        id: "projecteur",
        nom: "Projecteur de cinéma sonore",
        date: "1930 — 1960",
        origine: "France",
        fonctionnement:
          "La pellicule défile devant une lampe puissante. Une piste sonore, gravée sur le bord de la pellicule, est lue par une cellule photoélectrique.",
        anecdote:
          "Les premiers films sonores ont révélé la voix des acteurs. Certains spectateurs ont été déçus : l'imaginaire de leur voix préférée ne correspondait pas à la réalité.",
        numero: "INV. 1930.51",
      },
      {
        id: "magneto-video",
        nom: "Magnétoscope à cassette",
        date: "1975 — 2000",
        origine: "Japon",
        fonctionnement:
          "Une bande magnétique large enregistre à la fois l'image et le son. Un tambour rotatif permet une densité d'information très élevée.",
        anecdote:
          "Le magnétoscope a permis pour la première fois de conserver un programme télévisé. On pouvait enfin « revoir » ce qui n'existait qu'une fois.",
        numero: "INV. 1975.63",
      },
      {
        id: "diaporama",
        nom: "Projecteur de diapositives",
        date: "1960 — 1990",
        origine: "Allemagne",
        fonctionnement:
          "Une lampe éclaire une diapositive, un objectif la projette sur un mur. Un chargeur circulaire fait défiler les images.",
        anecdote:
          "Les soirées diapositives étaient un rituel familial. On commentait chaque image, et le bruit du chargeur qui tournait faisait partie du spectacle.",
        numero: "INV. 1960.58",
      },
      {
        id: "radio-tv",
        nom: "Poste de radio-télévision",
        date: "1955 — 1980",
        origine: "Europe",
        fonctionnement:
          "Un même meuble contient un récepteur radio et un écran cathodique. Deux médias partagent l'antenne et le haut-parleur.",
        anecdote:
          "Ces meubles trônaient dans le salon comme un foyer moderne. On se réunissait devant, et l'appareil éteint restait le centre de la pièce.",
        numero: "INV. 1955.71",
      },
    ],
  },
];

export function Archives() {
  const [open, setOpen] = useState<Objet | null>(null);

  return (
    <div className="bg-[#F5F0E6]">
      <section className="border-b border-[#B79552]/30 bg-[#EDE3D2] px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <Ornement label="Salle I · Les Archives" />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-5xl leading-tight text-[#571F2B] md:text-6xl">
                Les témoins du passé
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#302721]/80">
                Quatre collections documentaires rassemblent les objets qui ont
                permis de transmettre, d'enregistrer et de conserver le son.
                Chaque pièce est numérotée, photographiée et replacée dans son
                contexte historique.
              </p>
              <dl className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-[#B79552]/40 pt-6">
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                    Collections
                  </dt>
                  <dd className="font-serif text-3xl text-[#571F2B]">04</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                    Objets
                  </dt>
                  <dd className="font-serif text-3xl text-[#571F2B]">16</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                    Période
                  </dt>
                  <dd className="font-serif text-3xl text-[#571F2B]">1877—2000</dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl border border-[#B79552]/30" />
                <PhotoFrame id="archives" ratio="aspect-[4/3]" className="relative shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {COLLECTIONS.map((col, ci) => (
        <section
          key={col.id}
          className={ci % 2 === 0 ? "bg-[#F5F0E6] px-5 py-20" : "bg-[#EDE3D2] px-5 py-20"}
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#B79552]/40 pb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9B7950]">
                  Collection {String(ci + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-serif text-4xl text-[#571F2B]">
                  {col.titre}
                </h2>
                <p className="mt-2 text-sm italic text-[#804B50]">
                  {col.sousTitre}
                </p>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#302721]/75">
                {col.intro}
              </p>
            </div>

            {col.disposition === "grille" && (
              <div className="space-y-6">
                {col.objets.slice(0, 1).map((o) => (
                  <article
                    key={o.id}
                    className="group grid overflow-hidden rounded-2xl border border-[#B79552]/40 bg-[#F5F0E6] shadow-sm transition-shadow hover:shadow-xl md:grid-cols-2"
                  >
                    <PhotoFrame
                      id={o.id}
                      ratio="aspect-[4/3]"
                      legende={false}
                      className="rounded-none border-0"
                    />
                    <div className="flex flex-col justify-center p-8">
                      <p className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                        {o.numero}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl text-[#571F2B] md:text-4xl">
                        {o.nom}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[#804B50]">
                        {o.date} · {o.origine}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#302721]/75">
                        {o.fonctionnement}
                      </p>
                      <button
                        onClick={() => setOpen(o)}
                        className="mt-6 self-start rounded-full border border-[#B79552] px-5 py-2 text-[11px] uppercase tracking-widest text-[#571F2B] transition-colors hover:bg-[#B79552] hover:text-[#F5F0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                      >
                        Consulter la fiche
                      </button>
                    </div>
                  </article>
                ))}

                <div className="grid gap-6 md:grid-cols-3">
                  {col.objets.slice(1).map((o) => (
                    <article
                      key={o.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#B79552]/40 bg-[#F5F0E6] shadow-sm transition-shadow hover:shadow-xl"
                    >
                      <PhotoFrame
                        id={o.id}
                        ratio="aspect-[4/3]"
                        legende={false}
                        className="rounded-none border-0"
                      />
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                          {o.numero}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl text-[#571F2B]">
                          {o.nom}
                        </h3>
                        <p className="mt-1 text-xs uppercase tracking-widest text-[#804B50]">
                          {o.date} · {o.origine}
                        </p>
                        <p className="mt-4 flex-1 text-sm leading-relaxed text-[#302721]/75">
                          {o.fonctionnement}
                        </p>
                        <button
                          onClick={() => setOpen(o)}
                          className="mt-5 self-start rounded-full border border-[#B79552] px-5 py-2 text-[11px] uppercase tracking-widest text-[#571F2B] transition-colors hover:bg-[#B79552] hover:text-[#F5F0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                        >
                          Consulter la fiche
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {col.disposition === "liste" && (
              <div className="divide-y divide-[#B79552]/30">
                {col.objets.map((o) => (
                  <article
                    key={o.id}
                    className="grid gap-6 py-8 md:grid-cols-12 md:items-center"
                  >
                    <div className="md:col-span-3">
                      <PhotoFrame id={o.id} ratio="aspect-[4/3]" legende={false} />
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                        {o.numero}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl text-[#571F2B]">
                        {o.nom}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[#804B50]">
                        {o.date} · {o.origine}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#302721]/75">
                        {o.fonctionnement}
                      </p>
                    </div>
                    <div className="md:col-span-3 md:text-right">
                      <button
                        onClick={() => setOpen(o)}
                        className="rounded-full border border-[#B79552] px-5 py-2 text-[11px] uppercase tracking-widest text-[#571F2B] transition-colors hover:bg-[#B79552] hover:text-[#F5F0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                      >
                        Consulter la fiche
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {col.disposition === "duo" && (
              <div className="space-y-10">
                {col.objets.map((o, i) => (
                  <article
                    key={o.id}
                    className={
                      "grid gap-8 md:grid-cols-2 md:items-center " +
                      (i % 2 === 1 ? "md:[&>*:first-child]:order-2" : "")
                    }
                  >
                    <PhotoFrame id={o.id} ratio="aspect-[4/3]" legende={false} className="shadow-md" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                        {o.numero}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl text-[#571F2B]">
                        {o.nom}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-widest text-[#804B50]">
                        {o.date} · {o.origine}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#302721]/75">
                        {o.fonctionnement}
                      </p>
                      <button
                        onClick={() => setOpen(o)}
                        className="mt-5 rounded-full border border-[#B79552] px-5 py-2 text-[11px] uppercase tracking-widest text-[#571F2B] transition-colors hover:bg-[#B79552] hover:text-[#F5F0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                      >
                        Consulter la fiche
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {col.disposition === "bandeau" && (
              <div className="flex gap-6 overflow-x-auto pb-4">
                {col.objets.map((o) => (
                  <article
                    key={o.id}
                    className="flex w-72 flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-[#B79552]/40 bg-[#F5F0E6] shadow-sm"
                  >
                    <PhotoFrame id={o.id} ratio="aspect-[4/3]" legende={false} className="rounded-none border-0" />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                        {o.numero}
                      </p>
                      <h3 className="mt-2 font-serif text-xl text-[#571F2B]">
                        {o.nom}
                      </h3>
                      <p className="mt-1 text-[10px] uppercase tracking-widest text-[#804B50]">
                        {o.date}
                      </p>
                      <p className="mt-3 flex-1 text-xs leading-relaxed text-[#302721]/75">
                        {o.fonctionnement}
                      </p>
                      <button
                        onClick={() => setOpen(o)}
                        className="mt-4 self-start rounded-full border border-[#B79552] px-4 py-2 text-[10px] uppercase tracking-widest text-[#571F2B] transition-colors hover:bg-[#B79552] hover:text-[#F5F0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                      >
                        Consulter la fiche
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#302721]/60 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#B79552] bg-[#F5F0E6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <PhotoFrame id={open.id} ratio="aspect-[16/9]" legende={false} className="rounded-none border-0" />
            <div className="p-8">
              <p className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                {open.numero}
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#571F2B]">
                {open.nom}
              </h2>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#804B50]">
                {open.date} · {open.origine}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                    Fonctionnement
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#302721]/85">
                    {open.fonctionnement}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#B79552]">
                    Anecdote historique
                  </p>
                  <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#804B50]">
                    {open.anecdote}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOpen(null)}
                className="mt-8 rounded-full bg-[#571F2B] px-6 py-3 text-xs uppercase tracking-widest text-[#F5F0E6] transition-colors hover:bg-[#804B50] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
              >
                Refermer la fiche
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}