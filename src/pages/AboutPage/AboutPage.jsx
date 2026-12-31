import { NavLink } from "react-router-dom";

function AboutPage() {
  return (
    <section className="about_page">
      <div className="about_hero">
        <h2 className="about_hero-title">Get To Know Me</h2>
        <h1 className="about_hero-name">Seth Taylor</h1>
        <p className="about_hero-text-sub">
          Software Developer | Problem Solver | Hands-on Creator
        </p>
        <p className="about_hero-text">
          I'm a full-stack software developer with a passion for technology,
          building meaningful projects, and continuously learning new skills.
          Whether I'm developing websites, experimenting with electronics, or
          working on my home lab, I enjoy understanding how things work and
          finding ways to make them better. My goal is to create practical,
          reliable solutions that make everyday life a little easier.
        </p>
        <img src="#" alt="Profile" className="about_hero-img" />
      </div>
      <div className="about_jurney">
        <h2 className="about_jurney-title">My Journey</h2>
        <p className="about_jurney-text">
          My interest in technology goes beyond software development. I've
          always enjoyed working with computers, exploring electronics,
          repairing devices, and understanding how different technologies work
          together. I decided to turn that curiosity into a career by pursuing
          software engineering through TripleTen, where I graduated in May 2026.
          Throughout the program, I developed experience in full-stack
          development, working with technologies such as React, JavaScript,
          Node.js, and MongoDB. Since graduating, I've continued expanding my
          skills through personal projects, experimenting with Linux and
          self-hosted servers, and developing websites for real businesses. One
          of my biggest milestones was designing, developing, and launching my
          first client website for E.R. Automotive Clinic. I created SparkPaws
          Workshop as a place to document my journey, showcase my projects, and
          bring my interests in software, hardware, and technology together. I'm
          always looking for opportunities to learn, challenge myself, and grow
          as a software engineer. For me, every project is an opportunity to
          build something meaningful while becoming better at what I do.
        </p>
      </div>
      <div className="about_whatIDo">
        <h2 className="about_whatIDo-title">What I Do</h2>
        <div className="about_whatIDo-Cards"></div>
      </div>
      <div className="about_tools">
        <h2 className="about_tools-title">Tools I Use</h2>
        <div className="about_tools-list">
          <span className="about_tools-item">JavaScript</span>
          <span className="about_tools-item">React</span>
          <span className="about_tools-item">Node.js</span>
          <span className="about_tools-item">CSS</span>
          <span className="about_tools-item">HTML</span>
          <span className="about_tools-item">Git</span>
          <span className="about_tools-item">Linux</span>
          <span className="about_tools-item">Docker</span>
        </div>
      </div>
      <div className="about_beyond">
        <h2 className="about_beyond-title">Beyond Coding</h2>
        <p className="about_beyond-text">When I'm not writing code, you'll usually find me
          tinkering with electronics, repairing devices, experimenting with 3D
          printing, or working on my home lab. I also enjoy playing video games,
          exploring new hobbies, and spending time with my girlfriend and our
          dog, Bruno. I'm naturally curious and love learning how things work,
          whether it's through software, hardware, or simply taking something
          apart and putting it back together.
        </p>
        <div className="about_beyond-imgs">
          <img src="#" alt="Hobby 1" className="about_beyond-img" />
          <img src="#" alt="Hobby 2" className="about_beyond-img" />
          <img src="#" alt="Hobby 3" className="about_beyond-img" />
        </div>
        <div className="about_contact">
          <h2 className="about_contact-title">Lets Build Something Together</h2>
          <p className="about_contact-text">
            Have an idea or project in mind? Let's connect and create something
            amazing together
          </p>
          <NavLink to="/contact" className="about_contact-link">
            Contact Me
          </NavLink>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;