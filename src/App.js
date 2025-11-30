import React from "react";
import Header from "./project/Header";
import Article from "./project/Article";
import Info from "./project/Info";
import HowItWorks from "./project/HowItWorks";
import ForVets from "./project/ForVets";
import PetsLove from "./project/PetsLove";
import Wild from "./project/Wild";
import Footer from "./project/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Article />
        <Info />
        <HowItWorks />
        <ForVets />
        <PetsLove />
        <Wild />
      </main>
      <Footer />
    </>
  );
}

export default App;
