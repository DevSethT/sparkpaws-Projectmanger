import "./Footer.css";
import LinkedIn from "../../assets/linkedin.svg";
import email from "../../assets/email.svg";
import github from "../../assets/github.svg"

function Footer() {
    return (
      <>
        <footer className="footer">
          <div className="footer_socials">
            <a href="" alt="github" className="footer_link">
              <img
                src={github}
                alt="github logo"
                className="footer_img"
              />
            </a>
            <a href="" alt="github" className="footer_link">
              <img
                src={email}
                alt="github logo"
                className="footer_img"
              />
            </a>
            <a href="" alt="github" className="footer_link">
              <img
                src={LinkedIn}
                alt="Linkden logo"
                className="footer_img"
              />
            </a>
          </div>
          <p>&copy; 2024 Sparkpaw Project Manager. All rights reserved.</p>
        </footer>
      </>
    );
}

export default Footer;