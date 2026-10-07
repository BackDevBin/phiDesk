import "./App.css";
import Cards from "./component/CardsSection/Cards";
import Hero from "./component/HeroSection/Hero";
import Navbar from "./component/Navber/Navbar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Cards></Cards>

      {/* Other sections */}
      <section style={{ minHeight: "500px" }}></section>
    </>
  );
}

export default App;
