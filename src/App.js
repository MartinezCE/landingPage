import Footer from "./Components/Footer/Footer.jsx";
import Main from "./Components/Main/Main.jsx";
import Header from "./Components/Header/Header.jsx";
import "./index.css";
import React from "react";
import GridTemplate from "./Components/GridTemplate/GridTemplate.jsx";
import Contact from "./Components/Contact/Contact.jsx";
import Whatsapp from './Components/Whatsapp/Whatsapp.jsx';


function App() {
  
  return (
    <div>
      <Header />
      <Main>
        <Whatsapp/>
        <GridTemplate />
        <Contact />
      </Main>
      <Footer />
  </div>
  );
}

export default App;
