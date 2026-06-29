'use client'
import Image from 'next/image'
import {useState, useEffect} from 'react'


export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 w-full flex place-content-between py-space-sm px-space-lg z-50 transition-colors duration-300 ${isScrolled ? "bg-white text-night" : "bg-transparent text-white"}`}>
      <a href="/"
      className="flex items-center place-content-between" w-auto>
        <Image 
        src="/logo-obs-rouen-cropped-center.png" 
        alt="Logo de l'observatoire de Rouen"
        width={80} 
        height={80} 
        className={`${isScrolled ? "" : "invert"}`}/>
        <span className="m-space-sm"
        >Observatoire de Rouen</span>
      </a>
      <nav>
        <ul className="flex">
          <li><span>Présentation</span>
            <ul>
              <li><a href="/histoire">Histoire</a></li>
              <li><a href="/equipe">Équipe</a></li>
              <li><a href="/equipment">Equipement</a></li>
            </ul>
          </li>
          <li><span>Événements</span>
            <ul>
              <li><a href="/agenda">Agenda</a></li>
              <li><a href="/ciel-du-mois">Ciel du mois</a></li>
            </ul>
          </li>
          <li><a href="/galerie">Galerie</a></li>
          <li><a href="/articles">Articles</a></li>
          <li><span>Infos pratiques</span>
            <ul>
              <li><a href="/venir">Venir</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/soutenir">Soutenir</a></li>
            </ul>
          </li>
        </ul>
      </nav>
      <a href="/soutenir">Je fais un don</a>
    </header>
  );
}