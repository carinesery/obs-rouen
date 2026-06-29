export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full flex z-50">
      <a href="/">
        <img src="/logo-obs-rouen.jpg" alt="Logo Observatoire de Rouen" />
        <span>Observatoire de Rouen</span>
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