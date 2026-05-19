import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhoWeAre from "./components/WhoWeAre";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Expertise from "./components/Expertise";
import WhyUs from "./components/WhyUs";
import EngagementModels from "./components/EngagementModels";
import Clients from "./components/Clients";
import Contact from "./components/Contact";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div >
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhoWeAre />
        <Portfolio />
        <Expertise />
        <WhyUs />
        <EngagementModels />
        <Clients />
        <Contact />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
