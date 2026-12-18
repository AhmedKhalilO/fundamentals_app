import { NavLink } from "react-router";

function NavBar() {
    return (
        <nav className="site-nav">
            <NavLink to="/"> Home </NavLink>
            <NavLink to="/courses"> Courses </NavLink>
            <NavLink to="/about"> About </NavLink>
            <NavLink to="/register"> Register </NavLink>
        </nav>
    );
}
export default NavBar;