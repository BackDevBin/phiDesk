import "./App.css";
import Hero from "./component/HeroSection/Hero";
import Navbar from "./component/Navber/Navbar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>

      {/* Other sections */}
      {/* <section style={{ minHeight: "500px" }}>
        Content goes here...
      </section> */}
    </>
  );
}

export default App;
