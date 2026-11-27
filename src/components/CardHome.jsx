
function CardHome({ title, description, technologies }) {
  return (
    <div className="project-card">

      <h3>{title}</h3>

      <p>{description}</p>

      <p className="project-tech">
        {technologies}
      </p>

    </div>
  );
}

export default CardHome;
