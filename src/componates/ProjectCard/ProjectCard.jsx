import "./ProjectCard.css";

function ProjectCard({ image, title, description, category }) {
  return (
    <div className="projectCard">
        <img src={image} alt={title} className="projectCard_image" />
      <h3 className="projectCard_title">{title}</h3>
      <p className="projectCard_catagory">{category}</p>
      <p className="projectCard_description">{description}</p>
      <button className="projectCard_button">View Project</button>
    </div>
  );
}

export default ProjectCard;