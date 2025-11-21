"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface CardsProps {
  title: string;
  background: string;
  i: number;
  number: string;
  description: string;
}

const Cards = ({ title, background, i, number, description }: CardsProps) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.80, 1, 0.80]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [-10, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        scale,
        opacity,
        y,
        background,
      }}
      className="w-[80%] h-[500px] rounded-2xl shadow-xl  "
      initial={{ scale: 0.8 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
      viewport={{ once: true, }}
    >
      <div className="p-10">
        <div className="flex justify-between ">
          <div className="w-1/2">
            <h1 className="text-white font-black text-4xl">{title}</h1>
            <p className="text-gray-400 text-sm mt-4">{description}</p>
          </div>
          <p className="text-gray-400 text-3xl">({number})</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Cards;
