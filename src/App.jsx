
import "./App.css";
import { Outlet, useLocation } from "react-router-dom";

import AiHuman from "./component/AiHumanSection/AiHuman";
import Cards from "./component/CardsSection/Cards";
import ComparisonTable from "./component/ComparisonTable/ComparisonTable";
import ContactSection from "./component/ContactSection/ContactSection";
import CustomerFeedback from "./component/CustomerSection/CustomerFeedback";
import Footer from "./component/Footer/Footer";
import Hero from "./component/HeroSection/Hero";
import Navbar from "./component/Navber/Navbar";
import HowItWorks from "./component/WorkSection/HowItWorks";

function App() {
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  return (
    <>
      <Navbar />

      {isHomePage ? (
        <>
          <Hero />

          <main className="main-sections">
            <Cards />
            <CustomerFeedback />
            <HowItWorks />
            <ComparisonTable />
            <AiHuman />
            <ContactSection />
          </main>
        </>
      ) : (
        <Outlet />
      )}

      <Footer />
    </>
  );
}

export default App;
