'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import Button from '../ui/Button'
import { Heart } from "lucide-react"

export default function Header() {
  // Changement du background au scroll
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Dropdown menu
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const handleClick = (menuName: string) => {
    setOpenMenu(openMenu === menuName ? null : menuName)
  }

  // Hover Instagram
  const [isInstaHovered, setIsInstaHovered] = useState(false) // poourquoi ici pas de type pour les const ?

  return (
    <header className={`fixed top-0 left-0 w-full z-50 py-space-sm-md px-space-lg transition-colors duration-300 ${isScrolled ? "bg-white text-night" : "bg-transparent text-white"}`}>
      {/* <div className="flex justify-end">
        <a
          href="https://instagram.com/votre-compte"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Suivre l'observatoire sur Instagram"
          className="w-max">
          <Image
            src="/instagram-glyph-white.png"
            alt="Logo Instagram"
            width={24}
            height={24}
          />
        </a>
      </div> */}
      <div className="grid grid-cols-5 items-center">
        <a href="/"
          className="col-span-1 flex items-center justify-between gap-4" >
          <Image
            src="/logo-obs-rouen-cropped-center.png"
            alt="Logo de l'observatoire astronomique de Rouen"
            width={64}
            height={64}
            className={`${isScrolled ? "" : "invert"}`} />
          <span>Observatoire astronomique de Rouen</span>
        </a>
        <nav className="col-span-3 flex items-center justify-center">
          <ul className="flex justify-between w-full max-w-2xl"> {/** justify-center gap-12 */}
            <li><button onClick={() => handleClick("presentation")}>Présentation</button>
              {openMenu === "presentation" && (
                <ul>
                  <li><a href="/histoire">Histoire</a></li>
                  <li><a href="/equipe">Équipe</a></li>
                  <li><a href="/equipment">Equipement</a></li>
                </ul>
              )}
            </li>
            <li><button onClick={() => handleClick("events")}>Événements</button>
              {openMenu === "events" && (
                <ul>
                  <li><a href="/agenda">Agenda</a></li>
                  <li><a href="/ciel-du-mois">Ciel du mois</a></li>
                </ul>
              )}
            </li>
            <li><a href="/galerie">Galerie</a></li>
            <li><a href="/articles">Articles</a></li>
            <li><button onClick={() => handleClick("pratical-informations")}>Infos pratiques</button>
              {openMenu === "pratical-informations" && (
                <ul>
                  <li><a href="/venir">Venir</a></li>
                  <li><a href="/contact">Contact</a></li>
                  <li><a href="/soutenir">Soutenir</a></li>
                </ul>
              )}
            </li>
          </ul>
        </nav>
        <div className="col-span-1 flex justify-end items-center gap-4">
          <Button href="/soutenir" ariaLabel="Soutenir" variant="cta-outline" textColor={`${isScrolled ? "text-night" : "text-snow"}`}>
            <Heart
              size={20} color="var(--color-pink)" strokeWidth={1.25} fill="var(--color-pink)" />
            Je fais un don
          </Button>
          <span>|</span>
          <a
            href="https://instagram.com/votre-compte"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Suivre l'observatoire sur Instagram"
            className="w-max"
            onMouseEnter={() => setIsInstaHovered(true)}
            onMouseLeave={() => setIsInstaHovered(false)}
          >
            <Image
              src={isInstaHovered ? "/instagram-glyph-gradient.png" : "/instagram-glyph-white.png"}
              alt="Logo Instagram"
              width={24}
              height={24}
              className={`${isScrolled && !isInstaHovered ? "invert" : ""}`}
            />
          </a>
        </div>
      </div>
    </header>
  );
}