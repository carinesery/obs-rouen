import Image from 'next/image'
import Button from "@/components/ui/Button"

export default function HeroBannerSection() {
  return <section className="relative h-screen w-full">

    <Image
      src="/telescope-ciel-etoile.jpg"
      alt="Photographie de la ville de Rouen au crépuscule, par Benoit Eliot"
      fill
      className="object-cover"
      loading="eager"
    />
    <div className="relative z-10 h-full bg-black/30 text-snow grid grid-cols-5">
      <div className="col-span-3 col-start-2 flex flex-col max-w-2xl w-full mx-auto gap-6 pt-space-5xl">
        <p className="text-mist tracking-widest uppercase text-sm font-normal">
          Rouen · Depuis 140 ans, l'astronomie pour tous
        </p>
        <h1 className="text-4xl font-light mb-4 tracking-tight">
          Chaque premier samedi du mois, venez observer les étoiles avec nous
        </h1>
        {/* <p className="text-l w-full">
          Ouvert au public chaque premier samedi du mois.<br />
          Venez observer les étoiles et découvrir l'astronomie avec nous.
          </p>
          <p className="text-l">
          Observations, photographies et ressources pour les passionnés du ciel normand.
          Rejoignez-nous pour une soirée d'observation ou devenez membre de l'association.
          </p> */}
        <Button href="/venir" ariaLabel="Histoire" variant="primary">
          Je réserve ma place
        </Button>
      </div>
    </div>
  </section>
}