import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectCard from "./components/ProjectCard";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { projects } from "./data/projects";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="projects" className="section">
          <h2 className="section-title">
            <span className="mono">01.</span> Projects
          </h2>
          <div className="projects">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>

        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        Built with React, TypeScript and Vite ·{" "}
        <a href="https://github.com/Manutvv/portfolio">Source</a>
      </footer>
    </>
  );
}
