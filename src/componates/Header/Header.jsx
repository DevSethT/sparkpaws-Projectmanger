import "./Header.css";
import NavBar from "../NavBar/NavBar"; 



function Header() {

    return (
        <header className="header">
            {/* there would be a logo or branding here */}
            <div className="header_Logo-container">
                <img className="header_Logo" src="#" alt="logo" />
            </div>
            <NavBar />
        </header>
    );
}

export default Header;