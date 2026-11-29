import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Certifications from "./components/Certifications";
import Technology from "./components/Technology";
import Benefits from "./components/Benefits";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-zinc-900 selection:text-white overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Products />
        <Certifications />
        <Technology />
        <Benefits />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
