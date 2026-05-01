import "./styles/global.css";

import Navbar       from "./components/Navbar";
import Hero         from "./components/Hero";
import StatsBanner  from "./components/StatsBanner";
import Features     from "./components/Features";
import About        from "./components/About";
import DigitPlatform from "./components/DigitPlatform";
import LatestNews   from "./components/LatestNews";
import Supporters   from "./components/Supporters";
import Footer       from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBanner />
      <Features />
      <About />
      <DigitPlatform />
      <LatestNews />
      <Supporters />
      <Footer />
    </>
  );
}
