import "../styles/projects.css";

function Projects() {
  return (
    <div className="projects-page">

      <p className="section-label">MY WORK</p>
      <section className="projects-intro">
        <h1>Projects</h1>
        <p>
          A selection of projects related to data analytics,
          business intelligence, digital innovation, and
          process optimization.
        </p>
      </section>

      <section className="projects-list">

        <article className="project-card">
          <div className="project-top">
            <span className="project-status">In Progress</span>
            <span className="project-number">01</span>
          </div>

          <h2>Manufacturing Data Analytics</h2>

          <p>
            Designing a data model for collecting and connecting
            production information across different manufacturing
            stages. The project uses ISA-95 concepts as a basis
            for organizing production data and supporting
            business intelligence.
          </p>

          <div className="project-tags">
            <span>ISA-95</span>
            <span>Data Modeling</span>
            <span>Business Intelligence</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-top">
            <span className="project-status">In Progress</span>
            <span className="project-number">02</span>
          </div>

          <h2>Personal Item Inventory</h2>

          <p>
            Defining a digital solution to help users organize
            and manage their personal belongings. The project
            focuses on identifying user needs, defining product
            requirements, and designing the initial solution.
          </p>

          <div className="project-tags">
            <span>Product Design</span>
            <span>Requirements Analysis</span>
            <span>Inventory Management</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-top">
            <span className="project-status">Selected Experience</span>
            <span className="project-number">03</span>
          </div>

          <h2>Power BI & Business Intelligence</h2>

          <p>
            Developing knowledge and practical solutions in
            data preparation, data modeling, dashboard design,
            and reporting to transform business data into
            useful information.
          </p>

          <div className="project-tags">
            <span>Power BI</span>
            <span>DAX</span>
            <span>Data Visualization</span>
            <span>Excel</span>
          </div>
        </article>

        <article className="project-card">
          <div className="project-top">
            <span className="project-status">Selected Experience</span>
            <span className="project-number">04</span>
          </div>

          <h2>Business Process Applications</h2>

          <p>
            Exploring low-code solutions to simplify business
            workflows, organize operational information, and
            improve access to data through applications and
            dashboards.
          </p>

          <div className="project-tags">
            <span>AppSheet</span>
            <span>Google Sheets</span>
            <span>Looker Studio</span>
          </div>
        </article>

      </section>

    </div>
  );
}

export default Projects;
