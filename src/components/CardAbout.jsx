
function CardAbout({ title, subtitle, description }) {
  return (
    <div className="about-card">

      <h3>{title}</h3>

      {subtitle && (
        <h4 className="card-subtitle">{subtitle}</h4>
      )}

      <p>{description}</p>

    </div>
  );
}

export default CardAbout;
