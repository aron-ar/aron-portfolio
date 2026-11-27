import "../styles/about.css";


function About() {
  return (
    <div className="about-page">

      <p className="section-label">GET TO KNOW ME</p>
      <section className="about-intro">
        <h1>About Me</h1>

        <p>
          I am a Master's student in IT Innovations in Business
          at Ural Federal University and an SAP consultant
          interested in the intersection of technology, data,
          and business processes.
        </p>
      </section>

      <section className="about-section">
        <h2>Professional Background</h2>

        <p>
          I work as an SAP consultant, specializing in
          Production Planning (PP) and Quality Management (QM).
          My work involves understanding business requirements,
          analyzing processes, and supporting the implementation
          of technology solutions.
        </p>

        <p>
          I am particularly interested in how data and digital
          technologies can improve business operations and
          support better decision-making.
        </p>
      </section>

      <section className="about-section">
        <h2>Education</h2>

        <div className="about-card">
          <h3>IT Innovations in Business</h3>
          <h4 className="card-subtitle">
            Ural Federal University
          </h4>
          <p>
            Focused on the application of information
            technologies and innovation in business.
          </p>
        </div>
      </section>

      <section className="about-section">
        <h2>Technical Skills</h2>

        <div className="skills-category">
          <h3>Enterprise Systems</h3>
          <div className="skills-list">
            <span>SAP PP</span>
            <span>SAP QM</span>
            <span>SAP MM</span>
          </div>
        </div>

        <div className="skills-category">
          <h3>Data & Business Intelligence</h3>
          <div className="skills-list">
            <span>Power BI</span>
            <span>Excel</span>
            <span>SQL</span>
            <span>Data Modeling</span>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>Areas of Interest</h2>

        <div className="interests-grid">
          <div className="about-card">
            <h3>Data Analytics</h3>
            <p>
              Turning data into useful information for
              business decisions.
            </p>
          </div>

          <div className="about-card">
            <h3>Data Governance</h3>
            <p>
              Improving how organizations manage,
              control, and use their data.
            </p>
          </div>

          <div className="about-card">
            <h3>Process Optimization</h3>
            <p>
              Exploring ways to make business processes
              more efficient through technology.
            </p>
          </div>

          <div className="about-card">
            <h3>Digital Innovation</h3>
            <p>
              Understanding how technology creates
              new opportunities for businesses.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
