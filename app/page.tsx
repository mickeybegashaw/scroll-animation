import CardsSection from "@/components/CardsSection";
import React from "react";

const page = () => {
  return (
    <main>
      <h1 className="text-center font-semibold text-xl mt-44">
        Scroll to get the cards section
      </h1>
      <CardsSection />
      <h1 className="text-center font-semibold text-xl mt-56 mb-96">other contents render here</h1>
    </main>
  );
};

export default page;
