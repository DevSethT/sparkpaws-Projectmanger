import "./HomePage.css";
import { NavLink } from "react-router-dom";
import ProjectCard from "../../componates/ProjectCard/ProjectCard";


function HomePage() {
  return (
    <main>
      <h1>Welcome to Sparkpaws Project Manager</h1>
      <section className="home_hero">
        <div className="home_hero-aboutCard">
          <div className="home_hero-aboutImage">
          <img src="https://via.placeholder.com/300" alt="Hero" />
          </div>
          <div className="home_hero-about">
            <h2>About Me</h2>
            <p>This is a brief introduction about me and my work.</p>
          </div>
        </div>
        <div className="home_hero-skillsCard">
          <h2>Skills</h2>
          <ul className="home_hero-skillsList">
            <li className="home_hero-skillItem">Skill 1</li>
            <li className="home_hero-skillItem">Skill 2</li>
            <li className="home_hero-skillItem">Skill 3</li>
            <li className="home_hero-skillItem">Skill 4</li>
            <li className="home_hero-skillItem">Skill 5</li>
            <li className="home_hero-skillItem">Skill 6</li>
          </ul>
        </div>

      </section>
      <section className="home_projects">
        {/* here i want to map 3- 5 projects that i am proud of and would be featured */}
        <ProjectCard 
          image="https://via.placeholder.com/150"
          title="Project 1"
          description="This is a description for Project 1."
          category="Category 1"
        />
        <ProjectCard 
          image="https://via.placeholder.com/150"
          title="Project 2"
          description="This is a description for Project 2."
          category="Category 2"
        />
        <ProjectCard 
          image="https://via.placeholder.com/150"
          title="Project 3"
          description="This is a description for Project 3."
          category="Category 3"
        />

        <button className="home_project-btn"><NavLink to="/projects">View All Projects</NavLink></button>
      </section>

    </main>
  );
}

export default HomePage;