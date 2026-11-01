import "./App.css";
import Cards from "./component/CardsSection/Cards";
import CustomerFeedback from "./component/CustomerSection/CustomerFeedback";
import Hero from "./component/HeroSection/Hero";
import Navbar from "./component/Navber/Navbar";
import HowItWorks from "./component/WorkSection/HowItWorks";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Cards></Cards>
      <CustomerFeedback></CustomerFeedback>
      <HowItWorks></HowItWorks>

      {/* Other sections */}
      {/* <section style={{ minHeight: "500px" }}></section> */}
    </>
  );
}

export default App;
