import React from "react";
import Footer from "./Footer";
import Nav from "./Nav";
import WhatsAppButton from "./WhatsAppButton";

const Layout = ({ children }) => (
  <>
    <Nav />
    <main>{children}</main>
    <Footer />
    <WhatsAppButton />
  </>
);

export default Layout;
