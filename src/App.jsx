
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";

import Practical1 from "./Practical-1/Practical1";
import Practical2 from "./Practical-2/Practical2";
import Practical3 from "./Practical-3/Practical3";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/practical1" element={<Practical1 />} />
                <Route path="/practical2" element={<Practical2 />} />
                <Route path="/practical3" element={<Practical3 />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
