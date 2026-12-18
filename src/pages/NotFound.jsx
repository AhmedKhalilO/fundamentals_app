import { Link } from "react-router";
function NotFound() {
    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you are looking for can't be found.</p>
            <Link to="/">Go to Home Page</Link>
        </div>
    );
}

export default NotFound;