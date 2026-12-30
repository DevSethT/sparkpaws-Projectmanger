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
            <h2>Seth Taylor</h2>
            <p>
              I'm a full-stack developer passionate about technology,
              problem-solving, and building meaningful projects that make
              everyday life a little easier. From developing websites to
              experimenting with electronics, I'm always looking for
              opportunities to learn, create, and improve. SparkPaws Workshop is
              where I bring my ideas to life, showcase my work, and document my
              journey as a software engineer.
            </p>
          </div>
          <div className="home_hero-btns">
            <NavLink className="home_hero-btn" to="/Projects">
              View Projects
            </NavLink>
            <NavLink className="home_hero-btn" to="/About">
              More About Me
            </NavLink>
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

        <button className="home_project-btn">
          <NavLink to="/projects">View All Projects</NavLink>
        </button>
      </section>
      <section className="home_current-project">
        <h3 className="home_current-project-title">Cuurrently working on</h3>
        <ProjectCard
          image="https://via.placeholder.com/150"
          title="Project 2"
          description="This is a description for Project 2."
          category="Category 2"
        />
      </section>
      <section className="home_contact-section">
        <h3 className="home_contact-title">Wanna Build Something together??</h3>
        <p className="home_contact-subtext">
          Have a project in mind? Lets Talk
        </p>
        <NavLink to="contact" className="home_contact-btn">
          Contact Me
        </NavLink>
      </section>
    </main>
  );
}

export default HomePage;