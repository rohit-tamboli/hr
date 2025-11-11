import "./App.css";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";
import Signup from "./Pages/Signup";
import Candidate from "./Components/Candidate";

function App() {
  return (
    <>
      {/* <h1 class="text-3xl text-red-500 font-bold underline">Hello world!</h1> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/candidate" element={<Candidate />} />
      </Routes>
    </>
  );
}

export default App;
