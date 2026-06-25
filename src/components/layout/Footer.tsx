export default function Footer() {

    const date : string = "2026-06-25"; /** A remplacer par la date de la dernière release --> let . Est ce que ca ne devrait pas être un objet date ?*/

    return (
        <footer>
            <div>
                <address>
                    Observatoire de Rouen<br />
                    Impasse Adrien Auzout<br />
                    Terre-plein de la Fontaine Sainte-Marie<br />
                    76000 Rouen<br />
                </address>
                <p><strong>Ouverture au public avec participation uniquement chaque premier samedi du mois à 21h30</strong></p>
                <a href="/contact">Nous contacter</a>
            </div>
            <div>
                <ul>
                    <li><a href="/mentions-legales">Mentions légales</a></li>
                    <li><a href="/cgu">CGU</a></li>
                    <li><a href="/politique-de-confidentialite">Politique de confidentialité</a></li>
                </ul>
            </div>
            <div>
                <ul>
                    <li><a href="/ressources-utiles">Ressources utiles</a></li>
                    <li><a href="/soutenir">Je fais un don</a></li> {/** Sous la forme d'un CTA ? */}
                </ul>
            </div>
            <div>
                <span>&copy; 2026 Observatoire de Rouen</span>
                <span>v1.0.0</span>
                <span>Site réalisé par Allyne</span>
                <span>Dernière mise à jour : {date}</span>
            </div>
        </footer>
    );
}