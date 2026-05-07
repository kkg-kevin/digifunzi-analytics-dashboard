function PageHero({ title, description }) {
  return (
    <section className="page-hero mb-4">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="page-description mb-0">{description}</p>
      </div>
    </section>
  );
}

export default PageHero;
