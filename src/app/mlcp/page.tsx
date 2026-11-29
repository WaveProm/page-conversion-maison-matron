import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  robots: { index: false },
};

const LegalNotice = () => (
  <main className="flex max-w-prose flex-col gap-4 px-4 py-8 text-sm text-gray-600 sm:px-8">
    <h1 className="underline">Mentions légales</h1>
    <p>
      Le site maison-matron.ch est édité par Atelier Tapissier Matron,
      entreprise individuelle inscrite au registre du commerce du canton de
      Vaud, dont le siège est à Bursins.
    </p>
    <p>Adresse : Route de Gilly 15, 1183 Bursins, Suisse</p>
    <p>Numéro IDE : CHE-483.644.964</p>
    <p>Contact : info@maison-matron.ch</p>
    <h1 className="underline">Politique de confidentialité</h1>
    <p>
      Le responsable du traitement est Atelier Tapissier Matron (Maison Matron),
      Route de Gilly 15, 1183 Bursins, Suisse. Pour toute question relative à
      vos données : info@maison-matron.ch.
    </p>
    <h2 className="underline">Données traitées</h2>
    <p>
      Nous traitons les données que vous nous transmettez par le formulaire,
      soit vos coordonnées et le contenu de votre demande, ainsi que des données
      techniques liées à votre visite, comme votre adresse IP, des informations
      sur votre navigateur, les pages consultées et, le cas échéant, des
      identifiants enregistrés dans des cookies. Vous pouvez refuser les cookies
      en paramétrant votre navigateur.
    </p>
    <p>
      Si vous arrivez par une annonce ou par un lien de campagne, nous
      conservons l'identifiant du clic publicitaire et les paramètres de
      campagne de ce lien dans un cookie du site, pendant 90 jours. Le
      formulaire les joint à votre demande, avec le nom de la page d'où vous
      l'envoyez.
    </p>
    <h2 className="underline">Finalités</h2>
    <p>
      Ces données servent à répondre à votre demande et à en assurer le suivi, à
      protéger le formulaire contre les abus, à établir des statistiques de
      fréquentation et à mesurer l'efficacité de nos publicités. L'identifiant
      du clic et les paramètres de campagne nous indiquent quelle annonce a
      amené votre demande.
    </p>
    <h2 className="underline">Destinataires</h2>
    <p>
      Nous faisons appel à des prestataires pour l'hébergement du site, l'envoi
      de courriels et de messages, la gestion de la relation client et la
      protection du formulaire. Certaines données sont également transmises à
      des plateformes publicitaires.
    </p>
    <p>
      Notre gestion de la relation client repose sur GoHighLevel. Pour chaque
      demande, GoHighLevel reçoit vos prénom, nom, e-mail, téléphone et code
      postal, votre message et le nom de la page d'où vous l'envoyez. Il reçoit
      aussi, le cas échéant, l'identifiant du clic publicitaire et les
      paramètres de campagne. Nous y enregistrons et suivons votre demande.
      Grâce à l'identifiant du clic qu'il garde, GoHighLevel renvoie votre
      demande à Google Ads comme une conversion, pour mesurer quelles annonces
      amènent des demandes.
    </p>
    <p>
      Parmi les plateformes publicitaires, nous utilisons Google Ads. Le site
      charge le Google tag, qui dépose ses propres cookies. À chaque page vue,
      il transmet à Google l'adresse et le titre de la page, des informations
      sur votre navigateur, votre adresse IP et, si vous venez d'une annonce
      Google, l'identifiant de votre clic. Google Ads s'en sert pour mesurer les
      appels qu'amènent nos annonces et pour constituer des audiences
      publicitaires.
    </p>
    <p>
      Si vous venez d'une annonce Google, le numéro affiché sur le site peut
      être remplacé par un numéro de renvoi de Google. Votre appel passe alors
      par Google, qui en enregistre la date, la durée et l'indicatif de
      l'appelant, pour le compter comme une conversion.
    </p>
    <h2 className="underline">Communication à l'étranger</h2>
    <p>
      Ces destinataires peuvent traiter des données hors de Suisse, notamment
      dans l'Union européenne et aux États-Unis. GoHighLevel traite les données
      de notre gestion de la relation client aux États-Unis. Google traite les
      données de Google Ads notamment aux États-Unis. Ces communications
      reposent sur une décision d'adéquation du Conseil fédéral ou, à défaut,
      sur des garanties contractuelles reconnues, telles que des clauses
      contractuelles types.
    </p>
  </main>
);

export default LegalNotice;
