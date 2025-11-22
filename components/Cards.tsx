"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

interface CardsProps {
  title: string;
  background: string;
  i: number;
  number: string;
  description: string;
  message: {
    text: string;
    name: string;
    position: string;
    avatar: string;
  };
  image: string[];
}

const Cards = ({ title, background, i, number, description, message, image }: CardsProps) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
  target: cardRef,
  offset: ["start 80%", "end 20%"],
});

const rawScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
const rawY = useTransform(scrollYProgress, [0, 1], [20, 0]);

const scale = useSpring(rawScale, {
  stiffness: 120,
  damping: 20,
  mass: 0.2,
});

const y = useSpring(rawY, {
  stiffness: 120,
  damping: 20,
});


  return (
    <motion.div
      ref={cardRef}
      style={{
        scale,
        y,
        background,
        willChange: "transform", 
      }}
      layout
      className="w-[80%] h-[500px] rounded-2xl shadow-xl overflow-hidden"
    >
      <div className="p-4 md:p-10">
        <div className="flex justify-between">
          <div className="w-[80%]">
            <h1 className="text-white font-black text-2xl md:text-4xl">{title}</h1>
            <p className="text-gray-400 text-sm mt-4">{description}</p>
          </div>
          <p className="text-gray-400 text-xl md:text-3xl">({number})</p>
        </div>

        <div className="flex mt-10 relative">
          {/* LEFT TEXT */}
          <div className="flex w-3/12 flex-col">
            <p className="text-sm text-white">{message.text}</p>

            <div className="flex items-center mt-6 gap-4">
              <Image
                src={message.avatar}
                alt={message.name}
                width={50}
                height={50}
                className="rounded-full h-10 w-10"
              />
              <div className="flex flex-col">
                <p className="text-white text-sm font-semibold">{message.name}</p>
                <p className="text-gray-300 text-[10px]">{message.position}</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="flex gap-5 absolute -right-20">
            {image.map((imgSrc, idx) => (
              <div key={idx} className="will-change-transform">
                <Image
                  src={imgSrc}
                  alt={`Image ${idx + 1}`}
                  className="rounded-lg w-44 h-44"
                  width={150}
                  height={100}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Cards;
