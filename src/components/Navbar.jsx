import "./Navbar.css";
import logo from "../assets/logo.png";
import { FaChevronDown, FaUserGraduate } from "react-icons/fa";

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-left">
                <img src={logo} alt="Phanom Professionals" className="navbar-logo" />
            </div>

            <div className="navbar-right">
                <ul className="navbar-links">
                    <li>
                        Service <FaChevronDown className="dropdown-icon" />
                    </li>
                    <li>
                        Hire Indian Talent <FaChevronDown className="dropdown-icon" />
                    </li>
                    <li>Our Portfolio</li>
                    <li>Case Study</li>
                    <li>Blog</li>
                    <FaUserGraduate className="user-icon" />
                </ul>
                <button className="hire-btn">Hire Indian Talent</button>

            </div>
        </nav>
    );
};

export default Navbar;
