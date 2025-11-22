"use client";
import services from "../utils/store";
import Cards from "./Cards";
import {motion} from "framer-motion"

const CardsSection = () => {
  return (
    <section className="relative w-full mt-[500px]">
        {/* header */}
        <motion.div 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:1}}
        className="flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl font-[1000] text-gray-500">What we ship.</h2>
        <h2 className="text-4xl font-[1000]">Our ways to move fast.</h2>
        
        </motion.div>
      {/* Big scroll wrapper */}
      <div className="h-[400vh] relative">
        {services.map((service, index) => (
          <div key={service.number} className="h-screen sticky top-0 flex items-center justify-center">
            <Cards i={index} {...service} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CardsSection;
