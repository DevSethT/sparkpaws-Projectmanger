import "./NavBar.css";
import { NavLink } from "react-router-dom";
import { useState } from "react";



function NavBar() {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="navbar">
            <ul className={`navbar-list ${isOpen ? "open" : ""}`}>
                <li className="navbar-item"><NavLink to="/">Home</NavLink></li>
                <li className="navbar-item"><NavLink to="/projects">Projects</NavLink></li>
                <li className="navbar-item"><NavLink to="/about">About</NavLink></li>
                <li className="navbar-item"><NavLink to="/contact">Contact</NavLink></li>
            </ul>
            <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? "Close" : "Menu"}
            </button>
        </div>
    );
}

export default NavBar;