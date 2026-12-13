import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Toolkit from "./components/Toolkit";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Toolkit />
        <Projects />
        <Process />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
