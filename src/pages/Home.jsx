import { Link } from "react-router-dom";

function Home() {
  return (
    // <section className="container">
    //   <h1>Hello, I'm Aron.</h1>
    //   <p>Welcome to my personal portfolio.</p>
    // </section>
    <div>

      {/* HERO SECTION: Main introduction */}
      <section className="hero container">

        <div className="hero-text">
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

            <Link to="/contact" className="button secondary-button">
              Contact Me
            </Link>
          </div>
        </div>

        {/* Initials instead of a profile photograph */}
        <div className="avatar">
          AR
        </div>

      </section>


      {/* ABOUT SECTION: Short professional introduction */}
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


      {/* SKILLS SECTION: Main technical skills */}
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


      {/* PROJECTS SECTION: Selected projects */}
      <section className="home-section container">

        <h2>Featured Projects</h2>

        <div className="project-list">

          <div className="project-card">
            <h3>Manufacturing Data Analytics</h3>
            <p>
              A project focused on modeling and integrating
              manufacturing data using ISA-95 concepts.
            </p>
            <p className="project-tech">
              ISA-95 · Data Modeling · BI
            </p>
          </div>

          <div className="project-card">
            <h3>Personal Item Inventory</h3>
            <p>
              A web application designed to organize,
              search and manage personal belongings.
            </p>
            <p className="project-tech">
              React · JavaScript · CSS
            </p>
          </div>

          <div className="project-card">
            <h3>Power BI & Business Intelligence</h3>
            <p>
              Business intelligence solutions focused on
              data analysis and interactive dashboards.
            </p>
            <p className="project-tech">
              Power BI · DAX · Power Query
            </p>
          </div>

        </div>

        <Link to="/projects" className="text-link">
          View All Projects →
        </Link>

      </section>

    </div>
  );
}

export default Home;