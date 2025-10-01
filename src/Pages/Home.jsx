import React from "react";
import BannerCarousel from "../Components/Home/BannerCarousel";
import StatsSection from "../Components/Home/StatsSection";
import ClientsSection from "../Components/Home/ClientsSection";
const Home = () => {
    return (
        <div className="w-full">

            <BannerCarousel />
            <StatsSection />
            <ClientsSection/>

            <div className="mt-20">

            </div>
        </div>
    );
};

export default Home;
