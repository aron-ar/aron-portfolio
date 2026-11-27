
function CardProject({ number, status, title, description, technologies }) {
  return (
    <article className="project-card">

      <div className="project-top">
        <span className="project-status">{status}</span>
        <span className="project-number">{number}</span>
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

      <div className="project-tags">
        {technologies.map((technology, index) => (
          <span key={index}>{technology}</span>
        ))}
      </div>

    </article>
  );
}

export default CardProject;
