import type { PageId } from "@/App";
import { Ornement } from "@/components/Ornement";
import { PhotoFrame } from "@/components/PhotoFrame";

export function Accueil({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#F5F0E6]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, #571F2B 0, transparent 40%), radial-gradient(circle at 80% 70%, #B79552 0, transparent 45%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6 lg:pt-8">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9B7950]">
              Musée numérique · Collection sonore
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-[#571F2B] md:text-7xl">
              Musée des
              <br />
              Sons Perdus
            </h1>
            <p className="mt-6 max-w-md font-serif text-xl italic text-[#804B50]">
              « Quand les objets se taisent, leur histoire continue. »
            </p>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#302721]/80">
              Un parcours à travers les objets, les voix et les ambiances qui
              ont façonné notre manière d'écouter le monde. Six salles, une
              seule mémoire : celle des sons qui s'effacent.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate("archives")}
                className="rounded-full bg-[#571F2B] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F5F0E6] transition-colors hover:bg-[#804B50] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
              >
                Commencer la visite
              </button>
              <button
                onClick={() => onNavigate("echos")}
                className="rounded-full border border-[#B79552] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#571F2B] transition-colors hover:bg-[#B79552] hover:text-[#F5F0E6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
              >
                Entrer dans la Chambre des Échos
              </button>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[#B79552]/40 pt-6">
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                  Salles
                </dt>
                <dd className="font-serif text-3xl text-[#571F2B]">06</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                  Archives
                </dt>
                <dd className="font-serif text-3xl text-[#571F2B]">24</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-[#9B7950]">
                  Époques
                </dt>
                <dd className="font-serif text-3xl text-[#571F2B]">1877—2001</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl border border-[#B79552]/30" />
              <PhotoFrame id="hall" ratio="aspect-[4/3]" className="relative shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EDE3D2] px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <Ornement label="Manifeste" />
          <h2 className="mt-8 text-center font-serif text-4xl leading-tight text-[#571F2B] md:text-5xl">
            Pourquoi conserver ce qui ne s'entend plus ?
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <p className="text-base leading-relaxed text-[#302721]/85">
              Un son disparaît sans laisser de trace visible. La sonnerie d'un
              téléphone, le souffle d'une bande magnétique, le grésillement
              d'une radio : ces bruits ont structuré des gestes, des habitudes,
              des souvenirs. Les conserver, c'est préserver une part de notre
              histoire quotidienne.
            </p>
            <p className="text-base leading-relaxed text-[#302721]/85">
              Ce musée rassemble des objets, des voix et des ambiances qui ne
              font plus partie de notre paysage sonore. Il ne s'agit pas de
              regretter le passé, mais de comprendre comment nous écoutions
              autrefois — et ce que nous écoutons aujourd'hui.
            </p>
          </div>

          <blockquote className="mt-12 border-l-2 border-[#B79552] pl-6 font-serif text-2xl italic text-[#804B50]">
            « Un objet silencieux n'est pas un objet mort : c'est une mémoire
            qui attend qu'on l'écoute. »
          </blockquote>
        </div>
      </section>

      <section className="bg-[#F5F0E6] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <Ornement label="Le parcours" />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-4xl leading-tight text-[#571F2B]">
                Six salles,
                <br />
                six manières
                <br />
                d'écouter.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-[#302721]/75">
                Le parcours se déroule comme une promenade : on entre par la
                porte du musée, on traverse les archives, on s'arrête pour
                écouter, on regarde des images anciennes, on manipule des
                objets, puis on remonte le temps.
              </p>
              <div className="mt-8">
                <PhotoFrame id="ecoute" ratio="aspect-[4/3]" />
              </div>
            </div>

            <ol className="lg:col-span-8 space-y-6">
              {[
                { n: "01", t: "Les Archives", d: "Quatre collections documentaires : les voix transmises, les sons enregistrés, les mélodies conservées, les images accompagnées de sons.", p: "archives" as PageId },
                { n: "02", t: "La Chambre des Échos", d: "Une salle d'écoute immersive : voix du passé, objets qui résonnent, paysages sonores disparus.", p: "echos" as PageId },
                { n: "03", t: "Les Mémoires en Mouvement", d: "Trois productions audiovisuelles retraçant l'histoire du son enregistré et du cinéma sonore.", p: "memoires" as PageId },
                { n: "04", t: "Le Laboratoire des Objets", d: "Une exploration 3D : manipuler, tourner, démonter pour comprendre le fonctionnement des objets.", p: "laboratoire" as PageId },
                { n: "05", t: "La Frise du Temps", d: "Un voyage chronologique à travers les grandes inventions sonores, de 1877 à nos jours.", p: "frise" as PageId },
              ].map((s) => (
                <li key={s.n}>
                  <button
                    onClick={() => onNavigate(s.p)}
                    className="group flex w-full items-start gap-6 rounded-2xl border border-[#B79552]/30 bg-[#EDE3D2]/60 p-6 text-left transition-all hover:border-[#B79552] hover:bg-[#EDE3D2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B79552]"
                  >
                    <span className="font-serif text-3xl text-[#B79552]">{s.n}</span>
                    <span className="flex-1">
                      <span className="block font-serif text-xl text-[#571F2B]">
                        {s.t}
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-[#302721]/75">
                        {s.d}
                      </span>
                    </span>
                    <span className="mt-1 text-[#B79552] transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#571F2B] px-5 py-24 text-center text-[#F5F0E6]">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[#B79552]">
            Une question
          </p>
          <h2 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">
            Et si vous pouviez entendre le monde tel qu'on l'entendait autrefois ?
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#F5F0E6]/80">
            Fermez les yeux. Imaginez une rue sans moteur, une maison sans
            écran, une soirée éclairée par une seule lampe et bercée par une
            voix sortie d'un poste de bois. Ce monde-là avait sa propre
            musique. Elle est encore là, quelque part dans nos archives.
          </p>
          <button
            onClick={() => onNavigate("echos")}
            className="mt-10 rounded-full bg-[#B79552] px-8 py-3 text-xs uppercase tracking-[0.2em] text-[#571F2B] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
          >
            Écouter la mémoire
          </button>
        </div>
      </section>
    </div>
  );
}