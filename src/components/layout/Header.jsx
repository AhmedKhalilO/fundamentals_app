import "./header.css";
import NavBar from "./NavBar";

function Header() {
    return (
        <header className="site-header">
            <div className="header-container">
                <a className="site-logo" href="/">Kamatcho</a>
                <NavBar />
            </div>
        </header>
    );
}

export default Header;
