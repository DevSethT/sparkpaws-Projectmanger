import "./ContactPage.css";
import LinkedIn from "../../assets/linkedin.svg";
import email from "../../assets/email.svg";
import github from "../../assets/github.svg";


function ContactPage() {
  return (
    <div className="contact_page">
      <section className="contact_container">
        <h2 className="contact_container-title">Let's Work Togeather</h2>
        <p className="contact_container-sub">
          Have a project in mind, a job opportunity, or just want to connect?
        </p>
        <div className="contact_card">
          <img src={github} alt="" />
          <p className="contact_card-text">GitHub</p>
          <button href="">View My Code</button>
        </div>
        <div className="contact_card">
          <img src={email} alt="" />
          <p className="contact_card-text">Email</p>
          <button href="">Get In Touch</button>
        </div>
        <div className="contact_card">
          <img src={LinkedIn} alt="" />
          <p className="contact_card-text">LinkedIn</p>
          <button href="">Connect With Me</button>
        </div>
      </section>
      <section className="contact_servises">
        <h2 className="contact_servises-title">What I Can Help With</h2>
        <div className="contact_services-card">
          <img src="#" alt="" />
          <h3 className="contact_services-card-title">Website Development</h3>
          <p className="contUpdates, improvements, and troubleshooting.act_services-card-sub">
            Custom websites for individuals and small businesses.
          </p>
        </div>
        <div className="contact_services-card">
          <img src="#" alt="" />
          <h3 className="contact_services-card-title">Web Applications</h3>
          <p className="contact_services-card-sub">
            Interactive and full-stack applications.
          </p>
        </div>
        <div className="contact_services-card">
          <img src="#" alt="" />
          <h3 className="contact_services-card-title">Website Maintenance</h3>
          <p className="contact_services-card-sub">
            Updates, improvements, and troubleshooting.
          </p>
        </div>
      </section>
    </div>
  );
}   

export default ContactPage;