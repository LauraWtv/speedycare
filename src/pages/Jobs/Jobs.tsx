
import "./Jobs.css";
import CustomCard from "../../components/CustomCard/CustomCard";

function Jobs() {
  return (
    <div className="jobs-page">
      <section className="jobs-intro">
        <h1>Kom jij ons team versterken?</h1>

        <p>
          Op dit moment hebben we geen openstaande vacatures.
          Toch zijn we altijd geïnteresseerd in gemotiveerde en
          enthousiaste collega's die graag willen deel uitmaken
          van ons team.
        </p>
      </section>

      <section className="jobs-application">
        <CustomCard />
      </section>
    </div>
  );
}

export default Jobs;
