
import "./Home.css";

import homeImage from "../../assets/example-image1.jpg";
import homeSupportImage from "../../assets/home-support.jpg";
import medicalImage from "../../assets/medical-material.jpg";
import helpperImage from "../../assets/helpper.jpg";

function Home() {
  return (
    <div className="home-page">

      {/* Introductie */}
      <section className="home-intro-card">
        <div className="home-card-content">
          <h1>
            SpeedyCare@Home – Deskundige zorg, met een warm hart,
            gewoon bij jou thuis
          </h1>

          <p>
            Goede zorg begint met luisteren, vertrouwen en persoonlijke
            aandacht. Bij SpeedyCare@Home staat niet alleen de zorg centraal,
            maar vooral de persoon achter de zorgvraag.
          </p>

          <p>
            Met vijf jaar ervaring in de thuisverpleging bied ik professionele
            ondersteuning, afgestemd op jouw persoonlijke situatie. Van
            dagelijkse hygiënische zorgen en medicatiebeheer tot meer complexe
            verpleegkundige handelingen.
          </p>

          <p>
            Daarnaast kan je bij mij terecht voor gespecialiseerde wondzorg,
            stomazorg, wondzorgadvies en medische pedicure. Ook bij moeilijk
            genezende wonden of complexere voetproblemen zoeken we samen naar
            een gepaste aanpak. Mijn doel? Dat jij je thuis veilig,
            comfortabel en goed ondersteund voelt, met deskundige zorg en
            een vertrouwd gezicht.
          </p>
        </div>

        <div className="home-card-image">
          <img src={homeImage} alt="Thuisverpleging en persoonlijke zorg" />
        </div>
      </section>

      {/* Weetjes */}
      <section className="home-facts">
        <h2 className="home-section-title">Weetjes</h2>

        <article className="home-card">
          <div className="home-card-content">
            <h2>
              Langer comfortabel thuis wonen? Er is meer hulp dan je denkt!
            </h2>

            <p>
              Ontdek de mogelijkheden voor zorg en ondersteuning aan huis.
              Zelfstandig thuis blijven wonen is voor veel mensen belangrijk.
              Maar wat als dagelijkse taken moeilijker worden of extra
              medische zorg nodig is? Gelukkig bestaan er heel wat
              mogelijkheden om het leven thuis aangenamer te maken.
            </p>

            <p>
              Thuiszorg is meer dan verpleging. Naast verpleegkundige zorgen
              kan je ook beroep doen op gezinszorg, huishoudhulp of poetshulp.
              Denk aan ondersteuning bij persoonlijke verzorging, maaltijden
              bereiden, boodschappen doen of het onderhouden van je woning.
            </p>
          </div>

          <div className="home-card-image">
            <img src={homeSupportImage} alt="Ondersteuning bij thuis wonen" />
          </div>
        </article>

        <article className="home-card reverse">
          <div className="home-card-content">
            <h2>
              Wist je dat je medisch materiaal niet altijd bij de apotheek
              hoeft aan te kopen?
            </h2>

            <p>
              Sommige thuisverpleegkundigen kunnen je helpen bij het verkrijgen
              van aangepast verzorgingsmateriaal. Ook gespecialiseerde
              medische groothandels bieden bepaalde producten rechtstreeks
              aan particulieren aan. Vraag gerust advies over de mogelijkheden.
            </p>
          </div>

          <div className="home-card-image">
            <img src={medicalImage} alt="Medisch verzorgingsmateriaal" />
          </div>
        </article>

        <article className="home-card">
          <div className="home-card-content">
            <h2>Ken jij Helpper al?</h2>

            <p>
              Ook voor kleinere dagelijkse taken bestaat er hulp. Via Helpper
              (www.helpper.be) kan je in contact komen met mensen uit je buurt
              die ondersteuning bieden bij boodschappen, vervoer, gezelschap
              of praktische klusjes.
            </p>

            <p>
              Je hoeft dus niet alles alleen te doen. Door tijdig de juiste
              ondersteuning in te schakelen, kan je langer comfortabel en
              zelfstandig in je vertrouwde omgeving blijven wonen. Want goede
              zorg begint bij weten waar je terechtkan.
            </p>
          </div>

          <div className="home-card-image">
            <img src={helpperImage} alt="Hulp en ondersteuning in de buurt" />
          </div>
        </article>
      </section>
    </div>
  );
}

export default Home;
