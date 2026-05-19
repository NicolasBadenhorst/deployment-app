import { Link } from "react-router-dom";

//Allows the user to navigate between pages
export default function NavBar() {
    return (
        <div className="navbar">
            <nav>
                <ul className="nav-links">
                    <li>
                        <Link to="/dashboard" className="nav-link">
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to="/login" className="nav-link">
                            Login
                        </Link>
                    </li>
                    <li>
                        <Link to="/" className="nav-link">
                            Create Account
                        </Link>
                    </li>
                    <li>
                        <Link to="/help" className="nav-link">
                            Help
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}