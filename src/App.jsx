import "./App.css";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}

      <section className="hero">

        <h1>ApexForge Labs</h1>

        <h3>Build • Automate • Scale</h3>

        <p>
          ApexForge Labs develops software, automation systems and
          AI-powered solutions designed to help businesses grow
          faster and operate smarter.
        </p>

        <button className="btn">
          View Projects
        </button>

      </section>

      {/* ABOUT */}

      <About />

      {/* SERVICES */}

      <Services />

      {/* PROJECTS */}

      <Projects />

      {/* CONTACT */}

      <Contact />

    </>
  );
}

export default App;