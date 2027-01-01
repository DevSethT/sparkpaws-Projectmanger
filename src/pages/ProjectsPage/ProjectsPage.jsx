import ProjectCard from "../../componates/ProjectCard/ProjectCard";
import "./ProjectsPage.css";
import projects from "../../utils/Projects";


function ProjectsPage() {




    return (
      <section className="projects_page">
        <div className="projects_header">
          <h1 className="projects_header-title">My Projects</h1>
          {/* wanna make a switch that is here that lets you switch the projects from grid veiw to list view */}
          <button className="projects_header-btn">switch</button>
        </div>
        <div className="projects_grid">
            {projects.map((project) => (
                <ProjectCard
                key={project.id}
                project={project}
                />
            ))}
        </div>
        <div className="projects_list">

        </div>
      </section>
    );
}
export default ProjectsPage;