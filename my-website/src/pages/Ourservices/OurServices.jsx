import React from "react";
import Hotels from "./Hotels";
import ServiceApartments from "./ServiceApartments";
import GuestHouses from "./GuestHouses";
import BanquetHalls from "./BanquetHalls";
import Footer from "../../Sections/Home/Footer.jsx";

const OurServices = () => (
  <div>
    <Hotels />
    <ServiceApartments />
    <GuestHouses />
    <BanquetHalls />
    <Footer /> {/* Only one Footer here */}
  </div>
);

export default OurServices;