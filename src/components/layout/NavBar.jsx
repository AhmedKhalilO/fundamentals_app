import { Link } from "react-router";

function NavBar() {
    return (
        <nav className="site-nav">
            <Link to="/courses"> Courses </Link>
            <Link to="/about"> About </Link>
            <Link to="/register"> Register </Link>
        </nav>
    );
}
export default NavBar;