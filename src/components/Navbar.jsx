
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>React Assignment</h2>

            <div>
                <Link to="/">Home</Link>{" | "}
                <Link to="/practical1">Practical 1</Link>{" | "}
                <Link to="/practical2">Practical 2</Link>{" | "}
                <Link to="/practical3">Practical 3</Link>
            </div>
        </nav>
    );
}

export default Navbar;
