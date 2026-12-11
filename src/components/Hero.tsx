export default function Hero() {
  return (
    <section id="top" className="hero">
      <p className="mono eyebrow">Hi, my name is</p>
      <h1>Emmanuel Mukiza.</h1>
      <h2 className="hero-sub">I build web apps, from the UI to the database.</h2>
      <p className="hero-text">
        I'm a software developer student at Vantaa Vocational College Varia, graduating in May 2027.
        I like building things people actually use: a booking site for a real salon, a routing map
        during my internship, and a voice assistant that runs on my own laptop. I speak Finnish and
        English.
      </p>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#projects">
          See my work
        </a>
        <a className="btn" href="https://github.com/Manutvv">
          GitHub
        </a>
      </div>
    </section>
  );
}
