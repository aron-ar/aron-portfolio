import CardProjects from "../components/CardProjects";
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

        <CardProjects
          number="01"
          status="In Progress"
          title="Manufacturing Data Analytics"
          description="Designing a data model for collecting and connecting production information across different manufacturing stages. The project uses ISA-95 concepts as a basis for organizing production data and supporting business intelligence."
          technologies={["ISA-95", "Data Modeling", "Business Intelligence"]}
        />

        <CardProjects
          number="02"
          status="In Progress"
          title="Personal Item Inventory"
          description="Defining a digital solution to help users organize and manage their personal belongings. The project focuses on identifying user needs, defining product requirements, and designing the initial solution."
          technologies={["Product Design", "Requirements Analysis", "Inventory Management"]}
        />

        <CardProjects
          number="03"
          status="Selected Experience"
          title="Power BI & Business Intelligence"
          description="Developing knowledge and practical solutions in data preparation, data modeling, dashboard design, and reporting to transform business data into useful information."
          technologies={["Power BI", "DAX", "Data Visualization", "Excel"]}
        />

        <CardProjects
          number="04"
          status="Selected Experience"
          title="Business Process Applications"
          description="Exploring low-code solutions to simplify business workflows, organize operational information, and improve access to data through applications and dashboards."
          technologies={["AppSheet", "Google Sheets", "Looker Studio"]}
        />

      </section>

    </div>
  );
}

export default Projects;
