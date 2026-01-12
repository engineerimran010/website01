import '../styles/Projects.css';

import project1 from '../assets/project1.jpg';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';

export default function Projects() {
  return (
    <section className="projects-section">
      <h2>My Projects</h2>

      <div className="projects-grid">
        <div className="project-card">
          <img src={project1} alt="Project 1" />
          <h3>Portfolio Website</h3>
          <p>Modern React portfolio with responsive design.</p>
        </div>

        <div className="project-card">
          <img src={project2} alt="Project 2" />
          <h3>Business Website</h3>
          <p>Professional frontend website using React.</p>
        </div>

        <div className="project-card">
          <img src={project3} alt="Project 3" />
          <h3>Landing Page</h3>
          <p>Clean landing page with modern UI.</p>
        </div>
      </div>
    </section>
  );
}
