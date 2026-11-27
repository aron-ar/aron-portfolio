import { Link } from "react-router-dom";
import CardHome from "../components/CardHome";
import "../styles/home.css";

function Home() {
  return (
    <div>

      <section className="hero container">

        <div>
          <p className="subtitle">WELCOME TO MY PORTFOLIO</p>

          <h1>Hello, I'm <span>Aron Arias Rado.</span></h1>

          <h2>IT & Business Innovation | Data Analytics</h2>

          <p>
            I am interested in using data and technology
            to improve business processes and support
            better decision-making.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="button primary-button">
              View My Projects
            </Link>

            <Link to="/contact" className="button primary-button">
              Contact Me
            </Link>
          </div>
        </div>


      </section>


      <section className="home-section container">

        <h2>About Me</h2>

        <p>
          I am a Master's student in IT Innovations in Business
          at Ural Federal University and an SAP consultant
          specializing in Production Planning and Quality Management.
          My interests include data analytics, business intelligence,
          data governance and process optimization.
        </p>

        <Link to="/about" className="text-link">
          Learn More About Me →
        </Link>

      </section>


      <section className="home-section container">

        <h2>Technical Skills</h2>

        <div className="skills-list">
          <div className="skill">SAP PP / QM</div>
          <div className="skill">Power BI</div>
          <div className="skill">Excel</div>
          <div className="skill">SQL</div>
          <div className="skill">Data Modeling</div>
        </div>

      </section>


      <section className="home-section container">

        <h2>Featured Projects</h2>

        <div className="project-list">

          <CardHome
            title="Manufacturing Data Analytics"
            description="A project focused on modeling and integrating manufacturing data using ISA-95 concepts."
            technologies="ISA-95 · Data Modeling · BI"
          />

          <CardHome
            title="Personal Item Inventory"
            description="A web application designed to organize, search and manage personal belongings."
            technologies="React · JavaScript · CSS"
          />

          <CardHome
            title="Power BI & Business Intelligence"
            description="Business intelligence solutions focused on data analysis and interactive dashboards."
            technologies="Power BI · DAX · Power Query"
          />

        </div>

        <Link to="/projects" className="text-link">
          View All Projects →
        </Link>

      </section>

    </div>
  );
}

export default Home;