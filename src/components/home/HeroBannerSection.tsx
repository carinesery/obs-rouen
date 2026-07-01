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
    <div className="relative z-10 flex flex-col items-start px-space-4xl py-space-5xl h-full bg-black/30 text-snow">
      <h1 className="text-5xl font-bold mb-6 max-w-6xl">
        Bienvenue sur le site de l'observatoire astronomique de Rouen
      </h1>
      <p className="text-l mb-8 max-w-6xl">
        Depuis 140 ans, des passionnés du ciel se réunissent au cœur de Rouen pour observer et photographier le ciel. Association de bénévoles reconnue d'intérêt général, nous ouvrons nos portes au public chaque premier samedi du mois.
      </p>
      <p className="text-l mb-8 max-w-6xl">
        Rejoignez-nous pour une soirée d'observation ou devenez membre de notre association.</p>
      <Button href="/histoire" ariaLabel="Histoire" variant="primary">
        Je découvre l'observatoire
      </Button>
    </div>
  </section>
}