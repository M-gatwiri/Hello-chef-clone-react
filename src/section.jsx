function Section({ features = [] }) {
  return (
    <section className="section">
      <h3>What&apos;s different about Hello Chef</h3>
      <div className="featureGrid">
        {features.map((feature) => (
          <article key={feature.title} className="card">
            <img src={feature.image} alt={feature.title} />
            <h4>{feature.title}</h4>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Section;
