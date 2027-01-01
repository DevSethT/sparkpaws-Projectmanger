import "./ProjectCard.css";

function ProjectCard({ project }) {
  return (
    <div className="projectCard">
        <img src={project.image} alt={project.name} className="projectCard_image" />
      <h3 className="projectCard_title">{project.name}</h3>
      <p className="projectCard_catagory">{project.category}</p>
      <p className="projectCard_description">{project.shortDescription}</p>
      <button className="projectCard_button">View Project</button>
    </div>
  );
}

export default ProjectCard;