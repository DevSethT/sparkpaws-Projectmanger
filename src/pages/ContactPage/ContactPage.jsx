import "./ContactPage.css";
import LinkedIn from "../../assets/linkedin.svg";
import email from "../../assets/email.svg";
import github from "../../assets/github.svg";
import web from "../../assets/web.svg";
import wrench from "../../assets/wrench.svg";
import code from "../../assets/code.svg";


function ContactPage() {
  return (
    <div className="contact_page">
      <section className="contact_container">
        <div className="contact_container-header">
        <h2 className="contact_container-title">Let's Work Togeather</h2>
        <p className="contact_container-sub">
          Have a project in mind, a job opportunity, or just want to connect?
        </p>
        </div>
        <div className="contact_cards">
        <div className="contact_card">
          <img src={github} alt="" className="contact_card-img" />
          <p className="contact_card-text">GitHub</p>
          <button href="" className="contact_card-btn">View My Code</button>
        </div>
        <div className="contact_card">
          <img src={email} alt="" className="contact_card-img" />
          <p className="contact_card-text">Email</p>
          <button href="" className="contact_card-btn">Get In Touch</button>
        </div>
        <div className="contact_card">
          <img src={LinkedIn} alt="" className="contact_card-img" />
          <p className="contact_card-text">LinkedIn</p>
          <button href="" className="contact_card-btn">Connect With Me</button>
        </div>
      </div>
      </section>
      <section className="contact_services">
        <div className="contact_services-header"> 
        <h2 className="contact_services-title">What I Can Help With</h2>
        </div>

        <div className="contact_services-cards">

        <div className="contact_services-card">
          <img src={web} alt="" className="contact_services-card-img" />
          <h3 className="contact_services-card-title">Website Development</h3>
          <p className="contact_services-card-sub">
            Custom websites for individuals and small businesses.
          </p>
        </div>
        <div className="contact_services-card">
          <img src={code} alt="" className="contact_services-card-img" />
          <h3 className="contact_services-card-title">Web Applications</h3>
          <p className="contact_services-card-sub">
            Interactive and full-stack applications.
          </p>
        </div>
        <div className="contact_services-card">
          <img src={wrench} alt="" className="contact_services-card-img" />
          <h3 className="contact_services-card-title">Website Maintenance</h3>
          <p className="contact_services-card-sub">
            Updates, improvements, and troubleshooting.
          </p>
        </div>
        </div>
      </section>
    </div>
  );
}   

export default ContactPage;