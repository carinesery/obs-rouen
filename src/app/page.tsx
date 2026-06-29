import DonationSection from "@/components/home/DonationSection";
import HeroBannerSection from "@/components/home/HeroBannerSection";
import OpenToPublicSection from "@/components/home/OpenToPublicSection";
import StatsBar from "@/components/home/StatsBar";
import UpcomingCelestialEventsSection from "@/components/home/UpcomingCelestialEventsSection";
import TeamSection from "@/components/home/TeamSection";
import LatestPostsSection from "@/components/home/LatestPostsSection";
import ObserveTheSkySection from "@/components/home/ObserveTheSkySection";

/** 
Structure of the homepage:
1. Hero banner (photo ciel de Rouen ou accueil de l'observatoire + H1 accroche + CTA Je découvre l'observatoire))
2. Chiffres clés (dont mention instruments) : Fondé en 1972 · 12 bénévoles · 1 lunette · 1 télescope · 1 soirée par mois
3. Prochaine ouverture au public 
4. Prochains événements célestes (3 max)
5. Je veux observer le ciel ce soir ? (météo + guides)
6. Dernières publications (3-4 articles)
7. L'équipe en bref + CTA (Je découvre l'équipe)
8. CTA Don (Je fais un don)
*/

export default function Home() {
  return (
    <main>
      {/** 
      Exercice — remplace le contenu de page.tsx par une page qui :

      Importe tous tes composants home/
      Les affiche dans le bon ordre dans un <main>

      Le fichier doit être un Server Component — pas de "use client" en haut.
    */}
      <HeroBannerSection />
      <StatsBar />
      <OpenToPublicSection />
      <UpcomingCelestialEventsSection />
      <ObserveTheSkySection />
      <LatestPostsSection />
      <TeamSection />
      <DonationSection />
    </main>
  );
}
