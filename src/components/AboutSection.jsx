function AboutSection({ highlights }) {
  return (
    <section id="about" className="section">
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h2>Professional profile</h2>
      </div>
      <div className="about-grid">
        <p>
          I’m a Product Manager with wide-ranging experience who enjoys translating complex ideas into elegant,
          intuitive products and solutions. I have a diverse background of experience that spans various industries and roles that helps challenge the status-quo and create opportunities to help businesses grow and achieve greater heights.
        </p>
        <ul className="highlights">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AboutSection
